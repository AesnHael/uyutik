'use strict';
/* =========================================================
   Уютик — мебель, декор, обои и полы (SVG)
   ========================================================= */
const DEFS = `
<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".5" stop-color="#F6C744"/><stop offset="1" stop-color="#D99A20"/></linearGradient>
<linearGradient id="gChamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E4"/><stop offset="1" stop-color="#E8C48E"/></linearGradient>
<linearGradient id="gSatin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBEBD3"/><stop offset=".5" stop-color="#EBCFA5"/><stop offset="1" stop-color="#F6E2C2"/></linearGradient>
<linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3D9A"/><stop offset=".6" stop-color="#6A4FC0"/><stop offset="1" stop-color="#A57BE0"/></linearGradient>
<linearGradient id="gSkyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0FF"/><stop offset="1" stop-color="#DDF2FF"/></linearGradient>
<linearGradient id="gSkyEve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B98BE0"/><stop offset=".55" stop-color="#FF9E9E"/><stop offset="1" stop-color="#FFD39A"/></linearGradient>
<linearGradient id="gSkyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2160"/><stop offset="1" stop-color="#4A3F8F"/></linearGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#FFF1B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF1B0" stop-opacity="0"/></radialGradient>
<radialGradient id="gGlowPink"><stop offset="0" stop-color="#FF9EC4" stop-opacity=".7"/><stop offset="1" stop-color="#FF9EC4" stop-opacity="0"/></radialGradient>
<linearGradient id="gFire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF6A3D"/><stop offset=".55" stop-color="#FFB547"/><stop offset="1" stop-color="#FFF2A8"/></linearGradient>
<linearGradient id="gMirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F9FF"/><stop offset="1" stop-color="#C9DDF2"/></linearGradient>
<linearGradient id="gDisco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#D6D9E8"/><stop offset="1" stop-color="#9EA3BD"/></linearGradient>
`;

function skyPhase() { const h = new Date().getHours(); return (h >= 8 && h < 17) ? 'day' : ((h >= 17 && h < 21) || (h >= 5 && h < 8)) ? 'eve' : 'night'; }
const glow = (cx, cy, r, id = 'gGlow') => `<circle class="glow" cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`;
const tw = (i) => `class="tw" style="animation-delay:${(i * 0.37).toFixed(2)}s"`;
const BOOKC = ['#FF9EBB', '#C8B5F3', '#93DDC2', '#FFC79E', '#9CCBF5', '#FFE08A', '#E9806A'];
function books(x, y, n, hmax = 18, seed = 0) {
  let s = '', cx = x;
  for (let i = 0; i < n; i++) { const w = 5 + ((i + seed) % 3), h = hmax - ((i * 7 + seed) % 6); s += R(cx, y - h, w, h, 1.2, BOOKC[(i + seed) % BOOKC.length]); cx += w + 0.6; }
  return s;
}
function leaf(x, y, rot, s = 1, c = '#7FC79A') {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${P('M0 0 C-10 -6 -12 -22 0 -32 C12 -22 10 -6 0 0 Z', c)}${st('M0 -2 L0 -28', '#5FAE80', 1.2)}${st('M0 -12 L-6 -18 M0 -18 L6 -24 M0 -8 L5 -13', '#5FAE80', 1)}</g>`;
}

/* ---------- мебель и декор: w,h — размер в «единицах комнаты» (комната 360×480) ---------- */
const ROOM_ITEMS = [
  /* ===== МЕБЕЛЬ ===== */
  { id: 'f_window', n: 'Окошко', c: 'furniture', p: 0, st: 'basic', pl: 'wall', w: 110, h: 118, svg: () => {
      const t = skyPhase(), sky = t === 'day' ? 'gSkyDay' : t === 'eve' ? 'gSkyEve' : 'gSkyNight';
      let deco;
      if (t === 'day') deco = Cn(78, 32, 8, '#FFE38A') + `<g fill="#fff">${En(34, 40, 10, 5.5, '#fff')}${En(41, 36, 7, 6, '#fff')}${En(70, 70, 9, 4.5, '#fff')}${En(76, 67, 6, 5, '#fff')}</g>`;
      else if (t === 'eve') deco = Cn(70, 86, 13, '#FFB36B') + En(34, 44, 10, 4.5, '#FFD1D9') + En(78, 32, 8, 4, '#FFD1D9');
      else deco = Cn(74, 34, 9, '#FFF3B8') + `<circle cx="78" cy="30" r="8" fill="url(#gSkyNight)"/>` + [[28, 30], [40, 64], [62, 50], [84, 78], [30, 86], [54, 26]].map(([x, y], i) => star4(x, y, 2.6, '#FFF6CC', tw(i))).join('');
      return R(8, 8, 94, 98, 10, '#FFFFFF') + `<rect x="15" y="15" width="80" height="84" rx="6" fill="url(#${sky})"/>` + deco +
        Rn(53, 15, 4, 84, 0, '#fff') + Rn(15, 54, 80, 4, 0, '#fff') + R(2, 102, 106, 10, 5, '#F3E6EC') +
        P('M4 6 Q15 50 6 104 Q15 108 24 104 Q20 60 30 6 Z', '#FFC2D6') + P('M106 6 Q95 50 104 104 Q95 108 86 104 Q90 60 80 6 Z', '#FFC2D6') +
        st('M8 62 Q16 66 24 62', '#FF9EBB', 3) + st('M86 62 Q94 66 102 62', '#FF9EBB', 3) + R(0, 2, 110, 6, 3, '#E3B98F');
    } },
  { id: 'f_bed_basic', n: 'Простая кровать', c: 'furniture', p: 0, st: 'basic', pl: 'floor', w: 150, h: 100, svg: () =>
      R(4, 14, 26, 82, 9, '#E2B184') + R(16, 84, 8, 14, 3, '#C48C5E') + R(128, 84, 8, 14, 3, '#C48C5E') + R(10, 66, 134, 22, 6, '#D29C6C') +
      R(20, 50, 118, 20, 9, '#FFFFFF') + R(24, 36, 34, 18, 9, '#FFE3EC') + P('M52 46 Q94 38 136 46 L138 74 Q94 80 50 74 Z', '#A8E6CF') +
      Pn('M53 47 Q94 39 136 47 L136 53 Q94 46 53 53 Z', '#C9F1E0') + [[70, 62], [90, 66], [110, 61], [124, 68], [80, 71]].map(([x, y]) => Cn(x, y, 2.2, '#fff')).join('') + R(128, 44, 18, 52, 8, '#E2B184') },
  { id: 'f_nightstand', n: 'Тумбочка', c: 'furniture', p: 60, st: 'basic', pl: 'floor', w: 46, h: 54, svg: () =>
      R(8, 44, 5, 9, 2, '#C9A27E') + R(33, 44, 5, 9, 2, '#C9A27E') + R(3, 10, 40, 36, 6, '#F1E3D3') + st('M5 28 L41 28', '#E0CDB7', 1.4) + C(23, 19, 2.2, '#C9A27E') + C(23, 37, 2.2, '#C9A27E') + R(10, 2, 16, 8, 2, '#C8B5F3') + R(12, -3, 14, 5, 2, '#FFC79E') },
  { id: 'f_pouf', n: 'Вязаный пуф', c: 'furniture', p: 70, st: 'clean', pl: 'floor', w: 48, h: 38, svg: () =>
      R(4, 8, 40, 28, 14, '#F3E3CC') + E(24, 11, 18, 5, '#FBF1E2') + [12, 18, 24, 30, 36].map(x => st(`M${x} 15 Q${x - 1} 24 ${x} 33`, '#E3CCAE', 1.3)).join('') },
  { id: 'f_cactus', n: 'Кактус в горшочке', c: 'furniture', p: 25, st: 'basic', pl: 'floor', w: 30, h: 46, svg: () =>
      R(11, 6, 10, 28, 5, '#8BCF9A') + P('M11 22 L6 22 Q4 22 4 18 L4 13 Q4 10 7 10 Q9 10 9 13 L9 17 L11 17 Z', '#8BCF9A') + st('M16 12 L16 30', '#6FB57F', 1) + C(16, 6, 3.4, '#FF9EBB') +
      R(5, 30, 20, 14, 3, '#E88E6E') + R(3, 28, 24, 5, 2, '#F0A385') },
  { id: 'f_lamp_mush', n: 'Лампа-грибочек', c: 'furniture', p: 75, st: 'pastel', pl: 'floor', w: 36, h: 40, svg: () =>
      glow(18, 18, 30) + R(13, 20, 10, 15, 4, '#FFF6EC') + P('M2 22 C2 4 34 4 34 22 Z', '#FF9EBB') + Cn(10, 14, 2.4, '#fff') + Cn(22, 10, 2, '#fff') + Cn(27, 17, 1.8, '#fff') + E(18, 37, 11, 3, '#F3D9C9') },
  { id: 'f_lamp_floor', n: 'Торшер', c: 'furniture', p: 120, st: 'clean', pl: 'floor', w: 44, h: 156, svg: () =>
      glow(22, 30, 46) + R(20, 38, 4, 108, 2, '#C9A27E') + E(22, 149, 14, 5, '#C9A27E') + P('M6 40 L13 10 L31 10 L38 40 Z', '#FFF1D6') + st('M8 34 L36 34', '#F1DDB8', 1.5) },
  { id: 'f_monstera', n: 'Монстера', c: 'furniture', p: 140, st: 'clean', pl: 'floor', w: 72, h: 106, svg: () =>
      leaf(36, 74, -40, 1.3) + leaf(36, 74, 38, 1.25) + leaf(36, 74, -8, 1.45, '#8BD3A5') + leaf(36, 74, 70, 0.95, '#8BD3A5') + leaf(36, 74, -72, 0.9) +
      P('M20 76 L52 76 L48 104 L24 104 Z', '#F3E9DC') + R(17, 72, 38, 8, 3, '#EADCC9') },
  { id: 'f_rug_round', n: 'Круглый коврик', c: 'furniture', p: 90, st: 'pastel', pl: 'rug', w: 150, h: 44, svg: () =>
      E(75, 22, 72, 20, '#C8B5F3') + En(75, 22, 58, 15, '#FFD6E3') + En(75, 22, 42, 10, '#FFF4D6') + En(75, 22, 22, 5, '#A8E6CF') },
  { id: 'f_rug_autumn', n: 'Ковёр «Листопад»', c: 'furniture', p: 110, st: 'autumn', pl: 'rug', w: 152, h: 44, svg: () =>
      P('M24 4 L128 4 L148 40 L4 40 Z', '#E9A35A') + Pn('M32 10 L120 10 L135 34 L17 34 Z', '#FFF0DC') + Pn('M42 16 L110 16 L120 28 L32 28 Z', '#C96B4A') +
      st('M24 4 L20 0 M24 4 L28 0 M128 4 L124 0 M128 4 L132 0', '#C96B4A', 1.2) + st('M4 40 L2 44 M10 40 L9 44 M142 40 L143 44 M148 40 L150 44', '#C96B4A', 1.2) },
  { id: 'f_desk', n: 'Письменный стол', c: 'furniture', p: 220, st: 'clean', pl: 'floor', w: 124, h: 100, svg: () =>
      R(10, 50, 6, 48, 2, '#E2D3C0') + R(108, 50, 6, 48, 2, '#E2D3C0') + R(74, 52, 40, 30, 4, '#F3E9DC') + st('M76 67 L112 67', '#E2D3C0', 1.3) + C(94, 60, 2, '#C9A27E') + C(94, 75, 2, '#C9A27E') +
      R(4, 44, 116, 8, 3, '#F3E9DC') + R(30, 16, 40, 27, 3, '#4B4F63') + Rn(33, 19, 34, 21, 2, '#CDE9FF') + heart(50, 29, 5, '#FF9EBB', '') + P('M24 42 L76 42 L80 46 L20 46 Z', '#D8DCE6') +
      R(84, 31, 11, 13, 3, '#FFB3CC') + st('M95 35 Q100 37 95 41', '#FFB3CC', 2) + R(100, 34, 12, 10, 2, '#E8B79A') + leaf(106, 34, -25, 0.45) + leaf(106, 34, 25, 0.45) },
  { id: 'f_mirror', n: 'Зеркало в полный рост', c: 'furniture', p: 180, st: 'clean', pl: 'floor', w: 58, h: 146, svg: () =>
      P('M6 140 L6 30 C6 12 18 4 29 4 C40 4 52 12 52 30 L52 140 Z', 'url(#gGold)') + P('M11 136 L11 31 C11 17 20 10 29 10 C38 10 47 17 47 31 L47 136 Z', 'url(#gMirror)') +
      st('M18 60 L32 36', '#fff', 3, 'opacity=".8"') + st('M20 76 L38 46', '#fff', 1.6, 'opacity=".7"') + R(2, 138, 54, 6, 3, '#E3B341') },
  { id: 'f_armchair', n: 'Кресло с пледом', c: 'furniture', p: 260, st: 'autumn', pl: 'floor', w: 92, h: 92, svg: () =>
      R(18, 80, 6, 10, 2, '#8A5A3C') + R(68, 80, 6, 10, 2, '#8A5A3C') + R(16, 8, 60, 56, 22, '#E9A35A') + R(18, 50, 56, 24, 10, '#F2B872') +
      P('M42 6 L72 12 L68 62 L46 66 Z', '#FFF3E0') + st('M50 8 L48 64 M62 10 L58 63', '#E07A4F', 2) + st('M44 24 L71 27 M44 44 L69 46', '#E07A4F', 2) + st('M48 66 L47 71 M54 65 L54 70 M60 64 L60 69 M66 63 L67 68', '#E07A4F', 1.2) +
      R(2, 36, 22, 46, 11, '#DC9346') + R(68, 36, 22, 46, 11, '#DC9346') },
  { id: 'f_shelf', n: 'Книжный стеллаж', c: 'furniture', p: 280, st: 'autumn', pl: 'floor', w: 82, h: 144, svg: () =>
      R(4, 4, 74, 136, 6, '#C98F5F') + Rn(10, 10, 62, 124, 3, '#A9714A') + [40, 74, 108].map(y => R(8, y, 66, 5, 2, '#D9A577')).join('') + R(8, 132, 66, 6, 2, '#D9A577') +
      books(13, 40, 7, 22, 0) + books(13, 74, 4, 20, 3) + R(48, 58, 14, 16, 2, '#FFF4E6') + Rn(50, 60, 10, 12, 1, '#9CCBF5') + heart(55, 66, 3, '#FF9EBB', '') +
      R(14, 96, 14, 12, 3, '#E8B79A') + leaf(21, 96, -30, 0.5) + leaf(21, 96, 20, 0.55) + books(36, 108, 5, 18, 5) + C(24, 125, 7, '#FF9EBB') + st('M19 122 Q24 128 29 122', '#F57FA6', 1) + books(40, 132, 4, 16, 2) },
  { id: 'f_sofa', n: 'Диванчик «Зефир»', c: 'furniture', p: 380, st: 'pastel', pl: 'floor', w: 140, h: 88, svg: () =>
      R(14, 76, 6, 10, 2, 'url(#gGold)') + R(120, 76, 6, 10, 2, 'url(#gGold)') + R(14, 12, 112, 48, 20, '#FFC2D6') + R(22, 46, 96, 28, 11, '#FFD6E3') + st('M70 48 L70 72', '#F5A9C2', 1.6) +
      heart(42, 38, 9, '#FFFFFF') + C(98, 38, 9, '#C8B5F3') + st('M92 38 L104 38', '#B6A0EC', 1.2) + R(2, 34, 30, 46, 14, '#FFB0C9') + R(108, 34, 30, 46, 14, '#FFB0C9') },
  { id: 'f_bed_cloud', n: 'Кровать-облако', c: 'furniture', p: 450, st: 'pastel', pl: 'floor', w: 164, h: 110, svg: () =>
      P('M8 104 L8 58 C2 42 14 26 28 32 C32 14 56 12 60 30 C72 24 84 38 76 50 L76 104 Z', '#E7DDFF') + C(18, 102, 5, '#FFD3E2') + C(150, 102, 5, '#FFD3E2') +
      R(10, 74, 146, 24, 11, '#FFD3E2') + R(18, 58, 132, 20, 10, '#FFFFFF') + heart(40, 52, 11, '#FF8FB3') + P('M60 54 Q104 46 148 54 L150 82 Q104 88 58 82 Z', '#FFB3CC') +
      star4(80, 66, 4) + star4(104, 72, 3) + star4(126, 64, 4) + star4(138, 76, 3) +
      P('M134 98 L134 66 C130 56 140 48 148 54 C152 46 164 52 160 62 L160 98 Z', '#E7DDFF') },
  { id: 'f_vanity', n: 'Туалетный столик', c: 'furniture', p: 700, st: 'lux', pl: 'floor', w: 112, h: 156, svg: () => {
      let bulbs = ''; for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; bulbs += Cn((56 + 38 * Math.cos(a)).toFixed(1), (46 + 42 * Math.sin(a)).toFixed(1), 3.2, '#FFF6C8', tw(i)); }
      return glow(56, 44, 60) + E(56, 46, 34, 40, 'url(#gGold)') + En(56, 46, 28, 34, 'url(#gMirror)') + st('M40 40 L56 20', '#fff', 3, 'opacity=".8"') + bulbs +
        R(18, 124, 6, 30, 3, 'url(#gGold)') + R(88, 124, 6, 30, 3, 'url(#gGold)') + R(14, 94, 84, 34, 6, '#FFF3F7') + st('M56 96 L56 126', '#F4D7E2', 1.4) + C(46, 111, 2.2, 'url(#gGold)') + C(66, 111, 2.2, 'url(#gGold)') +
        R(8, 86, 96, 10, 4, '#F7E6EE') + R(22, 70, 10, 16, 3, '#FFC2D6') + R(24, 65, 6, 6, 1.5, 'url(#gGold)') + R(76, 74, 12, 12, 5, '#C8B5F3') + R(80, 70, 4, 5, 1, 'url(#gGold)') + R(38, 78, 5, 8, 1, '#E8506E') + R(37.5, 82, 6, 6, 1, 'url(#gGold)');
    } },
  { id: 'f_tree', n: 'Новогодняя ёлка', c: 'furniture', p: 900, r: 1, st: 'winter', pl: 'floor', w: 92, h: 156, svg: () => {
      const lights = [[38, 44], [56, 46], [30, 70], [50, 74], [66, 68], [22, 100], [42, 104], [62, 102], [76, 98], [34, 86], [58, 88]];
      const cols = ['#FF6F91', '#FFE08A', '#7FD3FF', '#B8A4F4', '#93DDC2'];
      return R(40, 114, 12, 16, 2, '#9B6A45') + P('M46 56 L88 116 L4 116 Z', '#4FA673') + P('M46 32 L78 82 L14 82 Z', '#5DB37E') + P('M46 14 L70 52 L22 52 Z', '#6CC08C') +
        st('M30 44 Q46 52 60 44', '#FFE08A', 1.6) + st('M20 74 Q46 86 70 72', '#FFE08A', 1.6) + st('M12 106 Q46 118 80 104', '#FFE08A', 1.6) +
        lights.map(([x, y], i) => C(x, y, 3, cols[i % 5], tw(i))).join('') + star5(46, 12, 9, 4, 'url(#gGold)', 'o tw') +
        R(28, 126, 36, 24, 5, '#E05A6A') + Rn(28, 134, 36, 5, 0, 'url(#gGold)');
    } },
  { id: 'f_bed_canopy', n: 'Кровать с балдахином', c: 'furniture', p: 1500, r: 1, st: 'lux', pl: 'floor', w: 170, h: 186, svg: () =>
      R(10, 14, 8, 168, 4, 'url(#gGold)') + R(152, 14, 8, 168, 4, 'url(#gGold)') + R(18, 92, 30, 84, 12, '#B48AE0') + C(33, 112, 2, '#E7D6FA') + C(33, 130, 2, '#E7D6FA') + C(26, 121, 2, '#E7D6FA') + C(40, 121, 2, '#E7D6FA') +
      R(22, 172, 6, 12, 2, 'url(#gGold)') + R(142, 172, 6, 12, 2, 'url(#gGold)') + R(16, 146, 140, 28, 8, '#E9D9FA') + Rn(16, 146, 140, 4, 2, 'url(#gGold)') + R(26, 128, 124, 22, 10, '#FFFFFF') +
      R(30, 114, 30, 18, 9, '#FFE3EC') + R(52, 118, 26, 15, 7, '#E9D9FA') + P('M74 124 Q112 116 150 124 L152 154 Q112 160 72 154 Z', '#D3BCF5') + st('M74 130 Q112 122 150 130', '#E3B341', 1.6) +
      P('M14 26 Q34 92 24 156 L42 156 Q40 92 62 26 Z', 'rgba(255,255,255,.55)') + P('M156 26 Q136 92 146 156 L128 156 Q130 92 108 26 Z', 'rgba(255,255,255,.55)') +
      P('M2 10 Q85 -2 168 10 L168 30 Q85 18 2 30 Z', '#C9A7E8') + scallops(8, 162, 30, 4, '#C9A7E8', 9) + star4(40, 18, 4, '#fff', tw(1)) + star4(120, 16, 3.5, '#fff', tw(3)) },
  { id: 'f_fireplace', n: 'Камин', c: 'furniture', p: 2400, r: 2, st: 'winter', pl: 'floor', w: 124, h: 118, svg: () =>
      glow(62, 90, 70) + R(8, 18, 108, 98, 6, '#EDE3DB') + P('M28 116 L28 60 Q62 32 96 60 L96 116 Z', '#4A3540') +
      E(52, 108, 16, 5, '#8A5A3C') + E(72, 108, 16, 5, '#7A4A30') +
      `<g class="flame">${P('M44 104 C38 88 50 80 50 66 C58 76 54 84 62 86 C64 74 70 70 70 60 C80 74 86 90 80 104 Z', 'url(#gFire)')}${Pn('M54 104 C52 94 58 90 60 84 C64 92 70 94 70 104 Z', '#FFF2A8')}</g>` +
      R(2, 10, 120, 10, 4, '#F7F0EA') + st('M6 14 Q20 22 34 14 Q48 22 62 14 Q76 22 90 14 Q104 22 118 14', '#4FA673', 4) + [20, 48, 76, 104].map(x => Cn(x, 18, 2.2, '#E05A6A')).join('') +
      P('M16 20 L16 44 L10 52 Q8 60 16 58 L26 50 L26 20 Z', '#E05A6A') + R(14, 20, 14, 6, 2, '#FFFFFF') + P('M98 20 L98 44 L92 52 Q90 60 98 58 L108 50 L108 20 Z', '#4FA673') + R(96, 20, 14, 6, 2, '#FFFFFF') +
      R(30, 0, 6, 10, 2, '#FFF4E6') + R(88, 2, 6, 8, 2, '#FFC2D6') + `<path class="flick" d="M33 -6 Q36 -2 33 0 Q30 -2 33 -6 Z" fill="#FFC14D"/>` },

  /* ===== ДЕКОР ===== */
  { id: 'd_flags', n: 'Гирлянда-флажки', c: 'decor', p: 45, st: 'pastel', pl: 'wall', w: 156, h: 40, svg: () => {
      const cols = ['#FF9EBB', '#FFE08A', '#93DDC2', '#C8B5F3', '#9CCBF5', '#FFC79E']; let s = st('M2 6 Q78 26 154 6', '#9C8A97', 1.2);
      for (let i = 0; i < 9; i++) { const t = (i + 0.5) / 9, [x, y] = qpt(2, 6, 78, 26, 154, 6, t); s += P(`M${(x - 7).toFixed(1)} ${(y - 1).toFixed(1)} L${(x + 7).toFixed(1)} ${(y - 1).toFixed(1)} L${x.toFixed(1)} ${(y + 15).toFixed(1)} Z`, cols[i % 6]); }
      return s;
    } },
  { id: 'd_poster_you', n: 'Постер «Ты справишься!»', c: 'decor', p: 40, st: 'pastel', pl: 'wall', w: 60, h: 76, svg: () =>
      R(2, 4, 56, 70, 4, '#FFFFFF') + Rn(7, 9, 46, 60, 2, '#FFE6EF') + heart(30, 24, 8, '#FF8FB3') +
      `<text x="30" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="#E86C98" font-family="inherit">Ты</text><text x="30" y="57" text-anchor="middle" font-size="7.6" font-weight="800" fill="#E86C98" font-family="inherit">справишься!</text>` +
      star4(14, 16, 3, '#FFE08A') + star4(47, 62, 3, '#FFE08A') + Rn(22, 0, 16, 8, 1, 'rgba(255,224,138,.8)', 'transform="rotate(-6 30 4)"') },
  { id: 'd_poster_moon', n: 'Постер «Луна»', c: 'decor', p: 55, st: 'basic', pl: 'wall', w: 60, h: 76, svg: () =>
      R(2, 2, 56, 72, 3, '#D9A577') + Rn(7, 7, 46, 62, 1, '#2F3170') + Cn(32, 32, 13, '#FFF3B8') + Cn(38, 28, 11, '#2F3170') +
      [[15, 18], [44, 52], [18, 56], [46, 16], [28, 60]].map(([x, y], i) => star4(x, y, i % 2 ? 2 : 3, '#FFF6CC')).join('') },
  { id: 'd_poster_art', n: 'Постер-абстракция', c: 'decor', p: 70, st: 'clean', pl: 'wall', w: 62, h: 80, svg: () =>
      R(2, 2, 58, 76, 3, '#E8DCCB') + Rn(7, 7, 48, 66, 1, '#F7F0E6') + P('M14 62 L14 42 C14 28 34 28 34 42 L34 62 Z', '#D9967A') + C(42, 28, 8, '#A8B89A') + st('M12 68 Q24 62 36 68 T50 66', '#C9A27E', 1.6) + Rn(36, 46, 12, 18, 6, '#EBC9A8') },
  { id: 'd_cactus_shelf', n: 'Полочка с книгами', c: 'decor', p: 80, st: 'basic', pl: 'wall', w: 84, h: 50, svg: () =>
      books(8, 40, 5, 22, 1) + R(46, 30, 12, 10, 2, '#E88E6E') + leaf(52, 30, -20, 0.45) + leaf(52, 30, 22, 0.42) + R(64, 30, 8, 10, 2, '#FFF4E6') + `<path class="flick" d="M68 23 Q71 27 68 29 Q65 27 68 23 Z" fill="#FFC14D"/>` +
      R(2, 40, 80, 6, 3, '#D9A577') + st('M12 46 L12 52 M72 46 L72 52', '#C48C5E', 2.5) },
  { id: 'd_clock', n: 'Часики', c: 'decor', p: 60, st: 'pastel', pl: 'wall', w: 44, h: 44, svg: () => {
      const d = new Date(), ha = ((d.getHours() % 12) + d.getMinutes() / 60) * 30, ma = d.getMinutes() * 6;
      let ticks = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ticks += Cn((22 + 15 * Math.sin(a)).toFixed(1), (22 - 15 * Math.cos(a)).toFixed(1), i % 3 ? 0.9 : 1.6, '#C9A6B8'); }
      return `<circle class="o" cx="22" cy="22" r="19" fill="#FFFFFF" stroke-width="1.6"/><circle cx="22" cy="22" r="19" fill="none" stroke="#FFB3CC" stroke-width="3.5"/>` + ticks +
        st(`M22 22 L22 13`, OL, 2.4, `transform="rotate(${ha} 22 22)"`) + st(`M22 22 L22 9`, '#E86C98', 1.6, `transform="rotate(${ma} 22 22)"`) + Cn(22, 22, 2, OL);
    } },
  { id: 'd_vase', n: 'Ваза с тюльпанами', c: 'decor', p: 65, st: 'clean', pl: 'floor', w: 32, h: 56, svg: () =>
      st('M16 34 L10 12 M16 34 L17 8 M16 34 L23 14', '#6FBF8E', 1.8) + [[10, 12, '#FF9EBB'], [17, 8, '#FFC79E'], [23, 14, '#FFB3CC']].map(([x, y, c]) => P(`M${x - 4} ${y} Q${x - 4} ${y - 8} ${x - 1.5} ${y - 8} L${x} ${y - 4.5} L${x + 1.5} ${y - 8} Q${x + 4} ${y - 8} ${x + 4} ${y} Q${x} ${y + 4} ${x - 4} ${y} Z`, c)).join('') +
      P('M8 34 Q6 44 10 52 L22 52 Q26 44 24 34 Z', '#F3E9DC') + st('M9 42 Q16 45 23 42', '#D9967A', 1.4) },
  { id: 'd_candles', n: 'Ароматные свечи', c: 'decor', p: 35, st: 'autumn', pl: 'floor', w: 42, h: 44, svg: () =>
      glow(20, 18, 26) + R(5, 22, 10, 18, 3, '#FFF4E6') + R(16, 14, 10, 26, 3, '#FFD6C2') + R(27, 26, 10, 14, 3, '#FFF4E6') +
      [[10, 22], [21, 14], [32, 26]].map(([x, y], i) => `<path class="flick" style="animation-delay:${i * 0.2}s" d="M${x} ${y - 9} Q${x + 3.5} ${y - 4} ${x} ${y - 1.5} Q${x - 3.5} ${y - 4} ${x} ${y - 9} Z" fill="#FFC14D"/>`).join('') + E(21, 41, 19, 3, '#E9A35A') },
  { id: 'd_pumpkin', n: 'Тыквы', c: 'decor', p: 50, st: 'autumn', pl: 'floor', w: 54, h: 38, svg: () =>
      st('M20 10 Q20 4 24 2', '#6E8C4A', 2.5) + E(12, 24, 9, 12, '#F08A3C') + E(28, 24, 9, 12, '#F08A3C') + E(20, 24, 9, 13, '#F59A4C') + E(43, 29, 9, 8, '#FFF0DC') + st('M43 21 L44 17', '#6E8C4A', 2) + st('M38 26 Q43 30 48 26', '#EADCC9', 1) },
  { id: 'd_teddy', n: 'Мишка Тедди', c: 'decor', p: 90, st: 'pastel', pl: 'floor', w: 48, h: 52, svg: () =>
      C(13, 9, 6, '#D9A577') + C(35, 9, 6, '#D9A577') + Cn(13, 9, 3, '#F3C9A0') + Cn(35, 9, 3, '#F3C9A0') + E(24, 38, 14, 13, '#D9A577') + C(9, 44, 6, '#D9A577') + C(39, 44, 6, '#D9A577') +
      C(24, 19, 13, '#D9A577') + E(24, 23, 6, 4.5, '#F3C9A0') + Cn(19, 17, 1.6, OL) + Cn(29, 17, 1.6, OL) + E(24, 21.5, 2, 1.5, OL) + bow(24, 32, '#FF8FB3', 0.4) + En(15, 22, 2.5, 1.5, '#FF9EBB', 'opacity=".6"') + En(33, 22, 2.5, 1.5, '#FF9EBB', 'opacity=".6"') },
  { id: 'd_bunny', n: 'Плюшевый зайка', c: 'decor', p: 85, st: 'pastel', pl: 'floor', w: 42, h: 60, svg: () =>
      E(15, 14, 5, 13, '#FFFFFF') + E(27, 14, 5, 13, '#FFFFFF') + En(15, 15, 2, 9, '#FFC2D6') + En(27, 15, 2, 9, '#FFC2D6') + E(21, 46, 13, 12, '#FFFFFF') + C(21, 30, 11, '#FFFFFF') +
      Cn(17, 29, 1.5, OL) + Cn(25, 29, 1.5, OL) + Cn(21, 33, 1.3, '#FF9EBB') + En(14, 33, 2.5, 1.5, '#FF9EBB', 'opacity=".6"') + En(28, 33, 2.5, 1.5, '#FF9EBB', 'opacity=".6"') + E(12, 56, 6, 3.5, '#FFFFFF') + E(30, 56, 6, 3.5, '#FFFFFF') },
  { id: 'd_snowman', n: 'Снеговичок', c: 'decor', p: 70, st: 'winter', pl: 'floor', w: 38, h: 52, svg: () =>
      C(19, 38, 13, '#FFFFFF') + C(19, 19, 10, '#FFFFFF') + Cn(15, 17, 1.4, OL) + Cn(23, 17, 1.4, OL) + Pn('M19 20 L27 22 L19 23 Z', '#FF9E4A') + P('M10 26 Q19 31 28 26 L28 30 Q19 35 10 30 Z', '#E2505E') + P('M23 30 L27 38 L23 39 L21 31 Z', '#E2505E') +
      Cn(19, 36, 1.4, OL) + Cn(19, 42, 1.4, OL) + P('M10 12 C10 2 28 2 28 12 Z', '#9CCBF5') + C(19, 2, 3, '#FFFFFF') },
  { id: 'd_gifts', n: 'Подарочки', c: 'decor', p: 120, st: 'winter', pl: 'floor', w: 62, h: 46, svg: () =>
      R(4, 18, 30, 26, 3, '#E2505E') + Rn(16, 18, 6, 26, 0, 'url(#gGold)') + bow(19, 18, '#FFD35A', 0.55) + R(36, 26, 22, 18, 3, '#93DDC2') + Rn(44, 26, 6, 18, 0, '#FF9EBB') + bow(47, 26, '#FF9EBB', 0.45) + R(14, 4, 16, 12, 2, '#C8B5F3') + Rn(20, 4, 4, 12, 0, '#fff') },
  { id: 'd_lights', n: 'Гирлянда-огоньки', c: 'decor', p: 110, st: 'pastel', pl: 'wall', w: 170, h: 40, svg: () => {
      const cols = ['#FFE08A', '#FF9EBB', '#93DDC2', '#C8B5F3', '#9CCBF5']; let s = st('M4 6 Q45 32 85 10 Q125 32 166 6', '#7A6670', 1.3);
      for (let i = 0; i < 14; i++) { const t = (i % 7 + 0.5) / 7, seg = i < 7 ? [4, 6, 45, 32, 85, 10] : [85, 10, 125, 32, 166, 6]; const [x, y] = qpt(...seg, t); const c = cols[i % 5];
        s += `<g ${tw(i)}><circle cx="${x.toFixed(1)}" cy="${(y + 5).toFixed(1)}" r="6" fill="${c}" opacity=".35"/>` + E(x.toFixed(1), (y + 5).toFixed(1), 2.6, 3.6, c) + '</g>'; }
      return s;
    } },
  { id: 'd_neon', n: 'Неон «Сердечко»', c: 'decor', p: 520, r: 1, st: 'pastel', pl: 'wall', w: 72, h: 62, cls: 'neon', svg: () =>
      `<path d="${heartD(36, 30, 24)}" fill="none" stroke="#FF6FB5" stroke-width="5" stroke-linejoin="round"/><path d="${heartD(36, 30, 24)}" fill="none" stroke="#FFE3F1" stroke-width="1.6" stroke-linejoin="round"/>` + star4(62, 10, 4, '#FFE3F1') + star4(9, 50, 3, '#FFE3F1') },
  { id: 'd_cat', n: 'Котик-соня', c: 'decor', p: 650, r: 1, st: 'basic', pl: 'floor', w: 66, h: 44, svg: () =>
      E(34, 39, 31, 5, '#C8B5F3') + `<g class="tail">${st('M54 34 Q66 30 62 18 Q60 12 55 14', OL, 8)}${st('M54 34 Q66 30 62 18 Q60 12 55 14', '#FFC79E', 5)}</g>` + E(36, 30, 24, 11, '#FFC79E') + st('M30 22 Q36 26 42 22 M40 22 Q46 26 52 23', '#F0A672', 2) +
      P('M8 22 L9 10 L16 16 L22 10 L24 22 Z', '#FFC79E') + C(16, 27, 10, '#FFC79E') + st('M10 26 Q12 28 14 26 M18 26 Q20 28 22 26', OL, 1.3) + En(9, 29, 2, 1.3, '#FF9EBB', 'opacity=".7"') + En(23, 29, 2, 1.3, '#FF9EBB', 'opacity=".7"') +
      `<text class="zz" x="22" y="10" font-size="9" font-weight="800" fill="#9C8AB8" font-family="inherit">z</text>` },
  { id: 'd_disco', n: 'Диско-шар', c: 'decor', p: 2000, r: 2, st: 'lux', pl: 'wall', w: 52, h: 84, svg: () => {
      let s = st('M26 0 L26 32', '#9C8A97', 1.2) + C(26, 56, 22, 'url(#gDisco)');
      [6, 13, 20].forEach(rx => { s += `<ellipse cx="26" cy="56" rx="${rx}" ry="22" fill="none" stroke="#8E93AD" stroke-width=".8"/>`; });
      [42, 49, 56, 63, 70].forEach(y => { const hw = Math.sqrt(Math.max(0, 22 * 22 - (y - 56) * (y - 56))); s += st(`M${(26 - hw).toFixed(1)} ${y} L${(26 + hw).toFixed(1)} ${y}`, '#8E93AD', 0.8); });
      [[18, 46], [30, 52], [22, 62], [36, 64], [14, 56], [28, 42]].forEach(([x, y], i) => { s += Rn(x, y, 5, 5, 1, ['#FFFFFF', '#FFD6E8', '#D6F0FF'][i % 3], tw(i)); });
      return s + star4(4, 40, 4, '#FFE08A', tw(2)) + star4(48, 76, 4, '#FF9EBB', tw(4)) + star4(46, 34, 3, '#9CCBF5', tw(1));
    } }
];

/* ---------- обои и полы (повторяющиеся плитки) ---------- */
const svgTile = (w, h, body) => `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`;
const flake = (x, y, r, c) => { let s = ''; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; s += `<line x1='${(x - r * Math.cos(a)).toFixed(1)}' y1='${(y - r * Math.sin(a)).toFixed(1)}' x2='${(x + r * Math.cos(a)).toFixed(1)}' y2='${(y + r * Math.sin(a)).toFixed(1)}' stroke='${c}' stroke-width='1.4' stroke-linecap='round'/>`; } return s; };
const hrt = (x, y, s, c) => `<path d='${heartD(x, y, s)}' fill='${c}'/>`;
const SURFACES = [
  { id: 'wp_cream', n: 'Ванильные обои', c: 'wall', p: 0, st: 'basic', tw: 24, th: 24, svg: svgTile(24, 24, `<rect width='24' height='24' fill='#FFF3E6'/><circle cx='6' cy='6' r='1.5' fill='#F1DCC4'/><circle cx='18' cy='18' r='1.5' fill='#F1DCC4'/>`) },
  { id: 'wp_stripes', n: 'Мятная полоска', c: 'wall', p: 60, st: 'pastel', tw: 24, th: 24, svg: svgTile(24, 24, `<rect width='24' height='24' fill='#E4F8EF'/><rect width='11' height='24' fill='#CFF0E2'/><rect x='17' width='1.5' height='24' fill='#fff'/>`) },
  { id: 'wp_dots', n: 'Розовый горошек', c: 'wall', p: 60, st: 'pastel', tw: 32, th: 32, svg: svgTile(32, 32, `<rect width='32' height='32' fill='#FFE4EE'/><circle cx='8' cy='8' r='3.2' fill='#fff'/><circle cx='24' cy='24' r='3.2' fill='#fff'/>${hrt(24, 8, 3, '#FFC2D6')}${hrt(8, 24, 3, '#FFC2D6')}`) },
  { id: 'wp_hearts', n: 'Лавандовые сердечки', c: 'wall', p: 90, st: 'pastel', tw: 36, th: 36, svg: svgTile(36, 36, `<rect width='36' height='36' fill='#EEE7FF'/>${hrt(9, 9, 4.5, '#D9CCFA')}${hrt(27, 27, 4.5, '#FFC9DC')}<circle cx='27' cy='9' r='1.4' fill='#fff'/><circle cx='9' cy='27' r='1.4' fill='#fff'/>`) },
  { id: 'wp_leaves', n: 'Осенние листья', c: 'wall', p: 120, st: 'autumn', tw: 56, th: 56, svg: svgTile(56, 56, `<rect width='56' height='56' fill='#F8E8D6'/>` + [[12, 12, 30, '#E9A35A'], [40, 22, -40, '#C96B4A'], [22, 42, 70, '#E8C15A'], [48, 48, 10, '#E9A35A']].map(([x, y, r, c]) => `<g transform='translate(${x} ${y}) rotate(${r})'><path d='M0 -7 C5 -4 5 4 0 7 C-5 4 -5 -4 0 -7 Z' fill='${c}'/><line x1='0' y1='-6' x2='0' y2='9' stroke='${c}' stroke-width='1'/></g>`).join('')) },
  { id: 'wp_beige', n: 'Бежевые панели', c: 'wall', p: 150, st: 'clean', tw: 60, th: 84, svg: svgTile(60, 84, `<rect width='60' height='84' fill='#F0E7DB'/><rect x='7' y='8' width='46' height='68' rx='3' fill='none' stroke='#E2D4C1' stroke-width='2'/><rect x='9' y='10' width='42' height='64' rx='2' fill='none' stroke='#FAF5EE' stroke-width='1'/>`) },
  { id: 'wp_snow', n: 'Снежинки', c: 'wall', p: 180, st: 'winter', tw: 50, th: 50, svg: svgTile(50, 50, `<rect width='50' height='50' fill='#E3EEFA'/>${flake(12, 12, 6, '#fff')}${flake(37, 35, 7, '#fff')}<circle cx='38' cy='10' r='1.6' fill='#fff'/><circle cx='12' cy='38' r='1.3' fill='#fff'/>`) },
  { id: 'wp_stars', n: 'Звёздная ночь', c: 'wall', p: 500, r: 1, st: 'winter', tw: 60, th: 60, svg: svgTile(60, 60, `<rect width='60' height='60' fill='#30326F'/>` + [[12, 14, 4, '#FFE9A0'], [42, 38, 5, '#FFE9A0'], [44, 10, 2.5, '#fff'], [16, 46, 2.5, '#fff']].map(([x, y, r, c]) => `<path d='M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z' fill='${c}'/>`).join('') + `<circle cx='28' cy='26' r='1' fill='#fff'/><circle cx='54' cy='54' r='1' fill='#fff'/><circle cx='4' cy='30' r='.9' fill='#fff'/>`) },
  { id: 'wp_damask', n: 'Золотой дамаск', c: 'wall', p: 700, st: 'lux', tw: 40, th: 40, svg: svgTile(40, 40, `<rect width='40' height='40' fill='#F2E8D8'/><path d='M20 2 L38 20 L20 38 L2 20 Z' fill='none' stroke='#DDBB76' stroke-width='1.2'/><path d='M20 12 C24 16 24 24 20 28 C16 24 16 16 20 12 Z' fill='#E4C88E'/><circle cx='0' cy='0' r='2.4' fill='#DDBB76'/><circle cx='40' cy='0' r='2.4' fill='#DDBB76'/><circle cx='0' cy='40' r='2.4' fill='#DDBB76'/><circle cx='40' cy='40' r='2.4' fill='#DDBB76'/>`) },

  { id: 'fl_wood', n: 'Деревянный пол', c: 'floor', p: 0, st: 'basic', tw: 120, th: 32, svg: svgTile(120, 32, `<rect width='120' height='32' fill='#DDAE7E'/><rect y='15' width='120' height='1.5' fill='#C99868'/><rect y='31' width='120' height='1.5' fill='#C99868'/><rect x='40' width='1.5' height='16' fill='#C99868'/><rect x='100' y='16' width='1.5' height='16' fill='#C99868'/><path d='M8 7 Q30 5 34 8 M60 24 Q80 22 92 25' stroke='#E7BE93' stroke-width='1.2' fill='none'/>`) },
  { id: 'fl_carpet', n: 'Мягкий ковролин', c: 'floor', p: 90, st: 'pastel', tw: 20, th: 20, svg: svgTile(20, 20, `<rect width='20' height='20' fill='#E8DFF8'/><circle cx='4' cy='5' r='1' fill='#F6F1FF'/><circle cx='14' cy='12' r='1' fill='#D9CDF1'/><circle cx='9' cy='17' r='.8' fill='#F6F1FF'/>`) },
  { id: 'fl_checker', n: 'Пастельная шахматка', c: 'floor', p: 120, st: 'pastel', tw: 40, th: 40, svg: svgTile(40, 40, `<rect width='40' height='40' fill='#FFF4F7'/><rect width='20' height='20' fill='#FFD6E3'/><rect x='20' y='20' width='20' height='20' fill='#FFD6E3'/>`) },
  { id: 'fl_walnut', n: 'Ореховый паркет', c: 'floor', p: 130, st: 'autumn', tw: 120, th: 32, svg: svgTile(120, 32, `<rect width='120' height='32' fill='#A9714A'/><rect y='15' width='120' height='1.5' fill='#8E5A38'/><rect y='31' width='120' height='1.5' fill='#8E5A38'/><rect x='30' width='1.5' height='16' fill='#8E5A38'/><rect x='86' y='16' width='1.5' height='16' fill='#8E5A38'/><path d='M50 7 Q70 5 80 8 M10 24 Q30 22 40 25' stroke='#BC8459' stroke-width='1.2' fill='none'/>`) },
  { id: 'fl_herring', n: 'Светлая ёлочка', c: 'floor', p: 150, st: 'clean', tw: 40, th: 40, svg: svgTile(40, 40, `<rect width='40' height='40' fill='#EDD6B4'/><path d='M0 0 L20 20 L40 0 M0 20 L20 40 L40 20 M20 0 L20 0' stroke='#D8BA90' stroke-width='1.4' fill='none'/><path d='M10 10 L20 0 M30 10 L40 0 M10 30 L20 20 M30 30 L40 20' stroke='#E2C59D' stroke-width='1' fill='none'/>`) },
  { id: 'fl_white', n: 'Белый паркет', c: 'floor', p: 140, st: 'winter', tw: 120, th: 32, svg: svgTile(120, 32, `<rect width='120' height='32' fill='#F4F1EC'/><rect y='15' width='120' height='1.5' fill='#E2DCD3'/><rect y='31' width='120' height='1.5' fill='#E2DCD3'/><rect x='56' width='1.5' height='16' fill='#E2DCD3'/><rect x='16' y='16' width='1.5' height='16' fill='#E2DCD3'/>`) },
  { id: 'fl_marble', n: 'Мрамор с золотом', c: 'floor', p: 600, r: 1, st: 'lux', tw: 100, th: 100, svg: svgTile(100, 100, `<rect width='100' height='100' fill='#F8F6F3'/><path d='M0 30 Q30 40 50 20 T100 30' stroke='#DCD5CE' stroke-width='1.4' fill='none'/><path d='M0 80 Q20 60 50 75 T100 80' stroke='#E3B95E' stroke-width='.9' fill='none'/><path d='M60 0 Q55 30 70 50 T80 100' stroke='#E5E0DA' stroke-width='1' fill='none'/><rect width='100' height='100' fill='none' stroke='#EFEAE4' stroke-width='1.5'/>`) }
];

/* ---------- общий реестр ---------- */
const STYLE = { basic: 'Базовое', pastel: 'Милый пастель', autumn: 'Уютная осень', clean: 'Clean girl', lux: 'Роскошь', winter: 'Зимний праздник' };
const SLOT_NAME = { hair: 'Причёска', top: 'Верх', bottom: 'Низ', dress: 'Платье', shoes: 'Обувь', head: 'Для головы', face: 'Очки', neck: 'Украшение', bag: 'В руку' };
const ITEMS = [];
CLOTHES.forEach(it => { it.c = 'clothes'; ITEMS.push(it); });
ROOM_ITEMS.forEach(it => ITEMS.push(it));
SURFACES.forEach(it => ITEMS.push(it));
const ITEM = {}; ITEMS.forEach(it => { it.r = it.r || 0; ITEM[it.id] = it; });

function tileURL(it) {
  if (!it._url) it._url = `url('data:image/svg+xml;charset=utf-8,${encodeURIComponent(it.svg).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')}')`;
  return it._url;
}
function roomItemSVG(it) { return `<svg viewBox="0 0 ${it.w} ${it.h}" xmlns="http://www.w3.org/2000/svg">${it.svg()}</svg>`; }
function itemThumb(it) {
  if (it.c === 'clothes') return clothesThumb(it);
  if (it.c === 'wall' || it.c === 'floor') return `<div class="swatch" style="background-image:${tileURL(it)};background-size:${it.tw * 0.9}px ${it.th * 0.9}px"></div>`;
  return roomItemSVG(it);
}
