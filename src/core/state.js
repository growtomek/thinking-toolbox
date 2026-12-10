// Reading saved game state safely: a broken save must never break the game.

export const STATE_VERSION = 1;
export const LANGS = ['pl', 'en'];
export const DEFAULT_STATE = Object.freeze({ version: STATE_VERSION, lang: 'pl', profiles: [] });

const isProfile = (p) =>
  p && typeof p.id === 'string' && typeof p.name === 'string' && typeof p.xp === 'number' &&
  p.progress && typeof p.progress === 'object' && Array.isArray(p.missions) && [1, 2, 3].includes(p.level);

/** @param {string | null} raw @returns {{version: number, lang: string, profiles: object[]}} */
export function parseSavedState(raw) {
  let data;
  try {
    data = JSON.parse(raw ?? '');
  } catch {
    return DEFAULT_STATE;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return DEFAULT_STATE;
  return {
    version: STATE_VERSION,
    lang: LANGS.includes(data.lang) ? data.lang : DEFAULT_STATE.lang,
    profiles: Array.isArray(data.profiles) ? data.profiles.filter(isProfile) : [],
  };
}
