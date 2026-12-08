/* Small helpers used by the generated template (components/View.jsx). */

/* text value: null / undefined / false render as nothing, like the original template */
export function s(x) {
  return x === null || x === undefined || x === false ? '' : x;
}

const cache = new Map();

/* "a: 1; --b: 2" -> { a: '1', '--b': '2' } (custom properties keep their names) */
export function css(str) {
  if (!str) return undefined;
  const hit = cache.get(str);
  if (hit) return hit;
  const out = {};
  let depth = 0, start = 0;
  const parts = [];
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ';' && depth === 0) { parts.push(str.slice(start, i)); start = i + 1; }
  }
  parts.push(str.slice(start));
  for (const part of parts) {
    const k = part.indexOf(':');
    if (k < 0) continue;
    const name = part.slice(0, k).trim();
    const val = part.slice(k + 1).trim();
    if (!name || val === '') continue;
    const key = name.startsWith('--') ? name : name.replace(/-([a-z])/g, (m, ch) => ch.toUpperCase());
    out[key] = val;
  }
  if (cache.size > 2000) cache.clear();
  cache.set(str, out);
  return out;
}
