'use strict';
/* =========================================================
   Уютик — ОБНОВЛЕНИЕ 4: новые комнаты, двор и сад,
   мебель для ванной/кухни/гостиной, фонтаны и зверята (SVG)
   ========================================================= */
const A = (cls, inner, ex = '') => `<g class="${cls}" ${ex}>${inner}</g>`;
const dl = s => `style="animation-delay:${s}s"`;
const org = (x, y, d = 0) => `style="transform-origin:${x}px ${y}px;animation-delay:${d}s"`;
const shadow = (x, y, rx) => En(x, y, rx, rx * 0.12 + 1.5, 'rgba(110,75,94,.13)');
const steam = (x, y, i = 0) => A('steam', st(`M${x} ${y} Q${x - 3} ${y - 5} ${x} ${y - 9} Q${x + 3} ${y - 13} ${x} ${y - 17}`, '#E7DDE6', 1.6), dl(i * 0.6));
const drop = (x, y, i) => A('drop', Cn(x, y, 1.8, '#BFE6FF'), dl((i * 0.23).toFixed(2)));
const ripple = (x, y, rx, i = 0, c = '#FFFFFF') => A('ripple', `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${(rx * 0.3).toFixed(1)}" fill="none" stroke="${c}" stroke-width="1.3"/>`, dl(i));
const tulip = (x, y, c) => P(`M${x - 4} ${y} Q${x - 4} ${y - 8} ${x - 1.5} ${y - 8} L${x} ${y - 4.5} L${x + 1.5} ${y - 8} Q${x + 4} ${y - 8} ${x + 4} ${y} Q${x} ${y + 4} ${x - 4} ${y} Z`, c);
function bird(x, y, c, belly, dir) {
  return E(x, y, 9, 8, c) + En(x + dir, y + 2.5, 5.5, 4.5, belly) + Pn(`M${x - 8 * dir} ${y + 1} L${x - 15 * dir} ${y - 3} L${x - 13 * dir} ${y + 5} Z`, c) +
    En(x - 3 * dir, y + 1, 4.5, 3, 'rgba(255,255,255,.45)') + Cn(x + 4 * dir, y - 2, 1.4, OL) + Pn(`M${x + 8 * dir} ${y - 1.5} L${x + 12.5 * dir} ${y} L${x + 8 * dir} ${y + 1.5} Z`, '#FFB347') +
    En(x + 6 * dir, y + 2, 1.8, 1.1, '#FF9EBB', 'opacity=".7"') + st(`M${x - 2} ${y + 8} L${x - 2} ${y + 11} M${x + 2} ${y + 8} L${x + 2} ${y + 11}`, '#E9A35A', 1.2);
}
function butterfly(x, y, c, d) {
  return A('fly', A('flapx', E(x - 5, y - 3, 5, 6, c) + E(x + 5, y - 3, 5, 6, c) + E(x - 4, y + 4, 3.5, 4, c) + E(x + 4, y + 4, 3.5, 4, c) + Cn(x - 5, y - 4, 1.6, '#fff') + Cn(x + 5, y - 4, 1.6, '#fff')) +
    st(`M${x} ${y - 6} L${x} ${y + 6}`, OL, 1.8) + st(`M${x} ${y - 6} Q${x - 2} ${y - 11} ${x - 4} ${y - 11} M${x} ${y - 6} Q${x + 2} ${y - 11} ${x + 4} ${y - 11}`, OL, 1), dl(d));
}
const swallow = (x, y, s, d) => A('fly', A('flap', st(`M${x - 9 * s} ${y - 3 * s} Q${x - 4 * s} ${y - 7 * s} ${x} ${y} Q${x + 4 * s} ${y - 7 * s} ${x + 9 * s} ${y - 3 * s}`, '#5A6B8C', 2.6 * s)), dl(d));
const sky = () => { const t = skyPhase(); return t === 'day' ? 'gSkyDay' : t === 'eve' ? 'gSkyEve' : 'gSkyNight'; };

const WORLD_ITEMS = [
  /* ================= ГОСТИНАЯ ================= */
  { id: 'l_window', n: 'Большое окно', c: 'furniture', p: 150, st: 'clean', rm: 'living', pl: 'wall', w: 150, h: 122, svg: () => {
      const t = skyPhase();
      const deco = t === 'night' ? Cn(112, 36, 8, '#FFF3B8') + [[30, 30], [58, 52], [88, 26], [124, 66], [42, 72]].map(([x, y], i) => star4(x, y, 2.4, '#FFF6CC', tw(i))).join('')
        : Cn(112, 38, 9, t === 'day' ? '#FFE38A' : '#FFB36B') + En(40, 40, 12, 5, '#fff') + En(48, 36, 8, 6, '#fff') + En(88, 62, 9, 4, '#fff');
      return R(6, 8, 138, 102, 8, '#FFFFFF') + `<rect x="13" y="15" width="124" height="88" rx="5" fill="url(#${sky()})"/>` + deco + Pn('M13 103 Q40 82 70 93 Q100 78 137 96 L137 103 Z', t === 'night' ? '#3E4A7A' : '#BFE8B5') +
        Rn(73, 15, 4, 88, 0, '#fff') + Rn(13, 57, 124, 4, 0, '#fff') + R(2, 106, 146, 10, 5, '#EFE4DA') + leaf(24, 106, -24, 0.5) + leaf(29, 106, 22, 0.46) + R(16, 100, 16, 9, 2, '#E88E6E') + R(110, 98, 9, 9, 3, '#FFF4E6') + `<path class="flick" d="M114.5 91 Q118 95.5 114.5 98 Q111 95.5 114.5 91 Z" fill="#FFC14D"/>`;
    } },
  { id: 'l_tv', n: 'Телевизор на тумбе', c: 'furniture', p: 320, st: 'clean', rm: 'living', pl: 'floor', w: 116, h: 104, svg: () =>
      R(18, 94, 5, 9, 2, '#C9A27E') + R(93, 94, 5, 9, 2, '#C9A27E') + R(8, 62, 100, 34, 6, '#F3E9DC') + st('M58 64 L58 94', '#E2D3C0', 1.4) + C(50, 79, 2, '#C9A27E') + C(66, 79, 2, '#C9A27E') +
      R(52, 54, 12, 9, 2, '#3B3747') + R(14, 4, 88, 52, 7, '#3B3747') + Rn(19, 9, 78, 42, 4, '#CDE9FF') +
      Pn('M19 44 Q40 32 58 40 Q78 30 97 42 L97 51 L19 51 Z', '#A8E6CF') + [['#FF9EBB', 20], ['#FFE08A', 16], ['#9CCBF5', 12]].map(([c, r]) => `<path d="M${58 - r} 44 A${r} ${r} 0 0 1 ${58 + r} 44" fill="none" stroke="${c}" stroke-width="3.4"/>`).join('') +
      star4(30, 18, 3, '#fff', tw(1)) + star4(86, 16, 2.5, '#fff', tw(3)) + R(82, 66, 16, 10, 3, '#FFB3CC') + R(22, 52, 12, 10, 2, '#E8B79A') + leaf(28, 52, -25, 0.42) + leaf(28, 52, 25, 0.42) },
  { id: 'l_coffee', n: 'Журнальный столик', c: 'furniture', p: 150, st: 'clean', rm: 'living', pl: 'floor', w: 96, h: 54, svg: () =>
      st('M20 26 L14 52 M76 26 L82 52 M34 28 L34 50 M62 28 L62 50', '#C9A27E', 3) + E(48, 24, 44, 10, '#F3E9DC') + En(48, 22, 40, 7, '#FBF5EC') +
      R(26, 10, 11, 10, 3, '#FFB3CC') + st('M37 13 Q41 15 37 18', '#FFB3CC', 2) + steam(31, 8) + R(56, 14, 26, 5, 1.5, '#9CCBF5') + R(58, 9, 22, 5, 1.5, '#FFC79E') + Cn(46, 20, 3.4, '#FF8FA5') + Cn(46, 17, 1.2, '#5DB37E') },
  { id: 'd_painting', n: 'Картина «Пионы»', c: 'decor', p: 160, st: 'lux', rm: 'living', pl: 'wall', w: 70, h: 82, svg: () =>
      R(2, 2, 66, 78, 4, 'url(#gGold)') + Rn(9, 9, 52, 64, 2, '#FFF6EC') + P('M27 64 Q24 54 30 48 L40 48 Q46 54 43 64 Z', '#C8D9F2') +
      leaf(35, 48, -50, 0.4) + leaf(35, 48, 50, 0.4) + C(28, 34, 8, '#FFB3CC') + C(42, 30, 9, '#FF9EBB') + C(36, 22, 7, '#FFD6E3') + Cn(42, 30, 3.5, '#FFD6E3') + Cn(28, 34, 3, '#FFE3EC') },
  { id: 'd_chandelier', n: 'Хрустальная люстра', c: 'decor', p: 950, r: 1, st: 'lux', rm: 'living', pl: 'wall', w: 96, h: 92, svg: () =>
      glow(48, 52, 52) + st('M48 0 L48 26', 'url(#gGold)', 2) + st('M14 46 Q14 62 48 62 Q82 62 82 46 M28 42 Q30 56 48 56 Q66 56 68 42', 'url(#gGold)', 2.6) + C(48, 30, 6, 'url(#gGold)') +
      [14, 28, 48, 68, 82].map((x, i) => R(x - 3, 36 + (i % 2) * -4 + (x === 48 ? -6 : 0), 6, 10, 1.5, '#FFF6EC') + `<path class="flick" style="animation-delay:${i * 0.15}s" d="M${x} ${27 + (i % 2) * -4 + (x === 48 ? -6 : 0)} Q${x + 3} ${31 + (i % 2) * -4 + (x === 48 ? -6 : 0)} ${x} ${34 + (i % 2) * -4 + (x === 48 ? -6 : 0)} Q${x - 3} ${31 + (i % 2) * -4 + (x === 48 ? -6 : 0)} ${x} ${27 + (i % 2) * -4 + (x === 48 ? -6 : 0)} Z" fill="#FFC14D"/>`).join('') +
      [[22, 70], [34, 74], [48, 78], [62, 74], [74, 70]].map(([x, y], i) => st(`M${x} ${y - 10} L${x} ${y - 3}`, '#E3D5DD', 0.8) + `<path d="M${x} ${y - 4} L${x + 3} ${y + 1} L${x} ${y + 7} L${x - 3} ${y + 1} Z" fill="#EAF6FF" stroke="#BFD6F2" stroke-width=".8" ${tw(i)}/>`).join('') },

  /* ================= ВАННАЯ ================= */
  { id: 'b_toilet', n: 'Унитаз с бантиком', c: 'furniture', p: 80, st: 'basic', rm: 'bath', pl: 'floor', w: 58, h: 86, svg: () =>
      shadow(30, 83, 16) + R(14, 2, 32, 32, 7, '#FFFFFF') + C(30, 9, 2.6, '#C9E6F2') + heart(30, 22, 4, '#FFC2D6', '') + R(18, 32, 24, 8, 2, '#F4F7FA') +
      P('M8 48 Q8 41 15 41 L45 41 Q52 41 52 48 Q52 63 38 67 L36 81 L24 81 L22 67 Q8 63 8 48 Z', '#FFFFFF') + E(30, 43, 22, 5, '#FFE3EC') + En(30, 43, 15, 2.6, '#F7C6D6') + st('M14 52 Q20 60 28 62', '#EEF2F6', 2) },
  { id: 'b_bathtub', n: 'Ванна с пеной', c: 'furniture', p: 290, st: 'clean', rm: 'bath', pl: 'floor', w: 150, h: 96, svg: () =>
      shadow(75, 92, 62) + C(30, 86, 5, 'url(#gGold)') + C(120, 86, 5, 'url(#gGold)') + st('M16 34 L16 14 Q16 6 25 6 L32 6', '#C9CED8', 4) + R(30, 3, 8, 7, 2, '#C9CED8') +
      [[24, 26, 9], [38, 22, 11], [56, 24, 10], [74, 20, 12], [94, 23, 10], [112, 22, 11], [128, 26, 9], [64, 16, 7], [100, 15, 7]].map(([x, y, r]) => C(x, y, r, '#FFFFFF') + Cn(x - r * 0.3, y - r * 0.3, r * 0.3, '#EAF6FF')).join('') +
      `<g transform="translate(86 4)">${E(10, 10, 8, 5.5, '#FFD35A')}${C(5, 4, 4.5, '#FFD35A')}${Pn('M0 4 L-4 5 L0 6.5 Z', '#FF9E4A')}${Cn(4, 3, 0.9, OL)}</g>` +
      P('M6 32 L144 32 Q144 78 110 82 L40 82 Q6 78 6 32 Z', '#FFFFFF') + R(2, 28, 146, 9, 4.5, '#FFF4F8') + st('M20 44 Q24 66 44 72', '#EEF2F6', 3) +
      [[20, 8], [134, 10], [118, 2]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.5" fill="rgba(255,255,255,.4)" stroke="#BFD6F2" stroke-width=".9" ${tw(i)}/>`).join('') },
  { id: 'b_sink', n: 'Раковина с зеркалом', c: 'furniture', p: 190, st: 'clean', rm: 'bath', pl: 'floor', w: 64, h: 152, svg: () =>
      E(32, 30, 22, 27, 'url(#gGold)') + En(32, 30, 18, 23, 'url(#gMirror)') + st('M22 24 L34 10', '#fff', 2.6, 'opacity=".8"') + st('M24 36 L40 16', '#fff', 1.4, 'opacity=".6"') +
      shadow(32, 150, 14) + P('M24 150 L27 100 L37 100 L40 150 Z', '#FFFFFF') + P('M5 86 L59 86 Q57 104 32 106 Q7 104 5 86 Z', '#FFFFFF') + R(3, 83, 58, 6, 3, '#F4F7FA') +
      st('M32 84 L32 74 Q32 70 37 70', '#C9CED8', 3) + R(46, 74, 9, 10, 2, '#C8B5F3') + st('M48 74 L46 64 M52 74 L54 65', '#FF9EBB', 2) + R(8, 76, 10, 8, 3, '#FFD6E3') },
  { id: 'b_shower', n: 'Душевая кабина', c: 'furniture', p: 340, st: 'clean', rm: 'bath', pl: 'floor', w: 84, h: 174, svg: () =>
      R(2, 160, 80, 12, 3, '#EEF3F8') + Rn(8, 12, 68, 148, 5, 'rgba(200,232,248,.35)') + st('M64 12 L64 30 Q64 36 56 36 L50 36', '#C9CED8', 3) + E(46, 38, 9, 3.4, '#C9CED8') +
      [[38, 48], [44, 56], [50, 46], [54, 60], [40, 66], [47, 74], [52, 84], [41, 90]].map(([x, y], i) => A('drop', st(`M${x} ${y} L${x - 1} ${y + 5}`, '#9FD4F5', 1.6), dl((i * 0.17).toFixed(2)))).join('') +
      `<rect x="6" y="10" width="72" height="152" rx="6" fill="none" stroke="#B9D4EF" stroke-width="3"/>` + st('M18 30 L30 18 M18 52 L42 28', '#fff', 2.4, 'opacity=".7"') + R(60, 92, 5, 18, 2, '#C9CED8') + R(14, 130, 14, 18, 4, '#FFB3CC') + R(17, 125, 8, 6, 2, '#fff') },
  { id: 'b_shell', n: 'Ванна-ракушка', c: 'furniture', p: 1600, r: 1, st: 'lux', rm: 'bath', pl: 'floor', w: 158, h: 110, svg: () => {
      let ribs = ''; for (let i = 1; i < 9; i++) { const a = Math.PI + i * Math.PI / 9; ribs += st(`M79 96 L${(79 + 70 * Math.cos(a)).toFixed(1)} ${(92 + 80 * Math.sin(a)).toFixed(1)}`, '#F6A9C1', 1.6); }
      return shadow(79, 106, 64) + P('M9 92 C9 30 40 8 79 8 C118 8 149 30 149 92 Z', 'url(#gRose)') + ribs + scallops(13, 145, 92, 6, '#FFD9E5', 11) +
        C(79, 20, 6, '#FFFDF6') + Cn(77, 18, 2, '#fff') + P('M20 92 Q79 108 138 92 L132 104 Q79 116 26 104 Z', 'url(#gGold)') +
        [[34, 84, 8], [52, 80, 10], [72, 82, 9], [92, 79, 10], [112, 82, 9], [126, 86, 7]].map(([x, y, r]) => C(x, y, r, '#FFFFFF')).join('') + star4(40, 40, 4, '#fff', tw(1)) + star4(120, 36, 3.5, '#fff', tw(3)) + star4(100, 58, 3, '#fff', tw(5));
    } },
  { id: 'd_duck', n: 'Резиновая уточка', c: 'decor', p: 30, st: 'pastel', rm: 'bath', pl: 'floor', w: 32, h: 30, svg: () =>
      shadow(16, 28, 11) + E(17, 20, 12, 8, '#FFD35A') + Pn('M27 16 L31 12 L30 19 Z', '#FFD35A') + C(10, 11, 7, '#FFD35A') + P('M3 11 L-2 12.5 L3 14 Z', '#FF9E4A') + Cn(9, 9, 1.2, OL) + En(12, 14, 2, 1.2, '#FF9EBB', 'opacity=".7"') + En(19, 20, 5, 3, '#FFE380') },
  { id: 'd_towels', n: 'Полотенца на крючках', c: 'decor', p: 70, st: 'pastel', rm: 'bath', pl: 'wall', w: 84, h: 62, svg: () =>
      R(2, 4, 80, 6, 3, '#C9CED8') + [[16, '#FFC2D6', '#FF9EBB'], [42, '#C8F0E2', '#93DDC2'], [68, '#E8DFFF', '#C8B5F3']].map(([x, c, s]) => C(x, 10, 2.5, '#B5BAC6') + P(`M${x - 11} 12 L${x + 11} 12 L${x + 10} 56 Q${x} 59 ${x - 10} 56 Z`, c) + st(`M${x - 10} 46 L${x + 10} 46 M${x - 10} 50 L${x + 10} 50`, s, 1.6)).join('') },

  /* ================= КУХНЯ ================= */
  { id: 'k_stove', n: 'Плита с кастрюлькой', c: 'furniture', p: 160, st: 'basic', rm: 'kitchen', pl: 'floor', w: 72, h: 92, svg: () =>
      shadow(36, 90, 30) + R(4, 24, 64, 66, 6, '#FFFFFF') + R(2, 20, 68, 7, 3, '#EEF1F6') + [16, 28, 44, 56].map(x => C(x, 33, 2.4, '#C9CED8')).join('') +
      R(12, 42, 48, 32, 5, '#3B3747') + Rn(17, 47, 38, 22, 3, '#5A4F63') + En(36, 64, 14, 3, '#FFB36B', 'opacity=".8"') + R(16, 78, 40, 4, 2, '#C9CED8') +
      R(16, 6, 30, 15, 5, '#FF9EBB') + R(13, 4, 36, 5, 2.5, '#FFB3CC') + C(31, 2, 2.4, '#FF9EBB') + st('M14 12 L9 12 M48 12 L53 12', '#FF9EBB', 2.4) + steam(24, -2, 0) + steam(36, -1, 1) },
  { id: 'k_fridge', n: 'Холодильник с магнитиками', c: 'furniture', p: 270, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 62, h: 152, svg: () =>
      shadow(31, 150, 28) + R(4, 4, 54, 144, 13, '#CFEFE6') + st('M6 54 L56 54', '#B4E2D4', 2) + R(46, 22, 4, 22, 2, '#FFFFFF') + R(46, 64, 4, 30, 2, '#FFFFFF') +
      heart(18, 22, 4, '#FF8FB3') + star5(28, 36, 4.5, 2, '#FFE08A') + flower5(16, 76, 2.4, '#fff', '#FFB3CC') + R(20, 92, 16, 20, 1.5, '#FFFFFF', 'transform="rotate(-6 28 102)"') + Cn(28, 99, 3.5, '#FFC79E') + R(22, 104, 12, 5, 1, '#C8B5F3') + C(30, 90, 1.6, '#E86C98') + R(14, 124, 10, 4, 2, '#9CCBF5') },
  { id: 'k_counter', n: 'Кухонный шкафчик', c: 'furniture', p: 180, st: 'clean', rm: 'kitchen', pl: 'floor', w: 98, h: 92, svg: () =>
      shadow(49, 90, 42) + R(3, 34, 92, 56, 5, '#FFFFFF') + st('M49 36 L49 88', '#EEE6EE', 1.6) + R(40, 52, 3, 12, 1.5, '#E3B341') + R(55, 52, 3, 12, 1.5, '#E3B341') + R(0, 29, 98, 8, 3, '#E8D5C0') +
      E(26, 20, 13, 10, '#FFC2D6') + R(20, 6, 12, 5, 2, '#FFB3CC') + C(26, 5, 2, '#FFB3CC') + st('M39 18 Q46 16 46 10', '#FFC2D6', 3) + st('M13 16 Q8 20 13 26', '#FFB3CC', 2.4) + steam(46, 6) +
      R(58, 20, 26, 10, 4, '#E8C59E') + R(62, 14, 7, 7, 2, '#FF8FA5') + R(72, 14, 7, 7, 2, '#A8E6CF') },
  { id: 'k_table', n: 'Столик с тортиком', c: 'furniture', p: 240, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 102, h: 96, svg: () =>
      shadow(51, 94, 36) + st('M51 58 L51 92 M38 92 L64 92', '#E3B341', 3) + E(51, 54, 47, 10, '#FFF6FA') + scallops(8, 94, 60, 4.2, '#FFC2D6', 7.2) +
      st('M51 52 L51 42', '#E3B341', 2) + E(51, 42, 18, 4, 'url(#gGold)') + R(36, 26, 30, 16, 5, '#FFD6E3') + R(39, 14, 24, 14, 5, '#FFF4F8') + st('M38 30 Q44 34 50 30 Q56 34 64 30', '#FFFFFF', 2.6) +
      C(51, 12, 3.4, '#E8506E') + R(44, 4, 2.4, 9, 1, '#9CCBF5') + R(56, 4, 2.4, 9, 1, '#FFE08A') + `<path class="flick" d="M45.2 -3 Q47.5 0 45.2 2 Q43 0 45.2 -3 Z" fill="#FFC14D"/><path class="flick" style="animation-delay:.2s" d="M57.2 -3 Q59.5 0 57.2 2 Q55 0 57.2 -3 Z" fill="#FFC14D"/>` +
      R(14, 40, 10, 10, 3, '#FFFFFF') + R(78, 42, 9, 8, 3, '#C8B5F3') },
  { id: 'd_jars', n: 'Полка с баночками', c: 'decor', p: 80, st: 'autumn', rm: 'kitchen', pl: 'wall', w: 88, h: 48, svg: () =>
      [[10, 18, '#FFC79E', '#E9A35A'], [28, 22, '#FFE08A', '#E8C15A'], [46, 16, '#FF9EBB', '#E86C98'], [64, 20, '#A8E6CF', '#5DB37E']].map(([x, h, c, l]) => R(x, 40 - h, 14, h, 3, c) + R(x - 1, 40 - h - 4, 16, 5, 2, l) + Rn(x + 3, 40 - h / 2 - 3, 8, 6, 1, '#FFF8EE')).join('') +
      R(2, 40, 84, 6, 3, '#D9A577') + st('M12 46 L12 52 M76 46 L76 52', '#C48C5E', 2.5) },
  { id: 'd_cupcakes', n: 'Капкейки', c: 'decor', p: 45, st: 'pastel', rm: 'kitchen', pl: 'floor', w: 44, h: 32, svg: () =>
      shadow(22, 30, 18) + [[12, '#FFB3CC'], [32, '#C8B5F3']].map(([x, c]) => P(`M${x - 8} 18 L${x + 8} 18 L${x + 6} 30 L${x - 6} 30 Z`, '#FFF4E6') + C(x - 4, 15, 5, c) + C(x + 4, 15, 5, c) + C(x, 10, 5.5, c) + Cn(x, 5, 2, '#E8506E')).join('') },

  /* ================= ДВОР И САД ================= */
  { id: 'y_fence', n: 'Белый заборчик', c: 'furniture', p: 60, st: 'basic', rm: 'out', pl: 'floor', w: 162, h: 52, svg: () => {
      let s = R(0, 18, 162, 6, 2, '#F4EEF2') + R(0, 36, 162, 6, 2, '#F4EEF2');
      for (let i = 0; i < 10; i++) { const x = 2 + i * 16; s += P(`M${x} 50 L${x} 12 L${x + 6} 4 L${x + 12} 12 L${x + 12} 50 Z`, '#FFFFFF'); }
      return s + leaf(30, 50, -30, 0.5) + leaf(132, 50, 30, 0.5) + flower5(36, 34, 3, '#FFB3CC', '#FFE08A', '') + flower5(126, 30, 3, '#C8B5F3', '#FFE08A', '');
    } },
  { id: 'y_bench', n: 'Садовая скамейка', c: 'furniture', p: 150, st: 'autumn', rm: 'out', pl: 'floor', w: 112, h: 64, svg: () =>
      shadow(56, 62, 48) + R(14, 44, 6, 18, 2, '#8A5A3C') + R(92, 44, 6, 18, 2, '#8A5A3C') + R(16, 6, 5, 36, 2, '#A9714A') + R(91, 6, 5, 36, 2, '#A9714A') +
      R(8, 8, 96, 8, 3, '#C98F5F') + R(8, 20, 96, 8, 3, '#C98F5F') + R(22, 29, 28, 11, 5, '#FFB3CC') + heart(36, 34, 3, '#fff', '') + R(4, 38, 104, 9, 3, '#D9A577') },
  { id: 'y_flowers', n: 'Клумба с тюльпанами', c: 'furniture', p: 90, st: 'pastel', rm: 'out', pl: 'floor', w: 104, h: 46, svg: () => {
      let s = E(52, 38, 48, 8, '#9B6A45') + En(52, 36, 45, 6, '#B07A52');
      const cs = ['#FF9EBB', '#FFE08A', '#C8B5F3', '#FFC79E', '#FF8FA5', '#FFFFFF'];
      for (let i = 0; i < 9; i++) { const x = 12 + i * 10, h = 22 + (i % 3) * 5; s += st(`M${x} 36 L${x} ${36 - h}`, '#6FBF8E', 1.8) + (i % 2 ? tulip(x, 36 - h, cs[i % 6]) : flower5(x, 36 - h, 3, cs[i % 6], '#FFE08A', '')); }
      return s + leaf(20, 37, -60, 0.35) + leaf(86, 37, 60, 0.35);
    } },
  { id: 'y_lantern', n: 'Садовый фонарь', c: 'furniture', p: 130, st: 'clean', rm: 'out', pl: 'floor', w: 32, h: 120, svg: () =>
      glow(16, 24, 34) + shadow(16, 117, 10) + R(14, 36, 4, 78, 2, '#4B4F63') + E(16, 115, 10, 3, '#4B4F63') + P('M6 36 L9 14 L23 14 L26 36 Z', '#FFF3C2') +
      st('M16 14 L16 36 M7.5 25 L24.5 25', '#4B4F63', 1.2) + P('M3 15 L16 4 L29 15 Z', '#4B4F63') + R(4, 34, 24, 4, 2, '#4B4F63') + C(16, 3, 2, '#4B4F63') },
  { id: 'y_birdhouse', n: 'Скворечник', c: 'furniture', p: 140, st: 'autumn', rm: 'out', pl: 'floor', w: 46, h: 122, svg: () =>
      shadow(23, 120, 10) + R(20, 56, 6, 64, 2, '#A9714A') + R(7, 26, 32, 32, 3, '#FFC79E') + Cn(23, 40, 6.5, '#5A3E4E') +
      A('bob', C(23, 41, 4.8, '#9CCBF5') + Cn(24.5, 39.5, 1, OL) + Pn('M27 41 L30.5 42 L27 43.5 Z', '#FFB347')) + st('M23 50 L23 55', '#C48C5E', 2) +
      P('M2 30 L23 9 L44 30 L40 33 L23 15 L6 33 Z', '#E9806A') + heart(23, 20, 2.6, '#fff', '') },
  { id: 'y_tree', n: 'Яблонька', c: 'furniture', p: 320, st: 'autumn', rm: 'out', pl: 'floor', w: 132, h: 190, svg: () =>
      shadow(66, 186, 34) + P('M58 186 L60 124 Q50 112 40 106 L46 101 Q56 107 62 112 L63 92 L71 92 L71 114 Q80 106 90 101 L94 106 Q82 114 75 124 L75 186 Z', '#A9714A') +
      C(38, 80, 30, '#86C97F') + C(94, 76, 32, '#86C97F') + C(66, 48, 40, '#9CDA94') + C(66, 92, 30, '#8FD08A') + C(46, 52, 20, '#A8E2A0') + Cn(52, 36, 8, '#C2EDBA', 'opacity=".7"') +
      [[40, 70], [70, 40], [92, 66], [60, 86], [84, 98], [30, 92], [104, 84], [54, 58]].map(([x, y]) => C(x, y, 4.6, '#F0506A') + Cn(x - 1.5, y - 1.5, 1.3, '#fff') + st(`M${x} ${y - 4} L${x + 1} ${y - 7}`, '#6E4430', 1)).join('') },
  { id: 'y_sakura', n: 'Цветущая сакура', c: 'furniture', p: 780, r: 1, st: 'pastel', rm: 'out', pl: 'floor', w: 142, h: 194, svg: () =>
      shadow(70, 190, 36) + P('M62 190 Q66 150 58 128 Q44 116 32 112 L36 106 Q50 110 60 118 Q62 104 58 94 L66 92 Q72 106 70 120 Q84 108 98 104 L100 110 Q86 116 76 130 Q72 152 78 190 Z', '#7A5545') +
      C(40, 86, 28, '#FFC2D6') + C(102, 82, 30, '#FFC2D6') + C(70, 52, 40, '#FFD6E3') + C(70, 98, 28, '#FFB0C9') + C(50, 56, 20, '#FFE3EC') + C(96, 56, 18, '#FFE3EC') +
      [[40, 74], [62, 40], [90, 60], [74, 90], [104, 92], [32, 98], [56, 70], [84, 38]].map(([x, y]) => flower5(x, y, 2.6, '#FFFFFF', '#FF8FB3', '')).join('') +
      [[30, 110, 0], [60, 120, 1.1], [100, 118, 2.2], [80, 126, 3.1], [116, 104, 0.6], [46, 128, 1.7]].map(([x, y, d]) => A('fall', heart(x, y, 3, '#FFB0C9', ''), dl(d))).join('') },
  { id: 'y_swing', n: 'Качели с цветами', c: 'furniture', p: 480, st: 'pastel', rm: 'out', pl: 'floor', w: 118, h: 134, svg: () =>
      shadow(59, 131, 50) + R(8, 8, 8, 124, 3, '#C98F5F') + R(102, 8, 8, 124, 3, '#C98F5F') + R(4, 4, 110, 10, 4, '#B57E52') +
      A('swing', st('M36 12 L36 98 M82 12 L82 98', '#9C8A97', 1.6) + [30, 50, 70].map(y => flower5(36, y, 2.4, '#FFB3CC', '#FFE08A', '') + flower5(82, y + 8, 2.4, '#C8B5F3', '#FFE08A', '')).join('') + R(28, 96, 62, 9, 4, '#FFB3CC') + heart(59, 100, 3, '#fff', ''), org(59, 12)) +
      leaf(12, 60, -60, 0.45) + leaf(106, 80, 60, 0.45) + leaf(12, 100, -120, 0.4) },
  { id: 'y_picnic', n: 'Пикник-плед с корзинкой', c: 'furniture', p: 170, st: 'pastel', rm: 'out', pl: 'rug', w: 134, h: 46, svg: () => {
      let s = P('M20 4 L132 4 L114 42 L2 42 Z', '#FFC2D6');
      for (let i = 1; i < 6; i++) s += st(`M${20 + i * 18.6} 4 L${2 + i * 18.6} 42`, '#FFFFFF', 3, 'opacity=".7"');
      s += st('M11 23 L123 23', '#FFFFFF', 3, 'opacity=".7"') + st('M15.5 13.5 L127.5 13.5 M6.5 32.5 L118.5 32.5', '#FFFFFF', 3, 'opacity=".5"');
      return s + st('M80 12 Q90 -4 100 12', '#B07A52', 2.4) + R(76, 10, 28, 18, 4, '#D9A577') + st('M78 16 L102 16 M78 22 L102 22', '#C48C5E', 1.2) + C(40, 22, 4, '#E8506E') + C(48, 26, 4, '#E8506E') + R(54, 14, 14, 8, 3, '#FFF4E6');
    } },
  { id: 'y_pool', n: 'Надувной бассейн', c: 'furniture', p: 290, st: 'pastel', rm: 'out', pl: 'rug', w: 142, h: 52, svg: () =>
      E(71, 27, 68, 23, '#FF9EBB') + En(71, 25, 63, 19, '#FFFFFF') + En(71, 26, 56, 15, 'url(#gWater)') + ripple(50, 28, 12, 0) + ripple(92, 24, 10, 1.3) +
      C(106, 20, 7, '#FFFFFF') + `<path d="M106 13 A7 7 0 0 1 113 20 L106 20 Z" fill="#FF8FA5"/><path d="M99 20 A7 7 0 0 1 106 13 L106 20 Z" fill="#9CCBF5"/><path d="M106 27 A7 7 0 0 1 99 20 L106 20 Z" fill="#FFE08A"/>` +
      `<g transform="translate(36 14)">${E(8, 8, 7, 4.5, '#FFD35A')}${C(3, 3, 3.8, '#FFD35A')}${Pn('M-1 3 L-4 4 L-1 5 Z', '#FF9E4A')}${Cn(2.4, 2.4, .8, OL)}</g>` },
  { id: 'y_pond', n: 'Пруд с кувшинками', c: 'furniture', p: 420, st: 'clean', rm: 'out', pl: 'rug', w: 172, h: 58, svg: () =>
      E(86, 30, 83, 26, '#D9D2C9') + [[10, 26], [26, 12], [52, 6], [86, 4], [120, 6], [146, 12], [162, 26], [150, 46], [120, 54], [86, 56], [52, 54], [22, 46]].map(([x, y]) => E(x, y, 9, 5, '#E9E3DB')).join('') +
      En(86, 30, 72, 20, 'url(#gWater)') + ripple(60, 32, 14, 0) + ripple(118, 26, 12, 1.4) +
      `<g class="fish">${P('M44 36 Q52 30 58 36 Q52 42 44 36 Z', '#FF9E4A')}${Pn('M44 36 L38 31 L38 41 Z', '#FF9E4A')}</g>` +
      [[100, 36], [128, 34], [70, 20]].map(([x, y]) => E(x, y, 10, 4.5, '#7FC79A') + Pn(`M${x} ${y} L${x + 10} ${y - 2} L${x + 10} ${y + 2} Z`, '#9FD4F5')).join('') + flower5(102, 32, 3, '#FFC2D6', '#FFE08A', '') + flower5(70, 16, 2.6, '#FFFFFF', '#FFE08A', '') },
  { id: 'y_fountain', n: 'Фонтан', c: 'furniture', p: 950, r: 1, st: 'clean', rm: 'out', pl: 'floor', w: 122, h: 128, svg: () =>
      shadow(61, 124, 56) + E(61, 110, 57, 13, '#EEF1F6') + En(61, 108, 49, 9, 'url(#gWater)') + ripple(40, 109, 9, 0) + ripple(84, 108, 9, 1.2) +
      R(55, 56, 12, 52, 4, '#F4F6FA') + P('M28 52 Q61 70 94 52 L90 47 L32 47 Z', '#F4F6FA') + En(61, 48, 29, 3.5, 'url(#gWater)') + R(57, 28, 8, 20, 3, '#F4F6FA') + C(61, 26, 6, '#F4F6FA') +
      A('jet', P('M57 22 Q61 -2 65 22 Z', 'rgba(170,220,255,.9)')) + st('M61 4 Q44 8 36 46 M61 4 Q78 8 86 46', '#CFEFFF', 2, 'opacity=".9"') + st('M30 53 Q18 68 16 104 M92 53 Q104 68 106 104', '#BFE6FF', 3, 'opacity=".9"') +
      [[22, 78], [100, 80], [40, 26], [82, 26], [14, 96], [108, 94], [50, 14], [72, 14]].map(([x, y], i) => drop(x, y, i)).join('') +
      P('M4 110 L7 119 Q61 134 115 119 L118 110 Q61 126 4 110 Z', '#E3E8EF') },
  { id: 'y_fountain_heart', n: 'Фонтан «Сердце»', c: 'furniture', p: 2800, r: 2, st: 'pastel', rm: 'out', pl: 'floor', w: 136, h: 138, svg: () =>
      shadow(68, 134, 62) + E(68, 118, 64, 15, 'url(#gRose)') + En(68, 116, 55, 10, '#CFEBFF') + ripple(46, 117, 10, 0, '#FFFFFF') + ripple(92, 116, 10, 1.1, '#FFFFFF') +
      R(62, 62, 12, 54, 5, '#FFF4F8') + P('M38 64 Q68 78 98 64 L94 58 L42 58 Z', '#FFD6E3') + heart(68, 42, 15, 'url(#gRose)') + Cn(62, 36, 3, '#fff', 'opacity=".6"') +
      A('jet', P('M64 24 Q68 2 72 24 Z', 'rgba(255,205,225,.9)')) + st('M68 6 Q48 12 40 58 M68 6 Q88 12 96 58', '#FFE3EF', 2) + st('M40 66 Q26 80 22 112 M96 66 Q110 80 114 112', '#D6EEFF', 3) +
      [[24, 90], [112, 92], [44, 36], [92, 36], [16, 106], [120, 104]].map(([x, y], i) => drop(x, y, i)).join('') +
      [[18, 50], [118, 46], [30, 20], [108, 18]].map(([x, y], i) => star4(x, y, 4, '#FFD35A', tw(i))).join('') + P('M4 118 L8 128 Q68 144 128 128 L132 118 Q68 136 4 118 Z', '#F6A9C1') },

  /* ================= ЗВЕРЯТА ================= */
  { id: 'p_corgi', n: 'Щенок корги', c: 'pet', p: 450, st: 'basic', pl: 'floor', w: 74, h: 58, svg: () =>
      shadow(38, 55, 30) + A('wag', P('M60 28 Q72 18 68 10 Q62 14 57 24 Z', '#F2A65A'), org(58, 27)) +
      R(46, 40, 8, 14, 3.5, '#F2A65A') + R(57, 40, 8, 14, 3.5, '#F2A65A') + E(42, 33, 25, 13, '#F2A65A') + En(40, 39, 17, 6, '#FFF6EC') +
      R(22, 41, 8, 13, 3.5, '#FFF6EC') + R(33, 41, 8, 13, 3.5, '#FFF6EC') +
      P('M8 16 L10 0 L21 11 Z', '#F2A65A') + P('M26 11 L35 0 L37 16 Z', '#F2A65A') + Pn('M11 12 L12 4 L18 10 Z', '#FFC2D6') + Pn('M29 10 L34 4 L34.6 12 Z', '#FFC2D6') +
      C(22, 21, 14, '#F2A65A') + Pn('M22 9 Q18 18 13 27 Q22 34 31 27 Q26 18 22 9 Z', '#FFF6EC') + Cn(16.5, 20, 2, OL) + Cn(27.5, 20, 2, OL) + Cn(17.2, 19.2, 0.7, '#fff') + Cn(28.2, 19.2, 0.7, '#fff') +
      E(22, 26, 2.6, 1.9, OL) + Pn('M20.5 29 Q22 34 23.5 29 Z', '#FF8FA5') + En(12, 25, 2.6, 1.5, '#FF9EBB', 'opacity=".6"') + En(32, 25, 2.6, 1.5, '#FF9EBB', 'opacity=".6"') +
      st('M12 32 Q22 38 32 32', '#FF8FB3', 2.6) + C(22, 36, 2, 'url(#gGold)') },
  { id: 'p_kitten', n: 'Котёнок Пушинка', c: 'pet', p: 380, st: 'pastel', pl: 'floor', w: 52, h: 60, svg: () =>
      shadow(26, 58, 18) + A('wag', st('M37 54 Q50 50 47 35', OL, 7.5) + st('M37 54 Q50 50 47 35', '#FFFFFF', 4.6), org(37, 54)) +
      P('M12 58 Q10 35 26 33 Q42 35 40 58 Z', '#FFFFFF') + E(19, 56, 5, 3, '#FFFFFF') + E(33, 56, 5, 3, '#FFFFFF') +
      P('M10 18 L11 3 L21 12 Z', '#FFFFFF') + P('M42 18 L41 3 L31 12 Z', '#FFFFFF') + Pn('M12.5 15 L13 7.5 L18 12 Z', '#FFC2D6') + Pn('M39.5 15 L39 7.5 L34 12 Z', '#FFC2D6') +
      E(26, 22, 16, 13, '#FFFFFF') + En(20, 22, 2.6, 3.2, '#5AA6EA') + En(32, 22, 2.6, 3.2, '#5AA6EA') + Cn(20.8, 21, 1, '#fff') + Cn(32.8, 21, 1, '#fff') +
      Pn('M24.6 26 L27.4 26 L26 27.6 Z', '#FF9EBB') + st('M26 27.6 Q24 30 22.5 28.6 M26 27.6 Q28 30 29.5 28.6', OL, 1) + st('M8 25 L16 26 M8 29 L16 28 M44 25 L36 26 M44 29 L36 28', '#D9CCD6', 0.9) +
      En(15, 27, 2.6, 1.5, '#FF9EBB', 'opacity=".6"') + En(37, 27, 2.6, 1.5, '#FF9EBB', 'opacity=".6"') + bow(37, 10, '#FF8FB3', 0.36) },
  { id: 'p_bunny', n: 'Крольчонок', c: 'pet', p: 320, st: 'pastel', pl: 'floor', w: 50, h: 46, svg: () =>
      shadow(26, 44, 20) + C(44, 31, 4.5, '#FFFFFF') + E(28, 33, 18, 11, '#F5EDE6') + E(10, 40, 4.5, 2.6, '#F5EDE6') + E(20, 42, 4.5, 2.6, '#F5EDE6') +
      E(19, 8, 3.6, 10, '#F5EDE6', 'transform="rotate(10 19 8)"') + A('ear', E(10, 10, 3.6, 10, '#F5EDE6', 'transform="rotate(-22 10 10)"') + En(10, 11, 1.5, 7, '#FFC2D6', 'transform="rotate(-22 10 11)"'), org(13, 19)) +
      C(15, 27, 10.5, '#F5EDE6') + Cn(11.5, 26, 1.7, OL) + Cn(12, 25.4, 0.6, '#fff') + Cn(6, 29, 1.3, '#FF9EBB') + st('M6 30.3 Q5 32 3.6 31.4', OL, 0.9) + En(11, 31, 2.6, 1.5, '#FF9EBB', 'opacity=".6"') },
  { id: 'p_hamster', n: 'Хомяк в колесе', c: 'pet', p: 300, st: 'pastel', pl: 'floor', w: 64, h: 70, svg: () =>
      shadow(32, 68, 22) + st('M14 68 L32 34 L50 68', '#C9A27E', 3.4) +
      A('wheel', `<circle cx="32" cy="34" r="26" fill="rgba(232,223,255,.35)" stroke="#B6A0EC" stroke-width="3"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return st(`M32 34 L${(32 + 24 * Math.cos(a)).toFixed(1)} ${(34 + 24 * Math.sin(a)).toFixed(1)}`, '#D9CCFA', 1.3); }).join('')) +
      C(32, 34, 3, '#B6A0EC') + A('bob', E(32, 52, 11, 8, '#F7C489') + En(32, 55, 7, 4, '#FFF4E6') + C(25.5, 44.5, 2.8, '#F7C489') + C(38.5, 44.5, 2.8, '#F7C489') + Cn(29, 50, 1.3, OL) + Cn(35, 50, 1.3, OL) + Cn(32, 53, 1, '#FF9EBB') + En(26, 54, 2.4, 1.5, '#FF9EBB', 'opacity=".6"') + En(38, 54, 2.4, 1.5, '#FF9EBB', 'opacity=".6"')) },
  { id: 'p_fox', n: 'Лисёнок', c: 'pet', p: 520, st: 'autumn', pl: 'floor', w: 62, h: 56, svg: () =>
      shadow(30, 54, 22) + A('wag', P('M36 52 Q62 52 58 28 Q54 22 47 30 Q51 44 36 47 Z', '#F08A3C') + Pn('M54 26 Q59 26 58 32 Q55 32 52 29 Z', '#FFF6EC'), org(37, 50)) +
      P('M14 54 Q12 33 26 31 Q40 33 38 54 Z', '#F08A3C') + Pn('M20 54 Q20 39 26 37 Q32 39 32 54 Z', '#FFF6EC') + E(19, 53, 4.6, 2.6, '#5A3E4E') + E(33, 53, 4.6, 2.6, '#5A3E4E') +
      P('M11 17 L11 2 L22 10 Z', '#F08A3C') + P('M41 17 L41 2 L30 10 Z', '#F08A3C') + Pn('M13 13 L13 6 L18 10 Z', '#5A3E4E') + Pn('M39 13 L39 6 L34 10 Z', '#5A3E4E') +
      P('M7 20 Q8 8 26 8 Q44 8 45 20 Q40 31 26 33 Q12 31 7 20 Z', '#F08A3C') + Pn('M10 22 Q26 38 42 22 Q34 27 26 27 Q18 27 10 22 Z', '#FFF6EC') +
      Cn(19, 18, 1.9, OL) + Cn(33, 18, 1.9, OL) + Cn(19.6, 17.3, 0.7, '#fff') + Cn(33.6, 17.3, 0.7, '#fff') + E(26, 25, 2.4, 1.7, OL) + En(14, 23, 2.4, 1.4, '#FF9EBB', 'opacity=".6"') + En(38, 23, 2.4, 1.4, '#FF9EBB', 'opacity=".6"') },
  { id: 'p_turtle', n: 'Черепашка', c: 'pet', p: 160, st: 'clean', pl: 'floor', w: 54, h: 32, svg: () =>
      shadow(27, 30, 22) + E(14, 27, 5, 3.4, '#B7E4A8') + E(40, 27, 5, 3.4, '#B7E4A8') + A('bob', C(47, 18, 6, '#B7E4A8') + Cn(49, 16.5, 1.2, OL) + En(48, 20, 1.8, 1, '#FF9EBB', 'opacity=".6"')) +
      P('M8 24 Q8 6 27 6 Q46 6 46 24 Z', '#7FC79A') + st('M27 7 L27 23 M14 12 L20 23 M40 12 L34 23 M11 17 L43 17', '#5FAE80', 1.2) + R(6, 22, 42, 5, 2.5, '#B7E4A8') + flower5(24, 12, 1.8, '#FFF', '#FF9EBB', '') },
  { id: 'p_ducks', n: 'Мама-утка с утятами', c: 'pet', p: 260, st: 'pastel', pl: 'floor', w: 94, h: 42, svg: () =>
      shadow(46, 40, 42) + Pn('M6 28 L1 20 L10 25 Z', '#FFFFFF') + E(22, 29, 16, 9.5, '#FFFFFF') + En(18, 28, 8, 4.5, '#F0EEF2') + E(30, 20, 5, 7, '#FFFFFF') + C(32, 13, 7, '#FFFFFF') +
      P('M38 13 L45.5 14.5 L38 17 Z', '#FFB347') + Cn(34, 11, 1.3, OL) + bow(28, 7, '#FF9EBB', 0.24) +
      [56, 70, 84].map((x, i) => A('bob', E(x, 34, 7, 5.5, '#FFE066') + C(x + 4, 26, 4.6, '#FFE066') + Pn(`M${x + 8} 26 L${x + 11.5} 27 L${x + 8} 28.5 Z`, '#FF9E4A') + Cn(x + 5, 25, 1, OL), dl(i * 0.3))).join('') },
  { id: 'p_parrot', n: 'Попугайчик в клетке', c: 'pet', p: 480, st: 'clean', pl: 'floor', w: 56, h: 126, svg: () => {
      let bars = '';
      for (const x of [12, 20, 28, 36, 44]) { const dx = Math.abs(x - 28), yt = 30 - Math.sqrt(Math.max(0, 1 - (dx / 20) ** 2)) * 22; bars += st(`M${x} 70 L${x} ${yt.toFixed(1)}`, '#E3B341', 1.2); }
      return shadow(28, 124, 13) + st('M28 124 L28 74', '#C9A27E', 3) + E(28, 122, 12, 3, '#C9A27E') + Pn('M8 70 L8 30 Q28 6 48 30 L48 70 Z', 'rgba(255,255,255,.4)') + st('M14 57 L42 57', '#C9A27E', 2) +
        A('bob', Pn('M25 55 L22 68 L29 68 L30 55 Z', '#4FB0D9') + E(28, 47, 7.5, 10, '#7FD36E') + En(28, 50, 4, 6, '#FFE08A') + En(24, 47, 3.5, 7, '#5DBE58') + C(29, 36, 6.5, '#7FD36E') + Cn(31, 37, 3.2, '#FFF4B8') + Cn(31, 35, 1.3, OL) + P('M34 36 Q38.5 37.5 34 41 Z', '#FF9E4A') + En(31, 39.5, 1.6, 1, '#FF9EBB', 'opacity=".7"')) +
        bars + st('M8 70 L8 30 Q28 6 48 30 L48 70', '#E3B341', 2.2) + R(5, 68, 46, 6, 2.5, 'url(#gGold)') + `<circle cx="28" cy="11" r="3" fill="none" stroke="#E3B341" stroke-width="1.6"/>`;
    } },
  { id: 'p_swan', n: 'Белый лебедь', c: 'pet', p: 900, r: 1, st: 'lux', pl: 'floor', w: 82, h: 72, svg: () =>
      En(41, 64, 37, 6, 'url(#gWater)') + ripple(41, 64, 30, 0) +
      P('M12 56 Q8 38 30 40 L48 42 Q62 34 72 44 Q68 60 42 62 Q20 62 12 56 Z', '#FFFFFF') + st('M34 48 Q48 44 62 50 M38 54 Q50 52 60 56', '#E9E6EE', 1.6) +
      st('M24 44 Q14 26 22 15 Q28 9 33 15', OL, 9.5) + st('M24 44 Q14 26 22 15 Q28 9 33 15', '#FFFFFF', 6.5) + C(31, 14, 5.2, '#FFFFFF') + P('M35 12.5 L43 15.5 L35 18 Z', '#FF9E7A') + Cn(31.5, 12.5, 1.2, OL) +
      P('M26 9 L27 3 L29 6.5 L31 2 L33 6.5 L35 3 L35.5 9 Z', 'url(#gGold)') + En(28, 17, 2, 1.2, '#FF9EBB', 'opacity=".6"') },
  { id: 'p_unicorn', n: 'Единорожка', c: 'pet', p: 3200, r: 2, st: 'pastel', pl: 'floor', w: 116, h: 108, svg: () =>
      shadow(62, 104, 46) + A('wag', st('M96 50 Q114 58 106 84', '#FF9EBB', 8) + st('M98 54 Q110 62 104 82', '#FFE08A', 5) + st('M99 58 Q106 66 102 80', '#A8E6CF', 3), org(96, 50)) +
      R(44, 66, 9, 34, 4.5, '#F3EEF8') + R(84, 66, 9, 34, 4.5, '#F3EEF8') + R(43, 95, 11, 8, 3, '#FFC2D6') + R(83, 95, 11, 8, 3, '#FFC2D6') +
      E(66, 58, 34, 18, '#FFFFFF') + R(32, 66, 9, 34, 4.5, '#FFFFFF') + R(72, 66, 9, 34, 4.5, '#FFFFFF') + R(31, 95, 11, 8, 3, '#FFB3CC') + R(71, 95, 11, 8, 3, '#FFB3CC') +
      P('M30 60 L24 32 Q26 22 36 22 L48 48 Z', '#FFFFFF') + [[40, 20, 7, '#C8B5F3'], [44, 30, 7.5, '#FFB3CC'], [47, 40, 7, '#FFE08A'], [49, 50, 6.5, '#A8E6CF'], [36, 14, 6, '#9CCBF5']].map(([x, y, r, c]) => C(x, y, r, c)).join('') +
      E(24, 30, 15, 11, '#FFFFFF', 'transform="rotate(-24 24 30)"') + E(13, 37, 8, 7, '#FFF0F5') + Cn(10, 37, 1.1, '#E8A0B8') +
      st('M20 27 Q23.5 30 27 27', OL, 1.6) + st('M20 27 L18.6 25.6 M23.5 28.6 L23.5 26.6', OL, 1) + En(22, 33, 3, 1.8, '#FF9EBB', 'opacity=".7"') +
      P('M30 18 L34 8 L37 20 Z', '#FFFFFF') + P('M22 20 L26 0 L30 20 Z', 'url(#gGold)') + st('M23.5 15 L28.5 13 M24.5 10 L28 8.5', '#D99A20', 1) +
      [[8, 12], [104, 24], [58, 30], [12, 70], [108, 96]].map(([x, y], i) => star4(x, y, i % 2 ? 3.5 : 4.5, i % 2 ? '#FFD35A' : '#FFB3CC', tw(i))).join('') + heart(78, 50, 4, '#FFC2D6', '') },
  { id: 'p_birds', n: 'Птички на ветке', c: 'pet', p: 240, st: 'pastel', pl: 'wall', w: 98, h: 58, svg: () =>
      st('M2 44 Q40 37 96 47', '#9B6A45', 4) + leaf(20, 43, -60, 0.4) + leaf(80, 46, 60, 0.4) + leaf(58, 41, -125, 0.34) + flower5(88, 44, 2.4, '#FFFFFF', '#FFB3CC', '') +
      A('bob', bird(34, 31, '#9CCBF5', '#E8F4FF', 1)) + A('bob', bird(64, 32, '#FFB3CC', '#FFE9F0', -1), dl(0.5)) + `<g ${tw(2)}>${heart(49, 14, 4, '#FF8FB3', '')}</g>` },
  { id: 'p_swallows', n: 'Ласточки в небе', c: 'pet', p: 180, st: 'clean', pl: 'wall', w: 112, h: 62, svg: () =>
      swallow(24, 40, 1.2, 0) + swallow(60, 22, 1, 0.8) + swallow(92, 44, 0.9, 1.6) + swallow(74, 52, 0.7, 2.2) },
  { id: 'p_butterflies', n: 'Бабочки', c: 'pet', p: 140, st: 'pastel', pl: 'wall', w: 84, h: 64, svg: () =>
      butterfly(18, 40, '#FFB3CC', 0) + butterfly(48, 20, '#C8B5F3', 1.1) + butterfly(70, 46, '#FFE08A', 2) }
];

/* ---------- обои и полы для новых комнат ---------- */
const WORLD_SURF = [
  { id: 'wp_tile', n: 'Кафель «Мятная волна»', c: 'wall', p: 120, st: 'clean', tw: 24, th: 24, svg: svgTile(24, 24, `<rect width='24' height='24' fill='#DDF3EE'/><rect width='24' height='1.2' fill='#fff'/><rect width='1.2' height='24' fill='#fff'/><rect x='4' y='4' width='7' height='2' rx='1' fill='#fff' opacity='.6'/>`) },
  { id: 'fl_tile', n: 'Плитка-ромбики', c: 'floor', p: 110, st: 'clean', tw: 28, th: 28, svg: svgTile(28, 28, `<rect width='28' height='28' fill='#F2F6FA'/><path d='M14 0 L28 14 L14 28 L0 14 Z' fill='#E1EAF4' stroke='#fff' stroke-width='1.2'/>`) },
  { id: 'wp_kitchen', n: 'Клубничная плитка', c: 'wall', p: 120, st: 'pastel', tw: 32, th: 32, svg: svgTile(32, 32, `<rect width='32' height='32' fill='#FFF7F2'/><rect width='32' height='1.2' fill='#F6DCD3'/><rect width='1.2' height='32' fill='#F6DCD3'/><path d='M16 22 C11 18 12 12.5 16 12.5 C20 12.5 21 18 16 22 Z' fill='#FF8FA5'/><path d='M13.5 12.5 L16 10 L18.5 12.5 Z' fill='#7CC48F'/><circle cx='15' cy='15.5' r='.6' fill='#fff'/><circle cx='17.4' cy='17.2' r='.6' fill='#fff'/>`) },
  { id: 'wp_yard', n: 'Небо и заборчик', c: 'wall', p: 300, st: 'pastel', tw: 120, th: 290, svg: svgTile(120, 290, `<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#9ED6FF'/><stop offset='1' stop-color='#E6F6FF'/></linearGradient></defs><rect width='120' height='290' fill='url(#s)'/>` +
      `<g fill='#fff'><ellipse cx='26' cy='52' rx='16' ry='7'/><ellipse cx='36' cy='46' rx='11' ry='9'/><ellipse cx='92' cy='112' rx='14' ry='6'/><ellipse cx='100' cy='107' rx='9' ry='7'/></g><path d='M0 210 Q30 186 62 204 Q92 188 120 206 L120 290 L0 290 Z' fill='#BFE8B5'/>` +
      `<rect y='238' width='120' height='5' fill='#F4EEF2'/><rect y='262' width='120' height='5' fill='#F4EEF2'/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d='M${4 + i * 20} 290 L${4 + i * 20} 232 L${10 + i * 20} 224 L${16 + i * 20} 232 L${16 + i * 20} 290 Z' fill='#fff' stroke='#E3D5DD' stroke-width='1'/>`).join('')) },
  { id: 'fl_grass', n: 'Зелёная травка', c: 'floor', p: 200, st: 'pastel', tw: 40, th: 40, svg: svgTile(40, 40, `<rect width='40' height='40' fill='#A8DC8E'/><path d='M6 12 l2 -5 l2 5 M26 30 l2 -5 l2 5 M30 8 l1.6 -4 l1.6 4 M12 34 l1.6 -4 l1.6 4' stroke='#8CCB75' stroke-width='1.3' fill='none'/><circle cx='20' cy='18' r='1.6' fill='#fff'/><circle cx='4' cy='28' r='1.3' fill='#FFC2D6'/><circle cx='36' cy='22' r='1.3' fill='#FFF3A8'/>`) },
  { id: 'wp_garden', n: 'Живая изгородь с розами', c: 'wall', p: 450, r: 1, st: 'lux', tw: 120, th: 290, svg: svgTile(120, 290, `<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#FFD9EA'/><stop offset='.6' stop-color='#FFF0E2'/><stop offset='1' stop-color='#FFF8EE'/></linearGradient></defs><rect width='120' height='290' fill='url(#g)'/>` +
      `<circle cx='90' cy='70' r='18' fill='#FFF1C2' opacity='.9'/><g fill='#fff' opacity='.85'><ellipse cx='30' cy='60' rx='14' ry='6'/><ellipse cx='38' cy='55' rx='9' ry='7'/></g>` +
      `<path d='M0 290 L0 200 Q10 184 20 198 Q30 182 40 198 Q50 182 60 198 Q70 182 80 198 Q90 182 100 198 Q110 182 120 198 L120 290 Z' fill='#6FB97F'/><path d='M0 290 L0 222 Q20 212 40 222 Q60 212 80 222 Q100 212 120 222 L120 290 Z' fill='#5FAE70'/>` +
      [[12, 206, '#FF8FB3'], [46, 214, '#FFFFFF'], [78, 204, '#FFB3CC'], [104, 226, '#FF8FB3'], [28, 244, '#FFB3CC'], [64, 252, '#FF8FB3'], [96, 262, '#FFFFFF'], [14, 274, '#FFFFFF']].map(([x, y, c]) => `<circle cx='${x}' cy='${y}' r='4.5' fill='${c}'/><circle cx='${x}' cy='${y}' r='1.8' fill='#F06E9C' opacity='.5'/>`).join('')) },
  { id: 'fl_path', n: 'Каменная дорожка', c: 'floor', p: 220, st: 'clean', tw: 60, th: 60, svg: svgTile(60, 60, `<rect width='60' height='60' fill='#A8DC8E'/><ellipse cx='16' cy='16' rx='12' ry='9' fill='#EDE4D8' stroke='#D9CDBE' stroke-width='1.2'/><ellipse cx='44' cy='44' rx='12' ry='9' fill='#EDE4D8' stroke='#D9CDBE' stroke-width='1.2'/><circle cx='46' cy='12' r='1.6' fill='#fff'/><circle cx='12' cy='46' r='1.4' fill='#FFC2D6'/>`) }
];

/* ---------- комнаты (покупаются в магазине) ---------- */
const ROOMS = [
  { id: 'room_home', rid: 'home', n: 'Спальня', ic: '🛏️', c: 'room', p: 0, st: 'basic', wall: 'wp_cream', floor: 'fl_wood', start: [['f_window', 108, 158], ['f_bed_basic', 262, 412]] },
  { id: 'room_living', rid: 'living', n: 'Гостиная', ic: '🛋️', c: 'room', p: 350, st: 'clean', wall: 'wp_beige', floor: 'fl_herring', start: [['l_window', 180, 160], ['l_coffee', 120, 440]] },
  { id: 'room_bath', rid: 'bath', n: 'Ванная', ic: '🛁', c: 'room', p: 400, st: 'clean', wall: 'wp_tile', floor: 'fl_tile', start: [['b_toilet', 80, 420], ['d_towels', 250, 140]] },
  { id: 'room_kitchen', rid: 'kitchen', n: 'Кухня', ic: '🍰', c: 'room', p: 450, st: 'pastel', wall: 'wp_kitchen', floor: 'fl_checker', start: [['k_stove', 90, 400], ['d_jars', 230, 140]] },
  { id: 'room_yard', rid: 'yard', n: 'Дворик', ic: '🌳', c: 'room', p: 800, st: 'pastel', out: 1, wall: 'wp_yard', floor: 'fl_grass', start: [['y_flowers', 260, 330], ['y_bench', 110, 360]] },
  { id: 'room_garden', rid: 'garden', n: 'Сад у пруда', ic: '⛲', c: 'room', p: 1300, r: 1, st: 'lux', out: 1, wall: 'wp_garden', floor: 'fl_path', start: [['y_pond', 180, 452], ['y_lantern', 60, 330]] }
];
const ROOM_OF = {}; ROOMS.forEach(r => { ROOM_OF[r.rid] = r; });

/* к какой комнате относятся старые вещи (для фильтра в магазине) */
['f_sofa', 'f_armchair', 'f_shelf', 'f_fireplace', 'f_piano', 'f_tea', 'f_aquarium', 'd_record', 'd_poster_art', 'd_disco'].forEach(id => { if (ITEM[id]) ITEM[id].rm = 'living'; });
[...WORLD_ITEMS, ...WORLD_SURF, ...ROOMS].forEach(it => { it.r = it.r || 0; ITEMS.push(it); ITEM[it.id] = it; });

const itemThumbBase = itemThumb;
const bgSize = (it, k) => it.th >= 200 ? 'auto 100%' : `${it.tw * k}px ${it.th * k}px`;
itemThumb = it => it.c === 'room' ? roomThumb(it) : (it.c === 'wall' && it.th >= 200) ? `<div class="swatch" style="background-image:${tileURL(it)};background-size:auto 100%"></div>` : itemThumbBase(it);
function roomThumb(it) {
  const w = ITEM[it.wall], f = ITEM[it.floor], first = ITEM[(it.start.find(([id]) => ITEM[id].pl !== 'wall') || it.start[0])[0]];
  return `<div class="mini-room${it.out ? ' out' : ''}"><div class="w" style="background-image:${tileURL(w)};background-size:${bgSize(w, 0.5)}"></div><div class="f" style="background-image:${tileURL(f)};background-size:${f.tw * 0.6}px ${f.th * 0.6}px"></div><div class="b"></div><div class="ic">${roomItemSVG(first)}</div></div>`;
}

/* =========================================================
   ОБНОВЛЕНИЕ 5: фарфоровые статуэтки, шкатулки и причёски с блёстками
   ========================================================= */
const PORC = '#FBF6EE', PORC_S = '#EADFD0';
const rose = (x, y, r = 3, c = '#F6B3C4') => C(x, y, r, c) + st(`M${x - r * 0.5} ${y} Q${x} ${y - r * 0.6} ${x + r * 0.5} ${y + r * 0.1}`, '#E58FA8', 0.8);
const roses = (pts, c) => pts.map(([x, y, r]) => rose(x, y, r || 3, c)).join('');
const note = (x, y, i) => `<text class="zz" style="animation-delay:${i * 0.9}s" x="${x}" y="${y}" font-size="9" font-weight="800" fill="#E3B341" font-family="inherit">♪</text>`;
function horse(x, y, c, mane, dir) {
  const k = 1.2, inner = ost(`M${x - 6} ${y + 4} L${x - 7} ${y + 12} M${x - 2} ${y + 5} L${x - 2} ${y + 12} M${x + 3} ${y + 5} L${x + 5} ${y + 11} M${x + 7} ${y + 4} L${x + 9} ${y + 10}`, c, 2) +
    st(`M${x - 10 * dir} ${y - 2} Q${x - 16 * dir} ${y + 2} ${x - 13 * dir} ${y + 10}`, mane, 3.2) + E(x, y, 10.5, 6, c) +
    P(`M${x + 5 * dir} ${y - 3} L${x + 9 * dir} ${y - 12} L${x + 13 * dir} ${y - 10} L${x + 10 * dir} ${y + 1} Z`, c) +
    E(x + 13 * dir, y - 11, 5.5, 3.4, c, `transform="rotate(${dir * 28} ${x + 13 * dir} ${y - 11})"`) + P(`M${x + 9.5 * dir} ${y - 13.5} L${x + 10.5 * dir} ${y - 18.5} L${x + 12.5 * dir} ${y - 14} Z`, c) +
    st(`M${x + 8.5 * dir} ${y - 14} Q${x + 5 * dir} ${y - 9} ${x + 5 * dir} ${y - 3}`, mane, 3.2) + Rn(x - 4, y - 6.5, 8, 3.2, 1.5, '#FF9EBB') + Cn(x + 14 * dir, y - 12.5, 0.9, OL) + Cn(x - 1, y - 5, 1.2, 'url(#gGold)');
  return st(`M${x} ${y - 34} L${x} ${y + 18}`, 'url(#gGold)', 1.8) + `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">` + A('bob2', inner, dl(dir > 0 ? 0 : 0.75)) + '</g>';
}

const WORLD_ITEMS2 = [
  { id: 'd_fig_cat', n: 'Фарфоровый котик с розами', c: 'decor', p: 260, st: 'clean', pl: 'floor', w: 62, h: 74, svg: () =>
      shadow(31, 71, 26) + E(31, 66, 28, 7, '#F4EEE6') + R(9, 28, 20, 36, 3, PORC) + st('M13 34 L13 60 M25 34 L25 60', PORC_S, 1) + R(6, 24, 26, 6, 2, PORC) + R(7, 60, 24, 5, 2, PORC_S) +
      P('M10 24 Q8 14 13 12 L25 12 Q30 14 28 24 Z', '#C3CFC1') + roses([[12, 10, 3.6], [19, 7, 4], [26, 10, 3.6], [16, 13, 3], [23, 13, 3]]) + leaf(9, 12, -70, 0.18, '#A8C99A') + leaf(29, 12, 70, 0.18, '#A8C99A') +
      A('fly', E(17, 1, 3, 2.2, '#F6D28A') + E(21, 1, 3, 2.2, '#F6D28A') + st('M19 -1 L19 3', OL, 0.8)) + leaf(16, 50, 30, 0.22, '#A8C99A') + rose(15, 44, 2.6) + rose(20, 54, 2.4) +
      P('M34 66 Q32 46 44 42 Q56 46 54 66 Z', '#F8E6D2') + E(39, 65, 4, 2.4, '#F8E6D2') + E(50, 65, 4, 2.4, '#F8E6D2') + st('M54 62 Q62 60 60 52', '#F8E6D2', 4) +
      st('M37 46 Q32 40 29 34', OL, 6) + st('M37 46 Q32 40 29 34', '#F8E6D2', 3.8) +
      P('M38 26 L39 17 L44 22 Z', '#F3D4B8') + P('M54 26 L53 17 L48 22 Z', '#F3D4B8') + Pn('M39.6 23 L40 19 L42.4 21.6 Z', '#F6B3C4') + Pn('M52.4 23 L52 19 L49.6 21.6 Z', '#F6B3C4') +
      E(46, 29, 9.5, 8, '#F8E6D2') + st('M41 27 Q43 25 45 27', OL, 1) + st('M47.5 27 Q49.5 25 51.5 27', OL, 1) + Cn(46.3, 31, 0.9, '#E58FA8') + En(41, 31, 1.8, 1, '#F6B3C4', 'opacity=".7"') + En(51.5, 31, 1.8, 1, '#F6B3C4', 'opacity=".7"') +
      roses([[8, 64, 2.6], [22, 66, 2.6], [44, 68, 2.4], [58, 64, 2.4]]) },
  { id: 'd_fig_kittens', n: 'Котята в плетёном кресле', c: 'decor', p: 340, st: 'pastel', pl: 'floor', w: 74, h: 80, svg: () => {
      const kit = (x, y, c, s, dir) => E(x, y, 9 * s, 6 * s, c) + C(x + 7 * dir * s, y - 4 * s, 5.5 * s, c) + P(`M${x + (3 * dir) * s} ${y - 8 * s} L${x + 4 * dir * s} ${y - 13 * s} L${x + 7 * dir * s} ${y - 9 * s} Z`, c) + P(`M${x + 9 * dir * s} ${y - 9 * s} L${x + 12 * dir * s} ${y - 13 * s} L${x + 12 * dir * s} ${y - 7 * s} Z`, c) +
        st(`M${x + 5 * dir * s} ${y - 4 * s} Q${x + 6 * dir * s} ${y - 3 * s} ${x + 7 * dir * s} ${y - 4 * s} M${x + 9 * dir * s} ${y - 4 * s} Q${x + 10 * dir * s} ${y - 3 * s} ${x + 11 * dir * s} ${y - 4 * s}`, OL, 0.8) + st(`M${x - 8 * dir * s} ${y - 1 * s} Q${x - 14 * dir * s} ${y - 8 * s} ${x - 11 * dir * s} ${y - 13 * s}`, c, 2.6 * s);
      return shadow(37, 77, 32) + R(12, 64, 6, 12, 3, '#FFFFFF') + R(46, 64, 6, 12, 3, '#FFFFFF') + P('M10 40 C6 12 20 4 34 4 C50 4 62 12 58 40 Z', '#FFFFFF') +
        [12, 20, 28].map(y => st(`M14 ${y} Q34 ${y - 4} 56 ${y}`, '#F1E7E9', 1)).join('') + E(40, 15, 12, 4, '#F2D9A0') + E(40, 11, 6.5, 5, '#F2D9A0') + st('M30 15 Q40 18 50 15', '#F6B3C4', 2) + roses([[33, 11, 2.4], [38, 8, 2.4], [46, 12, 2.2]]) +
        kit(28, 24, '#B9BDC6', 1, 1) + R(6, 40, 52, 26, 6, '#FFFFFF') + st('M8 48 Q32 52 56 48 M8 56 Q32 60 56 56', '#F6B3C4', 2.2) + R(2, 30, 12, 26, 6, '#FFFFFF') + R(52, 30, 12, 26, 6, '#FFFFFF') +
        kit(24, 38, '#F6D2A4', 1, 1) + rose(10, 36, 2.6) + kit(60, 68, '#F6D2A4', 0.9, -1);
    } },
  { id: 'd_fig_angel', n: 'Фарфоровый ангел с голубем', c: 'decor', p: 480, r: 1, st: 'lux', pl: 'floor', w: 60, h: 100, svg: () =>
      shadow(30, 97, 24) + E(30, 92, 26, 6, PORC) + E(30, 90, 24, 4.5, '#F3ECE2') + [10, 18, 26, 34, 42, 50].map(x => R(x - 2.2, 62, 4.4, 26, 2, PORC)).join('') + E(30, 62, 26, 5, PORC) +
      P('M38 16 Q58 18 56 50 Q50 42 44 40 Z', '#FFFFFF') + st('M42 24 Q50 30 52 42 M42 30 Q48 34 48 42', PORC_S, 1) +
      P('M18 60 Q16 44 26 38 L38 38 Q44 46 42 60 Q44 74 40 88 L22 88 Q20 74 18 60 Z', '#F7C9D6') + st('M28 46 L26 86 M34 46 L36 86', '#EDB0C2', 1) + roses([[24, 70, 2, '#C8D9F2'], [34, 78, 2, '#C8D9F2'], [28, 82, 1.8, '#C8D9F2']]) +
      P('M24 38 Q30 34 38 38 L36 46 Q30 48 26 46 Z', PORC) + C(31, 26, 7.5, SKIN) + P('M23 26 Q22 16 31 15 Q41 16 39 28 Q37 22 31 21 Q26 22 24 30 Z', '#C9A07A') + st('M27 27 Q28.5 28.5 30 27 M32.5 27 Q34 28.5 35.5 27', OL, 0.9) +
      En(27, 30, 1.6, 0.9, '#F6B3C4', 'opacity=".7"') + rose(37, 19, 1.8) + E(24, 40, 7, 4.5, '#FFFFFF', 'transform="rotate(-25 24 40)"') + C(18, 35, 3.2, '#FFFFFF') + Pn('M15 35 L12.5 36 L15 37 Z', '#F2B27A') + P('M24 38 L30 30 L29 41 Z', '#FFFFFF') +
      roses([[10, 58, 2.4], [15, 57, 2.6], [12, 55, 2]]) + star4(52, 12, 3, '#FFE9A0', tw(1)) + star4(8, 22, 2.6, '#FFE9A0', tw(3)) },
  { id: 'd_musicbox', n: 'Шкатулка с балериной', c: 'decor', p: 650, r: 1, st: 'lux', pl: 'floor', w: 66, h: 84, svg: () =>
      shadow(33, 82, 28) + E(33, 22, 24, 21, 'url(#gGold)') + En(33, 22, 21, 18, '#FBEDEA') + En(33, 22, 16, 13, '#F8E1DE') + st('M27 20 Q33 14 39 20 M30 24 Q33 20 36 24', '#E3B8C0', 1.2) + P('M30 2 L33 -2 L36 2 L33 4 Z', 'url(#gGold)') +
      E(33, 46, 24, 6, '#FBEDEA') + R(25, 40, 16, 5, 2, 'url(#gGold)') +
      A('twirl', P('M30 30 L36 30 L35 22 L31 22 Z', '#FFE3EC') + C(33, 18, 3, SKIN) + Cn(33, 15.6, 1.8, '#9B6A45') + P('M24 32 Q33 26 42 32 Q33 36 24 32 Z', '#FFC2D6') + st('M31 23 L26 19 M35 23 L40 19', SKIN, 1.6) + st('M32 33 L32 40 M34 33 L35 39', SKIN, 1.4)) +
      P('M9 48 L57 48 Q60 66 54 72 Q33 78 12 72 Q6 66 9 48 Z', PORC) + st('M10 50 Q33 56 56 50', 'url(#gGold)', 2) + st('M12 70 Q33 76 54 70', 'url(#gGold)', 1.6) +
      st('M20 58 Q24 54 28 58 M38 58 Q42 54 46 58', 'url(#gGold)', 1.2) + rose(33, 60, 2.6) + leaf(29, 61, -60, 0.14, '#A8C99A') + leaf(37, 61, 60, 0.14, '#A8C99A') + C(33, 66, 1.8, '#E58FA8') +
      P('M14 72 L12 80 L17 79 L18 73 Z', 'url(#gGold)') + P('M52 72 L54 80 L49 79 L48 73 Z', 'url(#gGold)') + note(50, 30, 0) + note(12, 36, 1) },
  { id: 'd_carousel', n: 'Музыкальная карусель', c: 'decor', p: 2600, r: 2, st: 'lux', pl: 'floor', w: 96, h: 124, svg: () =>
      shadow(48, 121, 42) + R(43, 34, 10, 66, 3, '#F7D5DE') + st('M48 40 L48 96', 'url(#gGold)', 1) +
      horse(22, 70, '#FFFFFF', '#F6B3C4', 1) + horse(74, 70, '#FFFFFF', '#FFD98A', -1) + horse(48, 80, '#FFF6F9', '#C8B5F3', 1) +
      P('M6 100 L90 100 L88 114 Q48 122 8 114 Z', '#F7D5DE') + E(48, 100, 42, 7, '#FBE3EA') + st('M8 112 Q48 120 88 112', 'url(#gGold)', 2.2) + st('M10 104 Q28 110 48 106 Q68 110 86 104', '#FFFFFF', 1.4, 'opacity=".9"') +
      roses([[22, 108, 2.4], [48, 112, 2.6], [74, 108, 2.4]]) +
      P('M8 34 L4 22 L14 26 L22 16 L32 24 L48 12 L64 24 L74 16 L82 26 L92 22 L88 34 Q48 42 8 34 Z', '#F7C6D3') + st('M8 34 Q48 42 88 34', 'url(#gGold)', 2.4) + st('M4 22 L14 26 L22 16 L32 24 L48 12 L64 24 L74 16 L82 26 L92 22', 'url(#gGold)', 1.8) +
      E(48, 28, 6, 6, '#EAF1FF') + C(48, 28, 3, '#C8B5F3') + roses([[22, 30, 2.4], [74, 30, 2.4]]) + st('M30 34 Q34 38 38 34 M58 34 Q62 38 66 34', '#FFFFFF', 1.2) +
      P('M22 16 Q48 -6 74 16 L64 24 L48 12 L32 24 Z', '#F9D7E1') + C(48, 2, 3.4, 'url(#gGold)') + bow(48, 9, '#F6B3C4', 0.3) +
      star4(8, 52, 3.5, '#FFD35A', tw(0)) + star4(90, 60, 3, '#FFB3CC', tw(2)) + star4(86, 8, 3, '#FFD35A', tw(4)) + note(84, 44, 0) + note(6, 76, 1) }
];

/* ---------- причёски с блёстками ---------- */
const glit = (pts, cols = ['#FFFFFF', '#FFF1A8', '#FFC2D6']) => pts.map(([x, y, r], i) => star4(x, y, ((r || 3.4) * 1.45).toFixed(1) * 1, cols[i % cols.length], `class="tw" stroke="${i % 2 ? '#F6B6CC' : '#E8B84A'}" stroke-width="1" style="animation-delay:${(i * 0.21).toFixed(2)}s"`)).join('') +
  pts.map(([x, y], i) => Cn(x + 5, y + 4, 0.9, i % 2 ? '#fff' : cols[1], 'opacity=".9"')).join('');
const fringeC = (c, s, h) => P(FRINGE, c) + st('M104 46 Q110 66 114 78', s, 1.5) + st('M86 50 Q90 70 92 80', s, 1.5) + st('M64 60 Q78 47 96 45', h, 4, 'opacity=".9"') + st('M124 48 Q134 52 141 60', h, 3, 'opacity=".8"');
const longC = (c, s, h) => ({
  hb: P(LONG_BACK, c) + st('M58 150 Q54 190 60 232', s, 2.2) + st('M142 150 Q146 190 140 232', s, 2.2) + st('M72 196 Q74 222 70 244', s, 2) + st('M128 196 Q126 222 130 244', s, 2),
  hf: P(SIDE_L, c) + P(SIDE_R, c) + fringeC(c, s, h)
});
const G_BACK = [[40, 150], [52, 194, 4], [44, 226], [160, 156], [150, 200, 4], [158, 228], [70, 238], [130, 240, 2.6], [36, 182, 2.6], [164, 186, 2.6]];
const G_FRONT = [[70, 58], [98, 46, 4], [126, 56], [58, 84, 2.6], [142, 80, 2.6], [52, 132, 2.8], [148, 130, 2.8], [112, 70, 2.4]];
const HAIR_GLIT = [
  { id: 'hair_glitter', n: 'Локоны с блёстками', s: 'hair', p: 520, r: 1, st: 'pastel', vb: '14 18 172 240', L: (() => { const l = longC(HAIR, HAIR_S, HAIR_H); return { hb: l.hb + glit(G_BACK), hf: l.hf + glit(G_FRONT) }; })() },
  { id: 'hair_starbuns', n: 'Пучки со звёздной пылью', s: 'hair', p: 450, st: 'pastel', vb: '24 12 152 164', L: {
      hb: P(NAPE, HAIR) + C(58, 50, 18, HAIR) + C(142, 50, 18, HAIR) + st('M50 46 Q58 38 66 46 Q62 54 54 52', HAIR_S, 1.8) + st('M134 46 Q142 38 150 46 Q146 54 138 52', HAIR_S, 1.8) +
        glit([[50, 40, 3], [64, 56, 2.6], [56, 62, 2.2], [136, 40, 3], [150, 56, 2.6], [142, 64, 2.2]], ['#FFFFFF', '#FFE08A', '#C8B5F3']),
      hf: P(WISP_L, HAIR) + P(WISP_R, HAIR) + FRINGE_FULL + star5(70, 66, 6, 2.6, 'url(#gGold)') + star5(132, 64, 5, 2.2, '#FFC2D6') + glit([[84, 54, 2.6], [118, 52, 3], [100, 44, 2.4]], ['#FFFFFF', '#FFE08A']) } },
  { id: 'hair_braid_glit', n: 'Коса с блёстками', s: 'hair', p: 400, st: 'clean', vb: '24 18 152 230', L: {
      hb: P(NAPE, HAIR),
      hf: P(WISP_L, HAIR) + braid(146, 128, 7, -1) + [134, 160, 186].map(y => C(140, y, 2.2, '#FFFDF6')).join('') + FRINGE_FULL +
        glit([[150, 140, 3], [142, 168, 2.6], [152, 194, 3], [144, 214, 2.4], [80, 56, 2.6], [120, 50, 2.6]], ['#FFFFFF', '#FFF1A8']) } },
  { id: 'hair_pink', n: 'Розовый блеск', s: 'hair', p: 780, r: 1, st: 'pastel', vb: '14 18 172 240', L: (() => { const l = longC('url(#gHairPink)', '#EE93B5', '#FFF0F5'); return { hb: l.hb + glit(G_BACK, ['#FFFFFF', '#FFF6B8', '#FFFFFF']), hf: l.hf + heart(132, 58, 5.5, '#FF8FB3') + glit(G_FRONT, ['#FFFFFF', '#FFF6B8']) }; })() },
  { id: 'hair_silver', n: 'Серебряное сияние', s: 'hair', p: 680, r: 1, st: 'winter', vb: '14 18 172 240', L: (() => { const l = longC('#E8EFF8', '#B8C8DC', '#FFFFFF'); return { hb: l.hb + glit(G_BACK, ['#FFFFFF', '#CFE8FF', '#E8DFFF']), hf: l.hf + glit(G_FRONT, ['#FFFFFF', '#CFE8FF']) + C(130, 56, 3, '#FFFDF6') + C(137, 60, 2.4, '#FFFDF6') }; })() },
  { id: 'hair_mermaid', n: 'Русалочьи волны', s: 'hair', p: 2400, r: 2, st: 'pastel', vb: '14 18 172 244', L: {
      hb: P('M52 78 C24 110 22 150 32 180 C22 200 30 230 46 240 C58 252 70 236 82 248 C94 258 106 258 118 248 C130 236 142 252 154 240 C170 230 178 200 168 180 C178 150 176 110 148 78 Z', 'url(#gHairMer)') +
        st('M40 150 Q52 166 40 184 Q30 200 44 218', '#B79CF2', 2) + st('M160 150 Q148 166 160 184 Q170 200 156 218', '#B79CF2', 2) + st('M66 200 Q76 216 68 236', '#E89CCB', 2) + st('M134 200 Q124 216 132 236', '#E89CCB', 2) +
        glit(G_BACK, ['#FFFFFF', '#FFF1A8', '#BFF3EE']),
      hf: P('M48 100 C40 124 46 146 40 170 C50 160 56 140 58 108 Z', 'url(#gHairMer)') + P('M44 118 C34 62 70 34 106 36 C142 38 166 66 156 118 C150 98 140 82 126 74 C116 90 92 96 70 90 C60 98 50 108 44 118 Z', 'url(#gHairMer)') +
        P('M150 94 C166 120 150 140 160 166 C164 180 156 196 146 200 C152 182 140 168 144 150 C148 130 138 116 144 100 Z', 'url(#gHairMer)') +
        st('M70 88 Q96 84 118 66', '#B79CF2', 1.6) + st('M62 62 Q80 46 104 44', '#FFFFFF', 4, 'opacity=".8"') +
        (() => { let s = ''; for (let i = 0; i <= 8; i++) { const [x, y] = qpt(60, 70, 100, 50, 140, 70, i / 8); s += C(x.toFixed(1), y.toFixed(1), 2.2, '#FFFDF6'); } return s; })() +
        star5(134, 62, 7, 3, '#FF9E8A') + glit(G_FRONT, ['#FFFFFF', '#BFF3EE', '#FFF1A8']) } }
];
HAIR_GLIT.forEach(it => { it.c = 'clothes'; it.r = it.r || 0; CLOTHES.push(it); ITEMS.push(it); ITEM[it.id] = it; });
WORLD_ITEMS2.forEach(it => { it.r = it.r || 0; ITEMS.push(it); ITEM[it.id] = it; });
