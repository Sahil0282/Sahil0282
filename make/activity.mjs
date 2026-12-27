// Draws the last year of contributions as a small city, one block per day.
// GitHub runs this every week (.github/workflows/activity.yml).
// By hand: GITHUB_TOKEN=$(gh auth token) node activity.mjs
import { pen, width } from './type.mjs';
import { save, svg, themes } from './svg.mjs';

const login = 'Sahil0282';
const query = `{user(login:"${login}"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionCount}}}}}}`;
const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json' },
  body: JSON.stringify({ query }),
});
const json = await res.json();
const cal = json.data?.user?.contributionsCollection.contributionCalendar;
if (!cal) throw new Error(`GitHub did not send the calendar: ${JSON.stringify(json).slice(0, 300)}`);

const days = cal.weeks.flatMap((w, x) => w.contributionDays.map((d) => ({ x, y: d.weekday, n: d.contributionCount, date: d.date })));
const active = days.filter((d) => d.n).length;
const best = Math.max(...days.map((d) => d.n));

const W = 1200, H = 372, U = [20.9, -2.7], V = [10.4, 8.6], pad = 0.12;
const X0 = 8, Y0 = 278;
const at = (x, y, up = 0) => [X0 + U[0] * x + V[0] * y, Y0 + U[1] * x + V[1] * y - up].map((v) => v.toFixed(1)).join(' ');
// A square root keeps one very busy day from flattening the rest.
const tall = (n) => 8 + 112 * Math.sqrt(n / best);
const shades = [['#bfe3c6', '#7fbf8f', '#5fa673'], ['#7fce93', '#4aa866', '#358a50'], ['#4fb872', '#2f8f52', '#23733f']];

for (const [theme, c] of Object.entries(themes)) {
  const t = pen();
  let floor = '', city = '';
  const order = [...days].sort((p, q) => q.x - p.x || p.y - q.y); // back to front
  for (const { x, y, n } of order) {
    const [l, r, b, f] = [x + pad, x + 1 - pad, y + pad, y + 1 - pad];
    if (!n) {
      floor += `M${at(l, b)}L${at(r, b)}L${at(r, f)}L${at(l, f)}Z`;
      continue;
    }
    const h = tall(n);
    const [top, front, side] = n === best ? ['#ffb27a', '#ff8a3c', '#d96a1f'] : shades[Math.min(2, Math.floor((3 * Math.sqrt(n / best))))];
    city += `<g style="animation-delay:${(x * 0.022).toFixed(2)}s">` +
      `<path fill="${side}" d="M${at(l, b)}L${at(l, f)}L${at(l, f, h)}L${at(l, b, h)}Z"/>` +
      `<path fill="${front}" d="M${at(l, f)}L${at(r, f)}L${at(r, f, h)}L${at(l, f, h)}Z"/>` +
      `<path fill="${top}" d="M${at(l, b, h)}L${at(r, b, h)}L${at(r, f, h)}L${at(l, f, h)}Z"/></g>`;
  }
  let months = '', last = -9;
  cal.weeks.forEach((w, x) => {
    const first = w.contributionDays.find((d) => d.date.endsWith('-01'));
    if (!first || x - last < 3) return;
    last = x;
    const [mx, my] = at(x, 7).split(' ').map(Number);
    months += t.write(new Date(first.date + 'T00:00Z').toLocaleString('en', { month: 'short', timeZone: 'UTC' }), { s: 17, x: mx, y: my + 24, fill: c.soft });
  });
  let head = '', hx = 4;
  for (const [n, what] of [[cal.totalContributions, 'contributions in a year'], [active, 'active days'], [best, 'on the busiest day']]) {
    const v = n.toLocaleString('en-US');
    const hot = what.startsWith('on');
    head += t.write(v, { f: 'd', s: 44, x: hx, y: 46, fill: hot ? '#ff8a3c' : c.ink }) + t.write(what, { s: 18, x: hx + 1, y: 74, fill: c.soft });
    hx += Math.max(width(v, 'd', 44), width(what, 'l', 18)) + 52;
  }
  const css = '.c g{transform-box:fill-box;transform-origin:50% 100%;animation:up 1s cubic-bezier(.16,1,.3,1) both}@keyframes up{from{transform:scaleY(.3)}}';
  save(`activity-${theme}`, svg(W, H, `${cal.totalContributions} GitHub contributions in the last year, on ${active} days.`, css, t.defs(),
    `${head}<path d="${floor}" fill="${c.empty}" stroke="${c.emptyEdge}" stroke-width=".8"/><g class="c">${city}</g>${months}`));
}
