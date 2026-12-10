// Content validation: the gate that keeps every card playable.
// Pure functions: each returns a list of human-readable errors (empty = valid).

export const LANGS = ['en', 'pl'];
const TEXT_FIELDS = ['name', 'hook', 'explain', 'example', 'ask', 'mission'];
const MAX_CHARS = { hook: 60, explain: 300, example: 320 };
const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MIN_SCENARIOS = 2;

/** @returns {string[]} errors for one bilingual text object */
function checkText(where, value, maxChars) {
  if (!value || typeof value !== 'object') return [`${where}: missing`];
  return LANGS.flatMap((lang) => {
    const text = value[lang];
    if (typeof text !== 'string' || text.trim() === '') return [`${where}.${lang}: missing`];
    const errors = [];
    if (text.includes('—')) errors.push(`${where}.${lang}: contains an em dash`);
    if (maxChars && text.length > maxChars) errors.push(`${where}.${lang}: ${text.length} chars, max ${maxChars}`);
    return errors;
  });
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** True when the scenario contains the tool's name as a whole phrase (Unicode-aware). */
function nameGivenAway(model, scenarioText) {
  return LANGS.some((lang) => {
    const name = model.name?.[lang];
    const text = scenarioText?.[lang];
    if (typeof name !== 'string' || typeof text !== 'string') return false;
    const phrase = new RegExp(`(^|[^\\p{L}])${escapeRegExp(name.toLowerCase())}($|[^\\p{L}])`, 'u');
    return phrase.test(text.toLowerCase());
  });
}

function checkScenarios(model, label) {
  if (!Array.isArray(model.scenarios) || model.scenarios.length < MIN_SCENARIOS) {
    return [`${label} scenarios: need at least ${MIN_SCENARIOS}`];
  }
  return model.scenarios.flatMap((s, i) => {
    const where = `${label} scenarios[${i}]`;
    const errors = [...checkText(`${where}.text`, s?.text), ...checkText(`${where}.why`, s?.why)];
    if (nameGivenAway(model, s?.text)) errors.push(`${where}.text gives away the tool name`);
    return errors;
  });
}

/**
 * @param {unknown} model one thinking-tool card
 * @param {{id: string}[]} categories
 * @returns {string[]}
 */
export function validateModel(model, categories) {
  if (!model || typeof model !== 'object') return ['model: not an object'];
  const label = `[${model.id ?? '?'}]`;
  const errors = [];
  if (typeof model.id !== 'string' || !ID_PATTERN.test(model.id)) errors.push(`${label} id: must be kebab-case`);
  if (!categories.some((c) => c.id === model.category)) errors.push(`${label} category: unknown "${model.category}"`);
  if (![1, 2, 3].includes(model.level)) errors.push(`${label} level: must be 1, 2 or 3`);
  if (typeof model.emoji !== 'string' || model.emoji.trim() === '') errors.push(`${label} emoji: missing`);
  for (const field of TEXT_FIELDS) errors.push(...checkText(`${label} ${field}`, model[field], MAX_CHARS[field]));
  for (const lang of LANGS) {
    const ask = model.ask?.[lang];
    if (typeof ask === 'string' && !ask.trim().endsWith('?')) errors.push(`${label} ask.${lang}: must end with "?"`);
  }
  errors.push(...checkScenarios(model, label));
  if (model.confusableWith !== undefined && !Array.isArray(model.confusableWith)) {
    errors.push(`${label} confusableWith: must be a list`);
  }
  return errors;
}

/** @returns {string[]} errors across a whole deck, including cross-references */
export function validateDeck(models, categories) {
  const ids = new Set();
  const errors = [];
  for (const model of models) {
    errors.push(...validateModel(model, categories));
    if (model?.id && ids.has(model.id)) errors.push(`[${model.id}] duplicate id`);
    if (model?.id) ids.add(model.id);
  }
  for (const model of models) {
    for (const ref of model?.confusableWith ?? []) {
      if (!ids.has(ref)) errors.push(`[${model.id}] confusableWith: unknown id "${ref}"`);
    }
  }
  return errors;
}

/** @returns {string[]} errors for the party-game situation cards */
export function validateSituations(situations) {
  const ids = new Set();
  return situations.flatMap((s) => {
    const label = `[situation ${s?.id ?? '?'}]`;
    const errors = [];
    if (typeof s?.id !== 'string' || !ID_PATTERN.test(s.id)) errors.push(`${label} id: must be kebab-case`);
    if (ids.has(s?.id)) errors.push(`${label} duplicate id`);
    ids.add(s?.id);
    errors.push(...checkText(`${label} text`, s?.text, 160));
    return errors;
  });
}
