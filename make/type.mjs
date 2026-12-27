// Sets text as outlines, so the pictures look the same on every computer.
// GitHub shows a README's SVGs as images, and an image can't load a font.
import fs from 'node:fs';
import opentype from 'opentype.js';

const file = (name) => {
  const b = fs.readFileSync(new URL(`fonts/${name}.ttf`, import.meta.url));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const fonts = { d: file('mona-display'), l: file('mona-label'), m: file('jetbrains-mono-500') };
const TRACK = { d: -0.035, l: -0.005, m: 0 };
const r = Math.round;

const outline = (glyph, upm) =>
  glyph
    .getPath(0, 0, upm)
    .commands.map((c) =>
      c.type === 'Z' ? 'Z' : c.type + [c.x1, c.y1, c.x2, c.y2, c.x, c.y].filter((v) => v !== undefined).map(r).join(' '),
    )
    .join('');

function place(str, f, track = TRACK[f]) {
  const font = fonts[f];
  const glyphs = font.stringToGlyphs(str);
  let x = 0;
  const at = glyphs.map((g, i) => {
    const here = x;
    x += g.advanceWidth + track * font.unitsPerEm;
    if (f !== 'm' && glyphs[i + 1]) x += font.getKerningValue(g, glyphs[i + 1]);
    return { g, x: here };
  });
  return { at, width: x - track * font.unitsPerEm, upm: font.unitsPerEm };
}

export const width = (str, f, s, track) => {
  const p = place(str, f, track);
  return (p.width * s) / p.upm;
};

/** Breaks a string into lines no wider than max. */
export function wrap(str, f, s, max) {
  const lines = [''];
  for (const word of str.split(' ')) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (lines.at(-1) && width(next, f, s) > max) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
}

/** One picture's text. Each letter shape is stored once and reused. */
export function pen() {
  const defs = new Map();
  const write = (str, { f = 'l', s = 20, x = 0, y = 0, fill = '#000', end = false, track } = {}) => {
    const p = place(str, f, track);
    const k = s / p.upm;
    const x0 = end ? x - p.width * k : x;
    const uses = p.at
      .map(({ g, x }) => {
        const d = outline(g, p.upm);
        if (!d) return '';
        const id = f + g.index.toString(36);
        defs.set(id, d);
        return `<use href="#${id}" x="${r(x)}"/>`;
      })
      .join('');
    return `<g fill="${fill}" transform="translate(${+x0.toFixed(1)} ${+y.toFixed(1)}) scale(${+k.toFixed(5)})">${uses}</g>`;
  };
  return {
    write,
    lines: (list, o) => list.map((t, i) => write(t, { ...o, y: o.y + i * o.lead })).join(''),
    defs: () => [...defs].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join(''),
  };
}
