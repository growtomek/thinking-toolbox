// Seeded random numbers, so tests can repeat a game exactly.

/**
 * mulberry32: small, fast, good enough for games.
 * @param {number} seed
 * @returns {() => number} a function returning numbers in [0, 1)
 */
export function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates on a copy. @template T @param {T[]} list @returns {T[]} */
export function shuffle(list, rng) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** @template T @param {T[]} list @returns {T | undefined} */
export function pickOne(list, rng) {
  return list.length ? list[Math.floor(rng() * list.length)] : undefined;
}
