// "Which tool?" quiz: pick what to practise, build questions, track stars.
import { shuffle } from './rng.js';

export const MAX_STARS = 3;
export const OPTIONS_PER_QUESTION = 4;
const MAX_NEW_PER_ROUND = 2;

/** Tools a player of this level can see. */
export function eligibleModels(models, maxLevel) {
  return models.filter((m) => m.level <= maxLevel);
}

const lookAlike = (a, b) => (a.confusableWith ?? []).includes(b.id) || (b.confusableWith ?? []).includes(a.id);

/** Wrong answers that are clearly different from the right one. */
export function pickDistractors(target, models, count, rng) {
  const pool = models.filter((m) => m.id !== target.id && !lookAlike(target, m));
  return shuffle(pool, rng).slice(0, count);
}

/**
 * @returns {{ modelId: string, scenarioIndex: number, options: string[] }}
 */
export function buildQuestion(target, models, rng, optionCount = OPTIONS_PER_QUESTION) {
  const distractors = pickDistractors(target, models, optionCount - 1, rng);
  return {
    modelId: target.id,
    scenarioIndex: Math.floor(rng() * target.scenarios.length),
    options: shuffle([target, ...distractors], rng).map((m) => m.id),
  };
}

export function starsFor(progress, modelId) {
  return progress[modelId]?.stars ?? 0;
}

/** New progress after one answer: right adds a star, wrong takes one away. */
export function recordAnswer(progress, modelId, isCorrect, now) {
  const old = progress[modelId] ?? { stars: 0, seen: 0, correct: 0, lastSeen: 0 };
  const stars = Math.max(0, Math.min(MAX_STARS, old.stars + (isCorrect ? 1 : -1)));
  return {
    ...progress,
    [modelId]: { stars, seen: old.seen + 1, correct: old.correct + (isCorrect ? 1 : 0), lastSeen: now },
  };
}

/**
 * Pick the tools for one round: tools being learnt first, then up to 2 new ones,
 * then more new ones if the round is still short, then mastered tools not seen for longest.
 */
export function chooseRound(models, progress, size, rng) {
  const isNew = (m) => !progress[m.id];
  const learning = shuffle(models.filter((m) => !isNew(m) && starsFor(progress, m.id) < MAX_STARS), rng);
  const fresh = shuffle(models.filter(isNew), rng);
  const mastered = models
    .filter((m) => starsFor(progress, m.id) >= MAX_STARS)
    .sort((a, b) => progress[a.id].lastSeen - progress[b.id].lastSeen);

  const freshFirst = fresh.slice(0, MAX_NEW_PER_ROUND);
  const ordered = [...learning, ...freshFirst, ...fresh.slice(MAX_NEW_PER_ROUND), ...mastered];
  const round = ordered.slice(0, size);
  // Learning tools take the first slots, but always leave room for the new ones a round brings.
  const missingFresh = freshFirst.filter((m) => !round.includes(m)).slice(0, Math.floor(size / 2));
  const trimmed = [...round.slice(0, Math.max(0, size - missingFresh.length)), ...missingFresh];
  return shuffle(trimmed, rng);
}

