/**
 * Pick the text for a language, falling back to English.
 * @param {{en?: string, pl?: string} | undefined} text
 * @param {string} lang
 * @returns {string}
 */
export function t(text, lang) {
  if (!text) return '';
  return text[lang] ?? text.en ?? '';
}
