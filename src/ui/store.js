// App state kept in this browser's localStorage. One family per device.
import { parseSavedState } from '../core/state.js';

const KEY = 'thinking-toolbox:v1';
const listeners = new Set();

function readStorage() {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null; // private mode or storage blocked: play without saving
  }
}

let state = { ...parseSavedState(readStorage()), currentId: null };
try {
  state.currentId = window.sessionStorage.getItem(`${KEY}:current`);
} catch {
  // ignore: the player picks again
}

export const getState = () => state;

export function currentProfile() {
  return state.profiles.find((p) => p.id === state.currentId) ?? null;
}

/** Replace state through a pure function, save it, and notify the screen. */
export function update(change) {
  state = change(state);
  try {
    const { currentId, ...saved } = state;
    window.localStorage.setItem(KEY, JSON.stringify(saved));
    if (currentId) window.sessionStorage.setItem(`${KEY}:current`, currentId);
    else window.sessionStorage.removeItem(`${KEY}:current`);
  } catch {
    // storage full or blocked: keep playing in memory
  }
  listeners.forEach((fn) => fn(state));
}

export function updateProfile(id, change) {
  update((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === id ? change(p) : p)) }));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
