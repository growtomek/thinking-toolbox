// Family game: pass the phone or tablet round the table.
import { h, mount } from '../dom.js';
import { t } from '../../core/i18n.js';
import { createRng } from '../../core/rng.js';
import { drawRound, addPoints, nextTurn } from '../../core/party.js';
import { getState } from '../store.js';
import { backLink, celebrate } from '../components.js';
import { speakButton } from '../speech.js';

const TURN_SECONDS = 60;
const RECENT_LIMIT = 10;
let game = null; // survives language switches during a game

const profilePlayers = () => getState().profiles.map((p) => ({ id: p.id, name: `${p.avatar} ${p.name}` }));

function newGame() {
  return {
    phase: 'setup',
    players: profilePlayers(),
    level: 2,
    scores: {},
    turn: 0,
    recent: [],
    round: null,
    timer: null,
    secondsLeft: TURN_SECONDS,
    rng: createRng(Date.now() ^ Math.floor(Math.random() * 1e9)),
  };
}

export function partyScreen(ctx) {
  if (!game) game = newGame();
  const root = h('div.party');
  let mounted = false;
  const paint = () => {
    // The timer keeps calling paint; once this screen is gone, stop it.
    if (mounted && !root.isConnected) { stopTimer(); return; }
    mounted = true;
    mount(root, backLink('#/', ctx), ...view(ctx, paint));
    if (game) game.repaint = paint; // timer ticks repaint whichever party screen is showing
  };
  paint();
  return root;
}

function stopTimer() {
  if (game?.timer) clearInterval(game.timer);
  if (game) game.timer = null;
}

function draw() {
  game.round = drawRound([...game.models], game.situations, game.rng, game.level, game.recent);
  game.recent = [game.round.modelId, ...game.recent].slice(0, RECENT_LIMIT);
  game.secondsLeft = TURN_SECONDS;
  game.phase = 'play';
}

function view(ctx, paint) {
  game.models = ctx.models;
  game.situations = ctx.situations;
  if (game.phase === 'setup') return setupView(ctx, paint);
  if (game.phase === 'end') return endView(ctx, paint);
  return playView(ctx, paint);
}

/** Profiles can change between visits: keep guests, take profiles fresh. */
function syncPlayers() {
  const guests = game.players.filter((p) => p.id.startsWith('guest-'));
  const removed = game.removedIds ?? [];
  game.players = [...profilePlayers().filter((p) => !removed.includes(p.id)), ...guests];
}

function setupView(ctx, paint) {
  syncPlayers();
  const input = h('input.text', { maxlength: 24, placeholder: ctx.s('addName'), 'aria-label': ctx.s('addName') });
  const addPlayer = (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    game.players = [...game.players, { id: `guest-${Date.now()}`, name }];
    paint();
  };
  return [
    h('h1', {}, '🎲 ', ctx.s('modeParty')),
    h('p.intro', {}, ctx.s('partyIntro')),
    h('h3', {}, ctx.s('players')),
    h('ul.player-list', {}, game.players.map((p) => h('li', {}, p.name,
      h('button.link.danger', { type: 'button', 'aria-label': `✕ ${p.name}`, onClick: () => { game.removedIds = [...(game.removedIds ?? []), p.id]; game.players = game.players.filter((x) => x !== p); paint(); } }, '✕')))),
    h('form.inline', { onSubmit: addPlayer }, input, h('button.secondary', { type: 'submit' }, ctx.s('add'))),
    h('h3', {}, ctx.s('difficulty')),
    h('div.level-list.row', {}, [1, 2, 3].map((n) => h(`button.level-pick${game.level === n ? '.on' : ''}`, {
      type: 'button', onClick: () => { game.level = n; paint(); },
    }, ctx.s(`level${n}`)))),
    game.players.length < 2 && h('p.warn', {}, ctx.s('needTwo')),
    h('button.big.primary', {
      type: 'button',
      disabled: game.players.length < 2,
      onClick: () => { game.scores = {}; game.turn = 0; draw(); paint(); },
    }, '▶ ', ctx.s('start')),
  ];
}

function playView(ctx, paint) {
  const player = game.players[game.turn];
  const model = ctx.byId[game.round.modelId];
  const situation = ctx.situationById[game.round.situationId];
  const situationText = t(situation?.text, ctx.lang);
  const toolText = `${t(model.name, ctx.lang)}. ${t(model.hook, ctx.lang)} ${t(model.ask, ctx.lang)}`;

  const startTimer = () => {
    stopTimer();
    game.timer = setInterval(() => {
      game.secondsLeft -= 1;
      if (game.secondsLeft <= 0) stopTimer();
      game.repaint?.(); // the party screen showing now, which may not be the one that started the timer
    }, 1000);
    paint();
  };

  const vote = (points) => {
    stopTimer();
    game.scores = addPoints(game.scores, player.id, points);
    if (points === 3) celebrate();
    game.turn = nextTurn(game.players.length, game.turn);
    draw();
    paint();
  };

  return [
    h('p.turn', {}, `${ctx.s('turnOf')}: `, h('strong', {}, player.name)),
    h('div.party-cards', {},
      h('section.party-card.situation', {},
        h('div.block-head', {}, h('h3', {}, '📍 ', ctx.s('situation')), speakButton(situationText, ctx.lang, ctx.s('readAloud'))),
        h('p', {}, situationText)),
      h('section.party-card.tool', { style: { '--cat': ctx.categoryById[model.category]?.color } },
        h('div.block-head', {}, h('h3', {}, '🧰 ', ctx.s('yourTool')), speakButton(toolText, ctx.lang, ctx.s('readAloud'))),
        h('p.party-tool-name', {}, `${model.emoji} ${t(model.name, ctx.lang)}`),
        h('p', {}, t(model.hook, ctx.lang)),
        h('p.ask-line', {}, '❓ ', t(model.ask, ctx.lang)),
        h('a.link.small', { href: `#/tool/${model.id}` }, `${ctx.s('whatItIs')} →`))),
    h('div.timer-row', {},
      timerControl(ctx, startTimer),
      h('button.link', { type: 'button', onClick: () => { stopTimer(); draw(); paint(); } }, '🔄 ', ctx.s('redraw'))),
    h('h3', {}, ctx.s('howDidTheyDo')),
    h('div.votes', {}, [1, 2, 3].map((n) => h('button.vote', { type: 'button', onClick: () => vote(n) }, ctx.s(`vote${n}`), h('small', {}, ` +${n}`)))),
    scoreboard(ctx),
    h('button.link', { type: 'button', onClick: () => { stopTimer(); game.phase = 'end'; paint(); } }, '🏁 ', ctx.s('endGame')),
  ];
}

function timerControl(ctx, startTimer) {
  if (game.secondsLeft <= 0) return h('p.timer.hurry', {}, `⏰ ${ctx.s('timeUp')}`);
  const display = h(`p.timer${game.secondsLeft <= 10 ? '.hurry' : ''}`, {}, `⏱ ${game.secondsLeft}`);
  if (game.timer) return display;
  // Not running: either not started yet, or paused because the screen was left mid-turn.
  if (game.secondsLeft === TURN_SECONDS) return h('button.big.secondary', { type: 'button', onClick: startTimer }, '⏱ ', ctx.s('startTimer'));
  return h('div.timer-row', {}, display, h('button.big.secondary', { type: 'button', onClick: startTimer }, '▶ ', ctx.s('resumeTimer')));
}

function scoreboard(ctx) {
  const rows = [...game.players].sort((a, b) => (game.scores[b.id] ?? 0) - (game.scores[a.id] ?? 0));
  return h('section.scoreboard', {}, h('h3', {}, ctx.s('scores')),
    h('ol', {}, rows.map((p) => h('li', {}, h('span', {}, p.name), h('strong', {}, String(game.scores[p.id] ?? 0))))));
}

function endView(ctx, paint) {
  const best = Math.max(0, ...game.players.map((p) => game.scores[p.id] ?? 0));
  const winners = game.players.filter((p) => (game.scores[p.id] ?? 0) === best);
  setTimeout(celebrate, 50);
  return [
    h('section.summary', {},
      h('h1', {}, '🏆 ', winners.length > 1 ? ctx.s('tie') : `${ctx.s('winner')}: ${winners[0]?.name ?? ''}`),
      scoreboard(ctx),
      h('div.form-actions', {},
        h('button.big.primary', { type: 'button', onClick: () => { game = newGame(); paint(); } }, '🔁 ', ctx.s('playAgain')),
        h('a.big.secondary', { href: '#/', onClick: () => { game = null; } }, ctx.s('home')))),
  ];
}
