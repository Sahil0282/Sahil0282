// Draws the banner, the stack, the timeline and the link buttons into ../art.
// Run: npm install && npm run build
import fs from 'node:fs';
import * as icons from 'simple-icons';
import { pen, width } from './type.mjs';
import { layers } from './skills.mjs';
import { timeline } from './timeline.mjs';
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

const phoneSuffix = (screen) => (screen === 'phone' ? '-phone' : '');

/* ---- The stack: one line of tools per layer, no boxes ---- */
const icon = (id) => (id[0] === '<' ? id : `<path d="${path(id)}"/>`);
// wide: labels in a column of their own. phone: labels above, bigger type.
const sizes = {
  wide: { W: 1200, left: 216, size: 21, mark: 25, gap: 33, line: 46, group: 18, label: 24 },
  phone: { W: 360, left: 0, size: 15.5, mark: 18, gap: 18, line: 31, group: 17, label: 17 },
};
function stack(theme, screen) {
  const { ink } = themes[theme];
  const z = sizes[screen], t = pen();
  let y = 0, body = '';
  for (const layer of layers) {
    const colour = layer.colour[theme === 'dark' ? 1 : 0];
    const phone = !z.left;
    // A small plate, the same shape as the ones in the banner.
    const k = z.label / 24, py = y + (phone ? 12 : z.line / 2) - 7 * k;
    body += `<path transform="translate(0 ${py.toFixed(1)}) scale(${k.toFixed(3)})" d="M0 8.5 13.5 1.5 24 6 10.5 13.5Z" fill="${colour}"/>`;
    body += t.write(layer.name, { f: 'd', s: z.label, x: 33 * k, y: y + (phone ? 18 : z.line / 2 + z.label * 0.34), fill: ink });
    if (phone) y += 27;
    let x = z.left;
    for (const [name, id] of layer.tools) {
      const w = z.mark + z.size * 0.42 + width(name, 'l', z.size);
      if (x > z.left && x + w > z.W) [x, y] = [z.left, y + z.line];
      body += `<g transform="translate(${x.toFixed(1)} ${(y + (z.line - z.mark) / 2).toFixed(1)}) scale(${(z.mark / 24).toFixed(4)})" fill="${colour}" color="${colour}">${icon(id)}</g>` +
        t.write(name, { s: z.size, x: x + z.mark + z.size * 0.42, y: y + z.line / 2 + z.size * 0.35, fill: ink });
      x += w + z.gap;
    }
    y += z.line + z.group;
  }
  save(`stack-${theme}${phoneSuffix(screen)}`, svg(z.W, Math.ceil(y - z.group + 2), `My stack. ${layers.map((l) => `${l.name}: ${l.tools.map(([n]) => n).join(', ')}`).join('. ')}.`, '', t.defs(), body));
}

/* ---- The timeline: medals for places, a live dot for today's job ---- */
const medals = { 1: ['#f4b740', '#3d2900'], 2: ['#c3ccd1', '#23292d'], 3: ['#d08a56', '#331a06'] };
function story(theme, screen) {
  const { ink, soft, edge } = themes[theme];
  const live = theme === 'dark' ? '#4fb872' : '#2b8a4d';
  const page = theme === 'dark' ? '#0d1117' : '#ffffff';
  const phone = screen === 'phone', t = pen();
  const W = phone ? 360 : 1200, rail = phone ? 13 : 171, row = phone ? 58 : 62, r = phone ? 12 : 16;
  let y = 0, nodes = '', words = '', first, last;
  timeline.forEach((group, g) => {
    if (g) y += phone ? 8 : 14;
    if (phone) {
      words += t.write(String(group.year), { f: 'd', s: 22, x: 40, y: y + 21, fill: ink });
      y += 32;
    }
    group.items.forEach((e, i) => {
      const cy = y + (phone ? 17 : row / 2);
      first ??= cy;
      last = cy;
      if (!phone && !i) words += t.write(String(group.year), { f: 'd', s: 40, x: 0, y: cy + 14, fill: ink });
      if (e.place) {
        const [disc, on] = medals[e.place], n = String(e.place), s = r * 1.25;
        nodes += `<circle cx="${rail}" cy="${cy}" r="${r + 5}" fill="${page}"/><circle cx="${rail}" cy="${cy}" r="${r}" fill="${disc}"/>` +
          t.write(n, { f: 'd', s, x: rail - width(n, 'd', s) / 2, y: cy + s * 0.35, fill: on });
      } else {
        nodes += `<circle cx="${rail}" cy="${cy}" r="${r}" fill="${page}"/>` +
          (e.now ? `<circle class="now" cx="${rail}" cy="${cy}" r="${r * 0.5}" fill="${live}"/>` : '') +
          `<circle cx="${rail}" cy="${cy}" r="${r * (e.now ? 0.5 : 0.4)}" fill="${e.now ? live : edge}"/>`;
      }
      const strong = e.place || e.now || e.result === 'Featured';
      if (phone) {
        words += t.write(e.title, { f: 'd', s: 17, x: 40, y: cy + 6, fill: ink });
        const a = t.write(e.result, { f: 'd', s: 13.5, x: 40, y: cy + 27, fill: e.now ? live : ink, track: -0.01 });
        words += a + t.write(e.where, { s: 13.5, x: 40 + width(e.result, 'd', 13.5, -0.01) + 9, y: cy + 27, fill: soft });
      } else {
        const tx = rail + 46;
        words += t.write(e.title, { f: 'd', s: 26, x: tx, y: cy + 9, fill: ink });
        words += t.write(e.where, { s: 21, x: tx + width(e.title, 'd', 26) + 18, y: cy + 8.5, fill: soft });
        words += t.write(e.result, { f: 'd', s: 24, x: W - 4, y: cy + 8.5, fill: e.now ? live : strong ? ink : soft, end: true });
      }
      y += row;
    });
  });
  const css = `.now{transform-box:fill-box;transform-origin:center;animation:now 2.8s cubic-bezier(.23,1,.32,1) infinite}@keyframes now{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(2.6);opacity:0}}`;
  const says = timeline.map((g) => `${g.year}: ${g.items.map((e) => `${e.title}, ${e.where}, ${e.result}`).join('; ')}`).join('. ');
  save(`timeline-${theme}${phoneSuffix(screen)}`, svg(W, y, says, css, t.defs(),
    `<path d="M${rail} ${first}V${last}" stroke="${edge}" stroke-width="2" opacity=".6"/>${nodes}${words}`));
}
for (const theme of ['light', 'dark']) for (const screen of ['wide', 'phone']) (stack(theme, screen), story(theme, screen));

/* ---- Link buttons ---- */
for (const [name, text, main] of [['portfolio', 'See my work', true], ['linkedin', 'LinkedIn'], ['leetcode', 'LeetCode, 150+ solved'], ['contact', 'Get in touch']]) {
  const t = pen();
  const w = Math.round(width(text, 'd', 19, -0.015) + 48), h = 48;
  const label = t.write(text, { f: 'd', s: 19, x: 24, y: 30.5, fill: main ? '#15181a' : '#eef1f2', track: -0.015 });
  save(`link-${name}`, svg(w, h, text, '', t.defs(), `<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="9" fill="${main ? '#ff8a3c' : '#1b1f22'}" stroke="${main ? '#ff8a3c' : '#3a4146'}" stroke-width="1.5"/>${label}`));
}
