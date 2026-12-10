// New player: name, animal, difficulty.
import { h } from '../dom.js';
import { update } from '../store.js';
import { createProfile } from '../../core/profile.js';
import { backLink } from '../components.js';

const AVATARS = ['🦊', '🐼', '🦁', '🐸', '🦄', '🐙', '🐯', '🐨', '🦉', '🐬', '🐢', '🐝', '🦖', '🐱', '🐶', '🦋'];

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `p${Date.now()}${Math.random().toString(16).slice(2)}`);

export function playerFormScreen(ctx) {
  let avatar = AVATARS[0];
  let level = 1;

  const nameInput = h('input.text', { id: 'player-name', maxlength: 24, autocomplete: 'off', required: true });
  const avatarButtons = AVATARS.map((a) => h(`button.avatar-pick${a === avatar ? '.on' : ''}`, {
    type: 'button',
    'aria-label': a,
    onClick: (e) => {
      avatar = a;
      avatarButtons.forEach((b) => b.classList.toggle('on', b === e.currentTarget));
    },
  }, a));
  const levelButtons = [1, 2, 3].map((n) => h(`button.level-pick${n === level ? '.on' : ''}`, {
    type: 'button',
    onClick: (e) => {
      level = n;
      levelButtons.forEach((b) => b.classList.toggle('on', b === e.currentTarget));
    },
  }, ctx.s(`level${n}`)));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!nameInput.value.trim()) {
      nameInput.focus();
      return;
    }
    const profile = createProfile({ name: nameInput.value, avatar, level }, newId);
    update((s) => ({ ...s, profiles: [...s.profiles, profile], currentId: profile.id }));
    ctx.go('#/');
  };

  setTimeout(() => nameInput.focus(), 0);
  return h('form.panel.player-form', { onSubmit },
    backLink('#/', ctx),
    h('h1', {}, ctx.s('newPlayer')),
    h('label', { for: 'player-name' }, ctx.s('name')),
    nameInput,
    h('h3', {}, ctx.s('pickAvatar')),
    h('div.avatar-grid', {}, avatarButtons),
    h('h3', {}, ctx.s('pickLevel')),
    h('div.level-list', {}, levelButtons),
    h('div.form-actions', {}, h('button.big.primary', { type: 'submit' }, ctx.s('save'))));
}
