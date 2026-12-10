import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { weekKey, missionOfTheWeek, missionsThisWeek, isMissionDoneThisWeek } from '../src/core/missions.js';

const deck = ['a', 'b', 'c', 'd'].map((id, i) => ({ id, level: i < 3 ? 1 : 3 }));

describe('mission of the week', () => {
  test('weekKey is the same Monday to Sunday and changes on Monday', () => {
    const mon = new Date(2026, 11, 7, 9); // Mon 7 Dec 2026
    const sun = new Date(2026, 11, 13, 22);
    const nextMon = new Date(2026, 11, 14, 1);
    assert.equal(weekKey(mon), weekKey(sun));
    assert.notEqual(weekKey(sun), weekKey(nextMon));
  });

  test('everyone at the same level gets the same mission all week', () => {
    const a = missionOfTheWeek(deck, 1, new Date(2026, 11, 8));
    const b = missionOfTheWeek(deck, 1, new Date(2026, 11, 12));
    assert.equal(a.id, b.id);
  });

  test('the mission respects the level and changes across weeks', () => {
    const ids = new Set();
    for (let w = 0; w < 12; w += 1) {
      const m = missionOfTheWeek(deck, 1, new Date(2026, 0, 5 + 7 * w));
      assert.notEqual(m.id, 'd');
      ids.add(m.id);
    }
    assert.ok(ids.size >= 2);
  });

  test('an empty deck gives no mission', () => {
    assert.equal(missionOfTheWeek([], 1, new Date()), undefined);
  });

  test('missionsThisWeek counts only this week', () => {
    const now = new Date(2026, 11, 10);
    const missions = [{ modelId: 'a', at: new Date(2026, 11, 8).getTime() }, { modelId: 'b', at: new Date(2026, 11, 1).getTime() }];
    assert.deepEqual(missionsThisWeek(missions, now).map((m) => m.modelId), ['a']);
  });

  test('a mission counts once per tool per week', () => {
    const now = new Date(2026, 11, 10);
    const missions = [{ modelId: 'a', at: new Date(2026, 11, 8).getTime() }, { modelId: 'b', at: new Date(2026, 11, 1).getTime() }];
    assert.equal(isMissionDoneThisWeek(missions, 'a', now), true);
    assert.equal(isMissionDoneThisWeek(missions, 'b', now), false);
    assert.equal(isMissionDoneThisWeek([], 'a', now), false);
  });
});
