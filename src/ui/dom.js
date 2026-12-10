// Tiny DOM helper. Text always goes in as text nodes, never as HTML,
// so a player's name can never inject markup.

/**
 * @param {string} tag  e.g. 'button.big.primary'
 * @param {object} [props] attributes, `on*` handlers, `style` object, `class`
 * @param {...(Node|string|number|null|false|Array)} children
 */
export function h(tag, props = {}, ...children) {
  const [name, ...classes] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (classes.length) el.className = classes.join(' ');
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'style' && typeof value === 'object') setStyle(el, value);
    else if (key === 'class') el.className = [el.className, value].filter(Boolean).join(' ');
    else el.setAttribute(key, value === true ? '' : String(value));
  }
  appendAll(el, children);
  return el;
}

// CSS custom properties (--cat) only work through setProperty, not plain assignment.
function setStyle(el, styles) {
  for (const [prop, val] of Object.entries(styles)) {
    if (val === undefined || val === null) continue;
    if (prop.startsWith('--')) el.style.setProperty(prop, String(val));
    else el.style[prop] = val;
  }
}

function appendAll(el, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

export function mount(root, ...children) {
  root.replaceChildren();
  appendAll(root, children);
}
