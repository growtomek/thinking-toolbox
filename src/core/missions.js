// Mission of the week: one real-world thing to do together, same for the whole week.
import { createRng, pickOne } from './rng.js';
import { eligibleModels } from './quiz.js';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Monday 00:00 local time of the week holding this date, as yyyy-mm-dd. */
export function weekKey(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const sinceMonday = (d.getDay() + 6) % 7;
  const monday = new Date(d.getTime() - sinceMonday * DAY_MS + 12 * 60 * 60 * 1000); // noon dodges DST edges
  return `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`;
}

const hash = (text) => [...text].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 7);

export function missionOfTheWeek(models, maxLevel, date) {
  return pickOne(eligibleModels(models, maxLevel), createRng(hash(weekKey(date))));
}

export function missionsThisWeek(missions, now) {
  const key = weekKey(now);
  return missions.filter((m) => weekKey(new Date(m.at)) === key);
}

/** One completion per tool per week, so the button cannot be farmed for points. */
export function isMissionDoneThisWeek(missions, modelId, now) {
  return missionsThisWeek(missions, now).some((m) => m.modelId === modelId);
}
