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
<linearGradient id="gMermaid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9FF0E6"/><stop offset=".45" stop-color="#7FB8F5"/><stop offset=".75" stop-color="#B79CF2"/><stop offset="1" stop-color="#F5A8D8"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFF0FF"/><stop offset="1" stop-color="#8FD0F5"/></linearGradient>
<linearGradient id="gRose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9E5"/><stop offset=".6" stop-color="#FBC1D3"/><stop offset="1" stop-color="#F6A9C1"/></linearGradient>
<linearGradient id="gHairMer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B6F7"/><stop offset=".55" stop-color="#F2B6DD"/><stop offset="1" stop-color="#9FE3E0"/></linearGradient>
<linearGradient id="gHairPink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD3E2"/><stop offset="1" stop-color="#FFB0CB"/></linearGradient>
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

/* =========================================================
   ОБНОВЛЕНИЕ 2: новые вещи и обои
   ========================================================= */
function flower5(cx, cy, r, petal, center = '#FFE08A', cls = 'o') {
  let s = '';
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; s += `<circle class="${cls}" cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="${(r * 0.75).toFixed(1)}" fill="${petal}"/>`; }
  return s + `<circle cx="${cx}" cy="${cy}" r="${(r * 0.6).toFixed(1)}" fill="${center}"/>`;
}
const curl = (x, y, r) => C(x, y, r, HAIR) + st(`M${x - r * 0.4} ${y} Q${x} ${y - r * 0.6} ${x + r * 0.4} ${y + r * 0.1}`, HAIR_S, 1.4);

CLOTHES.push(
  /* причёска */
  { id: 'hair_curls', n: 'Пышные кудряшки', s: 'hair', p: 450, r: 1, st: 'pastel', vb: '10 18 180 236', L: {
      hb: P('M50 74 C20 100 22 150 30 180 C20 196 28 222 46 226 C56 240 72 232 80 240 C92 248 108 248 120 240 C128 232 144 240 154 226 C172 222 180 196 170 180 C178 150 180 100 150 74 Z', HAIR) +
        [[30, 150, 11], [26, 190, 12], [42, 222, 12], [68, 236, 12], [100, 242, 12], [132, 236, 12], [158, 222, 12], [174, 190, 12], [170, 150, 11], [40, 112, 11], [160, 112, 11]].map(([x, y, r]) => curl(x, y, r)).join(''),
      hf: curl(46, 118, 9) + curl(44, 140, 9) + curl(52, 160, 9) + curl(154, 118, 9) + curl(156, 140, 9) + curl(148, 160, 9) + FRINGE_FULL + curl(74, 46, 8) + curl(126, 46, 8) } },
  /* верх */
  { id: 'top_sailor', n: 'Матросская блузка', s: 'top', p: 130, st: 'pastel', L: {
      sl: sleeves('#FFFFFF', 22, 18) + cuffs('#7FA6DA', 22, 18, 4),
      tp: torso('#FFFFFF', 218) + P('M79 158 L100 188 L121 158 L127 167 L100 198 L73 167 Z', '#7FA6DA') + st('M77 163 L100 193 L123 163', '#fff', 1.4) + bow(100, 190, '#F0506A', 0.5) } },
  { id: 'top_jacket', n: 'Джинсовая куртка', s: 'top', p: 160, st: 'basic', L: {
      sl: sleeves('#7FA6DA', 58) + cuffs('#6A92C8', 58),
      tp: torso('#FFFFFF', 214) + P('M80 158 Q86 160 92 164 L97 226 Q85 228 73 224 L71 172 Q72 162 80 158 Z', '#7FA6DA') + P('M120 158 Q114 160 108 164 L103 226 Q115 228 127 224 L129 172 Q128 162 120 158 Z', '#7FA6DA') +
        P('M82 158 L92 164 L88 176 L78 168 Z', '#6A92C8') + P('M118 158 L108 164 L112 176 L122 168 Z', '#6A92C8') + R(78, 184, 13, 10, 2, '#8DB4E6') + R(109, 184, 13, 10, 2, '#8DB4E6') +
        st('M75 214 L96 214 M104 214 L125 214', '#F3D9B1', 1.2, 'stroke-dasharray="2 2"') + C(95, 196, 1.8, 'url(#gGold)') + C(95.6, 208, 1.8, 'url(#gGold)') } },
  { id: 'top_corset', n: 'Корсетный топ', s: 'top', p: 300, st: 'lux', L: {
      sl: sleeves('#FFF3F6', 40, 18),
      tp: P('M80 168 Q90 162 100 170 Q110 162 120 168 L123 214 Q100 219 77 214 Z', '#F6CFDB') + st('M80 168 Q90 162 100 170 Q110 162 120 168', 'url(#gGold)', 2.2) +
        st('M96 174 L104 180 L96 186 L104 192 L96 198 L104 204 L96 210', '#C98A9E', 1.3) + st('M86 172 L85 212 M114 172 L115 212', '#EAB3C4', 1.2) + bow(100, 213, '#C98A9E', 0.35) } },
  /* низ */
  { id: 'bot_denim_skirt', n: 'Джинсовая мини', s: 'bottom', p: 70, st: 'basic', L: {
      bt: skirt('#8FB6E6', 208, 240, 5) + band('#7AA3D9', 208) + st('M100 214 L100 238', '#6E98CF', 1.3) + st('M80 216 Q86 221 90 214 M120 216 Q114 221 110 214', '#6E98CF', 1.2) + C(100, 211, 1.6, 'url(#gGold)') } },
  /* платья */
  { id: 'dr_tennis', n: 'Теннисное платье', s: 'dress', p: 210, st: 'clean', L: {
      tp: skirt('#FFFFFF', 206, 246, 10) + pleats(206, 246, 10, '#E6E1EA', 7) + st('M67 242 Q100 251 133 242', '#7DD6B5', 2) + torso('#FFFFFF', 212) +
        P('M88 156 L100 170 L112 156 L114 162 L100 176 L86 162 Z', '#F2F7F4') + st('M100 170 L100 186', '#D9E6DF', 1.4) + C(100, 180, 1.4, '#7DD6B5') } },
  { id: 'dr_sakura', n: 'Платье «Сакура»', s: 'dress', p: 280, st: 'pastel', L: {
      sl: sleeves('#FFD6E3', 20, 18),
      tp: skirt('#FFD6E3', 206, 262, 16) + torso('#FFD6E3', 212) + band('#FF8FB3', 206, 6) + bow(112, 209, '#FF8FB3', 0.45) +
        [[86, 182], [112, 190], [80, 232], [100, 244], [122, 228], [70, 256], [130, 254], [92, 218]].map(([x, y]) => flower5(x, y, 2.6, '#FFFFFF', '#FF8FB3', '')).join('') } },
  { id: 'dr_fairy', n: 'Платье «Лесная фея»', s: 'dress', p: 340, st: 'autumn', L: {
      sl: sleeves('rgba(200,232,190,.8)', 58, 16),
      tp: P('M76 206 L124 206 L138 258 L130 252 L124 266 L114 254 L104 268 L96 254 L86 268 L76 254 L70 264 L62 258 Z', '#8DB87E') + torso('#8DB87E', 212) +
        st('M76 208 Q100 214 124 208', '#C9844F', 3) + leaf(90, 214, -110, 0.32, '#B7D99C') + leaf(110, 214, 110, 0.32, '#B7D99C') + flower5(100, 166, 3, '#FFF4E0', '#E9A35A', '') + flower5(84, 240, 2.4, '#FFE08A', '#E9806A', '') + flower5(116, 232, 2.4, '#FFF4E0', '#E9A35A', '') } },
  { id: 'dr_mermaid', n: 'Платье «Русалочка»', s: 'dress', p: 2800, r: 2, st: 'lux', vb: '36 140 128 175', L: {
      tp: P('M80 170 Q100 178 120 170 L123 210 C126 236 120 262 128 284 C140 296 150 300 156 306 Q100 314 44 306 C50 300 60 296 72 284 C80 262 74 236 77 210 Z', 'url(#gMermaid)') +
        [196, 210, 224, 238, 252, 266].map((y, j) => { let s = ''; for (let x = 82 + (j % 2) * 4; x < 120; x += 8) s += st(`M${x} ${y} Q${x + 4} ${y + 5} ${x + 8} ${y}`, '#FFFFFF', 1, 'opacity=".45"'); return s; }).join('') +
        st('M60 298 Q80 290 92 306 M140 298 Q120 290 108 306', '#FFFFFF', 1.4, 'opacity=".6"') +
        (() => { let s = ''; for (let i = 0; i <= 8; i++) { const [x, y] = qpt(80, 170, 100, 180, 120, 170, i / 8); s += C(x.toFixed(1), y.toFixed(1), 2, '#FFFDF6'); } return s; })() +
        [[92, 200], [110, 230], [88, 262], [118, 280], [70, 300], [130, 302]].map(([x, y], i) => star4(x, y, 3.2, '#FFFFFF', `class="tw" style="animation-delay:${i * 0.3}s"`)).join('') } },
  /* обувь */
  { id: 'sh_sandals', n: 'Сандалии с цветочками', s: 'shoes', p: 60, st: 'pastel', L: {
      sh: shoes(SKIN, '#F3D9B1') + st('M81 296 L96 292 M104 292 L119 296', '#FF9EBB', 2.6) + flower5(89, 293, 1.8, '#FFFFFF', '#FF8FB3', '') + flower5(111, 293, 1.8, '#FFFFFF', '#FF8FB3', '') } },
  { id: 'sh_rainboots', n: 'Резиновые сапожки', s: 'shoes', p: 85, st: 'autumn', L: {
      sh: boots('#FFD35A', 268, '#E0B030') + st('M84 272 L84 290', '#FFF4C2', 2.5, 'opacity=".8"') + st('M106 272 L106 290', '#FFF4C2', 2.5, 'opacity=".8"') + C(92, 280, 2, '#FF8FB3') + C(114, 280, 2, '#FF8FB3') } },
  /* аксессуары */
  { id: 'acc_clips', n: 'Заколки-звёздочки', s: 'head', p: 45, st: 'pastel', L: { hd: star5(70, 72, 7, 3.2, '#FFE08A') + star5(84, 62, 5.5, 2.5, '#FFB3CC') + star5(132, 66, 6, 2.8, '#C8B5F3') } },
  { id: 'acc_flower', n: 'Цветок в волосах', s: 'head', p: 40, st: 'pastel', L: { hd: leaf(134, 56, 60, 0.35) + leaf(134, 56, 140, 0.32) + flower5(132, 52, 6, '#FFFFFF', '#FFD35A') } },
  { id: 'acc_santa', n: 'Колпак Санты', s: 'head', p: 70, st: 'winter', L: {
      hd: P('M50 80 C56 36 104 16 140 32 C160 42 168 66 164 88 C158 70 150 58 138 54 C146 64 150 74 150 78 Z', '#E2505E') + P('M42 78 Q100 64 158 78 L158 94 Q100 80 42 94 Z', '#FFFFFF') + C(164, 92, 9, '#FFFFFF') } },
  { id: 'acc_earmuffs', n: 'Меховые наушники', s: 'head', p: 110, st: 'winter', L: {
      hd: st('M50 104 Q100 28 150 104', OL, 7) + st('M50 104 Q100 28 150 104', '#C8B5F3', 4.5) + C(47, 114, 14, '#FFFFFF') + Cn(47, 114, 8, '#FFE3EC') + C(153, 114, 14, '#FFFFFF') + Cn(153, 114, 8, '#FFE3EC') } },
  { id: 'acc_book', n: 'Любимая книжка', s: 'bag', p: 35, st: 'clean', vb: '112 202 48 50', L: {
      bg: R(124, 212, 24, 30, 2.5, '#A8B89A') + Rn(144, 214, 3, 26, 1, '#FFFDF6') + st('M129 220 L141 220 M129 225 L138 225', '#F7F0E6', 1.4) + heart(135, 233, 3, '#F7F0E6', '') } },
  { id: 'acc_balloon', n: 'Шарик-сердечко', s: 'bag', p: 55, st: 'pastel', vb: '112 96 78 144', L: {
      bg: st('M135 226 Q150 190 170 142', '#9C8A97', 1.2) + heart(172, 124, 16, '#FF8FB3') + st('M162 114 Q166 108 172 110', '#fff', 2.5, 'opacity=".8"') + Pn('M168 142 L176 142 L172 147 Z', '#F06E9C') } }
);

ROOM_ITEMS.push(
  /* мебель */
  { id: 'f_beanbag', n: 'Кресло-мешок', c: 'furniture', p: 160, st: 'pastel', pl: 'floor', w: 70, h: 52, svg: () =>
      P('M6 48 C0 30 12 10 34 8 C54 6 68 22 66 40 C66 48 60 50 36 50 C20 50 10 50 6 48 Z', '#C8B5F3') + st('M20 26 Q30 34 28 46 M48 18 Q44 30 50 42', '#B09BEA', 1.6) + heart(36, 30, 6, '#FFFFFF') },
  { id: 'f_dresser', n: 'Комод', c: 'furniture', p: 190, st: 'clean', pl: 'floor', w: 84, h: 76, svg: () =>
      R(10, 64, 6, 10, 2, '#C9A27E') + R(68, 64, 6, 10, 2, '#C9A27E') + R(4, 22, 76, 44, 6, '#F7F1E8') + st('M6 37 L78 37 M6 51 L78 51', '#E6DACB', 1.4) +
      [30, 44, 58].map(y => C(42, y - 1, 2, 'url(#gGold)')).join('') + R(10, 8, 14, 14, 2, '#FFFFFF') + Rn(12, 10, 10, 10, 1, '#FFE3EC') + heart(17, 15, 3, '#FF9EBB', '') +
      P('M56 22 Q52 14 56 8 L66 8 Q70 14 66 22 Z', '#F3E9DC') + leaf(61, 8, -20, 0.35) + leaf(61, 8, 25, 0.35) },
  { id: 'f_tea', n: 'Чайный столик', c: 'furniture', p: 130, st: 'autumn', pl: 'floor', w: 72, h: 52, svg: () =>
      R(33, 26, 6, 22, 2, '#B98256') + E(36, 50, 16, 3, '#B98256') + E(36, 26, 32, 6, '#D9A577') +
      P('M20 22 Q18 10 28 10 Q38 10 36 22 Z', '#FFFFFF') + st('M36 14 Q42 12 44 8', '#FFFFFF', 2.5) + st('M20 14 Q14 14 16 20', '#FFFFFF', 2.5) + C(28, 8, 2, '#FFB3CC') + Cn(28, 16, 2.4, '#FFB3CC') +
      R(48, 15, 9, 8, 2, '#FFFFFF') + st('M57 17 Q60 19 57 21', '#FFFFFF', 1.6) + st('M51 12 Q50 8 53 6', '#D9C9D2', 1.2, 'opacity=".8"') },
  { id: 'f_hang_plant', n: 'Подвесное кашпо', c: 'furniture', p: 95, st: 'clean', pl: 'wall', w: 46, h: 92, svg: () =>
      st('M23 0 L10 44 M23 0 L36 44 M23 0 L23 44', '#C9A27E', 1.2) + P('M8 44 L38 44 L34 60 L12 60 Z', '#F3E9DC') +
      [[12, 60, 0], [34, 60, 1]].map(([x, y, k]) => { let s = ''; for (let i = 0; i < 5; i++) s += E(x + (k ? 3 : -3) * Math.sin(i), y + i * 6, 3.6, 2.4, i % 2 ? '#8BD3A5' : '#7FC79A'); return s; }).join('') + E(23, 64, 3.6, 2.4, '#7FC79A') + E(24, 70, 3.6, 2.4, '#8BD3A5') + leaf(18, 44, -30, 0.4) + leaf(28, 44, 30, 0.4) },
  { id: 'f_tent', n: 'Вигвам для уюта', c: 'furniture', p: 520, st: 'pastel', pl: 'floor', w: 112, h: 132, svg: () =>
      st('M56 18 L40 0 M56 18 L72 0 M56 18 L56 0', '#C9A27E', 2.5) + P('M56 14 L104 128 L8 128 Z', '#FFF4E6') + P('M56 50 L80 128 L32 128 Z', '#C8B5F3') + st('M56 50 L56 128', '#B09BEA', 1.2) +
      st('M26 84 Q56 96 86 84', '#9C8A97', 1) + [[34, 88, '#FF9EBB'], [46, 91, '#FFE08A'], [58, 92, '#93DDC2'], [70, 91, '#9CCBF5'], [80, 88, '#FF9EBB']].map(([x, y, c]) => P(`M${x - 4} ${y} L${x + 4} ${y} L${x} ${y + 8} Z`, c)).join('') +
      R(14, 120, 30, 10, 5, '#FFC2D6') + R(70, 120, 30, 10, 5, '#A8E6CF') + star4(40, 40, 3, '#FFE08A', tw(1)) + star4(76, 60, 3, '#FFE08A', tw(3)) },
  { id: 'f_aquarium', n: 'Аквариум с рыбками', c: 'furniture', p: 750, r: 1, st: 'basic', pl: 'floor', w: 84, h: 76, svg: () =>
      R(6, 52, 72, 22, 4, '#F1E3D3') + st('M8 63 L76 63', '#E0CDB7', 1.2) + R(4, 6, 76, 48, 6, 'url(#gWater)') + Pn('M8 46 Q42 40 76 46 L76 50 Q76 52 74 52 L10 52 Q8 52 8 50 Z', '#F3D9B1') +
      st('M18 48 Q14 36 20 26 M24 48 Q28 38 22 30', '#5DB37E', 2) + st('M64 48 Q60 34 66 24', '#7FC79A', 2) + C(52, 48, 3, '#FF9EBB') +
      `<g class="fish">${P('M30 24 Q38 18 44 24 Q38 30 30 24 Z', '#FF9E4A')}${Pn('M30 24 L24 19 L24 29 Z', '#FF9E4A')}${Cn(40, 23, 1, OL)}</g>` +
      `<g class="fish f2">${P('M52 34 Q58 30 62 34 Q58 38 52 34 Z', '#FFE08A')}${Pn('M52 34 L47 30 L47 38 Z', '#FFE08A')}${Cn(59, 33, 0.9, OL)}</g>` +
      [[46, 18], [48, 12], [20, 16]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.6" fill="none" stroke="#fff" stroke-width="1" ${tw(i)}/>`).join('') + st('M10 12 L16 10', '#fff', 2, 'opacity=".7"') },
  { id: 'f_piano', n: 'Белый рояль', c: 'furniture', p: 2900, r: 2, st: 'lux', pl: 'floor', w: 140, h: 112, svg: () =>
      R(20, 70, 6, 40, 2, 'url(#gGold)') + R(112, 70, 6, 40, 2, 'url(#gGold)') + st('M60 72 L58 100 M70 100 L78 100', 'url(#gGold)', 2) +
      P('M8 74 L8 52 Q8 40 22 40 L92 40 Q130 40 132 60 L132 74 Z', '#FFFFFF') + P('M22 40 L110 6 L116 10 L40 40 Z', '#FFFFFF') + st('M22 40 L110 8', '#E3B341', 1.2) +
      R(4, 56, 34, 8, 2, '#FFFFFF') + [8, 13, 18, 23, 28, 33].map(x => Rn(x, 56, 2.4, 5, 0.5, '#3D3340')).join('') + st('M8 74 L132 74', 'url(#gGold)', 2.5) +
      `<text x="96" y="30" font-size="14" fill="#C8A0E8" class="tw" font-family="inherit">♪</text><text x="120" y="22" font-size="11" fill="#FF9EBB" class="tw" style="animation-delay:.6s" font-family="inherit">♫</text>` },
  /* декор */
  { id: 'd_balloons', n: 'Воздушные шарики', c: 'decor', p: 60, st: 'pastel', pl: 'floor', w: 50, h: 104, svg: () =>
      st('M25 100 Q18 70 12 34 M25 100 Q26 66 26 22 M25 100 Q32 72 38 38', '#9C8A97', 1) + E(12, 24, 10, 12, '#FFB3CC') + E(38, 28, 10, 12, '#C8B5F3') + E(26, 12, 10, 12, '#FFE08A') +
      st('M8 18 Q10 14 14 14', '#fff', 1.8, 'opacity=".8"') + st('M22 6 Q24 2 28 3', '#fff', 1.8, 'opacity=".8"') + R(20, 96, 10, 7, 2, '#FF8FB3') },
  { id: 'd_books', n: 'Книги и какао', c: 'decor', p: 45, st: 'autumn', pl: 'floor', w: 46, h: 40, svg: () =>
      R(2, 30, 30, 8, 2, '#C96B4A') + R(4, 22, 28, 8, 2, '#E8C15A') + R(1, 14, 30, 8, 2, '#A8B89A') + st('M28 16 L28 20 M28 24 L28 28 M28 32 L28 36', '#FFF4E6', 1.2) +
      R(34, 24, 10, 14, 3, '#FFFFFF') + st('M44 28 Q48 30 44 34', '#FFFFFF', 2) + E(39, 25, 4, 1.4, '#9B6A45') + st('M37 20 Q36 16 39 13 M41 20 Q40 16 43 13', '#D9C9D2', 1.1, 'opacity=".8"') },
  { id: 'd_moonlamp', n: 'Ночник-луна', c: 'decor', p: 130, st: 'pastel', pl: 'floor', w: 42, h: 50, svg: () =>
      glow(21, 20, 34) + R(17, 36, 8, 8, 2, '#C9A27E') + E(21, 46, 12, 3.5, '#C9A27E') + C(21, 20, 17, '#FFF6CC') + Cn(14, 14, 3, '#F3E6A8') + Cn(27, 24, 4, '#F3E6A8') + Cn(18, 28, 2, '#F3E6A8') },
  { id: 'd_record', n: 'Проигрыватель', c: 'decor', p: 240, st: 'autumn', pl: 'floor', w: 72, h: 62, svg: () =>
      R(10, 52, 5, 9, 2, '#8A5A3C') + R(57, 52, 5, 9, 2, '#8A5A3C') + R(4, 30, 64, 24, 4, '#C98F5F') + books(10, 50, 6, 14, 2) + R(4, 20, 64, 12, 3, '#E8D5C0') +
      `<g class="spin">${E(30, 22, 18, 4.5, '#3D3340')}${En(30, 22, 6, 1.6, '#FF8FB3')}</g>` + st('M58 18 L50 24', '#B5A7B0', 2) +
      `<text x="50" y="12" font-size="11" fill="#E9806A" class="tw" font-family="inherit">♪</text>` },
  { id: 'd_unicorn', n: 'Плюшевый единорог', c: 'decor', p: 600, r: 1, st: 'pastel', pl: 'floor', w: 50, h: 56, svg: () =>
      E(26, 42, 16, 12, '#FFFFFF') + E(14, 52, 5, 4, '#FFFFFF') + E(36, 52, 5, 4, '#FFFFFF') + C(20, 24, 12, '#FFFFFF') + P('M20 12 L23 0 L26 12 Z', 'url(#gGold)') +
      C(30, 16, 5, '#FFB3CC') + C(33, 23, 5, '#C8B5F3') + C(34, 31, 5, '#9CCBF5') + C(27, 11, 4, '#FFE08A') + P('M13 13 L11 6 L17 11 Z', '#FFFFFF') +
      st('M12 24 Q14 26 16 24', OL, 1.3) + En(11, 28, 2.4, 1.4, '#FF9EBB', 'opacity=".7"') + C(42, 40, 5, '#FFB3CC') + C(45, 46, 4, '#C8B5F3') },
  { id: 'd_mirror_round', n: 'Круглое зеркало', c: 'decor', p: 85, st: 'clean', pl: 'wall', w: 54, h: 54, svg: () =>
      C(27, 27, 25, 'url(#gGold)') + C(27, 27, 20, 'url(#gMirror)') + st('M16 24 L26 12', '#fff', 2.5, 'opacity=".8"') + st('M18 32 L32 15', '#fff', 1.3, 'opacity=".7"') },
  { id: 'd_rainbow', n: 'Радуга на стену', c: 'decor', p: 70, st: 'pastel', pl: 'wall', w: 84, h: 48, svg: () =>
      [['#FFB3CC', 36], ['#FFD39A', 30], ['#FFE98A', 24], ['#A8E6CF', 18], ['#B8D8FF', 12]].map(([c, r]) => `<path d="M${42 - r} 40 A${r} ${r} 0 0 1 ${42 + r} 40" fill="none" stroke="${c}" stroke-width="6"/>`).join('') +
      E(8, 40, 9, 6, '#FFFFFF') + E(16, 42, 7, 5, '#FFFFFF') + E(76, 40, 9, 6, '#FFFFFF') + E(68, 42, 7, 5, '#FFFFFF') },
  { id: 'd_photos', n: 'Фотогирлянда', c: 'decor', p: 75, st: 'clean', pl: 'wall', w: 150, h: 52, svg: () =>
      st('M2 6 Q75 22 148 6', '#9C8A97', 1.2) + [[22, '#BDE3FF', 'sun'], [56, '#FFE3EC', 'heart'], [92, '#E3EADB', 'leaf'], [126, '#EEE7FF', 'star']].map(([x, c, k], i) => {
        const y = qpt(2, 6, 75, 22, 148, 6, (x - 2) / 146)[1];
        const inner = k === 'sun' ? Cn(x, y + 15, 4, '#FFD35A') : k === 'heart' ? heart(x, y + 15, 5, '#FF8FB3', '') : k === 'leaf' ? leaf(x, y + 20, 0, 0.3) : star5(x, y + 15, 5, 2.4, '#C8B5F3', '');
        return `<g transform="rotate(${i % 2 ? 5 : -5} ${x} ${y})">${R(x - 11, y + 3, 22, 26, 1.5, '#FFFFFF')}${Rn(x - 8, y + 6, 16, 16, 1, c)}${inner}</g>` + R(x - 2, y - 2, 4, 7, 1, '#D9A577');
      }).join('') },
  { id: 'd_wreath', n: 'Рождественский венок', c: 'decor', p: 90, st: 'winter', pl: 'wall', w: 58, h: 64, svg: () => {
      let s = ''; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; s += E((29 + 19 * Math.cos(a)).toFixed(1), (29 + 19 * Math.sin(a)).toFixed(1), 7, 4.5, i % 2 ? '#4FA673' : '#5DB37E', `transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${(29 + 19 * Math.cos(a)).toFixed(1)} ${(29 + 19 * Math.sin(a)).toFixed(1)})"`); }
      return s + [[14, 22], [42, 18], [46, 40], [20, 44], [30, 10]].map(([x, y]) => C(x, y, 2.6, '#E2505E')).join('') + bow(29, 50, '#E2505E', 0.6) + P('M26 54 L22 63 L27 61 M32 54 L36 63 L31 61', '#E2505E');
    } }
);

const svgCloud = (x, y, s, c) => `<g transform='translate(${x} ${y}) scale(${s})' fill='${c}'><ellipse cx='0' cy='0' rx='10' ry='6'/><ellipse cx='7' cy='-3' rx='7' ry='6'/><ellipse cx='-6' cy='-2' rx='6' ry='5'/></g>`;
const cherry = (x, y) => `<path d='M${x - 4} ${y} Q${x - 2} ${y - 10} ${x + 3} ${y - 13} M${x + 4} ${y + 1} Q${x + 3} ${y - 8} ${x + 3} ${y - 13}' stroke='#6FBF8E' stroke-width='1.2' fill='none'/><circle cx='${x - 4}' cy='${y + 2}' r='4' fill='#F0506A'/><circle cx='${x + 4}' cy='${y + 3}' r='4' fill='#F0506A'/><circle cx='${x - 5.5}' cy='${y + 0.5}' r='1.2' fill='#fff' opacity='.8'/><path d='M${x + 3} ${y - 13} Q${x + 9} ${y - 15} ${x + 10} ${y - 10} Q${x + 5} ${y - 9} ${x + 3} ${y - 13} Z' fill='#7FC79A'/>`;
const daisy = (x, y, r) => { let s = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += `<ellipse cx='${(x + r * Math.cos(a)).toFixed(1)}' cy='${(y + r * Math.sin(a)).toFixed(1)}' rx='${(r * 0.55).toFixed(1)}' ry='${(r * 0.3).toFixed(1)}' fill='#fff' transform='rotate(${i * 45} ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)})'/>`; } return s + `<circle cx='${x}' cy='${y}' r='${(r * 0.4).toFixed(1)}' fill='#FFD35A'/>`; };
const holly = (x, y, rot) => `<g transform='translate(${x} ${y}) rotate(${rot})'><path d='M0 0 L5 -3 L8 1 L12 -2 L14 3 L10 5 L12 9 L6 7 L3 10 L0 5 Z' fill='#4FA673'/><path d='M0 0 L-5 -3 L-8 1 L-12 -2 L-14 3 L-10 5 L-12 9 L-6 7 L-3 10 L0 5 Z' fill='#5DB37E'/><circle cx='0' cy='-1' r='2.6' fill='#E2505E'/><circle cx='3' cy='-4' r='2.4' fill='#E2505E'/><circle cx='-3' cy='-4' r='2.4' fill='#D9455A'/></g>`;
SURFACES.push(
  { id: 'wp_gingham', n: 'Розовая клеточка', c: 'wall', p: 80, st: 'pastel', tw: 24, th: 24, svg: svgTile(24, 24, `<rect width='24' height='24' fill='#FFF4F7'/><rect width='12' height='24' fill='#FFC2D6' opacity='.45'/><rect width='24' height='12' fill='#FFC2D6' opacity='.45'/>`) },
  { id: 'wp_cherry', n: 'Вишенки', c: 'wall', p: 100, st: 'pastel', tw: 48, th: 48, svg: svgTile(48, 48, `<rect width='48' height='48' fill='#FFF6EE'/>${cherry(13, 16)}${cherry(37, 40)}<circle cx='38' cy='12' r='1.5' fill='#FFC2D6'/><circle cx='10' cy='38' r='1.5' fill='#FFC2D6'/>`) },
  { id: 'wp_clouds', n: 'Облачка в небе', c: 'wall', p: 110, st: 'pastel', tw: 72, th: 56, svg: svgTile(72, 56, `<rect width='72' height='56' fill='#DDF0FF'/>${svgCloud(18, 16, 1, '#FFFFFF')}${svgCloud(54, 42, 0.8, '#FFFFFF')}<circle cx='52' cy='12' r='1.3' fill='#fff'/><circle cx='14' cy='44' r='1.3' fill='#fff'/>`) },
  { id: 'wp_daisy', n: 'Ромашки на шалфее', c: 'wall', p: 130, st: 'clean', tw: 48, th: 48, svg: svgTile(48, 48, `<rect width='48' height='48' fill='#E1E9D9'/>${daisy(12, 12, 5)}${daisy(36, 36, 5)}<circle cx='36' cy='12' r='1.4' fill='#fff' opacity='.7'/><circle cx='12' cy='36' r='1.4' fill='#fff' opacity='.7'/>`) },
  { id: 'wp_plaid', n: 'Шотландская клетка', c: 'wall', p: 140, st: 'autumn', tw: 40, th: 40, svg: svgTile(40, 40, `<rect width='40' height='40' fill='#EBCDA6'/><rect x='14' width='12' height='40' fill='#C96B4A' opacity='.45'/><rect y='14' width='40' height='12' fill='#C96B4A' opacity='.45'/><rect x='19' width='2' height='40' fill='#6E8C4A' opacity='.6'/><rect y='19' width='40' height='2' fill='#6E8C4A' opacity='.6'/><rect x='4' width='1' height='40' fill='#FFF4E0' opacity='.7'/><rect y='4' width='40' height='1' fill='#FFF4E0' opacity='.7'/>`) },
  { id: 'wp_holly', n: 'Остролист', c: 'wall', p: 150, st: 'winter', tw: 56, th: 56, svg: svgTile(56, 56, `<rect width='56' height='56' fill='#FBF5EC'/>${holly(14, 16, -15)}${holly(42, 42, 20)}<circle cx='44' cy='12' r='1.5' fill='#E9C46A'/><circle cx='12' cy='44' r='1.5' fill='#E9C46A'/>`) },
  { id: 'wp_arches', n: 'Арки в стиле бохо', c: 'wall', p: 160, st: 'clean', tw: 52, th: 60, svg: svgTile(52, 60, `<rect width='52' height='60' fill='#F4ECE2'/><path d='M8 46 L8 30 A10 10 0 0 1 28 30 L28 46' fill='none' stroke='#D9967A' stroke-width='2.4'/><path d='M12 46 L12 31 A6 6 0 0 1 24 31 L24 46' fill='none' stroke='#EBC9A8' stroke-width='2'/><circle cx='40' cy='16' r='5' fill='#A8B89A' opacity='.8'/><path d='M34 52 Q40 48 46 52' stroke='#C9A27E' stroke-width='1.4' fill='none'/>`) },
  { id: 'wp_rainbow', n: 'Радужные полоски', c: 'wall', p: 450, r: 1, st: 'pastel', tw: 60, th: 12, svg: svgTile(60, 12, `<rect width='10' height='12' fill='#FFD1DF'/><rect x='10' width='10' height='12' fill='#FFE3C4'/><rect x='20' width='10' height='12' fill='#FFF3BF'/><rect x='30' width='10' height='12' fill='#D6F5E6'/><rect x='40' width='10' height='12' fill='#D9ECFF'/><rect x='50' width='10' height='12' fill='#E8DFFF'/>`) },
  { id: 'wp_silk', n: 'Жемчужный шёлк', c: 'wall', p: 650, st: 'lux', tw: 30, th: 30, svg: svgTile(30, 30, `<rect width='30' height='30' fill='#F7E6E8'/><rect x='14' width='1.2' height='30' fill='#DDBB76'/><rect x='4' width='5' height='30' fill='#FFFFFF' opacity='.35'/><circle cx='14.6' cy='15' r='2' fill='#FFFDF6'/>`) }
);

/* =========================================================
   ОБНОВЛЕНИЕ 3: одежда чуть дороже + платья по картинкам
   ========================================================= */
CLOTHES.forEach(it => { if (it.p > 0) it.p = Math.round(it.p * 1.3 / 5) * 5; });

/* пышный слой юбки с волнистым краем */
function ruffle(y0, y1, wT, wB, n, f, dep = 6, cls = 'o') {
  let d = `M${100 - wT} ${y0} L${100 + wT} ${y0} L${100 + wB} ${y1}`;
  const step = (2 * wB) / n;
  for (let i = 0; i < n; i++) {
    const x1 = 100 + wB - step * i, x2 = x1 - step, mx = (x1 + x2) / 2;
    d += ` Q${mx.toFixed(1)} ${y1 + dep} ${x2.toFixed(1)} ${y1}`;
  }
  return `<path class="${cls}" d="${d} Z" fill="${f}"/>`;
}
const bubble = (x, y, r, i) => `<g class="tw" style="animation-delay:${(i * 0.4).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,.35)" stroke="#BFD6F2" stroke-width="1"/>` +
  `<path d="M${x - r * 0.55} ${y - r * 0.1} Q${x - r * 0.5} ${y - r * 0.55} ${x - r * 0.05} ${y - r * 0.6}" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></g>`;
const feathers = (x, y, dir) => [[-6, -3, -35], [-8, 4, 10], [-2, -7, -70], [1, 5, 45], [4, -2, -10]].map(([dx, dy, a]) =>
  E(x + dx * dir, y + dy, 7.5, 3.6, '#FFFFFF', `transform="rotate(${a * dir} ${x + dx * dir} ${y + dy})"`)).join('');
const ARM_PATH = [ARM_L, ARM_R];
const SW_BODY = 'M79 157 Q100 151 121 157 Q129 162 130 172 L131 244 Q100 249 69 244 L70 172 Q71 162 79 157 Z';

CLOTHES.push(
  { id: 'dr_petal', n: 'Платье-пачка «Лепесток»', s: 'dress', p: 450, st: 'pastel', vb: '36 140 128 130', L: {
      tp: ruffle(204, 258, 22, 46, 6, '#FFB8CF', 7) + ruffle(204, 247, 22, 39, 5, '#FFCADB', 6) + ruffle(204, 234, 22, 31, 4, '#FFDDE8', 5) +
        st('M84 212 Q80 232 72 250 M100 214 L100 250 M116 212 Q122 232 128 250', '#F7AFC6', 1.2, 'opacity=".8"') +
        st('M84 172 L83 159', '#FFC9DA', 2.4) + st('M116 172 L117 159', '#FFC9DA', 2.4) +
        P('M80 174 Q90 167 100 175 Q110 167 120 174 L119 206 L100 214 L81 206 Z', '#FFD3E0') +
        st('M90 178 L91 207 M110 178 L109 207', '#F7AFC6', 1.1) + st('M86 180 Q88 190 86 200', '#fff', 1.6, 'opacity=".7"') } },
  { id: 'dr_bubble', n: 'Бальное платье «Мыльный пузырь»', s: 'dress', p: 3400, r: 2, st: 'pastel', vb: '14 140 172 180', L: {
      tp: P('M80 207 Q100 213 120 207 C140 236 160 270 168 300 Q100 316 32 300 C40 270 60 236 80 207 Z', 'url(#gRose)') +
        Pn('M80 209 C64 236 48 268 40 298 Q60 304 76 304 C70 270 74 238 86 211 Z', 'rgba(255,255,255,.4)') +
        Pn('M120 209 C136 236 152 268 160 298 Q140 304 124 304 C130 270 126 238 114 211 Z', 'rgba(255,255,255,.4)') +
        [[66, 262], [86, 240], [108, 270], [130, 248], [56, 292], [96, 294], [140, 286], [118, 228]].map(([x, y]) => flower5(x, y, 2.4, 'rgba(255,255,255,.85)', '#F59AB8', '')).join('') +
        P('M96 214 C92 236 86 256 80 276 L88 278 C94 258 98 238 100 216 Z', '#F7A9C2') + P('M104 214 C108 236 114 256 120 276 L112 278 C106 258 102 238 100 216 Z', '#F7A9C2') +
        E(77, 169, 8, 5.5, '#FFE3EC') + E(123, 169, 8, 5.5, '#FFE3EC') +
        P('M76 167 Q100 175 124 167 L120 207 Q100 212 80 207 Z', '#FFD3E0') +
        [[86, 178], [94, 186], [106, 186], [114, 178], [100, 196], [88, 198], [112, 198]].map(([x, y]) => Cn(x, y, 1.3, '#fff', 'opacity=".9"')).join('') +
        st('M76 167 Q100 175 124 167', '#FFF4F7', 2.2) + bow(100, 208, '#F7A9C2', 0.95) +
        bubble(34, 196, 7, 0) + bubble(170, 218, 9, 1) + bubble(28, 250, 5, 2) + bubble(176, 264, 6, 3) + bubble(160, 176, 4.5, 4) } },
  { id: 'dr_sweater', n: 'Свитер-платье «Звёздочка»', s: 'dress', p: 390, st: 'pastel', L: {
      sl: sleeves('#FFD3E0', 62, 23) + ARM_PATH.map(d => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="22" stroke-dasharray="7 7" stroke-dashoffset="-3"/>`).join('') +
        cuffs('#F4B7CB', 62, 23, 8) + star5(64, 204, 6.5, 2.8, '#FFF1B8') + star5(136, 200, 6.5, 2.8, '#FFF1B8'),
      tp: P(SW_BODY, '#FFD3E0') + `<clipPath id="cpSw"><path d="${SW_BODY}"/></clipPath><g clip-path="url(#cpSw)">` +
        [164, 188, 212, 236].map(y => Rn(60, y, 80, 12, 0, '#FFFFFF')).join('') + `</g>` +
        R(68, 238, 64, 10, 4, '#F4B7CB') + [74, 82, 90, 98, 106, 114, 122].map(x => st(`M${x + 2} 240 L${x + 2} 246`, '#E79CB6', 1)).join('') +
        P('M86 156 L100 182 L114 156 L118 160 L100 190 L82 160 Z', '#F4B7CB') + P('M86 155 L99 168 L88 172 L82 160 Z', '#FFFFFF') + P('M114 155 L101 168 L112 172 L118 160 Z', '#FFFFFF') +
        R(108, 196, 13, 11, 2, '#FFE9F0') + heart(114.5, 201, 2.6, '#FF8FB3', '') + star5(86, 214, 9, 4, '#FFF1B8') } },
  { id: 'dr_ballerina', n: 'Платье-балерина «Пёрышко»', s: 'dress', p: 950, r: 1, st: 'pastel', vb: '36 140 128 130', L: {
      lg: ost(LEG_L, '#FFFFFF', 13) + ost(LEG_R, '#FFFFFF', 13),
      tp: ruffle(206, 252, 22, 44, 7, 'rgba(255,255,255,.92)', 5) +
        st('M80 212 Q72 240 74 270', '#FFB0C8', 4) + st('M86 212 Q84 236 88 262', '#FFC9DA', 3) +
        P('M80 206 L120 206 C140 214 146 232 138 240 Q100 250 62 240 C54 232 60 214 80 206 Z', '#FFC2D4') +
        [68, 84, 100, 116, 132].map(x => E(x, 241, 9, 6, '#FFB0C8') + st(`M${x} 247 L${x} 254`, '#F08DB0', 1.2) + R(x - 1.6, 253, 3.2, 5, 1.5, '#F08DB0')).join('') +
        st('M84 214 Q80 226 76 236 M100 214 L100 238 M116 214 Q120 226 124 236', '#F7A9C2', 1.3) +
        P('M80 172 Q90 166 100 172 Q110 166 120 172 L119 208 Q100 214 81 208 Z', '#FFC2D4') +
        st('M96 176 L104 182 L96 188 L104 194 L96 200 L104 206', '#FFFFFF', 1.4) + st('M96 176 L96 206 M104 176 L104 206', '#F08DB0', 1) +
        feathers(78, 168, 1) + feathers(122, 168, -1) + bow(122, 208, '#FF9EBB', 0.5) } },
  { id: 'sh_legwarmers', n: 'Гетры с сердечками и платформы', s: 'shoes', p: 260, st: 'pastel', vb: '72 252 56 60', L: {
      sh: P('M80 262 L98 262 L97 294 L80 294 Z', '#CFE3F7') + P('M102 262 L120 262 L120 294 L103 294 Z', '#CFE3F7') +
        R(79, 258, 20, 7, 3, '#B9D4EF') + R(101, 258, 20, 7, 3, '#B9D4EF') +
        heart(89, 274, 3, '#FF9EBB', '') + heart(111, 274, 3, '#FF9EBB', '') + star4(85, 284, 2.2, '#fff') + star4(115, 284, 2.2, '#fff') +
        st('M80 279 L97 289 M120 279 L103 289', '#3A3040', 2) + R(79, 300, 19, 7, 2.5, '#2E2632') + R(102, 300, 19, 7, 2.5, '#2E2632') + shoes('#3A3040', '#1E1824') +
        st('M84 293 L92 292 M108 292 L116 293', '#fff', 1.2, 'opacity=".5"') } },
  { id: 'sh_strap', n: 'Туфельки на ремешке', s: 'shoes', p: 300, st: 'pastel', L: {
      sh: st('M80 300 L80 306', '#F08DB0', 3) + st('M120 300 L120 306', '#F08DB0', 3) + shoes('#FFB3CC', '#F08DB0') +
        st('M81 286 L97 286', '#F08DB0', 2) + st('M103 286 L119 286', '#F08DB0', 2) + bow(89, 286, '#FF9EBB', 0.28) + bow(111, 286, '#FF9EBB', 0.28) } }
);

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
