// "Which tool?": read a situation, pick the tool that helps most.
import { h, mount } from '../dom.js';
import { t } from '../../core/i18n.js';
import { createRng } from '../../core/rng.js';
import { eligibleModels, chooseRound, buildQuestion, starsFor } from '../../core/quiz.js';
import { setAnswer } from '../../core/profile.js';
import { currentProfile, updateProfile } from '../store.js';
import { backLink, celebrate, starsRow } from '../components.js';
import { speakButton } from '../speech.js';
import { toolCard } from './toolbox.js';

const ROUND_SIZE = 5;

function startRound(ctx, focusId) {
  const profile = currentProfile();
  const pool = eligibleModels(ctx.models, profile.level);
  const rng = createRng(Date.now() ^ Math.floor(Math.random() * 1e9));
  const focus = ctx.byId[focusId];
  const targets = focus
    ? [focus, ...chooseRound(pool.filter((m) => m.id !== focus.id), profile.progress, 2, rng)]
    : chooseRound(pool, profile.progress, ROUND_SIZE, rng);
  // A practised tool may sit above the player's level, so it joins the answer pool.
  const answerPool = focus && !pool.includes(focus) ? [...pool, focus] : pool;
  return {
    rng,
    questions: targets.map((m) => buildQuestion(m, answerPool, rng)),
    index: 0,
    correct: 0,
    phase: 'intro',
    chosen: null,
    starsBefore: Object.fromEntries(targets.map((m) => [m.id, starsFor(profile.progress, m.id)])),
  };
}

export function quizScreen(ctx, [focusId]) {
  const root = h('div.quiz');
  const session = startRound(ctx, focusId);
  const paint = () => mount(root, ...view(ctx, session, paint, focusId));
  paint();
  return root;
}

function view(ctx, session, paint, focusId) {
  const profile = currentProfile();
  if (session.index >= session.questions.length) return summary(ctx, session, focusId);
  const q = session.questions[session.index];
  const model = ctx.byId[q.modelId];
  const counter = h('p.counter', {}, `${ctx.s('question')} ${session.index + 1}/${session.questions.length}`);
  const isNew = session.phase === 'intro' && !profile.progress[model.id];
  if (session.phase === 'intro' && !isNew) session.phase = 'ask';

  if (isNew) {
    return [backLink('#/', ctx), counter,
      h('p.new-badge', {}, '✨ ', ctx.s('newTool')),
      toolCard(model, ctx),
      h('button.big.primary', { type: 'button', onClick: () => { session.phase = 'ask'; paint(); } }, ctx.s('gotIt'))];
  }
  return [backLink('#/', ctx), counter, questionView(ctx, session, q, model, paint)];
}

function questionView(ctx, session, q, model, paint) {
  const scenario = model.scenarios[q.scenarioIndex];
  const text = t(scenario.text, ctx.lang);
  const answered = session.phase === 'answered';

  const choose = (id) => {
    if (answered) return;
    const isCorrect = id === model.id;
    session.chosen = id;
    session.phase = 'answered';
    if (isCorrect) session.correct += 1;
    updateProfile(currentProfile().id, (p) => setAnswer(p, model.id, isCorrect, Date.now()));
    if (isCorrect) celebrate();
    paint();
  };

  const options = q.options.map((id) => {
    const option = ctx.byId[id];
    let state = '';
    if (answered && id === model.id) state = '.right';
    else if (answered && id === session.chosen) state = '.wrong';
    return h(`button.option${state}`, { type: 'button', disabled: answered && !state, onClick: () => choose(id) },
      h('span.option-emoji', {}, option.emoji),
      h('span.option-text', {}, h('strong', {}, t(option.name, ctx.lang)), h('span', {}, t(option.hook, ctx.lang))));
  });

  return h('div.question', {},
    h('section.scenario', {},
      h('div.block-head', {}, h('h2', {}, '🤔'), speakButton(text, ctx.lang, ctx.s('readAloud'))),
      h('p.scenario-text', {}, text)),
    h('h3', {}, ctx.s('whichTool')),
    h('div.options', {}, options),
    answered && feedback(ctx, session, model, scenario, paint));
}

function feedback(ctx, session, model, scenario, paint) {
  const isRight = session.chosen === model.id;
  const why = t(scenario.why, ctx.lang);
  const last = session.index === session.questions.length - 1;
  return h(`section.feedback${isRight ? '.good' : '.bad'}`, { role: 'status' },
    h('h3', {}, isRight ? `🎉 ${ctx.s('right')}` : `💭 ${ctx.s('wrong')} ${model.emoji} ${t(model.name, ctx.lang)}`),
    h('div.block-head', {}, h('p', {}, why), speakButton(why, ctx.lang, ctx.s('readAloud'))),
    h('p.ask-line', {}, '❓ ', t(model.ask, ctx.lang)),
    h('div.feedback-actions', {},
      h('a.link', { href: `#/tool/${model.id}` }, `${model.emoji} ${t(model.name, ctx.lang)} →`),
      h('button.big.primary', {
        type: 'button',
        onClick: () => { session.index += 1; session.phase = 'intro'; session.chosen = null; paint(); },
      }, last ? ctx.s('finish') : ctx.s('next'))));
}

function summary(ctx, session, focusId) {
  const profile = currentProfile();
  const total = session.questions.length;
  return [
    h('section.summary', {},
      h('h1', {}, session.correct === total ? '🏆' : '⭐', ' ', ctx.s('roundDone')),
      h('p.big-number', {}, `${session.correct}/${total} ${ctx.s('correctOf')}`),
      h('ul.summary-list', {}, session.questions.map((q) => {
        const m = ctx.byId[q.modelId];
        return h('li', {},
          h('a', { href: `#/tool/${m.id}` }, `${m.emoji} ${t(m.name, ctx.lang)}`),
          starsRow(starsFor(profile.progress, m.id)));
      })),
      h('div.form-actions', {},
        h('a.big.primary', { href: focusId ? `#/quiz/${focusId}` : '#/quiz', onClick: () => setTimeout(ctx.refresh, 0) }, '🔁 ', ctx.s('playAgain')),
        h('a.big.secondary', { href: '#/' }, ctx.s('home')))),
  ];
}
