# How to add a thinking tool

Each tool (mental model) is one object in a file under `content/models/`. Run `npm test` after any change: the tests reject a card that breaks the rules below.

## Format

```js
{
  id: 'inversion',                 // kebab-case, unique across all files
  category: 'general',             // one id from content/categories.js
  emoji: '🙃',                     // one emoji that pictures the idea
  level: 1,                        // 1 = age 7+, 2 = age 10+, 3 = teens and adults
  name:    { en, pl },             // the tool's usual name
  hook:    { en, pl },             // ≤ 60 characters, the idea in a few words
  explain: { en, pl },             // 2–3 short sentences, ≤ 300 characters
  example: { en, pl },             // a tiny everyday story, ≤ 320 characters
  ask:     { en, pl },             // the question this tool makes you ask, ends with "?"
  scenarios: [ { text: { en, pl }, why: { en, pl } }, ... ],  // at least 2
  mission: { en, pl },             // one thing a family can DO this week
  confusableWith: ['other-id'],    // optional: tools too close to use as wrong answers
}
```

`content/situations.js` holds the everyday situations for the family party game. Each is `{ id, text: { en, pl } }`.

## Rules for the words

Children aged 7 and 10 read these, and so do adults with dyslexia. Text-to-speech also reads them aloud.

- Short sentences: one idea each, ≤ 15 words for level 1 and 2.
- Everyday words a 10-year-old knows. Explain any hard word inside the sentence.
- Examples come from kids' lives: school, siblings, pets, games, sport, cooking, holidays, pocket money.
- Names in stories are common Polish first names (Ola, Kuba, Zosia, Antek, Maja).
- Polish is natural Polish, not a translation. Use the Polish name a Polish book would use.
- No em dashes (—), no semicolons. Use full stops and commas.
- Scenarios must not contain the tool's name, or the quiz is too easy. A scenario describes a situation where this tool is clearly the best one to use. The `why` says in 1–2 sentences how the tool helps there.
- The mission is something real to do, not to read: a dinner question, a small experiment, a game, a family decision.
- Hard or dark topics (war, nuclear weapons, debt) are explained through kid-safe examples (playground, board games, sibling deals). Keep `level: 3` for tools that only make sense to teens and adults.
- Write in your own words. Do not copy text from fs.blog or any book.
