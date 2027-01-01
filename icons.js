// Sealed product icons by Every Last Pack, everylastpack.com.
// Puts a set code on an icon. No other code is needed, and it runs in a browser or on a server.
// CC0: use it for anything, no credit needed.
//
//   import { drawIcon } from './icons.js';
//   const set = await (await fetch('icons.json')).json();
//   element.innerHTML = drawIcon(set, 'pack-draft', 'ELP');

const wide = (ch) => (/[MW]/.test(ch) ? 0.88 : /I/.test(ch) ? 0.42 : 0.67);
const safe = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** The entry for an id, or the "other" icon when there is none. */
const find = (set, id) => set.icons.find((i) => i.id === id) ?? set.icons.find((i) => i.id === 'other');

/** What goes inside the <svg>, as text, for when you make that tag yourself. */
export function drawInside(set, id, code = '') {
  const icon = find(set, id), letters = [...String(code).toUpperCase()].slice(0, 6), { x, y, width, color } = icon.label;
  if (!letters.length) return icon.svg;
  const size = Math.min(19, width / letters.reduce((n, ch) => n + wide(ch), 0));
  return `${icon.svg}<text x="${x}" y="${+(y + size * 0.35).toFixed(2)}" text-anchor="middle" font-family="Rubik, system-ui, sans-serif" font-size="${size.toFixed(1)}" font-weight="700" fill="${color}">${safe(letters.join(''))}</text>`;
}

/** The SVG for one icon, as text. `code` can be up to 6 letters or numbers, or left out. */
export function drawIcon(set, id, code = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${set.viewBox}" role="img" aria-label="${safe(find(set, id).name)}">${drawInside(set, id, code)}</svg>`;
}

/** The id of the icon that fits a Magic product, from its name and its MTGJSON category and subtype. */
export function iconForMtgjson(set, { category, subtype, name = '' }) {
  return set.mtgjson.find((r) => (!r.category || r.category.includes(category)) && (!r.subtype || r.subtype.includes(subtype))
    && (!r.name || new RegExp(r.name, 'i').test(name)) && (!r.notName || !new RegExp(r.notName, 'i').test(name))).icon;
}
