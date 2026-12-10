// Shared pieces used by several screens.
import { h } from './dom.js';
import { t } from '../core/i18n.js';
import { MAX_STARS, starsFor } from '../core/quiz.js';
import { rankFor } from '../core/profile.js';
import { speakButton } from './speech.js';
import { getState, update, currentProfile } from './store.js';

export function starsRow(count) {
  return h('span.stars', { 'aria-label': `${count}/${MAX_STARS}` },
    Array.from({ length: MAX_STARS }, (_, i) => h(i < count ? 'span.star.on' : 'span.star', {}, '★')));
}

export function topBar(ctx) {
  const profile = currentProfile();
  const rank = profile ? rankFor(profile.xp) : null;
  return h('header.topbar', {},
    h('a.brand', { href: '#/' }, '🧰 ', ctx.s('appName')),
    h('div.topbar-right', {},
      profile && h('a.player-chip', { href: '#/', title: ctx.s('switchPlayer') },
        h('span.avatar', {}, profile.avatar), h('span', {}, profile.name),
        h('span.chip-xp', {}, `${rank.emoji} ${profile.xp}`)),
      h('div.lang', { role: 'group', 'aria-label': 'Language' },
        ['pl', 'en'].map((lang) => h(ctx.lang === lang ? 'button.on' : 'button', {
          type: 'button',
          'aria-pressed': String(ctx.lang === lang),
          onClick: () => { update((s) => ({ ...s, lang })); ctx.refresh(); },
        }, lang.toUpperCase())))));
}

export function backLink(href, ctx) {
  return h('a.back', { href }, '← ', ctx.s('back'));
}

/** Small clickable tool tile: emoji, name, stars. */
export function toolTile(model, ctx, { href, onClick } = {}) {
  const profile = currentProfile();
  const stars = profile ? starsFor(profile.progress, model.id) : 0;
  const category = ctx.categoryById[model.category];
  const tag = href ? 'a' : 'button';
  return h(`${tag}.tile${stars >= MAX_STARS ? '.gold' : ''}`, {
    href, type: href ? undefined : 'button', onClick,
    style: { '--cat': category?.color ?? '#888' },
  },
  h('span.tile-emoji', {}, model.emoji),
  h('span.tile-name', {}, t(model.name, ctx.lang)),
  profile && starsRow(stars));
}

/** A labelled block of text with a read-aloud button. */
export function section(label, text, ctx, extraClass = '') {
  return h(`section.block${extraClass}`, {},
    h('div.block-head', {}, h('h3', {}, label), speakButton(text, ctx.lang, ctx.s('readAloud'))),
    h('p', {}, text));
}

const BURST = ['⭐', '🌟', '✨', '🎉', '💡'];

/** A short burst of stars. Skipped for people who turn motion off. */
export function celebrate() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const layer = h('div.burst', { 'aria-hidden': 'true' });
  for (let i = 0; i < 24; i += 1) {
    layer.append(h('span', {
      style: {
        left: `${50 + (Math.random() - 0.5) * 30}%`,
        '--dx': `${(Math.random() - 0.5) * 600}px`,
        '--dy': `${-150 - Math.random() * 350}px`,
        animationDelay: `${Math.random() * 120}ms`,
      },
    }, BURST[i % BURST.length]));
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 1600);
}

export function toast(message) {
  const el = h('div.toast', { role: 'status' }, message);
  document.body.append(el);
  setTimeout(() => el.remove(), 2400);
}

export const stateLang = () => getState().lang;
