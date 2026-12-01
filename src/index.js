/*! bayt | Copyright 2026 جمال أيمن (Gamal Ayman) | SPDX-License-Identifier: Apache-2.0 */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const SEP = /\s*(?:\*{3}|…|\.{3}|\||\t)\s*/;

// Split text into [sadr, ajz] pairs. If any line has a separator (*** | ... … or tab),
// each line is one bayt. Otherwise consecutive non-empty lines are paired.
export const parse = (text) => {
  const lines = String(text).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.some((l) => SEP.test(l))) return lines.map((l) => l.split(SEP).slice(0, 2));
  const out = [];
  for (let i = 0; i < lines.length; i += 2) out.push([lines[i], lines[i + 1] || '']);
  return out;
};

export const css =
  '.bayt-poem{container-type:inline-size;max-width:44rem;margin:1.5rem auto;font-family:"Amiri","Noto Naskh Arabic","Traditional Arabic",serif;font-size:1.35rem;line-height:2.4;counter-reset:b var(--bayt-start,0);color:inherit}' +
  '.bayt-title{text-align:center;font-size:1.2em;margin:0 0 .6em;font-weight:700}' +
  '.bayt{display:grid;grid-template-columns:1fr 1fr;column-gap:2.2rem;padding:.25rem 0;position:relative;counter-increment:b}' +
  '.bayt-numbered{padding-inline:2.6rem}' +
  '.bayt-numbered::before{content:counter(b,arabic-indic);position:absolute;inset-inline-start:0;top:.25rem;width:2rem;text-align:center;font-size:.6em;opacity:.55;font-family:system-ui,sans-serif}' +
  '.bayt-s,.bayt-a{overflow-wrap:break-word;font-kerning:normal;font-variant-ligatures:common-ligatures;padding-block:.1em}' +
  '.bayt-s{text-align:end}.bayt-a{text-align:start}' +
  '@container (max-width:34rem){.bayt{grid-template-columns:1fr;row-gap:0;padding-block:.6rem;border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent)}' +
  '.bayt-s,.bayt-a{text-align:start}.bayt-a{padding-inline-start:2.2rem}.bayt-numbered{padding-inline:2rem 0}.bayt-numbered::before{width:1.6rem}}';

export const bayt = (sadr, ajz, o = {}) =>
  '<div class="bayt' + (o.numbered ? ' bayt-numbered' : '') + '"><div class="bayt-s">' + esc(sadr) +
  '</div><div class="bayt-a">' + esc(ajz) + '</div></div>';

// qasida(input, { numbered = true, start = 1, title, className })
// input: text (see parse) or an array of [sadr, ajz]
export const qasida = (input, o = {}) => {
  const rows = Array.isArray(input) ? input : parse(input);
  const numbered = o.numbered !== false;
  return '<div class="bayt-poem' + (o.className ? ' ' + esc(o.className) : '') + '" dir="rtl" lang="ar"' +
    (o.start > 1 ? ' style="--bayt-start:' + (o.start - 1) + '"' : '') + '>' +
    (o.title ? '<div class="bayt-title">' + esc(o.title) + '</div>' : '') +
    rows.map((r) => bayt(r[0], r[1], { numbered })).join('') + '</div>';
};

// Add the stylesheet to the page once (browser only).
export const inject = () => {
  if (typeof document === 'undefined' || document.getElementById('bayt-css')) return;
  const s = document.createElement('style');
  s.id = 'bayt-css';
  s.textContent = css;
  document.head.appendChild(s);
};
