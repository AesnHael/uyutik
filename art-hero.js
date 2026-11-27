'use strict';
/* =========================================================
   Уютик — графика героини и одежды (всё нарисовано в SVG)
   ========================================================= */
const OL = '#6E4B5E', SKIN = '#FFE6D6', SKIN_S = '#F7C9B2',
  HAIR = '#EDC77F', HAIR_S = '#CF9F55', HAIR_H = '#FBE6B4';
const ARM_L = 'M79 166 Q67 196 65 228', ARM_R = 'M121 166 Q133 196 135 228';
const LEG_L = 'M91 228 L89 294', LEG_R = 'M109 228 L111 294';

/* ---------- маленькие помощники рисования ---------- */
function st(d, c, w, ex = '') { return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`; }
function ost(d, c, w, ex = '') { return st(d, OL, w + 3, ex) + st(d, c, w, ex); }
function P(d, f, ex = '') { return `<path class="o" d="${d}" fill="${f}" ${ex}/>`; }
function Pn(d, f, ex = '') { return `<path d="${d}" fill="${f}" ${ex}/>`; }
function C(cx, cy, r, f, ex = '') { return `<circle class="o" cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${ex}/>`; }
function Cn(cx, cy, r, f, ex = '') { return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${ex}/>`; }
function E(cx, cy, rx, ry, f, ex = '') { return `<ellipse class="o" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`; }
function En(cx, cy, rx, ry, f, ex = '') { return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`; }
function R(x, y, w, h, rx, f, ex = '') { return `<rect class="o" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${ex}/>`; }
function Rn(x, y, w, h, rx, f, ex = '') { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${ex}/>`; }
function star4(cx, cy, r, f = '#fff', ex = '') {
  return `<path d="M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z" fill="${f}" ${ex}/>`;
}
function star5(cx, cy, Ro, Ri, f, cls = 'o', ex = '') {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? Ri : Ro, a = -Math.PI / 2 + i * Math.PI / 5;
    d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1) + ' ';
  }
  return `<path class="${cls}" d="${d}Z" fill="${f}" ${ex}/>`;
}
function heartD(cx, cy, s) {
  return `M${cx} ${cy + s * 0.9} C${cx - s * 1.25} ${cy + s * 0.05} ${cx - s * 1.05} ${cy - s * 0.85} ${cx - s * 0.45} ${cy - s * 0.85} C${cx - s * 0.15} ${cy - s * 0.85} ${cx} ${cy - s * 0.6} ${cx} ${cy - s * 0.4} C${cx} ${cy - s * 0.6} ${cx + s * 0.15} ${cy - s * 0.85} ${cx + s * 0.45} ${cy - s * 0.85} C${cx + s * 1.05} ${cy - s * 0.85} ${cx + s * 1.25} ${cy + s * 0.05} ${cx} ${cy + s * 0.9} Z`;
}
function heart(cx, cy, s, f, cls = 'o', ex = '') { return `<path class="${cls}" d="${heartD(cx, cy, s)}" fill="${f}" ${ex}/>`; }
function qpt(x0, y0, x1, y1, x2, y2, t) { const u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]; }

/* ---------- части тела ---------- */
function torso(f, b = 222, fl = 0, ex = '') { return P(`M80 158 Q100 152 120 158 Q128 162 129 172 L${126 + fl} ${b} Q100 ${b + 5} ${74 - fl} ${b} L71 172 Q72 162 80 158 Z`, f, ex); }
function sleeves(c, len, w = 16) { const da = `stroke-dasharray="${len} 400"`; return [ARM_L, ARM_R].map(d => st(d, OL, w + 3, da) + st(d, c, w, da)).join(''); }
function cuffs(c, len, w = 16, cl = 6) { const da = `stroke-dasharray="0 ${len - cl} ${cl} 400"`; return [ARM_L, ARM_R].map(d => st(d, c, w, da)).join(''); }
function skirt(c, top, bot, fl, ex = '') { return P(`M76 ${top} L124 ${top} L${124 + fl} ${bot} Q100 ${bot + 6} ${76 - fl} ${bot} Z`, c, ex); }
function band(c, top, h = 6) { return P(`M75.5 ${top} L124.5 ${top} L125 ${top + h} L75 ${top + h} Z`, c); }
function pleats(top, bot, fl, c, n = 8, w = 1.4) {
  let s = '';
  for (let i = 1; i < n; i++) {
    const t = i / n, xt = 76 + 48 * t, xb = (76 - fl) + (48 + 2 * fl) * t, yb = bot + 5.5 * (1 - Math.pow(2 * t - 1, 2));
    s += st(`M${xt.toFixed(1)} ${top + 6} L${xb.toFixed(1)} ${(yb - 1).toFixed(1)}`, c, w);
  }
  return s;
}
function skirtLine(top, bot, fl, y, c, w = 1.6) {
  const k = (y - top) / (bot - top), xl = 76 - fl * k + 1, xr = 124 + fl * k - 1;
  return st(`M${xl.toFixed(1)} ${y} L${xr.toFixed(1)} ${y}`, c, w);
}
function scallops(x0, x1, y, r, f, step) { let s = ''; for (let x = x0; x <= x1 + 0.1; x += step) s += C(x.toFixed(1), y, r, f); return s; }

const BODY = {
  legs: ost(LEG_L, SKIN, 13) + ost(LEG_R, SKIN, 13),
  arms: ost(ARM_L, SKIN, 12) + ost(ARM_R, SKIN, 12),
  torso:
    P('M93 134 L107 134 L108 160 Q100 164 92 160 Z', SKIN) +
    Pn('M93 140 Q100 147 107 140 L107 147 Q100 151 93 147 Z', SKIN_S) +
    torso(SKIN) +
    P('M80 172 Q100 178 120 172 L124 214 Q100 219 76 214 Z', '#F1E8FF') +
    st('M83 172 L84 161', '#F1E8FF', 2.4) + st('M117 172 L116 161', '#F1E8FF', 2.4) +
    P('M75 210 L125 210 L127 233 Q113 236 101 233 L100 229 L99 233 Q87 236 73 233 Z', '#F1E8FF'),
  hands: C(65, 228, 7, SKIN) + C(135, 228, 7, SKIN),
  head:
    E(49, 112, 6, 8, SKIN) + E(151, 112, 6, 8, SKIN) +
    P('M48 100 C48 64 72 46 100 46 C128 46 152 64 152 100 C152 128 132 146 100 146 C68 146 48 128 48 100 Z', SKIN) +
    En(69, 123, 8, 4.5, '#FF9BB4', 'opacity=".45"') + En(131, 123, 8, 4.5, '#FF9BB4', 'opacity=".45"') +
    `<g class="eyes">` + eye(80, 1) + eye(120, -1) + `</g>` +
    st('M72 93 Q79 89.5 86 91.5', HAIR_S, 2.2) + st('M114 91.5 Q121 89.5 128 93', HAIR_S, 2.2) +
    Cn(100, 119, 1.2, SKIN_S) +
    P('M94 126 Q100 133 106 126 Q100 128.5 94 126 Z', '#E8798F') + st('M93.5 126 Q100 131 106.5 126', OL, 1.8)
};
function eye(x, dir) {
  return En(x, 108, 9, 11.5, '#2B4A7A') + En(x, 110, 7.4, 9, '#5AA6EA') + En(x, 113.5, 5, 4.6, '#93D0F8') +
    Cn(x, 109, 3.3, '#1E2F55') + Cn(x - 3 * dir, 104.5, 3, '#fff') + Cn(x + 3.5 * dir, 113, 1.5, '#fff') +
    st(`M${x - 10} 101 Q${x} 94.5 ${x + 10} 101`, OL, 2.6) +
    st(`M${x - 9.5 * dir} ${101.5} L${x - 13 * dir} 98.5`, OL, 2);
}

/* ---------- причёски ---------- */
const FRINGE = 'M44 112 C38 62 66 36 102 37 C138 38 162 62 156 112 C152 100 147 90 141 84 C138 94 132 98 126 99 C124 90 120 82 114 78 C108 90 98 96 86 96 C90 90 92 84 92 80 C82 88 70 94 58 98 C54 102 48 106 44 112 Z';
const SIDE_L = 'M46 96 C38 122 40 150 52 166 C54 144 56 120 60 100 Z', SIDE_R = 'M154 96 C162 122 160 150 148 166 C146 144 144 120 140 100 Z';
const WISP_L = 'M46 98 C42 114 44 130 50 142 C52 126 54 110 58 100 Z', WISP_R = 'M154 98 C158 114 156 130 150 142 C148 126 146 110 142 100 Z';
const NAPE = 'M50 96 C46 124 52 142 62 150 L138 150 C148 142 154 124 150 96 Z';
const HL = st('M64 60 Q78 47 96 45', HAIR_H, 4, 'opacity=".9"') + st('M124 48 Q134 52 141 60', HAIR_H, 3, 'opacity=".8"');
const FRINGE_FULL = P(FRINGE, HAIR) + st('M104 46 Q110 66 114 78', HAIR_S, 1.5) + st('M86 50 Q90 70 92 80', HAIR_S, 1.5) + HL;
const LONG_BACK = 'M52 78 C26 118 28 196 40 238 C54 250 68 240 80 248 C92 254 108 254 120 248 C132 240 146 250 160 238 C172 196 174 118 148 78 Z';

function braid(x, y0, n, dir) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const y = y0 + i * 13, cx = x + (i % 2 ? 2 : -2) * dir;
    s += E(cx, y, 9, 9, HAIR) + st(`M${cx - 6} ${y - 2} Q${cx} ${y + 4} ${cx + 6} ${y - 2}`, HAIR_S, 1.4);
  }
  const yb = y0 + n * 13;
  s += P(`M${x - 6} ${yb - 4} L${x + 6} ${yb - 4} L${x + 8} ${yb + 10} Q${x} ${yb + 14} ${x - 8} ${yb + 10} Z`, HAIR) + E(x, yb - 4, 6, 3.5, '#FF9EBB');
  return s;
}

/* ---------- каталог одежды ---------- */
const CLOTHES = [
  /* ---- Причёски ---- */
  { id: 'hair_long', n: 'Длинные локоны', s: 'hair', p: 0, st: 'basic', vb: '14 18 172 240', L: {
      hb: P(LONG_BACK, HAIR) + st('M58 150 Q54 190 60 232', HAIR_S, 2.2) + st('M142 150 Q146 190 140 232', HAIR_S, 2.2) + st('M72 196 Q74 222 70 244', HAIR_S, 2) + st('M128 196 Q126 222 130 244', HAIR_S, 2),
      hf: P(SIDE_L, HAIR) + P(SIDE_R, HAIR) + FRINGE_FULL } },
  { id: 'hair_pony', n: 'Высокий хвост', s: 'hair', p: 60, st: 'pastel', vb: '20 10 172 220', L: {
      hb: P(NAPE, HAIR) + P('M124 50 C168 36 186 96 172 156 C166 186 154 204 148 214 C150 186 152 152 144 118 C138 92 128 70 116 58 Z', HAIR) + st('M150 70 Q172 110 160 170', HAIR_S, 2) + st('M140 90 Q154 130 152 180', HAIR_S, 1.8),
      hf: P(WISP_L, HAIR) + P(WISP_R, HAIR) + FRINGE_FULL + E(128, 45, 9, 6.5, '#FF9EBB', 'transform="rotate(-25 128 45)"') } },
  { id: 'hair_bun', n: 'Гладкий пучок', s: 'hair', p: 90, st: 'clean', vb: '24 6 152 160', L: {
      hb: P(NAPE, HAIR) + C(100, 32, 20, HAIR) + st('M88 30 Q100 18 112 30 Q106 42 94 36', HAIR_S, 2),
      hf: P('M46 106 C42 60 70 38 100 38 C130 38 158 60 154 106 C150 86 136 68 116 62 Q104 59 100 53 Q96 59 84 62 C64 68 50 86 46 106 Z', HAIR) + st('M70 70 Q80 52 98 44', HAIR_S, 1.6) + st('M130 70 Q120 52 102 44', HAIR_S, 1.6) + st('M60 64 Q72 50 90 44', HAIR_H, 3, 'opacity=".8"') } },
  { id: 'hair_braids', n: 'Две косички', s: 'hair', p: 120, st: 'autumn', vb: '24 18 152 230', L: {
      hb: P(NAPE, HAIR),
      hf: P(WISP_L, HAIR) + P(WISP_R, HAIR) + braid(50, 132, 6, 1) + braid(150, 132, 6, -1) + FRINGE_FULL } },
  { id: 'hair_bob', n: 'Каре с чёлкой', s: 'hair', p: 150, st: 'clean', vb: '24 18 152 165', L: {
      hb: P('M46 84 C36 120 40 158 52 168 Q100 176 148 168 C160 158 164 120 154 84 Z', HAIR),
      hf: P('M46 96 C40 124 42 150 52 168 L62 168 C58 144 58 118 60 98 Z', HAIR) + P('M154 96 C160 124 158 150 148 168 L138 168 C142 144 142 118 140 98 Z', HAIR) +
        P('M44 112 C38 62 66 36 100 36 C134 36 162 62 156 112 C155 102 152 94 148 90 Q100 98 52 90 C48 94 45 102 44 112 Z', HAIR) +
        st('M72 92 L74 74', HAIR_S, 1.4) + st('M92 94 L93 72', HAIR_S, 1.4) + st('M112 94 L111 72', HAIR_S, 1.4) + st('M130 92 L127 74', HAIR_S, 1.4) + HL } },
  { id: 'hair_space', n: 'Пучки-оладушки', s: 'hair', p: 200, st: 'pastel', vb: '24 16 152 160', L: {
      hb: P(NAPE, HAIR) + C(58, 50, 18, HAIR) + C(142, 50, 18, HAIR) + st('M50 46 Q58 38 66 46 Q62 54 54 52', HAIR_S, 1.8) + st('M134 46 Q142 38 150 46 Q146 54 138 52', HAIR_S, 1.8),
      hf: P(WISP_L, HAIR) + P(WISP_R, HAIR) + FRINGE_FULL + star4(58, 40, 5, '#FFF4B8') + star4(146, 58, 4, '#FFC2D6') } },
  { id: 'hair_waves', n: 'Голливудские волны', s: 'hair', p: 600, r: 1, st: 'lux', vb: '14 18 172 244', L: {
      hb: P('M52 78 C24 110 22 150 32 180 C22 200 30 230 46 240 C58 252 70 236 82 248 C94 258 106 258 118 248 C130 236 142 252 154 240 C170 230 178 200 168 180 C178 150 176 110 148 78 Z', HAIR) +
        st('M40 150 Q52 166 40 184 Q30 200 44 218', HAIR_S, 2) + st('M160 150 Q148 166 160 184 Q170 200 156 218', HAIR_S, 2) + st('M66 200 Q76 216 68 236', HAIR_S, 2) + st('M134 200 Q124 216 132 236', HAIR_S, 2),
      hf: P('M48 100 C40 124 46 146 40 170 C50 160 56 140 58 108 Z', HAIR) +
        P('M44 118 C34 62 70 34 106 36 C142 38 166 66 156 118 C150 98 140 82 126 74 C116 90 92 96 70 90 C60 98 50 108 44 118 Z', HAIR) +
        P('M150 94 C166 120 150 140 160 166 C164 180 156 196 146 200 C152 182 140 168 144 150 C148 130 138 116 144 100 Z', HAIR) +
        st('M70 88 Q96 84 118 66', HAIR_S, 1.6) + st('M62 62 Q80 46 104 44', HAIR_H, 4, 'opacity=".9"') + st('M152 120 Q146 134 154 150', HAIR_H, 2.5, 'opacity=".8"') } },

  /* ---- Верх ---- */
  { id: 'top_tee', n: 'Белая футболка', s: 'top', p: 0, st: 'basic', L: {
      sl: sleeves('#FFFFFF', 16),
      tp: torso('#FFFFFF', 218) + st('M88 159 Q100 168 112 159', '#E9DCE6', 2) + heart(100, 188, 7, '#FF9EBB') } },
  { id: 'top_tank', n: 'Рубчатый топ', s: 'top', p: 60, st: 'clean', L: {
      tp: P('M83 165 Q100 173 117 165 L122 170 Q127 192 124 214 Q100 219 76 214 Q73 192 78 170 Z', '#F7F1E8') + st('M84 166 L84 159', '#F7F1E8', 3) + st('M116 166 L116 159', '#F7F1E8', 3) +
        [86, 93, 100, 107, 114].map(x => st(`M${x} 176 L${x} 212`, '#EADFD0', 1.1)).join('') } },
  { id: 'top_cardigan', n: 'Кардиган-облачко', s: 'top', p: 95, st: 'pastel', L: {
      sl: sleeves('#FFBCD2', 56) + cuffs('#FFA6C3', 56),
      tp: torso('#FFFFFF', 214) + P('M80 158 Q86 160 92 164 L98 222 Q86 224 74 220 L71 172 Q72 162 80 158 Z', '#FFBCD2') + P('M120 158 Q114 160 108 164 L102 222 Q114 224 126 220 L129 172 Q128 162 120 158 Z', '#FFBCD2') +
        C(95, 182, 2.4, '#fff') + C(95.6, 196, 2.4, '#fff') + C(96.2, 210, 2.4, '#fff') + heart(84, 190, 3.5, '#FFF0F5', '') + heart(116, 200, 3.5, '#FFF0F5', '') } },
  { id: 'top_hoodie', n: 'Худи «Лаванда»', s: 'top', p: 120, st: 'pastel', L: {
      sl: sleeves('#C8B5F3', 58) + cuffs('#B6A0EC', 58),
      tp: torso('#C8B5F3', 234, 3) + band('#B6A0EC', 228, 6) + P('M84 206 L116 206 L120 224 L80 224 Z', '#B9A3EE') + P('M78 160 Q100 178 122 160 Q118 150 100 149 Q82 150 78 160 Z', '#B6A0EC') +
        st('M95 168 L94 186', '#fff', 2) + st('M105 168 L106 186', '#fff', 2) + star5(100, 194, 6, 2.8, '#FFF4B8') } },
  { id: 'top_blouse', n: 'Блузка с бантом', s: 'top', p: 110, st: 'clean', L: {
      sl: sleeves('#FFF8EC', 36, 17) + C(75, 170, 11, '#FFF8EC') + C(125, 170, 11, '#FFF8EC'),
      tp: torso('#FFF8EC', 216) + st('M100 168 L100 214', '#EFE3CF', 1.4) + C(100, 184, 1.6, '#E7D7BE') + C(100, 198, 1.6, '#E7D7BE') +
        P('M100 164 C92 156 84 160 87 167 C89 172 96 170 100 166 Z', '#3D3340') + P('M100 164 C108 156 116 160 113 167 C111 172 104 170 100 166 Z', '#3D3340') + P('M98 165 L94 180 L98 178 L100 168 L102 178 L106 180 L102 165 Z', '#3D3340') } },
  { id: 'top_sweater', n: 'Свитер «Горчица»', s: 'top', p: 140, st: 'autumn', L: {
      sl: sleeves('#E8A94E', 58) + cuffs('#D69638', 58),
      tp: torso('#E8A94E', 230, 2) + band('#D69638', 223, 7) + P('M86 158 Q100 168 114 158 L114 163 Q100 173 86 163 Z', '#D69638') +
        st('M100 170 Q95 178 100 186 Q105 194 100 202 Q95 210 100 220', '#D69638', 3) + st('M86 172 Q82 186 86 200 Q90 210 86 220', '#D69638', 2.2) + st('M114 172 Q118 186 114 200 Q110 210 114 220', '#D69638', 2.2) } },
  { id: 'top_xmas', n: 'Свитер со снежинками', s: 'top', p: 220, st: 'winter', L: {
      sl: sleeves('#E2505E', 58) + cuffs('#FFFFFF', 50, 16, 4) + cuffs('#C93C4B', 58),
      tp: torso('#E2505E', 230, 2) + band('#C93C4B', 223, 7) + Pn('M73 182 L127 182 L127.6 198 L72.4 198 Z', '#FFFFFF') +
        Pn('M74 190 L80 184 L86 190 L92 184 L98 190 L104 184 L110 190 L116 184 L122 190 L126 186 L126 194 L122 196 L116 192 L110 196 L104 192 L98 196 L92 192 L86 196 L80 192 L74 196 Z', '#3FA06A') +
        [[86, 210], [114, 210], [100, 172]].map(([x, y]) => st(`M${x - 4} ${y} L${x + 4} ${y} M${x} ${y - 4} L${x} ${y + 4} M${x - 3} ${y - 3} L${x + 3} ${y + 3} M${x + 3} ${y - 3} L${x - 3} ${y + 3}`, '#fff', 1.4)).join('') } },
  { id: 'top_coat', n: 'Пальто «Кэмел»', s: 'top', p: 700, st: 'lux', vb: '40 140 120 130', L: {
      sl: sleeves('#C9996A', 58) + cuffs('#B88557', 58),
      tp: torso('#F3E6D6', 220) + P('M88 156 Q100 162 112 156 L112 164 Q100 170 88 164 Z', '#EBDAC4') +
        P('M80 158 Q88 160 95 166 L101 262 Q84 264 64 258 L71 172 Q72 162 80 158 Z', '#C9996A') + P('M120 158 Q112 160 105 166 L99 262 Q116 264 136 258 L129 172 Q128 162 120 158 Z', '#C9996A') +
        P('M82 160 L95 166 L90 186 L80 176 Z', '#B88557') + P('M118 160 L105 166 L110 186 L120 176 Z', '#B88557') +
        P('M66 212 L134 212 L134 220 L66 220 Z', '#B07D4F') + R(95, 211, 10, 10, 2, 'url(#gGold)') +
        C(92, 198, 2.6, '#7A5236') + C(108, 198, 2.6, '#7A5236') + C(93, 234, 2.6, '#7A5236') + C(107, 234, 2.6, '#7A5236') } },
  { id: 'top_fur', n: 'Шубка «Снежинка»', s: 'top', p: 900, r: 1, st: 'winter', vb: '40 140 120 110', L: {
      sl: sleeves('#FFFDF8', 60, 19) + [[66, 222], [134, 222]].map(([x, y]) => C(x, y, 8, '#FFFFFF')).join(''),
      tp: torso('#FFFDF8', 238, 8) + scallops(68, 132, 238, 5, '#FFFFFF', 8) + P('M84 156 Q100 170 116 156 Q118 166 100 174 Q82 166 84 156 Z', '#FFFFFF') +
        st('M100 172 L100 236', '#EDE6F2', 1.6) + C(97, 186, 3.5, '#FFB3CC') + C(103, 186, 3.5, '#FFB3CC') + star4(84, 206, 4, '#E6F1FF') + star4(118, 220, 3, '#E6F1FF') } },

  /* ---- Низ ---- */
  { id: 'bot_shorts', n: 'Джинсовые шорты', s: 'bottom', p: 0, st: 'basic', L: {
      lg: P('M74 208 L126 208 L128 240 Q114 243 102 240 L100 230 L98 240 Q86 243 72 240 Z', '#8FB6E6') + st('M100 212 L100 228', '#6E98CF', 1.4) + st('M78 216 Q84 220 88 214', '#6E98CF', 1.2) + st('M122 216 Q116 220 112 214', '#6E98CF', 1.2) } },
  { id: 'bot_pleated', n: 'Юбка-плиссе «Зефир»', s: 'bottom', p: 80, st: 'pastel', L: {
      bt: skirt('#FFC2D6', 208, 254, 12) + pleats(208, 254, 12, '#F5A3BF') + band('#F5A3BF', 208) } },
  { id: 'bot_jeans', n: 'Джинсы mom-fit', s: 'bottom', p: 100, st: 'basic', L: {
      lg: ost(LEG_L, '#7FA6DA', 19) + ost(LEG_R, '#7FA6DA', 19) + P('M74 208 L126 208 L127 238 Q113 242 101 238 L100 232 L99 238 Q87 242 73 238 Z', '#7FA6DA') +
        st('M80 286 L98 286', '#A9C6EC', 4) + st('M102 286 L120 286', '#A9C6EC', 4) + st('M100 212 L100 230', '#5F89C2', 1.4) } },
  { id: 'bot_plaid', n: 'Клетчатая юбка', s: 'bottom', p: 130, st: 'autumn', L: {
      bt: skirt('#C77B4A', 208, 252, 10) + skirtLine(208, 252, 10, 222, '#F3D9B1', 2) + skirtLine(208, 252, 10, 238, '#F3D9B1', 2) + skirtLine(208, 252, 10, 230, '#8E4E2C', 1.2) +
        pleats(208, 252, 10, '#8E4E2C', 6, 1.6) + band('#8E4E2C', 208) + C(116, 222, 2.5, 'url(#gGold)') } },
  { id: 'bot_wide', n: 'Широкие брюки', s: 'bottom', p: 150, st: 'clean', L: {
      lg: P('M74 208 L126 208 L134 294 L104 294 L100 238 L96 294 L66 294 Z', '#E9DCC8') + st('M86 222 L82 290', '#D9C8AE', 1.3) + st('M114 222 L118 290', '#D9C8AE', 1.3) + band('#D9C8AE', 208, 7) } },
  { id: 'bot_leather', n: 'Кожаная мини', s: 'bottom', p: 260, st: 'lux', L: {
      bt: skirt('#3A3340', 208, 240, 6) + st('M84 214 Q82 226 80 236', '#fff', 2, 'opacity=".25"') + st('M116 214 L119 236', '#fff', 1.4, 'opacity=".2"') + band('#2A2430', 208) + R(96, 208, 8, 6, 1.5, 'url(#gGold)') } },
  { id: 'bot_xmas', n: 'Юбка-клёш «Глинтвейн»', s: 'bottom', p: 180, st: 'winter', L: {
      bt: skirt('#D9455A', 208, 250, 12) + scallops(66, 134, 252, 4.5, '#FFFFFF', 6.8) + band('#B9334A', 208) + star4(88, 230, 4, '#FFF0B3') + star4(112, 238, 3, '#FFF0B3') } },
  { id: 'bot_tulle', n: 'Фатиновая юбка', s: 'bottom', p: 380, r: 1, st: 'pastel', L: {
      bt: skirt('#FFD9E8', 208, 264, 20, 'opacity=".85"') + skirt('#F8BCD6', 208, 254, 13, 'opacity=".85"') + skirt('#FFE6F0', 208, 244, 7, 'opacity=".8"') +
        [[82, 232], [110, 228], [96, 246], [122, 252], [74, 256], [100, 260]].map(([x, y]) => Cn(x, y, 1.4, '#fff')).join('') + band('#FFFFFF', 208) + heart(100, 211, 4, '#FF8FB3') } },

  /* ---- Платья ---- */
  { id: 'dr_strawberry', n: 'Клубничный сарафан', s: 'dress', p: 160, st: 'pastel', L: {
      tp: skirt('#FFFFFF', 206, 256, 14) + P('M80 170 Q90 165 100 172 Q110 165 120 170 L124 212 Q100 216 76 212 Z', '#FFFFFF') + st('M83 169 L82 160', '#FFFFFF', 3.5) + st('M117 169 L118 160', '#FFFFFF', 3.5) +
        band('#FF8FA5', 206, 5) + [[86, 186], [112, 194], [84, 228], [104, 222], [118, 240], [92, 246], [74, 248], [126, 226]].map(([x, y]) => Pn(`M${x} ${y + 5} C${x - 5} ${y + 1} ${x - 4} ${y - 3} ${x} ${y - 3} C${x + 4} ${y - 3} ${x + 5} ${y + 1} ${x} ${y + 5} Z`, '#F0506A') + Pn(`M${x - 3} ${y - 3} L${x} ${y - 6} L${x + 3} ${y - 3} Z`, '#5DB37E')).join('') } },
  { id: 'dr_ruffle', n: 'Платье с рюшами «Пудра»', s: 'dress', p: 180, st: 'pastel', L: {
      sl: sleeves('#FFC4D8', 20, 19),
      tp: scallops(64, 136, 259, 6, '#FFE3EC', 9) + skirt('#FFC4D8', 206, 258, 16) + torso('#FFC4D8', 212) + pleats(206, 258, 16, '#F7A8C3', 6, 1.2) +
        P('M86 158 Q92 170 100 164 Q108 170 114 158 Q100 154 86 158 Z', '#FFFFFF') + P('M100 207 C92 199 86 203 89 210 C92 214 97 212 100 209 Z', '#FF8FB3') + P('M100 207 C108 199 114 203 111 210 C108 214 103 212 100 209 Z', '#FF8FB3') + C(100, 208, 2.5, '#FF7AA6') } },
  { id: 'dr_slip', n: 'Атласное платье-комбинация', s: 'dress', p: 320, st: 'clean', vb: '40 140 120 150', L: {
      tp: P('M80 172 Q90 170 100 182 Q110 170 120 172 L124 212 L132 280 Q100 288 68 280 L76 212 Z', 'url(#gSatin)') + st('M83 172 L84 160', '#E3C28F', 1.6) + st('M117 172 L116 160', '#E3C28F', 1.6) +
        st('M86 214 Q84 246 82 276', '#fff', 2.5, 'opacity=".5"') + st('M110 218 Q114 248 116 276', '#fff', 1.6, 'opacity=".4"') + st('M80 172 Q90 170 100 182 Q110 170 120 172', '#D9B27A', 1.4) } },
  { id: 'dr_knit', n: 'Вязаное платье «Тыквенный латте»', s: 'dress', p: 240, st: 'autumn', L: {
      sl: sleeves('#C8643F', 58) + cuffs('#B0522F', 58),
      tp: skirt('#C8643F', 206, 262, 10) + torso('#C8643F', 214) + P('M88 152 L112 152 L113 166 Q100 170 87 166 Z', '#B0522F') +
        [80, 88, 96, 104, 112, 120].map(x => st(`M${x} 174 L${x + (x - 100) * 0.25} 258`, '#B0522F', 1.3)).join('') + band('#8E3F22', 206, 5) + R(96, 205, 8, 7, 2, 'url(#gGold)') } },
  { id: 'dr_velvet', n: 'Бархатное новогоднее платье', s: 'dress', p: 420, st: 'winter', L: {
      sl: sleeves('#B8243B', 56),
      tp: skirt('#B8243B', 206, 258, 16) + scallops(62, 138, 259, 5.5, '#FFFFFF', 7.6) + torso('#B8243B', 212) + C(66, 220, 8, '#FFFFFF') + C(134, 220, 8, '#FFFFFF') +
        P('M84 157 Q100 172 116 157 Q118 165 100 172 Q82 165 84 157 Z', '#FFFFFF') + band('#2E2430', 206, 6) + R(95, 205, 10, 8, 2, 'url(#gGold)') + st('M86 222 Q84 240 82 252', '#fff', 2, 'opacity=".2"') } },
  { id: 'dr_gown', n: 'Вечернее платье «Шампань»', s: 'dress', p: 1200, r: 1, st: 'lux', vb: '30 140 140 175', L: {
      tp: P('M80 170 Q100 178 120 170 L123 210 C130 240 142 270 150 300 Q100 312 50 300 C58 270 70 240 77 210 Z', 'url(#gChamp)') +
        st('M86 214 C82 246 74 272 68 298', '#fff', 2.4, 'opacity=".55"') + st('M112 214 C118 246 126 272 132 298', '#C9A063', 1.4, 'opacity=".6"') + st('M78 208 Q100 214 122 208', '#C9A063', 3) +
        [[90, 190], [110, 186], [100, 230], [86, 262], [116, 270], [100, 290], [72, 290], [128, 292]].map(([x, y]) => star4(x, y, 2.6, '#FFFFFF')).join('') } },
  { id: 'dr_star', n: 'Бальное платье «Звёздная ночь»', s: 'dress', p: 2600, r: 2, st: 'winter', vb: '22 140 156 180', L: {
      sl: sleeves('rgba(200,220,255,.85)', 22, 20),
      tp: P('M80 168 Q100 176 120 168 L122 208 C140 236 160 270 168 300 Q100 316 32 300 C40 270 60 236 78 208 Z', 'url(#gNight)') +
        Pn('M78 208 C66 236 50 268 44 296 Q72 304 92 302 C84 270 86 238 90 210 Z', 'rgba(255,255,255,.14)') +
        [[90, 186], [112, 192], [72, 250], [130, 246], [100, 264], [58, 286], [142, 284], [100, 296], [116, 224], [84, 228]].map(([x, y], i) => star4(x, y, i % 3 ? 3 : 4.5, '#FFF4B8', `class="tw" style="animation-delay:${i * 0.27}s"`)).join('') +
        st('M78 207 Q100 214 122 207', 'url(#gGold)', 4) + star5(100, 210, 6, 2.8, 'url(#gGold)') } },

  /* ---- Обувь ---- */
  { id: 'sh_sneakers', n: 'Белые кеды', s: 'shoes', p: 0, st: 'basic', L: { sh: shoes('#FFFFFF', '#E7DAE4') + st('M84 293 L92 292', '#FFB3CC', 1.6) + st('M108 292 L116 293', '#FFB3CC', 1.6) } },
  { id: 'sh_mary', n: 'Туфли Мэри Джейн', s: 'shoes', p: 70, st: 'pastel', L: { sh: socks('#FFFFFF') + shoes('#FF9EBB', '#E9799E') + st('M82 292 L96 290', '#E9799E', 2) + st('M104 290 L118 292', '#E9799E', 2) } },
  { id: 'sh_ballet', n: 'Балетки', s: 'shoes', p: 90, st: 'clean', L: { sh: shoes('#EED9C4', '#D9BFA5') + bow(90, 291, '#E58FA8', 0.32) + bow(110, 291, '#E58FA8', 0.32) } },
  { id: 'sh_bunny', n: 'Тапочки-зайки', s: 'shoes', p: 110, st: 'pastel', L: {
      sh: [87, 113].map(x => E(x - 5, 284, 3.2, 8, '#FFFFFF', `transform="rotate(-14 ${x - 5} 284)"`) + E(x + 5, 284, 3.2, 8, '#FFFFFF', `transform="rotate(14 ${x + 5} 284)"`) +
        En(x - 5, 285, 1.3, 5, '#FFC2D6', `transform="rotate(-14 ${x - 5} 285)"`) + En(x + 5, 285, 1.3, 5, '#FFC2D6', `transform="rotate(14 ${x + 5} 285)"`) +
        E(x, 297, 12.5, 7.5, '#FFFFFF') + Cn(x - 4, 295.5, 1.3, OL) + Cn(x + 4, 295.5, 1.3, OL) + Cn(x, 298.5, 1.5, '#FF9EBB')).join('') } },
  { id: 'sh_boots', n: 'Осенние ботинки', s: 'shoes', p: 140, st: 'autumn', L: { sh: boots('#8A5A3C', 268, '#6E4430') + st('M86 276 L94 276 M86 282 L94 282', '#F3D9B1', 1.4) + st('M106 276 L114 276 M106 282 L114 282', '#F3D9B1', 1.4) } },
  { id: 'sh_ugg', n: 'Тёплые угги', s: 'shoes', p: 160, st: 'winter', L: { sh: boots('#D9B48C', 272, '#C49A6F') + R(79, 268, 20, 7, 3.5, '#F7EBDD') + R(101, 268, 20, 7, 3.5, '#F7EBDD') } },
  { id: 'sh_heels', n: 'Золотые туфельки', s: 'shoes', p: 650, r: 1, st: 'lux', L: { sh: st('M80 300 L80 306', '#D99A20', 3) + st('M120 300 L120 306', '#D99A20', 3) + shoes('url(#gGold)', '#C98A1A') + star4(90, 293, 2.5, '#fff') + star4(110, 293, 2.5, '#fff') } },

  /* ---- Аксессуары: голова ---- */
  { id: 'acc_bow', n: 'Бант «Ванильный»', s: 'head', p: 35, st: 'pastel', L: { hd: bow(130, 50, '#FF9EBB', 1.2) } },
  { id: 'acc_ears', n: 'Ободок с ушками', s: 'head', p: 60, st: 'pastel', L: {
      hd: st('M52 76 Q100 30 148 76', OL, 6.5) + st('M52 76 Q100 30 148 76', '#FFC2D6', 4) + P('M62 52 L60 26 L82 42 Z', '#FFC2D6') + Pn('M65 47 L64 33 L76 42 Z', '#FF9EBB') + P('M138 52 L140 26 L118 42 Z', '#FFC2D6') + Pn('M135 47 L136 33 L124 42 Z', '#FF9EBB') } },
  { id: 'acc_beret', n: 'Берет', s: 'head', p: 85, st: 'autumn', L: {
      hd: P('M48 66 C46 40 78 24 106 26 C138 28 158 46 152 66 C140 72 120 64 100 64 C80 64 60 72 48 66 Z', '#B5523B') + st('M54 62 Q100 54 148 62', '#9A4330', 2) + R(102, 18, 4, 9, 2, '#9A4330') } },
  { id: 'acc_beanie', n: 'Шапка с помпоном', s: 'head', p: 95, st: 'winter', L: {
      hd: P('M46 84 C44 46 72 30 100 30 C128 30 156 46 154 84 Z', '#FFB9CF') + [70, 85, 100, 115, 130].map(x => st(`M${x} 40 L${x} 76`, '#F7A0BD', 1.4)).join('') +
        P('M42 76 Q100 66 158 76 L158 92 Q100 82 42 92 Z', '#FFFFFF') + C(100, 26, 13, '#FFFFFF') + st('M94 22 Q100 18 106 22', '#EEE6EE', 2) } },
  { id: 'acc_headband', n: 'Жемчужный ободок', s: 'head', p: 120, st: 'clean', L: {
      hd: (() => { let s = ''; for (let i = 0; i <= 14; i++) { const [x, y] = qpt(52, 80, 100, 36, 148, 80, i / 14); s += C(x.toFixed(1), y.toFixed(1), 3.8, '#FFFDF6') + Cn((x - 1.2).toFixed(1), (y - 1.2).toFixed(1), 1.1, '#fff'); } return s; })() } },
  { id: 'acc_crown', n: 'Корона принцессы', s: 'head', p: 2200, r: 2, st: 'lux', L: {
      hd: P('M72 46 L70 18 L85 31 L100 12 L115 31 L130 18 L128 46 Q100 52 72 46 Z', 'url(#gGold)') + C(100, 38, 4, '#FF6FA0') + C(84, 41, 3, '#7FC7FF') + C(116, 41, 3, '#7FC7FF') +
        C(70, 18, 2.4, '#FFF4B8') + C(100, 12, 2.6, '#FFF4B8') + C(130, 18, 2.4, '#FFF4B8') + star4(90, 26, 2.5, '#fff', 'class="tw"') } },

  /* ---- Аксессуары: лицо, шея, в руке ---- */
  { id: 'acc_glasses', n: 'Очки-сердечки', s: 'face', p: 70, st: 'pastel', L: {
      fc: `<path d="${heartD(80, 108, 13)}" fill="rgba(255,150,190,.35)" stroke="#FF6FA0" stroke-width="2.4"/><path d="${heartD(120, 108, 13)}" fill="rgba(255,150,190,.35)" stroke="#FF6FA0" stroke-width="2.4"/>` + st('M93 104 Q100 100 107 104', '#FF6FA0', 2.2) } },
  { id: 'acc_specs', n: 'Очки «Библиотекарь»', s: 'face', p: 90, st: 'autumn', L: {
      fc: `<circle cx="80" cy="109" r="13" fill="rgba(255,255,255,.18)" stroke="#8A5A3C" stroke-width="2.6"/><circle cx="120" cy="109" r="13" fill="rgba(255,255,255,.18)" stroke="#8A5A3C" stroke-width="2.6"/>` + st('M93 107 Q100 103 107 107', '#8A5A3C', 2.4) + st('M72 102 L76 99', '#fff', 1.6, 'opacity=".7"') } },
  { id: 'acc_scarf', n: 'Вязаный шарф', s: 'neck', p: 75, st: 'autumn', L: {
      nk: P('M82 150 Q100 162 118 150 L122 163 Q100 178 78 163 Z', '#E9806A') + P('M106 164 L118 204 L105 207 L98 168 Z', '#E9806A') + st('M108 186 L116 184', '#F7C8A8', 3) + st('M84 158 Q100 168 116 158', '#F7C8A8', 3) + st('M106 207 L104 212 M110 206 L109 211 M114 205 L114 210', '#E9806A', 1.6) } },
  { id: 'acc_necklace', n: 'Цепочка с сердечком', s: 'neck', p: 200, st: 'clean', L: { nk: st('M86 158 Q100 176 114 158', '#E3B341', 1.3) + heart(100, 171, 3.6, 'url(#gGold)') } },
  { id: 'acc_pearls', n: 'Жемчужное ожерелье', s: 'neck', p: 280, st: 'lux', L: {
      nk: (() => { let s = ''; for (let i = 0; i <= 10; i++) { const [x, y] = qpt(84, 159, 100, 182, 116, 159, i / 10); s += C(x.toFixed(1), y.toFixed(1), 2.6, '#FFFDF6'); } return s; })() } },
  { id: 'acc_latte', n: 'Тыквенный латте', s: 'bag', p: 30, st: 'autumn', vb: '116 190 40 50', L: {
      bg: P('M128 218 L144 218 L141 240 L131 240 Z', '#FFFFFF') + P('M129.5 225 L142.5 225 L141.6 233 L130.4 233 Z', '#C9844F') + R(126, 214, 20, 5, 2, '#F3E6D6') + st('M132 208 Q130 203 134 199 M139 208 Q137 203 141 199', '#D9C9D2', 1.4, 'opacity=".8"') } },
  { id: 'acc_bouquet', n: 'Букет тюльпанов', s: 'bag', p: 50, st: 'pastel', vb: '108 176 56 70', L: {
      bg: st('M135 228 L128 196 M135 228 L136 192 M135 228 L144 198', '#6FBF8E', 2) + [[128, 194, '#FF8FB3'], [136, 189, '#FFC79E'], [144, 196, '#FF9EBB']].map(([x, y, c]) => P(`M${x - 5} ${y} Q${x - 5} ${y - 9} ${x - 2} ${y - 9} L${x} ${y - 5} L${x + 2} ${y - 9} Q${x + 5} ${y - 9} ${x + 5} ${y} Q${x} ${y + 5} ${x - 5} ${y} Z`, c)).join('') +
        P('M124 210 L146 210 L138 236 L132 236 Z', '#FFF4E6') + bow(135, 222, '#C8B5F3', 0.6) } },
  { id: 'acc_tote', n: 'Шоппер с котиком', s: 'bag', p: 65, st: 'clean', vb: '116 214 44 56', L: {
      bg: st('M129 236 Q131 222 136 222 Q141 222 143 236', '#E3D3B8', 2.2) + R(122, 234, 30, 30, 3, '#F5ECDD') + P('M130 250 L131 244 L134 247 L140 247 L143 244 L144 250 Q144 256 137 256 Q130 256 130 250 Z', '#6E4B5E') + Cn(134.5, 250, 0.9, '#fff') + Cn(139.5, 250, 0.9, '#fff') } },
  { id: 'acc_bag', n: 'Сумочка «Люкс»', s: 'bag', p: 800, r: 1, st: 'lux', vb: '114 210 46 50', L: {
      bg: st('M127 234 Q129 220 135 220 Q141 220 143 234', 'url(#gGold)', 2.2) + P('M122 234 L148 234 L151 256 Q135 259 119 256 Z', '#F4B6C8') + st('M124 240 L146 252 M124 252 L146 240 M130 236 L144 256 M140 236 L126 256', '#E896AE', 1) + R(131, 232, 8, 6, 2, 'url(#gGold)') } }
];

function shoes(c, sole) {
  return P('M79 301 C78 293 84 288 89 288 C94 288 97 292 97 298 L97 302 Q88 305 79 302 Z', c) + P('M103 298 C103 292 106 288 111 288 C116 288 122 293 121 301 L121 302 Q112 305 103 302 Z', c) +
    st('M80 302 Q88 304.5 96 302', sole, 2) + st('M104 302 Q112 304.5 120 302', sole, 2);
}
function socks(c) { return R(82, 278, 14, 14, 4, c) + R(104, 278, 14, 14, 4, c) + scallops(83, 95, 278, 2.2, c, 4) + scallops(105, 117, 278, 2.2, c, 4); }
function boots(c, top, sole) {
  return P(`M80 ${top} L98 ${top} L97 298 L80 298 Z`, c) + P(`M102 ${top} L120 ${top} L120 298 L103 298 Z`, c) + shoes(c, sole);
}
function bow(x, y, c, k = 1) {
  const s = v => (v * k).toFixed(1);
  return P(`M${x} ${y} C${x - +s(12)} ${y - +s(14)} ${x - +s(22)} ${y - +s(6)} ${x - +s(18)} ${y + +s(4)} C${x - +s(16)} ${y + +s(12)} ${x - +s(6)} ${y + +s(10)} ${x} ${y + +s(2)} Z`, c) +
    P(`M${x} ${y} C${x + +s(12)} ${y - +s(14)} ${x + +s(22)} ${y - +s(6)} ${x + +s(18)} ${y + +s(4)} C${x + +s(16)} ${y + +s(12)} ${x + +s(6)} ${y + +s(10)} ${x} ${y + +s(2)} Z`, c) +
    C(x, y + +s(1), +s(4.5), c);
}

/* ---------- сборка героини ---------- */
const SLOT_ORDER = ['hair', 'dress', 'top', 'bottom', 'shoes', 'head', 'face', 'neck', 'bag'];
const SPARK_POS = [[34, 170], [168, 140], [160, 262], [40, 266], [150, 40], [52, 50]];
function heroLayers(worn) {
  const L = { hb: '', lg: '', sh: '', sl: '', bt: '', tp: '', bg: '', nk: '', hf: '', fc: '', hd: '' };
  let rar = 0;
  for (const slot of SLOT_ORDER) {
    const id = worn[slot]; if (!id) continue;
    const it = ITEM[id]; if (!it || !it.L) continue;
    for (const k in it.L) L[k] += it.L[k];
    rar = Math.max(rar, it.r || 0);
  }
  return { L, rar };
}
function heroSVG(worn, cls = '') {
  const { L, rar } = heroLayers(worn);
  let spk = '';
  if (rar) spk = '<g class="spk">' + SPARK_POS.map(([x, y], i) => star4(x, y, rar > 1 ? 7 : 5.5, rar > 1 ? '#FFD35A' : '#FFFFFF', `class="tw" style="animation-delay:${i * 0.35}s" stroke="${rar > 1 ? '#F0A92E' : '#F6B6CC'}" stroke-width="1"`)).join('') + '</g>';
  return `<svg class="hero ${cls}" viewBox="0 0 200 316" xmlns="http://www.w3.org/2000/svg"><g class="h-all">` +
    `<g class="h-head">${L.hb}</g>` +
    BODY.legs + L.lg + L.sh + BODY.arms + L.sl + BODY.torso + L.bt + L.tp + L.bg + BODY.hands + L.nk +
    `<g class="h-head">${BODY.head}${L.hf}${L.fc}${L.hd}</g></g>${spk}</svg>`;
}
const SLOT_VB = { top: '42 140 116 104', bottom: '56 200 88 100', dress: '36 140 128 130', shoes: '72 262 56 46', neck: '70 140 60 76', bag: '112 196 50 66' };
function clothesThumb(it) {
  const L = it.L;
  let inner, vb = it.vb || SLOT_VB[it.s];
  if (it.s === 'hair') inner = L.hb + BODY.head + L.hf;
  else if (it.s === 'head' || it.s === 'face') { inner = ITEM.hair_bun.L.hb + BODY.head + ITEM.hair_bun.L.hf + (L.fc || '') + (L.hd || ''); vb = '30 4 140 150'; }
  else inner = (L.lg || '') + (L.sh || '') + (L.sl || '') + (L.bt || '') + (L.tp || '') + (L.bg || '') + (L.nk || '');
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
