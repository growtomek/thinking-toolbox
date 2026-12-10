# Test evidence

Journeys were written during this build (no plan file).

## Journeys

- A parent adds a profile per child with a level, so each child sees tools they can understand.
- A child answers "Which tool?" puzzles. Right answers add stars, wrong ones take one away, and new tools are introduced 2 per round at most.
- The family plays the party game: draw a tool and a situation, vote points, see a winner.
- A family does one real-world mission per tool per week and earns points once.
- A writer adds new cards. A card that breaks the rules fails `npm test`.

## RED then GREEN

| Step | RED | GREEN |
|---|---|---|
| Content validator | `npm test`: module not found | 17 validator tests pass. The real-deck tests fail until content exists. |
| Game logic | `node --test tests/game.test.js`: module not found | 30 pass |
| Round size bug | "a tiny round never grows past its size" failed | 31 pass |
| Weekly missions | module not found | 5 pass |
| Review fixes | "drops profiles with a missing or invalid level" and "a mission counts once per tool per week" failed | 57 pass |

## What the tests guarantee

| Guarantee | Test |
|---|---|
| Every card has both languages, 2+ scenarios, no em dashes, and a scenario never names its tool | `tests/content.test.js` |
| Every category has cards, and look-alike links point to real tools | `tests/content.test.js` |
| Wrong answers never include the right tool or its look-alikes | `tests/game.test.js` |
| Stars stay between 0 and 3, and progress updates never change old state | `tests/game.test.js` |
| A broken save loads as an empty game, not a crash | `tests/game.test.js` |
| One mission per tool per week, the same weekly mission Monday to Sunday | `tests/missions.test.js` |

## Gaps

- The screens (`src/ui/`) have no automated tests. They were checked by driving a headless browser: new player, a full quiz round, toolbox, tool card in English, missions, and the party game with timer pause and resume.
- No coverage number: Node's built-in coverage was not run as a gate.
