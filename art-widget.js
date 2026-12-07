'use strict';
/* =========================================================
   Кружевная картина «Отсчёт дней» — висит на стене в комнате Лины.
   Бесплатная, показывает только число дней до выбранной даты.
   Нажми на неё в комнате — можно поменять дату.
   ========================================================= */
const WIDGET_DEFAULT_DATE = '2029-07-01';

/* сколько дней от сегодня до даты 'ГГГГ-ММ-ДД' (прошедшая дата — 0) */
function daysUntil(iso) {
  const [y, m, d] = String(iso || WIDGET_DEFAULT_DATE).split('-').map(Number);
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((new Date(y, m - 1, d) - t0) / 864e5));
}
const cdDate = () => (typeof S !== 'undefined' && S.set && S.set.wdate) || WIDGET_DEFAULT_DATE;

/* точки по эллипсу */
const ring = (cx, cy, rx, ry, n, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i * Math.PI * 2 / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, a]; });
const f1 = v => v.toFixed(1);

function laceCountdown(n) {
  // нежная палитра: сливочно-белое кружево, пудрово-розовый, приглушённая роза и шалфей
  const cx = 50, cy = 66, rx = 34, ry = 41;
  const LINE = '#E7BFCB', POWDER = '#F6D6E0', BLUSH = '#FCEFF3', CREAM = '#FFFCF8', ROSE = '#D88FA6', SAGE = '#BFD3BC', PEARL = '#FFFDF8';
  const ln = (w = 0.8) => `stroke="${LINE}" stroke-width="${w}"`;
  let s = '';
  // тонкая ленточка-подвес
  s += st(`M50 5 L${cx - 17} ${cy - ry + 5}`, POWDER, 1.4) + st(`M50 5 L${cx + 17} ${cy - ry + 5}`, POWDER, 1.4) + Cn(50, 5, 1.6, '#E9C9A4');
  // кружевная салфетка: мелкие фестоны с тонким контуром
  s += ring(cx, cy, rx + 4, ry + 4, 36).map(([x, y]) => Cn(f1(x), f1(y), 4.6, CREAM, ln(0.7))).join('');
  s += En(cx, cy, rx + 2.2, ry + 2.2, CREAM);
  // ажурные дырочки по краю
  s += ring(cx, cy, rx + 5.3, ry + 5.3, 36).map(([x, y]) => Cn(f1(x), f1(y), 0.9, POWDER)).join('');
  // вторая полоска кружева: «капельки»
  s += ring(cx, cy, rx - 0.5, ry - 0.5, 28).map(([x, y, a]) =>
    En(f1(x), f1(y), 2.1, 1, '#F9E3EA', `transform="rotate(${f1(a * 180 / Math.PI)} ${f1(x)} ${f1(y)})"`)).join('');
  // тонкая пунктирная строчка
  s += ring(cx, cy, rx - 4, ry - 4, 46).map(([x, y]) => Cn(f1(x), f1(y), 0.5, LINE)).join('');
  // медальон
  s += En(cx, cy, rx - 7, ry - 7, BLUSH, ln(0.9));
  s += En(cx, cy, rx - 9.5, ry - 9.5, 'none', `stroke="#FFFFFF" stroke-width="1" opacity=".9"`);
  // маленькие розочки с листиками внизу
  const rose = (x, y, r) => Pn(`M${x - r * 2} ${y + r * 0.6} Q${x - r * 1.2} ${y - r * 0.6} ${x - r * 0.4} ${y + r * 0.2} Q${x - r * 1.2} ${y + r * 1.2} ${x - r * 2} ${y + r * 0.6} Z`, SAGE) +
    Pn(`M${x + r * 2} ${y + r * 0.6} Q${x + r * 1.2} ${y - r * 0.6} ${x + r * 0.4} ${y + r * 0.2} Q${x + r * 1.2} ${y + r * 1.2} ${x + r * 2} ${y + r * 0.6} Z`, SAGE) +
    Cn(x, y, r, POWDER, ln(0.5)) + st(`M${x - r * 0.45} ${y} Q${x} ${y - r * 0.6} ${x + r * 0.45} ${y} Q${x} ${y + r * 0.5} ${x - r * 0.2} ${y + r * 0.1}`, '#EBB3C4', 0.6);
  s += rose(cx, cy + ry - 7, 2.8) + rose(cx - 9, cy + ry - 8.8, 2.1) + rose(cx + 9, cy + ry - 8.8, 2.1);
  // жемчужинки по бокам медальона
  s += [[-1, 1], [1, 1]].map(([k]) => [0, 1, 2].map(i => Cn(f1(cx + k * (rx - 8.6)), f1(cy - 3 + i * 3.2), 0.9, PEARL, ln(0.4))).join('')).join('');
  // число — спокойная приглушённая роза
  const t = String(n), fs = t.length <= 2 ? 26 : t.length === 3 ? 21.5 : 17;
  s += `<text x="${cx}" y="${cy - 2 + fs * 0.36}" text-anchor="middle" font-family="ui-rounded,'SF Pro Rounded',-apple-system,system-ui,sans-serif" font-weight="700" font-size="${fs}" letter-spacing="0.3" fill="${ROSE}" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  // небольшой атласный бантик сверху
  const by = cy - ry - 1.5;
  s += Pn(`M48.6 ${by + 1} L44 ${by + 10} L46.4 ${by + 9} L47.4 ${by + 11.5} L50.4 ${by + 1.5} Z`, POWDER, ln(0.6)) +
       Pn(`M51.4 ${by + 1} L56 ${by + 10} L53.6 ${by + 9} L52.6 ${by + 11.5} L49.6 ${by + 1.5} Z`, POWDER, ln(0.6));
  s += Pn(`M50 ${by} C45 ${by - 6} 39 ${by - 3} 40.5 ${by + 1} C41.5 ${by + 4} 46 ${by + 3} 50 ${by + 0.6} Z`, POWDER, ln(0.7)) +
       Pn(`M50 ${by} C55 ${by - 6} 61 ${by - 3} 59.5 ${by + 1} C58.5 ${by + 4} 54 ${by + 3} 50 ${by + 0.6} Z`, POWDER, ln(0.7)) +
       En(50, by + 0.3, 2, 1.9, '#F2C3D2', ln(0.6)) +
       st(`M43.5 ${by - 1.5} Q45.5 ${by - 3.2} 47.5 ${by - 2.4}`, '#FFFFFF', 0.8);
  // пара тихих искорок
  s += [[14, 30, 2.2], [86, 34, 1.8], [16, 102, 1.6], [85, 98, 2]].map(([x, y, r], i) => star4(x, y, r, i % 2 ? '#F7E3C4' : '#FFFFFF', `stroke="#F1D2DC" stroke-width=".4" ${tw(i)}`)).join('');
  return s;
}

/* картина в списке вещей: бесплатная, на стену */
const CD_ITEM = { id: 'd_countdown', n: 'Кружевной отсчёт дней', c: 'decor', p: 0, st: 'pastel', pl: 'wall', w: 100, h: 130, cls: 'cd', r: 0,
  svg: () => laceCountdown(daysUntil(cdDate())) };
ITEMS.push(CD_ITEM); ITEM[CD_ITEM.id] = CD_ITEM;
