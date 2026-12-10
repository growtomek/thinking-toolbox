import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createRng, shuffle } from '../src/core/rng.js';
import {
  eligibleModels, pickDistractors, buildQuestion, recordAnswer, starsFor, chooseRound, MAX_STARS,
} from '../src/core/quiz.js';
import { drawRound, addPoints, nextTurn } from '../src/core/party.js';
import { createProfile, completeMission, profileStats, setAnswer, rankFor } from '../src/core/profile.js';
import { parseSavedState, DEFAULT_STATE } from '../src/core/state.js';
import { t } from '../src/core/i18n.js';

const model = (id, extra = {}) => ({
  id, category: 'general', level: 1, confusableWith: [],
  scenarios: [{ text: { en: `${id} s1` } }, { text: { en: `${id} s2` } }], ...extra,
});
const deck = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id) => model(id));

describe('rng', () => {
  test('same seed gives the same sequence', () => {
    const a = createRng(42); const b = createRng(42);
    assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
  });

  test('values stay in [0, 1)', () => {
    const r = createRng(7);
    for (let i = 0; i < 1000; i += 1) { const v = r(); assert.ok(v >= 0 && v < 1); }
  });

  test('shuffle keeps every item and does not change the input', () => {
    const input = [1, 2, 3, 4, 5];
    const out = shuffle(input, createRng(1));
    assert.deepEqual(input, [1, 2, 3, 4, 5]);
    assert.deepEqual([...out].sort(), [1, 2, 3, 4, 5]);
  });
});

describe('i18n', () => {
  test('returns the requested language and falls back to English', () => {
    assert.equal(t({ en: 'Hi', pl: 'Cześć' }, 'pl'), 'Cześć');
    assert.equal(t({ en: 'Hi' }, 'pl'), 'Hi');
    assert.equal(t(undefined, 'pl'), '');
  });
});

describe('quiz: choosing answers', () => {
  test('eligibleModels keeps only levels up to the player level', () => {
    const models = [model('x', { level: 1 }), model('y', { level: 2 }), model('z', { level: 3 })];
    assert.deepEqual(eligibleModels(models, 2).map((m) => m.id), ['x', 'y']);
  });

  test('distractors never include the answer or its look-alikes', () => {
    const target = model('a', { confusableWith: ['b'] });
    const models = [target, model('b'), model('c', { confusableWith: ['a'] }), model('d'), model('e'), model('f')];
    for (let seed = 0; seed < 50; seed += 1) {
      const ids = pickDistractors(target, models, 3, createRng(seed)).map((m) => m.id);
      assert.equal(ids.length, 3);
      assert.ok(!ids.includes('a') && !ids.includes('b') && !ids.includes('c'), ids.join());
      assert.equal(new Set(ids).size, 3);
    }
  });

  test('distractors shrink gracefully when the deck is tiny', () => {
    const models = [model('a'), model('b')];
    assert.deepEqual(pickDistractors(models[0], models, 3, createRng(1)).map((m) => m.id), ['b']);
  });

  test('a question holds the answer once among shuffled options', () => {
    const q = buildQuestion(deck[2], deck, createRng(3), 4);
    assert.equal(q.modelId, 'c');
    assert.equal(q.options.length, 4);
    assert.equal(q.options.filter((id) => id === 'c').length, 1);
    assert.ok(q.scenarioIndex >= 0 && q.scenarioIndex < 2);
  });

  test('the answer is not always in the same position', () => {
    const positions = new Set();
    for (let seed = 0; seed < 30; seed += 1) {
      positions.add(buildQuestion(deck[0], deck, createRng(seed), 4).options.indexOf('a'));
    }
    assert.ok(positions.size >= 3);
  });
});

describe('quiz: stars and progress', () => {
  test('a right answer adds a star, a wrong one removes one, within 0 to 3', () => {
    let p = {};
    p = recordAnswer(p, 'a', true, 1);
    p = recordAnswer(p, 'a', true, 2);
    assert.equal(starsFor(p, 'a'), 2);
    p = recordAnswer(p, 'a', false, 3);
    assert.equal(starsFor(p, 'a'), 1);
    p = recordAnswer(recordAnswer(recordAnswer(recordAnswer(p, 'a', true, 4), 'a', true, 5), 'a', true, 6), 'a', true, 7);
    assert.equal(starsFor(p, 'a'), MAX_STARS);
    assert.equal(starsFor(recordAnswer({}, 'b', false, 1), 'b'), 0);
  });

  test('recordAnswer counts tries and does not change the old progress', () => {
    const before = { a: { stars: 1, seen: 1, correct: 1, lastSeen: 1 } };
    const after = recordAnswer(before, 'a', true, 9);
    assert.deepEqual(before.a, { stars: 1, seen: 1, correct: 1, lastSeen: 1 });
    assert.deepEqual(after.a, { stars: 2, seen: 2, correct: 2, lastSeen: 9 });
  });

  test('unseen tools have zero stars', () => {
    assert.equal(starsFor({}, 'zzz'), 0);
  });
});

describe('quiz: choosing what to practise', () => {
  test('a round has the requested size and no repeats', () => {
    const round = chooseRound(deck, {}, 5, createRng(1));
    assert.equal(round.length, 5);
    assert.equal(new Set(round.map((m) => m.id)).size, 5);
  });

  test('a fresh player meets at most 2 new tools when they have tools to practise', () => {
    const progress = { a: { stars: 1, seen: 1, correct: 1, lastSeen: 1 }, b: { stars: 0, seen: 2, correct: 0, lastSeen: 2 }, c: { stars: 2, seen: 2, correct: 2, lastSeen: 3 } };
    const round = chooseRound(deck, progress, 5, createRng(2));
    const fresh = round.filter((m) => !progress[m.id]);
    assert.ok(fresh.length <= 2, `${fresh.length} new tools`);
    assert.ok(['a', 'b', 'c'].every((id) => round.some((m) => m.id === id)));
  });

  test('mastered tools come back for review, oldest first, only when nothing else is left', () => {
    const progress = Object.fromEntries(deck.map((m, i) => [m.id, { stars: 3, seen: 3, correct: 3, lastSeen: 100 - i }]));
    const round = chooseRound(deck, progress, 3, createRng(1));
    assert.deepEqual(round.map((m) => m.id).sort(), ['f', 'g', 'h']);
  });

  test('a tiny round never grows past its size', () => {
    const progress = { a: { stars: 1, seen: 1, correct: 1, lastSeen: 1 } };
    for (let size = 0; size <= 3; size += 1) {
      assert.equal(chooseRound(deck, progress, size, createRng(4)).length, size);
    }
  });

  test('a round never exceeds the deck', () => {
    assert.equal(chooseRound(deck.slice(0, 2), {}, 5, createRng(1)).length, 2);
  });

  test('with nothing to practise a beginner gets new tools to fill the round', () => {
    const round = chooseRound(deck, {}, 4, createRng(5));
    assert.equal(round.length, 4);
  });
});

describe('party game', () => {
  const situations = [{ id: 's1' }, { id: 's2' }];

  test('draws a tool within the level and a situation', () => {
    const models = [model('x', { level: 3 }), model('y', { level: 1 })];
    for (let seed = 0; seed < 20; seed += 1) {
      const round = drawRound(models, situations, createRng(seed), 1);
      assert.equal(round.modelId, 'y');
      assert.ok(['s1', 's2'].includes(round.situationId));
    }
  });

  test('avoids repeating the last tool when it can', () => {
    const models = [model('x'), model('y')];
    for (let seed = 0; seed < 20; seed += 1) {
      assert.equal(drawRound(models, situations, createRng(seed), 3, ['x']).modelId, 'y');
    }
  });

  test('adds points without changing the old scores', () => {
    const before = { p1: 2 };
    const after = addPoints(before, 'p2', 3);
    assert.deepEqual(before, { p1: 2 });
    assert.deepEqual(after, { p1: 2, p2: 3 });
    assert.deepEqual(addPoints(after, 'p1', 1), { p1: 3, p2: 3 });
  });

  test('turns go round the table', () => {
    assert.equal(nextTurn(3, 0), 1);
    assert.equal(nextTurn(3, 2), 0);
    assert.equal(nextTurn(0, 0), 0);
  });
});

describe('profiles', () => {
  test('a new profile starts empty with a trimmed name', () => {
    const p = createProfile({ name: '  Ania ', avatar: '🦊', level: 2 }, () => 'id1');
    assert.deepEqual(p, { id: 'id1', name: 'Ania', avatar: '🦊', level: 2, progress: {}, missions: [], xp: 0 });
  });

  test('a profile needs a name and a valid level', () => {
    assert.throws(() => createProfile({ name: '  ', avatar: '🦊', level: 1 }, () => 'x'));
    assert.equal(createProfile({ name: 'A', avatar: '🦊', level: 9 }, () => 'x').level, 3);
  });

  test('answers update progress and xp', () => {
    const p = createProfile({ name: 'A', avatar: '🦊', level: 1 }, () => 'x');
    const right = setAnswer(p, 'a', true, 5);
    assert.equal(right.xp, 10);
    assert.equal(right.progress.a.stars, 1);
    assert.equal(setAnswer(p, 'a', false, 5).xp, 2);
    assert.deepEqual(p.progress, {});
  });

  test('a mission done gives xp and is remembered with its date', () => {
    const p = createProfile({ name: 'A', avatar: '🦊', level: 1 }, () => 'x');
    const done = completeMission(p, 'inversion', 1000);
    assert.deepEqual(done.missions, [{ modelId: 'inversion', at: 1000 }]);
    assert.equal(done.xp, 30);
    assert.deepEqual(p.missions, []);
  });

  test('stats count mastered, learning and missions', () => {
    let p = createProfile({ name: 'A', avatar: '🦊', level: 1 }, () => 'x');
    for (let i = 0; i < 3; i += 1) p = setAnswer(p, 'a', true, i);
    p = setAnswer(p, 'b', true, 9);
    p = completeMission(p, 'a', 10);
    assert.deepEqual(profileStats(p, deck), { total: 8, mastered: 1, learning: 1, stars: 4, missions: 1 });
  });

  test('rank grows with xp', () => {
    assert.ok(rankFor(0).index < rankFor(10_000).index);
    assert.equal(typeof rankFor(50).name.en, 'string');
  });
});

describe('saved state', () => {
  test('garbage or missing data gives the default state', () => {
    assert.deepEqual(parseSavedState(null), DEFAULT_STATE);
    assert.deepEqual(parseSavedState('{not json'), DEFAULT_STATE);
    assert.deepEqual(parseSavedState('42'), DEFAULT_STATE);
  });

  test('keeps valid profiles and language, drops broken profiles', () => {
    const raw = JSON.stringify({ version: 1, lang: 'en', profiles: [{ id: 'a', name: 'A', avatar: '🦊', level: 1, progress: {}, missions: [], xp: 5 }, { name: 'broken' }] });
    const state = parseSavedState(raw);
    assert.equal(state.lang, 'en');
    assert.equal(state.profiles.length, 1);
    assert.equal(state.profiles[0].xp, 5);
  });

  test('drops profiles with a missing or invalid level', () => {
    const base = { id: 'a', name: 'A', avatar: '🦊', progress: {}, missions: [], xp: 0 };
    const raw = JSON.stringify({ profiles: [base, { ...base, id: 'b', level: 7 }, { ...base, id: 'c', level: 2 }] });
    assert.deepEqual(parseSavedState(raw).profiles.map((p) => p.id), ['c']);
  });

  test('an unknown language falls back to Polish', () => {
    assert.equal(parseSavedState(JSON.stringify({ lang: 'de', profiles: [] })).lang, 'pl');
  });
});
