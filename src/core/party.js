// Family party game: draw a tool and a situation, talk, vote, score.
import { pickOne } from './rng.js';
import { eligibleModels } from './quiz.js';

/**
 * @param {string[]} recentIds tools used lately, avoided when possible
 * @returns {{ modelId: string, situationId: string }}
 */
export function drawRound(models, situations, rng, maxLevel, recentIds = []) {
  const allowed = eligibleModels(models, maxLevel);
  const pool = allowed.filter((m) => !recentIds.includes(m.id));
  const model = pickOne(pool.length ? pool : allowed, rng);
  const situation = pickOne(situations, rng);
  return { modelId: model?.id, situationId: situation?.id };
}

export function addPoints(scores, playerId, points) {
  return { ...scores, [playerId]: (scores[playerId] ?? 0) + points };
}

export function nextTurn(playerCount, current) {
  return playerCount > 0 ? (current + 1) % playerCount : 0;
}
