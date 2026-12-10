// The toolbox: every thinking tool as a card, and one tool in detail.
import { h } from '../dom.js';
import { t } from '../../core/i18n.js';
import { eligibleModels, starsFor } from '../../core/quiz.js';
import { completeMission } from '../../core/profile.js';
import { isMissionDoneThisWeek } from '../../core/missions.js';
import { currentProfile, updateProfile } from '../store.js';
import { toolTile, section, backLink, starsRow, celebrate, toast } from '../components.js';
import { speakButton } from '../speech.js';

export function toolboxScreen(ctx, [categoryId = 'all']) {
  const profile = currentProfile();
  const visible = eligibleModels(ctx.models, profile.level);
  const shown = categoryId === 'all' ? visible : visible.filter((m) => m.category === categoryId);
  const chips = [{ id: 'all', emoji: '✨', name: { en: ctx.s('all'), pl: ctx.s('all') } }, ...ctx.categories]
    .filter((c) => c.id === 'all' || visible.some((m) => m.category === c.id));

  return h('div.toolbox', {},
    backLink('#/', ctx),
    h('h1', {}, '🧰 ', ctx.s('modeToolbox')),
    h('nav.chips', {}, chips.map((c) => h(`a.chip${c.id === categoryId ? '.on' : ''}`, {
      href: `#/toolbox/${c.id}`, style: { '--cat': c.color ?? '#334155' },
    }, `${c.emoji} ${t(c.name, ctx.lang)}`))),
    shown.length
      ? h('div.tiles', {}, shown.map((m) => toolTile(m, ctx, { href: `#/tool/${m.id}` })))
      : h('p', {}, ctx.s('noTools')));
}

export function missionBlock(model, ctx) {
  const profile = currentProfile();
  const text = t(model.mission, ctx.lang);
  const doneLine = () => h('p.mission-done', {}, '✅ ', ctx.s('missionDoneWeek'));
  const button = profile && !isMissionDoneThisWeek(profile.missions, model.id, new Date())
    ? h('button.big.primary', {
      type: 'button',
      onClick: (e) => {
        const fresh = currentProfile();
        if (!fresh || isMissionDoneThisWeek(fresh.missions, model.id, new Date())) return;
        updateProfile(fresh.id, (p) => completeMission(p, model.id, Date.now()));
        e.currentTarget.replaceWith(doneLine());
        celebrate();
        toast(ctx.s('missionSaved'));
      },
    }, '✅ ', ctx.s('weDidIt'))
    : profile && doneLine();
  return h('section.block.mission', {},
    h('div.block-head', {}, h('h3', {}, '🚀 ', ctx.s('mission')), speakButton(text, ctx.lang, ctx.s('readAloud'))),
    h('p', {}, text),
    button);
}

/** The full card for one tool: the explanation children read or hear. */
export function toolCard(model, ctx) {
  const category = ctx.categoryById[model.category];
  const name = t(model.name, ctx.lang);
  const hook = t(model.hook, ctx.lang);
  return h('article.tool-card', { style: { '--cat': category?.color ?? '#888' } },
    h('div.tool-head', {},
      h('span.tool-emoji', {}, model.emoji),
      h('div', {},
        h('p.tool-cat', {}, `${category?.emoji ?? ''} ${t(category?.name, ctx.lang)} · ${ctx.s('levelShort')} ${model.level}`),
        h('h1.tool-name', {}, name),
        h('p.tool-hook', {}, hook)),
      speakButton(() => [name, hook, t(model.explain, ctx.lang), t(model.example, ctx.lang)].join('. '), ctx.lang, ctx.s('readAloud'))),
    section(`💡 ${ctx.s('whatItIs')}`, t(model.explain, ctx.lang), ctx),
    section(`📖 ${ctx.s('story')}`, t(model.example, ctx.lang), ctx),
    section(`❓ ${ctx.s('askYourself')}`, t(model.ask, ctx.lang), ctx, '.ask'));
}

export function toolScreen(ctx, [id]) {
  const model = ctx.byId[id];
  if (!model) return h('div', {}, backLink('#/toolbox', ctx), h('p', {}, ctx.s('noTools')));
  const profile = currentProfile();
  return h('div.tool-page', {},
    backLink(profile ? '#/toolbox' : '#/', ctx),
    toolCard(model, ctx),
    profile && h('p.tool-stars', {}, starsRow(starsFor(profile.progress, model.id))),
    missionBlock(model, ctx),
    profile && h('a.big.secondary', { href: `#/quiz/${model.id}` }, '🎯 ', ctx.s('practise')));
}
