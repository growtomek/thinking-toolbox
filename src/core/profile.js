// Player profiles: one per family member, kept on this device.
import { recordAnswer, MAX_STARS } from './quiz.js';

export const XP_RIGHT = 10;
export const XP_TRIED = 2;
export const XP_MISSION = 30;

export const RANKS = [
  { xp: 0, emoji: '🌱', name: { en: 'Seedling', pl: 'Kiełek' } },
  { xp: 100, emoji: '🔍', name: { en: 'Explorer', pl: 'Odkrywca' } },
  { xp: 300, emoji: '🛠️', name: { en: 'Tool user', pl: 'Majsterkowicz' } },
  { xp: 700, emoji: '🧩', name: { en: 'Puzzle solver', pl: 'Łamigłówkarz' } },
  { xp: 1500, emoji: '🦉', name: { en: 'Wise owl', pl: 'Mądra sowa' } },
  { xp: 3000, emoji: '🧙', name: { en: 'Thinking wizard', pl: 'Czarodziej myślenia' } },
];

const clampLevel = (level) => Math.max(1, Math.min(3, Math.round(Number(level) || 1)));

/** @param {() => string} makeId */
export function createProfile({ name, avatar, level }, makeId) {
  const cleanName = String(name ?? '').trim();
  if (!cleanName) throw new Error('A profile needs a name');
  return { id: makeId(), name: cleanName, avatar, level: clampLevel(level), progress: {}, missions: [], xp: 0 };
}

export function setAnswer(profile, modelId, isCorrect, now) {
  return {
    ...profile,
    progress: recordAnswer(profile.progress, modelId, isCorrect, now),
    xp: profile.xp + (isCorrect ? XP_RIGHT : XP_TRIED),
  };
}

export function completeMission(profile, modelId, now) {
  return { ...profile, missions: [...profile.missions, { modelId, at: now }], xp: profile.xp + XP_MISSION };
}

export function profileStats(profile, models) {
  const records = models.map((m) => profile.progress[m.id]).filter(Boolean);
  return {
    total: models.length,
    mastered: records.filter((r) => r.stars >= MAX_STARS).length,
    learning: records.filter((r) => r.stars < MAX_STARS).length,
    stars: records.reduce((sum, r) => sum + r.stars, 0),
    missions: profile.missions.length,
  };
}

/** @returns {{index: number, next: object | undefined} & typeof RANKS[number]} */
export function rankFor(xp) {
  const index = RANKS.reduce((best, r, i) => (xp >= r.xp ? i : best), 0);
  return { ...RANKS[index], index, next: RANKS[index + 1] };
}
