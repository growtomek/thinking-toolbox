// Missions: use a tool in real life, then tick it off.
import { h } from '../dom.js';
import { t } from '../../core/i18n.js';
import { missionOfTheWeek, missionsThisWeek } from '../../core/missions.js';
import { currentProfile } from '../store.js';
import { backLink, toolTile } from '../components.js';
import { missionBlock } from './toolbox.js';

const HISTORY_LIMIT = 30;

export function missionsScreen(ctx) {
  const profile = currentProfile();
  const now = new Date();
  const weekly = missionOfTheWeek(ctx.models, profile.level, now);
  const thisWeek = missionsThisWeek(profile.missions, now);
  const history = [...profile.missions].reverse().slice(0, HISTORY_LIMIT);
  const dateFormat = new Intl.DateTimeFormat(ctx.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'short' });

  return h('div.missions', {},
    backLink('#/', ctx),
    h('h1', {}, '🚀 ', ctx.s('modeMissions')),
    weekly && h('section.weekly', {},
      h('h2', {}, ctx.s('missionOfWeek')),
      toolTile(weekly, ctx, { href: `#/tool/${weekly.id}` }),
      missionBlock(weekly, ctx),
      h('p.small', {}, ctx.s('missionHint'))),
    h('p.small', {}, `${ctx.s('doneThisWeek')}: ${thisWeek.length}. ${ctx.s('otherMissions')}`),
    h('h2', {}, ctx.s('history')),
    history.length
      ? h('ul.history', {}, history.map((m) => {
        const model = ctx.byId[m.modelId];
        return model && h('li', {}, h('span.date', {}, dateFormat.format(new Date(m.at))), ' ',
          h('a', { href: `#/tool/${model.id}` }, `${model.emoji} ${t(model.name, ctx.lang)}`));
      }))
      : h('p', {}, ctx.s('noneYet')));
}
