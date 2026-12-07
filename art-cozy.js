'use strict';
/* =========================================================
   Уютик — ОБНОВЛЕНИЕ 6: вещи для кухни, кофточки, юбочки,
   заколки, венки, цветы, гирлянды и мерцающие блёстки (SVG)
   ========================================================= */

/* ---------- блёстки на матовом: россыпь крошечных искр по форме ----------
   часть искр всегда видна тускло (фактура), остальные вспыхивают по очереди,
   а пара белых лучиков иногда «ловит свет» — как настоящий глиттер */
function seedRnd(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; }
const inPoly = pts => (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const inEll = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
const inAny = (...fs) => (x, y) => fs.some(f => f(x, y));
const GL_PINK = { cols: ['#FFFFFF', '#FFF3F6', '#FBE3B8', '#FFE0EA'], dim: '#C98FA2' };
const GL_LILAC = { cols: ['#FFFFFF', '#F3EEFF', '#FFF1D2', '#FFE3F0'], dim: '#A894D6' };
const GL_GOLD = { cols: ['#FFFFFF', '#FFF6DE', '#F7E2B5', '#FFF0C2'], dim: '#D2AE72' };
const GL_SNOW = { cols: ['#FFFFFF', '#EEF6FF', '#FFF6DE', '#FFE8F0'], dim: '#C9B8C8' };
function shimmer(test, [x0, y0, x1, y1], n, seed, o = GL_PINK, k = 1, fl = 2) {
  const r = seedRnd(seed), pts = [], g = ['', '', '', ''];
  for (let t = 0; pts.length < n && t < n * 40; t++) {
    const x = x0 + (x1 - x0) * r(), y = y0 + (y1 - y0) * r();
    if (test(x, y)) pts.push([x, y]);
  }
  pts.forEach(([x, y], i) => {
    const b = r(), rad = (0.3 + b * b * 0.8) * k, c = i % 4 === 0 ? o.dim : o.cols[(r() * o.cols.length) | 0];
    g[i % 4] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}" fill="${c}"/>`;
  });
  let s = `<g opacity=".6">${g[0]}</g>` + [1, 2, 3].map(j => `<g class="gl" style="animation-delay:${(-j * 0.93 - (seed % 7) * 0.31).toFixed(2)}s">${g[j]}</g>`).join('');
  for (let j = 0; j < fl && pts.length; j++) {
    const [x, y] = pts[(r() * pts.length) | 0];
    s += star4(+x.toFixed(1), +y.toFixed(1), +(2.6 * k).toFixed(1), '#FFFFFF', `class="fl" style="animation-delay:${(j * 1.9 + (seed % 5) * 0.45).toFixed(2)}s"`);
  }
  return `<g class="glit">${s}</g>`;
}

/* ---------- формы героини для блёсток ---------- */
const TORSO_PTS = [[80, 158], [120, 158], [129, 172], [126, 220], [100, 224], [74, 220], [71, 172]];
const ARMS_IN = inAny(inPoly([[72, 163], [87, 168], [75, 224], [57, 222]]), inPoly([[128, 163], [113, 168], [125, 224], [143, 222]]));

/* ---------- венки и заколки ---------- */
const WR = t => qpt(48, 88, 100, 20, 152, 88, t);
function wreathPts(n) {
  const a = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, [x, y] = WR(t), [x1, y1] = WR(Math.max(0, t - 0.02)), [x2, y2] = WR(Math.min(1, t + 0.02));
    a.push([+x.toFixed(1), +y.toFixed(1), Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI]);
  }
  return a;
}
const lf = (x, y, a, c = '#9FCB98', rx = 5.5, ry = 2.4) => En(x, y, rx, ry, c, `stroke="${OL}" stroke-width="1" transform="rotate(${a.toFixed(0)} ${x} ${y})"`);
const leaves = (pts, c) => pts.map(([x, y, a], i) => lf(x, y, a + (i % 2 ? 38 : -38), c)).join('');
const peony = (x, y, r, c, c2) => C(x, y, r, c) + Cn(x, y + r * 0.12, r * 0.62, c2) + st(`M${x - r * 0.45} ${y} Q${x} ${y - r * 0.55} ${x + r * 0.45} ${y + r * 0.1}`, '#E58FA8', 0.9) + st(`M${x - r * 0.3} ${y + r * 0.35} Q${x} ${y + r * 0.1} ${x + r * 0.3} ${y + r * 0.35}`, '#E58FA8', 0.8);
const pearlBar = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})">` + R(x - 11, y - 2.4, 22, 4.8, 2.4, 'url(#gGold)') + [-7, 0, 7].map(d => C(x + d, y, 2.7, '#FFFDF6') + Cn(x + d - 0.9, y - 0.9, 0.8, '#fff')).join('') + '</g>';
const bfly = (x, y, c, a) => `<g transform="rotate(${a} ${x} ${y})">` + E(x - 4.2, y - 2.2, 4.6, 3.6, c) + E(x + 4.2, y - 2.2, 4.6, 3.6, c) + E(x - 3, y + 2.8, 3, 2.5, c) + E(x + 3, y + 2.8, 3, 2.5, c) +
  Cn(x - 4.6, y - 2.6, 1.2, '#fff', 'opacity=".85"') + Cn(x + 4.6, y - 2.6, 1.2, '#fff', 'opacity=".85"') + Rn(x - 0.9, y - 4.5, 1.8, 9.5, 0.9, OL) + st(`M${x} ${y - 4} Q${x - 2} ${y - 8} ${x - 3.5} ${y - 8} M${x} ${y - 4} Q${x + 2} ${y - 8} ${x + 3.5} ${y - 8}`, OL, 0.8) + '</g>';
const lav = (x, y, a) => `<g transform="rotate(${(a - 90).toFixed(0)} ${x} ${y})">` + st(`M${x} ${y + 2} L${x} ${y - 11}`, '#8FB98A', 1.2) +
  [0, 1, 2, 3, 4].map(i => En(x + (i % 2 ? 1.4 : -1.4), y - 2 - i * 2.1, 1.7, 1.2, i % 2 ? '#B9A0E6' : '#CDB8F2', `stroke="${OL}" stroke-width=".6"`)).join('') + '</g>';
const tulipB = (x, y, c) => P(`M${x - 5} ${y} Q${x - 6} ${y - 11} ${x - 2} ${y - 11} L${x} ${y - 6} L${x + 2} ${y - 11} Q${x + 6} ${y - 11} ${x + 5} ${y} Q${x} ${y + 5} ${x - 5} ${y} Z`, c);
const floret = (x, y, c, k = 1) => [[0, -1.6], [1.6, 0], [0, 1.6], [-1.6, 0]].map(([dx, dy]) => Cn(+(x + dx * k).toFixed(1), +(y + dy * k).toFixed(1), +(1.5 * k).toFixed(2), c)).join('') + Cn(x, y, 0.7 * k, '#fff');
const strawb = (x, y, s = 1) => Pn(`M${x} ${y + 5 * s} C${x - 5 * s} ${y + 1 * s} ${x - 4 * s} ${y - 3 * s} ${x} ${y - 3 * s} C${x + 4 * s} ${y - 3 * s} ${x + 5 * s} ${y + 1 * s} ${x} ${y + 5 * s} Z`, '#F0506A', `stroke="${OL}" stroke-width="1"`) +
  Pn(`M${x - 3 * s} ${y - 3 * s} L${x} ${y - 6 * s} L${x + 3 * s} ${y - 3 * s} Z`, '#5DB37E') + Cn(x - 1.4 * s, y, 0.45 * s, '#FFE9A8') + Cn(x + 1.4 * s, y + 1 * s, 0.45 * s, '#FFE9A8') + Cn(x, y + 2.4 * s, 0.45 * s, '#FFE9A8');

/* ---------- гирлянды: две провисающие дуги ---------- */
function swoop(w, y0, sag, n) {
  const a = 4, b = w / 2, c = w - 4, pts = [];
  [[a, b], [b, c]].forEach(([p, q]) => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, [x, y] = qpt(p, y0, (p + q) / 2, y0 + 2 * sag, q, y0, t); pts.push([+x.toFixed(1), +y.toFixed(1)]); } });
  return { d: `M${a} ${y0} Q${(a + b) / 2} ${y0 + 2 * sag} ${b} ${y0} Q${(b + c) / 2} ${y0 + 2 * sag} ${c} ${y0}`, pts, ends: C(a, y0, 2.2, 'url(#gGold)') + C(b, y0, 2.2, 'url(#gGold)') + C(c, y0, 2.2, 'url(#gGold)') };
}

/* =========================================================
   ОДЕЖДА
   ========================================================= */
const SK_PTS = [[76, 208], [124, 208], [136, 252], [100, 258], [64, 252]];
const COZY_CLOTHES = [
  /* ---- кофточки ---- */
  { id: 'top_puff', n: 'Блузка с рукавами-фонариками', s: 'top', p: 160, st: 'pastel', L: {
      sl: sleeves('#FFFFFF', 24, 17) + cuffs('#FFD3E0', 24, 17, 4) + E(76, 172, 11, 10, '#FFFFFF') + E(124, 172, 11, 10, '#FFFFFF') +
        st('M70 166 Q74 172 72 180 M78 164 Q80 172 79 181', '#F4D3DE', 1.1) + st('M130 166 Q126 172 128 180 M122 164 Q120 172 121 181', '#F4D3DE', 1.1),
      tp: torso('#FFFFFF', 216) + [[84, 182], [116, 180], [88, 204], [112, 206], [78, 196], [122, 198], [92, 190], [108, 192], [100, 208]].map(([x, y]) => Cn(x, y, 1.5, '#FFC2D6')).join('') +
        [184, 196].map(y => C(100, y, 1.8, '#F4A6BF')).join('') +
        P('M100 161 Q90 155 83 158 Q81 170 92 170 Q99 168 100 161 Z', '#FFE3EC') + P('M100 161 Q110 155 117 158 Q119 170 108 170 Q101 168 100 161 Z', '#FFE3EC') + bow(100, 165, '#F4A6BF', 0.42) } },
  { id: 'top_cardi_pearl', n: 'Кардиган с жемчужинками', s: 'top', p: 210, st: 'clean', L: {
      sl: sleeves('#EBDDF3', 58, 17) + cuffs('#DCCBEA', 58, 17),
      tp: torso('#FFF8F2', 214) + P('M80 158 Q86 160 92 164 L97 222 Q85 224 73 220 L71 172 Q72 162 80 158 Z', '#EBDDF3') + P('M120 158 Q114 160 108 164 L103 222 Q115 224 127 220 L129 172 Q128 162 120 158 Z', '#EBDDF3') +
        st('M74 214 L96 216 M104 216 L126 214', '#DCCBEA', 3) + [180, 194, 208].map((y, i) => C(95 + i * 0.6, y, 2.5, '#FFFDF6') + Cn(94.2 + i * 0.6, y - 0.8, 0.8, '#fff')).join('') +
        flower5(84, 198, 2.2, '#FFC2D6', '#FFE08A', '') + flower5(117, 188, 2.2, '#FFFFFF', '#FFC2D6', '') + st('M86 202 L84 207 M119 192 L121 197', '#8FB98A', 1) } },
  { id: 'top_strawb', n: 'Свитшот «Клубничка»', s: 'top', p: 190, st: 'pastel', L: {
      sl: sleeves('#CDEFE2', 58, 18) + cuffs('#B5E3D1', 58, 18, 7),
      tp: torso('#CDEFE2', 222, 2) + band('#B5E3D1', 218, 6) + st('M86 159 Q100 168 114 159', '#B5E3D1', 3) +
        P('M100 206 C88 198 88 184 94 182 C97 181 99 183 100 184 C101 183 103 181 106 182 C112 184 112 198 100 206 Z', '#F0506A') +
        [[95, 189], [105, 189], [100, 195], [94, 197], [106, 197], [100, 201]].map(([x, y]) => En(x, y, 0.8, 1.1, '#FFE9A8')).join('') +
        P('M92 183 L96 178 L100 182 L104 178 L108 183 L100 186 Z', '#5DB37E') + Cn(96, 186, 1.6, '#fff', 'opacity=".55"') } },
  { id: 'top_lace_cami', n: 'Кружевной топ на бретельках', s: 'top', p: 230, st: 'clean', L: {
      tp: ost('M84 171 L84 159', '#FFF6EE', 1.6) + ost('M116 171 L116 159', '#FFF6EE', 1.6) +
        P('M78 170 Q100 177 122 170 L124 175 Q127 194 124 214 Q100 219 76 214 Q73 194 76 175 Z', '#FFF6EE') +
        (() => { let s = ''; for (let x = 79; x <= 121; x += 4.2) { const y = 170.5 + 5.5 * (1 - ((x - 100) / 22) ** 2); s += C(x.toFixed(1), y.toFixed(1), 2.2, '#FFFFFF') + Cn(x.toFixed(1), (y + 3).toFixed(1), 0.7, '#EADFD0'); } return s; })() +
        scallops(78, 122, 215, 2.4, '#FFFFFF', 4.4) + [80, 88, 96, 104, 112, 120].map(x => Cn(x, 211, 0.8, '#EADFD0')).join('') +
        st('M100 182 L100 210', '#F1E4D8', 1) + bow(100, 178, '#F4C9D6', 0.34) } },
  { id: 'top_shimmer', n: 'Кофточка «Пыльная роза» с блёстками', s: 'top', p: 620, r: 1, st: 'pastel', L: {
      sl: sleeves('#E8B8C5', 58, 17) + shimmer(ARMS_IN, [54, 160, 146, 224], 48, 11, GL_PINK, 1, 1) + cuffs('#DCA3B4', 58, 17),
      tp: torso('#E8B8C5', 220) + shimmer(inPoly(TORSO_PTS), [70, 156, 130, 224], 78, 12, GL_PINK, 1, 2) + band('#DCA3B4', 214, 6) +
        st('M86 159 Q100 174 114 159', '#DCA3B4', 2.6) + st('M87 160.5 Q100 172 113 160.5', '#FFF4F7', 1) } },

  /* ---- юбочки ---- */
  { id: 'sk_floral', n: 'Юбка в цветочек', s: 'bottom', p: 150, st: 'pastel', L: {
      bt: skirt('#FFF4E6', 208, 250, 12) + [[84, 224, '#FFB3CC'], [110, 220, '#9CCBF5'], [96, 238, '#FFB3CC'], [121, 240, '#C8B5F3'], [74, 242, '#9CCBF5'], [104, 252, '#C8B5F3'], [88, 252, '#FFB3CC']].map(([x, y, c], i) =>
        lf(x + 3.5, y + 2.5, i % 2 ? 40 : -30, '#A8D5A8', 2.6, 1.2) + flower5(x, y, 2.2, c, '#FFE08A', '')).join('') +
        scallops(66, 134, 251, 3.2, '#FFD3E0', 6.8) + band('#F4A6BF', 208) } },
  { id: 'sk_bow_mini', n: 'Мини-юбочка с бантиком', s: 'bottom', p: 170, st: 'pastel', L: {
      bt: skirt('#FFC2D6', 208, 238, 8) + pleats(208, 238, 8, '#F5A3BF', 7, 1.1) + scallops(70, 130, 239, 2.8, '#FFFFFF', 5) + band('#FFFFFF', 208) + bow(100, 211, '#F48FB1', 0.45) } },
  { id: 'sk_tiered', n: 'Ярусная юбка с кружевом', s: 'bottom', p: 240, st: 'clean', L: {
      bt: ruffle(208, 262, 24, 38, 8, '#FFF6EC', 5) + ruffle(208, 246, 24, 33, 7, '#FFFBF5', 5) + ruffle(208, 229, 24, 28, 6, '#FFFFFF', 4) +
        [70, 80, 90, 100, 110, 120, 130].map(x => Cn(x, 262, 0.9, '#EADFD0')).join('') + [74, 84, 94, 104, 114, 124].map(x => Cn(x, 246, 0.8, '#EADFD0')).join('') + band('#F3E6D6', 208) } },
  { id: 'sk_satin', n: 'Атласная юбка-миди', s: 'bottom', p: 420, st: 'lux', L: {
      bt: skirt('url(#gSatin)', 208, 270, 10) + st('M86 214 Q84 240 80 266', '#FFFFFF', 2.2, 'opacity=".55"') + st('M108 214 Q110 242 112 268', '#FFFFFF', 1.6, 'opacity=".45"') +
        st('M97 214 Q96 242 95 268 M118 214 Q122 240 124 266', '#D9B98A', 1, 'opacity=".7"') + band('#E5C79B', 208) + bow(117, 212, '#F6E2C2', 0.4) } },
  { id: 'sk_shimmer', n: 'Юбка «Сирень» с блёстками', s: 'bottom', p: 580, r: 1, st: 'pastel', L: {
      bt: skirt('#CBB9EA', 208, 252, 12) + pleats(208, 252, 12, '#B9A5E0', 8, 1.2) + shimmer(inPoly(SK_PTS), [62, 206, 138, 260], 90, 21, GL_LILAC, 1, 2) + band('#B9A5E0', 208) } },

  /* ---- заколки ---- */
  { id: 'hc_bows', n: 'Заколки-бантики', s: 'head', p: 60, st: 'pastel', L: { hd: bow(64, 84, '#FFB3CC', 0.55) + bow(136, 80, '#FFB3CC', 0.55) + Cn(64, 84.6, 1.1, '#fff') + Cn(136, 80.6, 1.1, '#fff') } },
  { id: 'hc_pearl', n: 'Заколки с жемчугом', s: 'head', p: 110, st: 'clean', L: { hd: pearlBar(64, 88, -58) + pearlBar(73, 77, -52) + pearlBar(136, 80, 54) } },
  { id: 'hc_butterfly', n: 'Заколки-бабочки', s: 'head', p: 130, st: 'pastel', L: { hd: bfly(63, 86, '#C8B5F3', -20) + bfly(76, 72, '#FFB3CC', -8) + bfly(137, 78, '#AFD3F5', 18) } },
  { id: 'hc_glitter', n: 'Заколки-сердечки с блёстками', s: 'head', p: 420, r: 1, st: 'pastel', L: {
      hd: heart(65, 84, 6.5, '#E8B8C5') + shimmer(inEll(65, 83, 5.6, 4.8), [58, 77, 73, 90], 22, 31, GL_PINK, 0.8, 1) +
        heart(78, 72, 4.4, '#F3D9B4') + shimmer(inEll(78, 71, 3.6, 3.2), [73, 67, 83, 76], 12, 32, GL_GOLD, 0.7, 0) +
        heart(135, 77, 7, '#CBB9EA') + shimmer(inEll(135, 76, 6, 5.2), [127, 69, 143, 84], 24, 33, GL_LILAC, 0.8, 1) } },

  /* ---- венки ---- */
  { id: 'wr_daisy', n: 'Венок из ромашек', s: 'head', p: 150, st: 'pastel', L: {
      hd: (() => { const p = wreathPts(12); return leaves(p, '#9FCB98') + p.map(([x, y], i) => i % 2 ? Cn(x, y, 1.8, '#FFF1A8', `stroke="${OL}" stroke-width=".8"`) : flower5(x, y, 3.6, '#FFFFFF', '#FFD35A')).join(''); })() } },
  { id: 'wr_lavender', n: 'Венок «Лаванда»', s: 'head', p: 190, st: 'clean', L: {
      hd: (() => { const p = wreathPts(14); return leaves(p, '#A9C9A0') + p.map(([x, y, a], i) => i % 3 === 1 ? flower5(x, y, 2.4, '#FFFFFF', '#FFE08A') : lav(x, y, a + (i % 2 ? 20 : -20))).join(''); })() } },
  { id: 'wr_peony', n: 'Венок из пионов', s: 'head', p: 290, st: 'pastel', L: {
      hd: (() => { const p = wreathPts(10); return leaves(p, '#9FCB98') + p.map(([x, y], i) => [peony(x, y, 5.6, '#F6B3C4', '#F9CCD8'), peony(x, y, 4.6, '#FCE3EA', '#FFF1F5'), Cn(x - 2, y - 2, 1.3, '#fff') + Cn(x + 2, y, 1.3, '#fff') + Cn(x, y + 2.4, 1.2, '#fff')][i % 3]).join(''); })() } },
  { id: 'wr_fairy', n: 'Венок феи с блёстками', s: 'head', p: 1900, r: 2, st: 'pastel', L: {
      hd: (() => {
        const p = wreathPts(12);
        return ost('M150 88 Q162 120 154 150 Q148 172 158 192', '#F9CCD8', 3) + ost('M154 90 Q170 118 164 146 Q160 162 168 178', '#DCCBEA', 2.4) +
          ost('M50 88 Q40 116 46 140', '#F9CCD8', 2.6) + leaves(p, '#A9C9A0') +
          p.map(([x, y], i) => [peony(x, y, 5, '#F9CCD8', '#FFE6EE'), flower5(x, y, 3.2, '#FFFFFF', '#FBE3B8'), peony(x, y, 4.4, '#E7DBF6', '#F6F0FF'), C(x, y, 2.2, '#FFFDF6')][i % 4]).join('') +
          shimmer((x, y) => p.some(([px, py]) => (x - px) ** 2 + (y - py) ** 2 < 56), [40, 40, 160, 98], 60, 41, GL_SNOW, 0.85, 3);
      })() } }
];
COZY_CLOTHES.forEach(it => { it.c = 'clothes'; it.r = it.r || 0; CLOTHES.push(it); ITEMS.push(it); ITEM[it.id] = it; });

/* блёстки на нескольких уже знакомых вещах */
if (ITEM.dr_petal) ITEM.dr_petal.L.tp += shimmer(inPoly([[80, 206], [120, 206], [144, 256], [100, 262], [56, 256]]), [54, 204, 146, 262], 70, 51, GL_PINK, 1, 2);
if (ITEM.sh_strap) ITEM.sh_strap.L.sh += shimmer(inAny(inEll(88, 297, 8, 4.5), inEll(112, 297, 8, 4.5)), [78, 290, 122, 303], 26, 52, GL_PINK, 0.7, 1);
if (ITEM.acc_bag) ITEM.acc_bag.L.bg += shimmer(inPoly([[123, 235], [147, 235], [150, 255], [120, 255]]), [119, 234, 151, 256], 34, 53, GL_PINK, 0.8, 1);
if (ITEM.bot_tulle) ITEM.bot_tulle.L.bt += shimmer(inPoly([[76, 210], [124, 210], [140, 262], [100, 268], [60, 262]]), [58, 208, 142, 268], 60, 54, GL_SNOW, 0.9, 2);

/* =========================================================
   ЦВЕТЫ, ГИРЛЯНДЫ И КУХНЯ
   ========================================================= */
const COZY_ITEMS = [
  /* ---- гирлянды (на стену) ---- */
  { id: 'd_garland_lights', n: 'Гирлянда-огоньки', c: 'decor', p: 140, st: 'clean', pl: 'wall', w: 150, h: 44, svg: () => {
      const g = swoop(150, 6, 11, 6), cols = ['#FFF1B0', '#FFC9DA', '#FFDDB0', '#D6ECFF'];
      return st(g.d, '#8C9A78', 1.3) + g.pts.map(([x, y], i) => glow(x, y + 6, 9) + R(x - 1.6, y - 1, 3.2, 3.4, 1, '#C9CED8') + E(x, y + 5.5, 2.9, 4, cols[i % 4]) +
        Cn(x - 0.9, y + 4, 0.9, '#fff', 'opacity=".8"') + `<g class="gl" style="animation-delay:${(-i * 0.55).toFixed(2)}s">${Cn(x, y + 5.5, 4.8, cols[i % 4], 'opacity=".35"')}</g>`).join('') + g.ends;
    } },
  { id: 'd_garland_flags', n: 'Гирлянда-флажки', c: 'decor', p: 90, st: 'pastel', pl: 'wall', w: 150, h: 46, svg: () => {
      const g = swoop(150, 6, 10, 5), cols = ['#FFC2D6', '#FFF4E6', '#C8B5F3', '#BFE3D4', '#FFE08A'];
      return st(g.d, '#E8B6C6', 1.4) + g.pts.map(([x, y], i) => P(`M${x - 7} ${y - 1} L${x + 7} ${y - 1} L${x} ${y + 14} Z`, cols[i % 5]) +
        (i % 2 ? heart(x, y + 4, 2.2, '#FFFFFF', '') : Cn(x - 2, y + 3, 0.9, '#fff') + Cn(x + 2, y + 3, 0.9, '#fff') + Cn(x, y + 6.5, 0.9, '#fff'))).join('') + g.ends;
    } },
  { id: 'd_garland_flowers', n: 'Цветочная гирлянда', c: 'decor', p: 180, st: 'pastel', pl: 'wall', w: 156, h: 48, svg: () => {
      const g = swoop(156, 6, 11, 7), cols = ['#F6B3C4', '#FFFFFF', '#E7DBF6', '#FFD9A8'];
      return st(g.d, '#8FB98A', 1.6) + g.pts.map(([x, y], i) => lf(x - 4, y + 1, i % 2 ? 30 : -30, '#9FCB98') + lf(x + 4, y + 2, i % 2 ? -150 : 150, '#B5D7A8')).join('') +
        g.pts.map(([x, y], i) => i % 2 ? flower5(x, y + 1, 3, cols[(i >> 1) % 4], '#FFE08A') : peony(x, y + 1, 4.2, '#F6B3C4', '#FCE3EA')).join('') +
        [[28, 22], [62, 24], [94, 22], [126, 24]].map(([x, y]) => st(`M${x} ${y - 6} Q${x + 2} ${y} ${x} ${y + 6}`, '#8FB98A', 1) + Cn(x, y + 7, 1.6, '#FFFFFF', `stroke="${OL}" stroke-width=".7"`)).join('') + g.ends;
    } },
  { id: 'd_garland_stars', n: 'Мерцающая гирлянда со звёздами', c: 'decor', p: 460, r: 1, st: 'pastel', pl: 'wall', w: 150, h: 64, svg: () => {
      const g = swoop(150, 6, 9, 4), cols = [['#F3D9B4', GL_GOLD], ['#E8B8C5', GL_PINK], ['#CBB9EA', GL_LILAC], ['#F7F1EA', GL_SNOW]];
      return st(g.d, '#E3C79A', 1.3) + g.pts.map(([x, y], i) => {
        const L = 8 + (i % 3) * 7, cy = y + L + 6, [c, o] = cols[i % 4];
        return st(`M${x} ${y} L${x} ${cy - 6}`, '#E3C79A', 0.9) + star5(x, cy, 7, 3, c) + shimmer(inEll(x, cy, 4.4, 4.4), [x - 5, cy - 5, x + 5, cy + 5], 12, 60 + i, o, 0.7, i % 2);
      }).join('') + g.ends;
    } },

  /* ---- цветы ---- */
  { id: 'd_peonies', n: 'Пионы в фарфоровой вазе', c: 'decor', p: 170, st: 'clean', pl: 'floor', w: 54, h: 72, svg: () =>
      shadow(27, 70, 18) + lf(12, 36, -40, '#9FCB98', 7, 3) + lf(42, 34, 40, '#9FCB98', 7, 3) + lf(20, 42, -70, '#B5D7A8', 6, 2.6) +
      peony(17, 30, 8, '#F6B3C4', '#F9CCD8') + peony(37, 28, 8.5, '#FCE3EA', '#FFF1F5') + peony(27, 17, 8, '#F9CCD8', '#FFE6EE') + Cn(10, 20, 1.4, '#fff') + Cn(44, 18, 1.4, '#fff') + Cn(27, 6, 1.4, '#fff') +
      P('M16 42 Q11 58 18 68 L36 68 Q43 58 38 42 Z', PORC) + st('M20 48 Q18 58 21 64', '#fff', 1.6, 'opacity=".8"') + rose(27, 56, 2.6) + R(15, 40, 24, 4, 2, PORC_S) + bow(27, 44, '#F6B3C4', 0.36) },
  { id: 'd_tulip_pot', n: 'Тюльпаны в горшочке', c: 'decor', p: 90, st: 'pastel', pl: 'floor', w: 44, h: 58, svg: () =>
      shadow(22, 56, 16) + st('M22 40 L14 18 M22 40 L22 12 M22 40 L30 17', '#6FBF8E', 2) + lf(15, 32, -60, '#7FC79A', 7, 2.8) + lf(29, 30, 60, '#7FC79A', 7, 2.8) +
      tulipB(14, 18, '#FF9EBB') + tulipB(22, 12, '#FFC2D6') + tulipB(30, 17, '#F7A9C2') +
      P('M8 38 L36 38 L32 56 L12 56 Z', '#F4C7B5') + R(6, 34, 32, 6, 2.5, '#EBB4A0') + heart(22, 47, 3, '#FFFFFF', '') },
  { id: 'd_hydrangea', n: 'Гортензия в кувшине', c: 'decor', p: 150, st: 'pastel', pl: 'floor', w: 56, h: 64, svg: () => {
      const blooms = [[17, 22, 11, '#CFE0FA', '#AFC8F2'], [38, 20, 11, '#E7DBF6', '#CDB8F2'], [28, 12, 9, '#F9D9E6', '#F2B8CF']];
      return shadow(28, 62, 18) + lf(10, 32, -40, '#8FC49A', 7, 3) + lf(46, 30, 40, '#8FC49A', 7, 3) +
        blooms.map(([x, y, r, c1, c2]) => C(x, y, r, c1) + [[0, 1], [r * 0.42, 6], [r * 0.74, 10]].map(([rr, n], k) => Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n + k * 0.5; return floret(+(x + rr * Math.cos(t)).toFixed(1), +(y + rr * Math.sin(t)).toFixed(1), (i + k) % 3 ? c2 : '#FFFFFF', 0.72); }).join('')).join('')).join('') +
        P('M18 36 Q12 46 16 60 L40 60 Q44 46 38 36 Z', '#FFFFFF') + st('M40 40 Q48 42 46 50 Q44 54 40 52', OL, 4.2) + st('M40 40 Q48 42 46 50 Q44 54 40 52', '#FFFFFF', 2.2) +
        [[22, 44], [30, 50], [34, 42], [24, 54]].map(([x, y]) => Cn(x, y, 1.3, '#AFC8F2')).join('') + R(16, 34, 24, 4, 2, '#F1EAF7');
    } },
  { id: 'd_daisy_jar', n: 'Ромашки в баночке', c: 'decor', p: 55, st: 'clean', pl: 'floor', w: 32, h: 48, svg: () =>
      shadow(16, 46, 11) + st('M16 30 L9 12 M16 30 L17 7 M16 30 L24 13', '#6FBF8E', 1.4) + flower5(9, 12, 3, '#FFFFFF', '#FFD35A') + flower5(17, 7, 3.2, '#FFFFFF', '#FFD35A') + flower5(24, 13, 2.8, '#FFFFFF', '#FFD35A') +
      `<rect class="o" x="7" y="26" width="18" height="20" rx="4" fill="rgba(220,238,255,.55)"/>` + Rn(9, 33, 14, 11, 3, 'rgba(160,205,240,.45)') + st('M10 29 L10 42', '#fff', 1.4, 'opacity=".8"') + R(6, 23, 20, 4, 2, '#F3D9B4') + bow(16, 27, '#FFC2D6', 0.25) },
  { id: 'd_flower_basket', n: 'Корзинка с цветами', c: 'decor', p: 130, st: 'autumn', pl: 'floor', w: 62, h: 52, svg: () =>
      shadow(31, 50, 24) + st('M12 26 Q31 -2 50 26', OL, 5) + st('M12 26 Q31 -2 50 26', '#E3B983', 3) +
      lf(14, 24, -30, '#9FCB98', 6, 2.6) + lf(48, 22, 30, '#9FCB98', 6, 2.6) + peony(20, 22, 6, '#F6B3C4', '#F9CCD8') + flower5(32, 19, 4, '#FFFFFF', '#FFD35A') + peony(43, 22, 5.5, '#FFD9A8', '#FFEBD2') + tulipB(27, 25, '#C8B5F3') + tulipB(37, 26, '#FF9EBB') +
      P('M6 28 L56 28 L50 50 L12 50 Z', '#E3B983') + [34, 40, 46].map(y => st(`M${8 + (y - 28) * 0.27} ${y} L${54 - (y - 28) * 0.27} ${y}`, '#C9955E', 1.2)).join('') +
      [14, 22, 30, 38, 46].map(x => st(`M${x} 30 L${x + (x - 31) * -0.05} 48`, '#C9955E', 1)).join('') + R(4, 26, 54, 5, 2.5, '#D6A56E') + bow(31, 30, '#FFC2D6', 0.35) },

  /* ---- КУХНЯ ---- */
  { id: 'k_hutch', n: 'Буфет с посудой', c: 'furniture', p: 380, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 92, h: 160, svg: () =>
      shadow(46, 158, 40) + st('M10 150 L10 158 M82 150 L82 158', '#C9A27E', 3) +
      R(10, 8, 72, 60, 6, '#CFEFE6') + R(6, 2, 80, 8, 3, '#B5E3D1') + scallops(10, 82, 11, 2.2, '#B5E3D1', 6) +
      Rn(16, 14, 28, 50, 3, '#F4FBF8') + Rn(48, 14, 28, 50, 3, '#F4FBF8') + st('M16 34 L44 34 M16 50 L44 50 M48 34 L76 34 M48 50 L76 50', '#B5E3D1', 1.6) +
      [[23, 26, '#FFD3E0'], [37, 26, '#CFE0FA'], [55, 26, '#FFF1A8'], [69, 26, '#FFD3E0']].map(([x, y, c]) => C(x, y, 6.5, '#FFFFFF') + Cn(x, y, 3.8, c)).join('') +
      [[20, 44, '#FFB3CC'], [30, 44, '#C8B5F3'], [40, 44, '#9CCBF5'], [52, 44, '#FFC79E'], [62, 44, '#FFB3CC'], [72, 44, '#BFE3D4']].map(([x, y, c]) => R(x - 3.5, y - 6, 7, 6, 2, c) + st(`M${x + 3.5} ${y - 4.5} Q${x + 6} ${y - 3} ${x + 3.5} ${y - 1.5}`, c, 1.2)).join('') +
      R(18, 54, 24, 8, 3, '#FFFFFF') + Cn(24, 58, 1.6, '#FF9EBB') + Cn(30, 58, 1.6, '#FF9EBB') + Cn(36, 58, 1.6, '#FF9EBB') + R(52, 54, 20, 8, 3, '#F3D9B4') +
      `<rect x="16" y="14" width="28" height="50" rx="3" fill="rgba(255,255,255,.28)" stroke="${OL}" stroke-width="1.4"/><rect x="48" y="14" width="28" height="50" rx="3" fill="rgba(255,255,255,.28)" stroke="${OL}" stroke-width="1.4"/>` +
      st('M20 20 L28 16 M20 28 L34 18 M52 20 L60 16 M52 28 L66 18', '#FFFFFF', 1.6, 'opacity=".9"') + C(43, 40, 1.6, 'url(#gGold)') + C(49, 40, 1.6, 'url(#gGold)') +
      R(4, 72, 84, 80, 6, '#FFF8F2') + R(0, 66, 92, 8, 3, '#E8D5C0') + st('M46 76 L46 148', '#EEE2D6', 1.6) + R(10, 80, 32, 30, 4, '#FFFFFF') + R(50, 80, 32, 30, 4, '#FFFFFF') +
      heart(26, 95, 5.5, '#CFEFE6', '') + heart(66, 95, 5.5, '#CFEFE6', '') + R(8, 116, 76, 14, 4, '#FFFFFF') + R(8, 134, 76, 14, 4, '#FFFFFF') +
      R(40, 121, 12, 3.4, 1.7, 'url(#gGold)') + R(40, 139, 12, 3.4, 1.7, 'url(#gGold)') + C(41, 96, 1.8, 'url(#gGold)') + C(51, 96, 1.8, 'url(#gGold)') },
  { id: 'k_sink', n: 'Мойка с занавесочкой', c: 'furniture', p: 260, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 100, h: 104, svg: () =>
      shadow(50, 102, 44) + R(4, 40, 92, 62, 5, '#FFFFFF') +
      `<path class="o" d="M8 46 L92 46 L92 98 Q71 102 50 98 Q29 102 8 98 Z" fill="#FFE3EC"/>` + [16, 26, 36, 46, 56, 66, 76, 86].map(x => Rn(x - 2.5, 47, 5, 50, 0, 'rgba(244,166,191,.35)')).join('') +
      [56, 66, 76, 86].map(y => Rn(9, y - 2.5, 82, 5, 0, 'rgba(244,166,191,.35)')).join('') + st('M50 47 L50 98', '#F4A6BF', 1.4) + scallops(10, 90, 99, 2.4, '#FFFFFF', 5.3) +
      R(0, 34, 100, 8, 3, '#E8D5C0') + Rn(22, 35, 40, 3.4, 1.7, '#C9DDF2') +
      st('M42 35 L42 20 Q42 14 49 14 Q55 14 55 20 L55 22', OL, 5.4) + st('M42 35 L42 20 Q42 14 49 14 Q55 14 55 20 L55 22', '#DDE3EC', 3) + R(36, 26, 5, 4, 1.5, '#FFB3CC') + drop(55, 27, 0) + drop(55, 27, 3) +
      R(66, 20, 26, 15, 3, '#F3E6D6') + [70, 76, 82, 88].map(x => st(`M${x} 32 L${x} 21`, '#C9955E', 1)).join('') + C(74, 18, 7, '#FFFFFF') + Cn(74, 18, 4, '#FFD3E0') + C(84, 19, 6, '#FFFFFF') + Cn(84, 19, 3.4, '#CFE0FA') +
      R(10, 22, 8, 13, 3, '#FFB3CC') + R(12, 18, 4, 5, 1.5, '#FFFFFF') + heart(14, 29, 2, '#FFFFFF', '') + C(28, 31, 2.6, 'rgba(255,255,255,.7)') + C(32, 28, 2, 'rgba(255,255,255,.7)') },
  { id: 'k_chair', n: 'Стульчик с подушечкой', c: 'furniture', p: 110, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 44, h: 80, svg: () =>
      shadow(22, 78, 18) + st('M8 50 L6 78 M36 50 L38 78 M14 52 L14 74 M30 52 L30 74', OL, 4.4) + st('M8 50 L6 78 M36 50 L38 78 M14 52 L14 74 M30 52 L30 74', '#FFFFFF', 2.4) +
      R(8, 4, 28, 40, 9, '#FFFFFF') + heart(22, 22, 6.5, '#FFD3E0', '') + st('M14 10 Q22 6 30 10', '#F4D3DE', 1.2) +
      R(3, 44, 38, 7, 3, '#FFFFFF') + R(5, 37, 34, 9, 4.5, '#FFC2D6') + Cn(14, 41.5, 1.2, '#F48FB1') + Cn(22, 41.5, 1.2, '#F48FB1') + Cn(30, 41.5, 1.2, '#F48FB1') },
  { id: 'k_rug', n: 'Коврик-вафелька', c: 'furniture', p: 80, st: 'pastel', rm: 'kitchen', pl: 'rug', w: 120, h: 36, svg: () =>
      R(2, 4, 116, 28, 14, '#FFE3EC') + R(8, 8, 104, 20, 10, '#FFD3E0') +
      [12, 16, 20, 24].map(y => st(`M14 ${y} L106 ${y}`, '#F7BBD0', 1)).join('') + [20, 30, 40, 50, 60, 70, 80, 90, 100].map(x => st(`M${x} 9 L${x} 27`, '#F7BBD0', 1)).join('') +
      heart(60, 18, 4, '#FFFFFF', '') + [8, 16, 24].map(y => st(`M2 ${y + 2} L-3 ${y + 2} M118 ${y + 2} L123 ${y + 2}`, '#F7BBD0', 1.6)).join('') },
  { id: 'k_cups_shelf', n: 'Полочка с чашками', c: 'decor', p: 120, st: 'clean', rm: 'kitchen', pl: 'wall', w: 92, h: 50, svg: () => {
      const cup = (x, y, c) => st(`M${x} ${y - 3} L${x} ${y}`, '#C9A27E', 1) + R(x - 5.5, y, 11, 9, 3, c) + st(`M${x + 5.5} ${y + 2} Q${x + 9} ${y + 4.5} ${x + 5.5} ${y + 7}`, c, 1.4) + Cn(x - 2, y + 3.5, 1, '#fff', 'opacity=".7"');
      return R(2, 22, 88, 6, 3, '#E3C79A') + st('M10 28 L14 36 M82 28 L78 36', '#C9A27E', 2.4) +
        cup(18, 31, '#FFC2D6') + cup(38, 31, '#CFE0FA') + cup(58, 31, '#FFF1A8') + cup(76, 31, '#E7DBF6') +
        E(20, 14, 10, 8, '#FFFFFF') + R(16, 4, 8, 4, 2, '#FFFFFF') + C(20, 3, 1.6, '#FFB3CC') + st('M30 12 Q35 10 35 6', '#FFFFFF', 2.6) + [[16, 14], [22, 16], [19, 11]].map(([x, y]) => Cn(x, y, 1.1, '#FFB3CC')).join('') +
        R(42, 8, 12, 14, 3, 'rgba(220,238,255,.7)') + R(41, 5, 14, 4, 2, '#F3D9B4') + Rn(44, 13, 8, 8, 2, '#E9A35A') +
        R(62, 10, 10, 12, 3, '#BFE3D4') + R(74, 12, 10, 10, 3, '#FFD9A8') + heart(67, 16, 2, '#fff', '');
    } },
  { id: 'k_pots_rail', n: 'Кастрюльки на рейлинге', c: 'decor', p: 130, st: 'basic', rm: 'kitchen', pl: 'wall', w: 100, h: 50, svg: () =>
      st('M4 6 L96 6', OL, 4.4) + st('M4 6 L96 6', '#DDE3EC', 2.4) + C(4, 6, 2.6, '#C9CED8') + C(96, 6, 2.6, '#C9CED8') +
      [14, 34, 54, 72, 88].map(x => st(`M${x} 6 Q${x + 3} 9 ${x} 12`, '#AEB6C4', 1.2)).join('') +
      st('M14 12 L14 24', '#C9CED8', 2.4) + C(14, 32, 9, '#FFB3CC') + Cn(14, 32, 6, '#F48FB1', 'opacity=".35"') +
      st('M34 12 L34 30', '#C9CED8', 1.8) + E(34, 33, 5, 3.4, '#DDE3EC') +
      st('M54 12 L54 22', '#C9CED8', 1.6) + `<path class="o" d="M54 22 Q46 34 54 42 Q62 34 54 22 Z" fill="none"/>` + st('M54 22 Q50 34 54 42 Q58 34 54 22', '#AEB6C4', 0.9) +
      P('M66 14 L78 14 L80 34 Q80 40 72 40 Q64 40 64 34 Z', '#FFC2D6') + R(65, 13, 14, 5, 2, '#FFFFFF') + heart(72, 28, 3.4, '#FFFFFF', '') +
      st('M88 12 L88 18', '#C9CED8', 1.6) + R(82, 18, 12, 24, 4, '#FFFFFF') + [24, 30, 36].map(y => st(`M83 ${y} L93 ${y}`, '#FFC2D6', 1.4)).join('') },
  { id: 'k_clock', n: 'Часы-тарелочка', c: 'decor', p: 100, st: 'pastel', rm: 'kitchen', pl: 'wall', w: 44, h: 44, svg: () => {
      const d = new Date(), ha = ((d.getHours() % 12) + d.getMinutes() / 60) * 30 * Math.PI / 180, ma = d.getMinutes() * 6 * Math.PI / 180;
      const hand = (a, L) => `M22 22 L${(22 + L * Math.sin(a)).toFixed(1)} ${(22 - L * Math.cos(a)).toFixed(1)}`;
      let rim = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; rim += C((22 + 18.5 * Math.cos(a)).toFixed(1), (22 + 18.5 * Math.sin(a)).toFixed(1), 3.2, '#FFD3E0'); }
      return rim + C(22, 22, 18, '#FFFFFF') + Cn(22, 22, 14.5, '#FFF7FA') + [0, 3, 6, 9].map(i => { const a = i * Math.PI / 6; return heart(+(22 + 12 * Math.sin(a)).toFixed(1), +(22 - 12 * Math.cos(a)).toFixed(1), 1.6, '#F4A6BF', ''); }).join('') +
        [1, 2, 4, 5, 7, 8, 10, 11].map(i => { const a = i * Math.PI / 6; return Cn((22 + 12 * Math.sin(a)).toFixed(1), (22 - 12 * Math.cos(a)).toFixed(1), 0.9, '#E3B9C8'); }).join('') +
        st(hand(ha, 7.5), OL, 2.2) + st(hand(ma, 11), OL, 1.4) + C(22, 22, 1.8, 'url(#gGold)');
    } },
  { id: 'k_kettle', n: 'Чайник в горошек', c: 'decor', p: 70, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 42, h: 38, svg: () =>
      shadow(20, 36, 15) + st('M10 16 Q20 0 30 16', OL, 4.2) + st('M10 16 Q20 0 30 16', '#F3D9B4', 2.2) + P('M32 26 L41 15 L38 13 L30 20 Z', '#FFFFFF') +
      E(20, 25, 14, 11, '#FFFFFF') + [[12, 22], [20, 28], [28, 22], [16, 32], [25, 32], [20, 19]].map(([x, y]) => Cn(x, y, 1.6, '#FF9EBB')).join('') +
      E(20, 14.5, 7, 2.6, '#FFD3E0') + C(20, 11, 2, '#FF9EBB') + steam(39, 10, 0) + steam(40, 9, 1.2) },
  { id: 'k_mixer', n: 'Розовый миксер', c: 'decor', p: 150, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 42, h: 48, svg: () =>
      shadow(21, 46, 17) + R(4, 40, 34, 6, 3, '#F4A6BF') + P('M6 42 L6 18 Q6 8 16 8 L34 8 Q40 8 40 14 L40 20 Q40 24 34 24 L16 24 L16 42 Z', '#F7B7CB') +
      st('M28 24 L28 30', '#C9CED8', 1.6) + P('M18 28 L38 28 Q38 40 28 42 Q18 40 18 28 Z', '#E8EEF6') + st('M21 31 Q28 34 35 31', '#FFFFFF', 1.4, 'opacity=".9"') +
      E(28, 28, 10, 2.4, '#FFF4E6') + C(12, 14, 1.8, '#FFFFFF') + st('M22 12 L34 12', '#FFD3E0', 1.6) + heart(11, 32, 2.4, '#FFFFFF', '') },
  { id: 'k_toaster', n: 'Тостер с тостами', c: 'decor', p: 110, st: 'basic', rm: 'kitchen', pl: 'floor', w: 46, h: 42, svg: () =>
      shadow(23, 40, 18) + A('bob', R(10, 2, 11, 15, 4, '#F2C98E') + Rn(12, 4, 7, 11, 3, '#FBE3B8') + R(25, 4, 11, 13, 4, '#F2C98E') + Rn(27, 6, 7, 9, 3, '#FBE3B8') + Rn(28, 6, 5, 3, 1, '#FFF6C9')) +
      R(4, 14, 38, 24, 9, '#BFE3D4') + Rn(9, 14.5, 14, 3, 1.5, '#7FA89A') + Rn(23, 14.5, 14, 3, 1.5, '#7FA89A') + R(40, 20, 4, 8, 2, '#FFFFFF') +
      st('M9 22 Q10 31 16 34', '#FFFFFF', 1.8, 'opacity=".7"') + C(32, 28, 2.2, '#FFB3CC') + st('M8 38 L8 40 M38 38 L38 40', OL, 2.4) },
  { id: 'k_coffee', n: 'Кофемашина', c: 'decor', p: 240, st: 'clean', rm: 'kitchen', pl: 'floor', w: 44, h: 56, svg: () =>
      shadow(22, 54, 18) + R(8, 14, 28, 36, 4, '#FFF8F2') + R(4, 4, 36, 13, 5, '#D9B48E') + C(31, 10, 2.2, '#FFB3CC') + C(24, 10, 1.6, '#FFFFFF') +
      Rn(12, 22, 20, 22, 3, '#5A4F63') + R(18, 22, 8, 5, 1.5, '#C9CED8') + A('drop', Cn(22, 30, 1.2, '#8A5A3C')) +
      R(15, 36, 14, 10, 3.5, '#FFFFFF') + st('M29 38 Q33 40 29 43', '#FFFFFF', 1.6) + heart(22, 41, 1.8, '#FFC2D6', '') + steam(19, 34, 0) + steam(25, 33, 1.1) + R(2, 48, 40, 5, 2.5, '#D9B48E') },
  { id: 'k_bread', n: 'Корзинка с круассанами', c: 'decor', p: 85, st: 'autumn', rm: 'kitchen', pl: 'floor', w: 56, h: 36, svg: () => {
      const cro = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})">` + E(x - 6, y + 1.5, 4, 3, '#E9B46E') + E(x + 6, y + 1.5, 4, 3, '#E9B46E') + E(x, y, 6, 4.6, '#F2C27E') + st(`M${x - 3} ${y - 4} Q${x - 1} ${y} ${x - 3} ${y + 4} M${x + 3} ${y - 4} Q${x + 1} ${y} ${x + 3} ${y + 4}`, '#C98A45', 1) + '</g>';
      return shadow(28, 34, 22) + `<g transform="rotate(-18 30 12)">` + R(14, 8, 34, 9, 4.5, '#E9B46E') + st('M22 10 L19 15 M30 10 L27 15 M38 10 L35 15', '#C98A45', 1.2) + '</g>' +
        cro(18, 16, -12) + cro(36, 15, 10) + P('M4 18 L52 18 L47 34 L9 34 Z', '#E3B983') + st('M7 24 L49 24 M8 29 L48 29', '#C9955E', 1.1) + R(2, 16, 52, 5, 2.5, '#D6A56E') +
        Rn(16, 20, 24, 6, 1, '#FFF4E6') + st('M16 20 L40 20', '#F48FB1', 1, 'stroke-dasharray="2 2"');
    } },
  { id: 'k_strawb', n: 'Миска клубники', c: 'decor', p: 45, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 38, h: 26, svg: () =>
      shadow(19, 24, 15) + strawb(11, 9, 1) + strawb(19, 6, 1.1) + strawb(27, 9, 1) + strawb(15, 11, 0.9) + strawb(23, 11, 0.9) +
      P('M3 12 L35 12 Q34 24 19 24 Q4 24 3 12 Z', '#FFFFFF') + [9, 15, 21, 27].map(x => Cn(x, 17, 1.3, '#9CCBF5')).join('') + st('M3 12 L35 12', '#CFE0FA', 1.6) },
  { id: 'k_macarons', n: 'Макаруны на подставке', c: 'decor', p: 140, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 42, h: 56, svg: () => {
      const mac = (x, y, c) => E(x, y - 2, 5, 2.6, c) + Rn(x - 4.4, y - 1.2, 8.8, 2.2, 1, '#FFF8F2') + E(x, y + 2, 5, 2.6, c);
      return shadow(21, 54, 16) + st('M21 6 L21 52', 'url(#gGold)', 2) + C(21, 5, 2.4, 'url(#gGold)') +
        E(21, 49, 18, 3.4, '#FFFFFF') + mac(10, 43, '#FFC2D6') + mac(21, 42, '#C8B5F3') + mac(32, 43, '#BFE3D4') + mac(15, 38, '#FFF1A8') + mac(27, 38, '#FFD9A8') +
        E(21, 30, 13, 2.8, '#FFFFFF') + mac(14, 24, '#FFD9A8') + mac(28, 24, '#FFC2D6') + mac(21, 19, '#BFE3D4') + E(21, 13, 8, 2, '#FFFFFF') + mac(21, 9, '#C8B5F3');
    } },
  { id: 'k_cake_dome', n: 'Торт под стеклянным колпаком', c: 'decor', p: 980, r: 1, st: 'lux', rm: 'kitchen', pl: 'floor', w: 52, h: 68, svg: () =>
      shadow(26, 66, 22) + E(26, 62, 23, 4.2, 'url(#gGold)') + st('M26 58 L26 62', 'url(#gGold)', 3) + E(26, 58, 18, 3, '#FFFFFF') +
      R(11, 38, 30, 19, 5, '#FBEFF3') + R(15, 26, 22, 14, 5, '#F6D6E0') + scallops(13, 39, 40, 2, '#FFFFFF', 4.3) + scallops(17, 35, 28, 1.8, '#FFFFFF', 3.6) +
      shimmer(inAny(inPoly([[12, 39], [40, 39], [40, 56], [12, 56]]), inPoly([[16, 27], [36, 27], [36, 39], [16, 39]])), [11, 26, 41, 57], 50, 71, GL_SNOW, 0.8, 0) +
      rose(22, 24, 2.8) + rose(30, 24, 2.6, '#FCE3EA') + Cn(26, 21.5, 1.6, '#E8506E') + lf(18, 24, -20, '#A9C9A0', 2.8, 1.3) +
      `<path d="M5 60 L5 28 Q5 6 26 6 Q47 6 47 28 L47 60 Z" fill="rgba(226,240,255,.22)" stroke="#9FB4CC" stroke-width="1.4"/>` +
      st('M11 50 L11 28 Q11 16 20 12', '#FFFFFF', 2.4, 'opacity=".85"') + st('M41 40 L41 30', '#FFFFFF', 1.6, 'opacity=".6"') + C(26, 5, 3, 'url(#gGold)') +
      `<g class="fl" style="animation-delay:.6s">${star4(15, 14, 3, '#FFFFFF')}</g>` + `<g class="fl" style="animation-delay:2.4s">${star4(42, 46, 2.4, '#FFFFFF')}</g>` }
];
COZY_ITEMS.forEach(it => { it.r = it.r || 0; ITEMS.push(it); ITEM[it.id] = it; });
