import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { validateModel, validateDeck, validateSituations } from '../src/core/content.js';
import { allModels, situations } from '../content/index.js';
import categories from '../content/categories.js';

const bi = (en, pl = 'PL ' + en) => ({ en, pl });

function makeModel(overrides = {}) {
  return {
    id: 'test-tool',
    category: 'general',
    emoji: '🧪',
    level: 1,
    name: bi('Test Tool', 'Narzędzie testowe'),
    hook: bi('A short hook.'),
    explain: bi('It explains a thing. Simply.'),
    example: bi('Ola tried it. It worked.'),
    ask: bi('What does this test?'),
    scenarios: [
      { text: bi('Kuba has a problem.'), why: bi('Because reasons.') },
      { text: bi('Zosia has another problem.'), why: bi('Because more reasons.') },
    ],
    mission: bi('Try it at dinner.'),
    ...overrides,
  };
}

describe('validateModel', () => {
  test('accepts a complete model', () => {
    assert.deepEqual(validateModel(makeModel(), categories), []);
  });

  test('rejects an id that is not kebab-case', () => {
    const errors = validateModel(makeModel({ id: 'Bad Id' }), categories);
    assert.ok(errors.some((e) => e.includes('id')), errors.join('\n'));
  });

  test('rejects an unknown category', () => {
    const errors = validateModel(makeModel({ category: 'cooking' }), categories);
    assert.ok(errors.some((e) => e.includes('category')));
  });

  test('rejects a level outside 1 to 3', () => {
    assert.ok(validateModel(makeModel({ level: 4 }), categories).length > 0);
    assert.ok(validateModel(makeModel({ level: 0 }), categories).length > 0);
  });

  test('rejects a missing Polish text', () => {
    const errors = validateModel(makeModel({ hook: { en: 'Hello' } }), categories);
    assert.ok(errors.some((e) => e.includes('hook.pl')), errors.join('\n'));
  });

  test('rejects a missing field', () => {
    const model = makeModel();
    const { mission, ...withoutMission } = model;
    assert.ok(validateModel(withoutMission, categories).some((e) => e.includes('mission')));
  });

  test('rejects fewer than two scenarios', () => {
    const model = makeModel();
    const errors = validateModel({ ...model, scenarios: model.scenarios.slice(0, 1) }, categories);
    assert.ok(errors.some((e) => e.includes('scenarios')));
  });

  test('rejects a scenario that gives away the tool name', () => {
    const scenarios = [
      { text: bi('Use the test tool here.'), why: bi('x') },
      makeModel().scenarios[1],
    ];
    const errors = validateModel(makeModel({ scenarios }), categories);
    assert.ok(errors.some((e) => e.includes('gives away')), errors.join('\n'));
  });

  test('rejects an em dash anywhere', () => {
    const errors = validateModel(makeModel({ explain: bi('One thing — another thing.') }), categories);
    assert.ok(errors.some((e) => e.includes('em dash')));
  });

  test('rejects a hook that is too long', () => {
    const errors = validateModel(makeModel({ hook: bi('x'.repeat(61)) }), categories);
    assert.ok(errors.some((e) => e.includes('hook')));
  });

  test('rejects an ask that is not a question', () => {
    const errors = validateModel(makeModel({ ask: bi('Think hard.') }), categories);
    assert.ok(errors.some((e) => e.includes('ask')));
  });

  test('does not throw on garbage input', () => {
    assert.ok(validateModel(null, categories).length > 0);
    assert.ok(validateModel({ id: 'x' }, categories).length > 0);
  });
});

describe('validateDeck', () => {
  test('rejects duplicate ids', () => {
    const errors = validateDeck([makeModel(), makeModel()], categories);
    assert.ok(errors.some((e) => e.includes('duplicate')));
  });

  test('rejects confusableWith pointing at an unknown id', () => {
    const errors = validateDeck([makeModel({ confusableWith: ['nope'] })], categories);
    assert.ok(errors.some((e) => e.includes('nope')));
  });

  test('accepts a valid deck', () => {
    const other = makeModel({ id: 'other', name: bi('Other', 'Inne'), confusableWith: ['test-tool'] });
    assert.deepEqual(validateDeck([makeModel(), other], categories), []);
  });
});

describe('validateSituations', () => {
  test('rejects duplicates and missing language', () => {
    const errors = validateSituations([
      { id: 'a', text: bi('Room is messy') },
      { id: 'a', text: { en: 'Hi' } },
    ]);
    assert.ok(errors.length >= 2);
  });
});

describe('the real content', () => {
  test('every model card passes validation', () => {
    const errors = validateDeck(allModels, categories);
    assert.deepEqual(errors, [], `\n${errors.join('\n')}`);
  });

  test('every situation card passes validation', () => {
    const errors = validateSituations(situations);
    assert.deepEqual(errors, [], `\n${errors.join('\n')}`);
  });

  test('every category has at least one model', () => {
    const used = new Set(allModels.map((m) => m.category));
    const empty = categories.filter((c) => !used.has(c.id)).map((c) => c.id);
    assert.deepEqual(empty, []);
  });
});
