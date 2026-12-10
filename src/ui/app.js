// Entry point: builds the context every screen gets and routes by URL hash.
import { allModels, categories, situations } from '../../content/index.js';
import { t } from '../core/i18n.js';
import strings from './strings.js';
import { mount, h } from './dom.js';
import { getState, currentProfile, subscribe } from './store.js';
import { stopSpeaking } from './speech.js';
import { topBar } from './components.js';
import { homeScreen } from './screens/home.js';
import { playerFormScreen } from './screens/player-form.js';
import { toolboxScreen, toolScreen } from './screens/toolbox.js';
import { quizScreen } from './screens/quiz.js';
import { partyScreen } from './screens/party.js';
import { missionsScreen } from './screens/missions.js';

const byId = Object.fromEntries(allModels.map((m) => [m.id, m]));
const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));
const situationById = Object.fromEntries(situations.map((s) => [s.id, s]));

const ROUTES = {
  '': { screen: homeScreen },
  new: { screen: playerFormScreen },
  toolbox: { screen: toolboxScreen, needsPlayer: true },
  tool: { screen: toolScreen },
  quiz: { screen: quizScreen, needsPlayer: true },
  party: { screen: partyScreen },
  missions: { screen: missionsScreen, needsPlayer: true },
};

function parseHash() {
  const [name = '', ...params] = window.location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  return { name, params };
}

function context() {
  const lang = getState().lang;
  return {
    lang,
    s: (key) => t(strings[key], lang),
    models: allModels,
    byId,
    categories,
    categoryById,
    situations,
    situationById,
    go: (path) => { window.location.hash = path; },
    refresh: render,
  };
}

function render() {
  stopSpeaking();
  const { name, params } = parseHash();
  const route = ROUTES[name] ?? ROUTES[''];
  if (route.needsPlayer && !currentProfile()) {
    window.location.hash = '#/';
    return;
  }
  const ctx = context();
  document.documentElement.lang = ctx.lang;
  document.title = ctx.s('appName');
  const root = document.getElementById('app');
  mount(root,
    topBar(ctx),
    h('main', {}, route.screen(ctx, params)),
    h('footer', {}, h('a', { href: 'https://fs.blog/mental-models/', target: '_blank', rel: 'noopener' }, ctx.s('source'))));
  window.scrollTo(0, 0);
}

// Screens repaint themselves, so keep the points in the top bar fresh on every save.
subscribe(() => {
  const header = document.querySelector('header.topbar');
  if (header) header.replaceWith(topBar(context()));
});

window.addEventListener('hashchange', render);
render();
