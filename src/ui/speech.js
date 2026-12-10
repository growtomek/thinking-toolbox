// Read aloud with the browser's built-in voices. Silent no-op where unsupported.
import { h } from './dom.js';

const VOICE_LANG = { pl: 'pl-PL', en: 'en-GB' };

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function speak(text, lang) {
  if (!canSpeak() || !text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = VOICE_LANG[lang] ?? 'en-GB';
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(utterance.lang.slice(0, 2)));
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}

/** A round 🔊 button that reads the given text(s). */
export function speakButton(getText, lang, label) {
  if (!canSpeak()) return null;
  return h('button.speak', {
    type: 'button',
    'aria-label': label,
    title: label,
    onClick: (e) => {
      e.stopPropagation();
      speak(typeof getText === 'function' ? getText() : getText, lang);
    },
  }, '🔊');
}
