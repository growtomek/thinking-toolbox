// Every deck of thinking tools belongs to one category.
// To add a new framework family later: add a category here, add a file in
// content/models/, and register it in content/index.js.
export default [
  { id: 'general', emoji: '🧭', color: '#3b82f6', name: { en: 'Thinking basics', pl: 'Podstawy myślenia' } },
  { id: 'science', emoji: '🔬', color: '#10b981', name: { en: 'Physics, chemistry and biology', pl: 'Fizyka, chemia i biologia' } },
  { id: 'systems', emoji: '⚙️', color: '#8b5cf6', name: { en: 'Systems', pl: 'Systemy' } },
  { id: 'math', emoji: '🔢', color: '#f59e0b', name: { en: 'Maths', pl: 'Matematyka' } },
  { id: 'economics', emoji: '🪙', color: '#eab308', name: { en: 'Economics', pl: 'Ekonomia' } },
  { id: 'art', emoji: '🎨', color: '#ec4899', name: { en: 'Art and stories', pl: 'Sztuka i opowieści' } },
  { id: 'strategy', emoji: '♟️', color: '#64748b', name: { en: 'Strategy and conflict', pl: 'Strategia i konflikt' } },
  { id: 'human', emoji: '🧠', color: '#ef4444', name: { en: 'How people think', pl: 'Jak myślą ludzie' } },
];
