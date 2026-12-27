import fs from 'node:fs';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const save = (name, svg) => {
  fs.writeFileSync(new URL(`../art/${name}.svg`, import.meta.url), svg);
  console.log(name.padEnd(24), (svg.length / 1024).toFixed(0) + ' KB');
};
export const svg = (w, h, label, css, defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">` +
  (css ? `<style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>` : '') + `<defs>${defs}</defs>${body}</svg>\n`;
export const rect = (x, y, w, h, fill, rx = 0, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${rx ? ` rx="${rx}"` : ''}${more}/>`;
export const themes = {
  light: { ink: '#15181a', soft: '#3f474c', edge: '#7d878d', empty: '#e6eaec', emptyEdge: '#d3d9dc' },
  dark: { ink: '#eef1f2', soft: '#c0c7cb', edge: '#3f474c', empty: '#20262a', emptyEdge: '#2c3338' },
};
