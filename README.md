# Thinking Toolbox (Skrzynka Myślenia)

A family game that teaches 98 mental models to kids (7+) and adults, in Polish and English. It runs in any browser, with no account and no server.

## Four ways to play

- **Which tool?** Read a short situation, pick the thinking tool that helps most. Right answers earn stars. Three stars means mastered.
- **My toolbox.** Every tool as a card: what it is, a tiny story, the question to ask yourself. Every text has a read-aloud button.
- **Family game.** Pass the phone round the table. Draw a tool and a situation, talk for 60 seconds, the others vote 1 to 3 points.
- **Missions.** One real thing to do together each week, using a tool. Tap "We did it!" for 30 points.

Progress is saved in the browser on each device. Each family member gets a profile with a level: 1 (age 7+), 2 (age 10+), 3 (teens and adults).

## Add more tools or frameworks

1. Read [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
2. Add cards to a file in `content/models/`, or create a new file and a new category in `content/categories.js`.
3. Register a new file in `content/index.js`.
4. Run `node scripts/check-deck.js content/models/<file>.js`, then `npm test`.

The quiz, toolbox, party game and missions pick up new cards with no code changes.

## Develop

```bash
npm test          # logic and content checks (Node 20+)
npm run serve     # http://localhost:8080
```

No build step and no dependencies: plain HTML, CSS and JavaScript modules.

Ideas come from the [Farnam Street mental models list](https://fs.blog/mental-models/). All texts are written for this game.
