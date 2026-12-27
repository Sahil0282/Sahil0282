// Draws the banner, the skill tiles and the link buttons into ../art.
// Run: npm install && npm run build
import fs from 'node:fs';
import * as icons from 'simple-icons';
import { pen, width } from './type.mjs';
import { layers } from './skills.mjs';
import { save, svg, rect, themes } from './svg.mjs';

const path = (icon) => icons[`si${icon}`].path;

/* ---- The banner: a name, and the full stack lifting apart ---- */
function banner(theme) {
  const { ink, soft, edge } = themes[theme];
  const t = pen();
  const BH = 450, k = 0.93, PW = 1000, PH = 500, T = 9;
  const a = [0.344 * k, -0.14 * k, 0.272 * k, 0.21 * k]; // seen from above, no perspective
  const pt = (x, y, dy = 0) => `${(a[0] * x + a[2] * y).toFixed(1)} ${(a[1] * x + a[3] * y + dy).toFixed(1)}`;
  const row = (names, fill) =>
    names.map((n, i) => `<path transform="translate(${64 + i * 232} 330) scale(4.9)" fill="${fill}" d="${path(n)}"/>`).join('');
  // Below the top one, a plate shows only its left side and its front half.
  const plates = [
    { fill: '#f3f5f6', list: ['React', 'Tailwindcss', 'Vite', 'Flutter'], on: '#15181a', says: 'React, Tailwind, Flutter',
      more: rect(0, 0, PW, 62, '#15181a') + ['#ff8a3c', '#8cc9ea', '#3fa564'].map((c, i) => `<circle cx="${46 + i * 40}" cy="31" r="12" fill="${c}"/>`).join('') +
        rect(64, 112, 430, 44, '#15181a', 6) + rect(64, 180, 560, 18, '#aeb8bd', 6) + rect(64, 216, 480, 18, '#aeb8bd', 6) + rect(64, 256, 170, 46, '#ff8a3c', 8) + rect(690, 112, 246, 190, '#d5dcdf', 10) },
    { fill: '#8cc9ea', list: ['Nodedotjs', 'Express', 'Fastapi'], on: '#06283d', says: 'Node.js, Express, FastAPI', more: '' },
    { fill: '#ff8a3c', list: ['Googlegemini', 'Scikitlearn', 'Claudecode', 'Modelcontextprotocol'], on: '#2a1202', says: 'Gemini, RAG, scikit-learn', more: '' },
    { fill: '#3fa564', list: ['Mongodb', 'Mysql', 'Firebase'], on: '#04210f', says: 'MongoDB, MySQL, Firebase', more: '' },
  ];
  const X0 = 545, GAP = 68, y0 = 0.14 * k * PW + 12;
  const shut = plates.map((_, i) => (1.5 - i) * (GAP - 14));
  let stack = '', labels = '';
  for (let i = plates.length - 1; i >= 0; i--) {
    const p = plates[i], y = y0 + i * GAP;
    stack += `<g transform="translate(${X0} ${y.toFixed(1)})"><g class="p${i}">` +
      `<path d="M${pt(0, 0)}L${pt(0, PH)}L${pt(PW, PH)}L${pt(PW, PH, T)}L${pt(0, PH, T)}L${pt(0, 0, T)}Z" fill="${edge}"/>` +
      `<g transform="matrix(${a.map((v) => v.toFixed(4)).join(' ')} 0 0)"><g clip-path="url(#pl)">${rect(0, 0, PW, PH, p.fill)}${p.more}${row(p.list, p.on)}` +
      (i ? rect(0, 0, PW, PH, 'url(#sh)') : '') + '</g></g></g></g>';
    const lx = X0 + 460;
    labels += t.write(layers[i].name, { f: 'd', s: 23, x: lx, y: y - 4, fill: ink }) +
      t.write(p.says, { s: Math.min(16.5, (16.5 * (1198 - lx)) / width(p.says, 'l', 16.5)), x: lx, y: y + 19, fill: soft });
  }
  const css = plates.map((_, i) =>
    `.p${i}{animation:p${i} 18s infinite cubic-bezier(.16,1,.3,1)}@keyframes p${i}{0%,2%{transform:translateY(${shut[i]}px)}11%,94%{transform:none}100%{transform:translateY(${shut[i]}px)}}`).join('') +
    '.q{animation:q 18s infinite}@keyframes q{0%,4%{opacity:0}9%,93%{opacity:1}96%,100%{opacity:0}}';
  const defs = `<clipPath id="pl"><rect width="${PW}" height="${PH}" rx="14"/></clipPath><linearGradient id="sh" x1="0" y1="1" x2=".3" y2="0"><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>`;
  const body =
    t.lines(['Sahil', 'Dhawane'], { f: 'd', s: 108, x: 0, y: 150, lead: 102, fill: ink, track: -0.05 }) +
    t.lines(['Full-stack developer, from the', 'database to the last pixel.'], { s: 29, x: 4, y: 320, lead: 39, fill: soft }) +
    stack + `<g class="q">${labels}</g>`;
  save(`banner-${theme}`, svg(1200, BH, 'Sahil Dhawane, full-stack developer. Beside the name, the stack lifts apart into its layers: interface, server, AI and data.', css, defs + t.defs(), body));
}
banner('light');
banner('dark');

/* ---- SEMICON: 750 simulation runs, and the 12 the agent keeps ----
   The figures are the JK flip-flop result in the team's paper: 750 runs to 12
   tests, 12 of 12 states covered. Which squares stay lit is only a drawing. */
function semicon(theme) {
  const { ink, soft, empty, emptyEdge } = themes[theme];
  const t = pen();
  const COLS = 75, ROWS = 10, P = 16, S = 12, top = 128;
  const cell = (c, r) => `M${c * P + 2} ${top + r * P}h${S}v${S}h-${S}z`;
  const kept = [3, 8, 6, 1, 4, 9, 2, 7, 0, 5, 8, 3].map((r, i) => [3 + i * 6 + (i % 3), r]);
  const all = (c) => Array.from({ length: ROWS }, (_, r) => cell(c, r)).join('');
  const columns = Array.from({ length: COLS }, (_, c) => c);
  const lit = columns.map((c) => `<path d="${all(c)}" style="animation-delay:${(c * 0.022).toFixed(2)}s"/>`).join('');
  let x = 2;
  const say = (v, what, fill) => {
    const out = t.write(v, { f: 'd', s: 76, x, y: 66, fill }) + t.write(what, { s: 20, x: x + 3, y: 98, fill: soft });
    x += Math.max(width(v, 'd', 76), width(what, 'l', 20));
    return out;
  };
  let head = say('750', 'simulation runs', ink);
  head += `<path d="M${x + 34} 42h62m-20-20 20 20-20 20" fill="none" stroke="${soft}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  x += 136;
  head += say('12', 'tests chosen by the agent', '#ff8a3c');
  x = 1196 - Math.max(width('100%', 'd', 76), width('states still covered', 'l', 20) + 3);
  head += say('100%', 'states still covered', ink);
  const css = '.l path{opacity:0;animation:l 14s infinite both}@keyframes l{0%,8%{opacity:1}15%,95%{opacity:0}100%{opacity:1}}';
  save(`semicon-${theme}`, svg(1200, top + ROWS * P + 4, 'Regression Manager Agent: 750 simulation runs cut to 12 tests, with 100% of the states still covered.', css, t.defs(),
    `${head}<path d="${columns.map(all).join('')}" fill="${empty}" stroke="${emptyEdge}"/><path d="${kept.map(([c, r]) => cell(c, r)).join('')}" fill="#ff8a3c"/><g class="l" fill="${soft}">${lit}</g>`));
}
semicon('light');
semicon('dark');

/* ---- Skill tiles, a bar in the colour of their layer ---- */
fs.rmSync(new URL('../art/skills', import.meta.url), { recursive: true, force: true });
fs.mkdirSync(new URL('../art/skills', import.meta.url), { recursive: true });
export const slug = (s) => s.toLowerCase().replace('++', 'pp').replace(/[^a-z0-9]+/g, '-');
for (const layer of layers) {
  for (const [name, icon] of layer.tools) {
    const t = pen();
    const s = Math.min(15.5, (15.5 * 90) / width(name, 'l', 15.5));
    const label = t.write(name, { s, x: 50 - width(name, 'l', s) / 2, y: 79, fill: '#c0c7cb' });
    save(`skills/${slug(name)}`, svg(100, 100, name, '', t.defs() + '<clipPath id="c"><rect width="100" height="100" rx="12"/></clipPath>',
      `<g clip-path="url(#c)">${rect(0, 0, 100, 100, '#1b1f22')}${rect(0, 94, 100, 6, layer.colour)}</g><rect x=".75" y=".75" width="98.5" height="98.5" rx="11.25" fill="none" stroke="#3a4146" stroke-width="1.5"/>` +
      `<g transform="translate(31 17) scale(1.5833)" fill="#eef1f2">${icon[0] === '<' ? icon : `<path d="${path(icon)}"/>`}</g>${label}`));
  }
}

/* ---- Link buttons ---- */
for (const [name, text, main] of [['portfolio', 'See my work', true], ['linkedin', 'LinkedIn'], ['leetcode', 'LeetCode, 150+ solved'], ['contact', 'Get in touch']]) {
  const t = pen();
  const w = Math.round(width(text, 'd', 19, -0.015) + 48), h = 48;
  const label = t.write(text, { f: 'd', s: 19, x: 24, y: 30.5, fill: main ? '#15181a' : '#eef1f2', track: -0.015 });
  save(`link-${name}`, svg(w, h, text, '', t.defs(), `<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="9" fill="${main ? '#ff8a3c' : '#1b1f22'}" stroke="${main ? '#ff8a3c' : '#3a4146'}" stroke-width="1.5"/>${label}`));
}
