// Home: pick a player, then pick a game.
import { h } from '../dom.js';
import { getState, update, currentProfile } from '../store.js';
import { rankFor, profileStats } from '../../core/profile.js';
import { eligibleModels } from '../../core/quiz.js';
import { t } from '../../core/i18n.js';

function playerCard(profile, ctx) {
  const rank = rankFor(profile.xp);
  return h('button.player-card', {
    type: 'button',
    onClick: () => { update((s) => ({ ...s, currentId: profile.id })); ctx.refresh(); },
  },
  h('span.big-avatar', {}, profile.avatar),
  h('span.player-name', {}, profile.name),
  h('span.player-rank', {}, `${rank.emoji} ${t(rank.name, ctx.lang)} · ${profile.xp} ${ctx.s('xp')}`));
}

function pickPlayer(ctx) {
  const { profiles } = getState();
  return h('div.home', {},
    h('section.hero', {}, h('h1', {}, '🧰 ', ctx.s('appName')), h('p', {}, ctx.s('tagline'))),
    h('h2', {}, ctx.s('whoPlays')),
    h('div.players', {},
      profiles.map((p) => playerCard(p, ctx)),
      h('a.player-card.add', { href: '#/new' }, h('span.big-avatar', {}, '➕'), h('span.player-name', {}, ctx.s('addPlayer')))),
    h('div.modes.single', {}, modeButton('#/party', '🎲', ctx.s('modeParty'), ctx.s('modeTalkSub'), 'party')));
}

function modeButton(href, emoji, title, sub, kind) {
  return h(`a.mode.${kind}`, { href }, h('span.mode-emoji', {}, emoji), h('span.mode-title', {}, title), h('span.mode-sub', {}, sub));
}

function playerHome(profile, ctx) {
  const rank = rankFor(profile.xp);
  const stats = profileStats(profile, eligibleModels(ctx.models, profile.level));
  return h('div.home', {},
    h('section.welcome', {},
      h('span.big-avatar', {}, profile.avatar),
      h('div', {},
        h('h1', {}, `${ctx.s('hi')}, ${profile.name}!`),
        h('p.rank', {}, `${rank.emoji} ${t(rank.name, ctx.lang)} · ${profile.xp} ${ctx.s('xp')}`),
        rank.next && h('div.progress', { role: 'progressbar', 'aria-valuemin': rank.xp, 'aria-valuemax': rank.next.xp, 'aria-valuenow': profile.xp },
          h('div.progress-fill', { style: { width: `${Math.round(((profile.xp - rank.xp) / (rank.next.xp - rank.xp)) * 100)}%` } })),
        rank.next && h('p.small', {}, `${ctx.s('nextRank')} ${rank.next.xp}: ${rank.next.emoji} ${t(rank.next.name, ctx.lang)}`))),
    h('div.stats', {},
      stat('🏆', `${stats.mastered}/${stats.total}`, ctx.s('mastered')),
      stat('📚', stats.learning, ctx.s('learning')),
      stat('🚀', stats.missions, ctx.s('missionsDone'))),
    h('div.modes', {},
      modeButton('#/quiz', '🎯', ctx.s('modeQuiz'), ctx.s('modeQuizSub'), 'quiz'),
      modeButton('#/toolbox', '🧰', ctx.s('modeToolbox'), ctx.s('modeToolboxSub'), 'toolbox'),
      modeButton('#/party', '🎲', ctx.s('modeParty'), ctx.s('modeTalkSub'), 'party'),
      modeButton('#/missions', '🚀', ctx.s('modeMissions'), ctx.s('modeMissionsSub'), 'missions')),
    h('div.home-actions', {},
      h('button.link', { type: 'button', onClick: () => { update((s) => ({ ...s, currentId: null })); ctx.refresh(); } }, '↩ ', ctx.s('switchPlayer')),
      h('button.link.danger', {
        type: 'button',
        onClick: () => {
          if (!window.confirm(ctx.s('confirmDelete'))) return;
          update((s) => ({ ...s, currentId: null, profiles: s.profiles.filter((p) => p.id !== profile.id) }));
          ctx.refresh();
        },
      }, ctx.s('deletePlayer'))));
}

function stat(emoji, value, label) {
  return h('div.stat', {}, h('span.stat-emoji', {}, emoji), h('span.stat-value', {}, String(value)), h('span.stat-label', {}, label));
}

export function homeScreen(ctx) {
  const profile = currentProfile();
  return profile ? playerHome(profile, ctx) : pickPlayer(ctx);
}
