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
  const cx = 50, cy = 66, rx = 36, ry = 42, HOT = '#FF4F96', RASP = '#D62F73', PINK = '#FFB3CF', BLUSH = '#FFE3EE';
  let s = '';
  // атласные ленты, на которых висит картина
  s += ost(`M50 4 L${cx - 20} ${cy - ry + 4}`, HOT, 2.2) + ost(`M50 4 L${cx + 20} ${cy - ry + 4}`, HOT, 2.2);
  // 0) малиновая оборка, выглядывающая из-под кружева
  s += ring(cx, cy, rx + 12.5, ry + 12.5, 34, Math.PI / 34).map(([x, y]) => C(f1(x), f1(y), 4.2, RASP)).join('');
  // 1) внешний ярко-розовый воланчик
  s += ring(cx, cy, rx + 8, ry + 8, 26).map(([x, y]) => C(f1(x), f1(y), 7.2, HOT)).join('');
  s += ring(cx, cy, rx + 11, ry + 11, 26).map(([x, y]) => Cn(f1(x), f1(y), 1.3, '#FFD0E2')).join('');
  // 2) белое кружево с дырочками
  s += ring(cx, cy, rx + 3, ry + 3, 32, Math.PI / 32).map(([x, y]) => C(f1(x), f1(y), 5.4, '#FFFFFF')).join('');
  s += E(cx, cy, rx + 1, ry + 1, '#FFFFFF');
  s += ring(cx, cy, rx + 5.4, ry + 5.4, 32, Math.PI / 32).map(([x, y]) => Cn(f1(x), f1(y), 1.25, PINK)).join('');
  // 3) кружевные «цветочки-лепестки» по кругу
  s += ring(cx, cy, rx - 3.5, ry - 3.5, 22).map(([x, y, a]) =>
    En(f1(x), f1(y), 2.6, 1.3, PINK, `transform="rotate(${f1(a * 180 / Math.PI)} ${f1(x)} ${f1(y)})"`)).join('');
  s += ring(cx, cy, rx - 3.5, ry - 3.5, 22, Math.PI / 22).map(([x, y]) => Cn(f1(x), f1(y), 0.8, RASP)).join('');
  // 4) жемчужная нитка
  s += ring(cx, cy, rx - 8, ry - 8, 30).map(([x, y]) => C(f1(x), f1(y), 1.5, '#FFF8F2', 'style="stroke-width:.7"')).join('');
  // 5) центр — розовый медальон с сердечками
  s += E(cx, cy, rx - 11, ry - 11, BLUSH, 'style="stroke-width:1.1"');
  s += [[cx - 15, cy - 20], [cx + 15, cy - 20], [cx - 17, cy + 18], [cx + 17, cy + 18], [cx, cy + 26]].map(([x, y]) => heart(x, y, 2.2, '#FFC6DB', 'n')).join('');
  // число — жирное, ярко-розовое, с белой обводкой и малиновой тенью
  const t = String(n), fs = t.length <= 2 ? 30 : t.length === 3 ? 25 : 19.5;
  const txt = (dy, f, ex) => `<text x="${cx}" y="${cy + fs * 0.36 + dy}" text-anchor="middle" font-family="ui-rounded,'SF Pro Rounded',-apple-system,system-ui,sans-serif" font-weight="900" font-size="${fs}" letter-spacing="-0.5" fill="${f}" ${ex}>${t}</text>`;
  s += txt(2, RASP, `stroke="${RASP}" stroke-width="5" stroke-linejoin="round"`) + txt(0, HOT, 'stroke="#FFFFFF" stroke-width="4.2" stroke-linejoin="round" paint-order="stroke"');
  // большой бант сверху с хвостиками
  s += P(`M47 ${cy - ry - 4} L38 ${cy - ry + 14} L42 ${cy - ry + 12} L44 ${cy - ry + 17} L50 ${cy - ry - 2} Z`, HOT) +
       P(`M53 ${cy - ry - 4} L62 ${cy - ry + 14} L58 ${cy - ry + 12} L56 ${cy - ry + 17} L50 ${cy - ry - 2} Z`, HOT);
  s += bow(50, cy - ry - 6, HOT, 1.05);
  s += Pn(`M44 ${cy - ry - 12} Q40 ${cy - ry - 12} 37 ${cy - ry - 8}`, 'none', 'stroke="#FFC2DA" stroke-width="1.6" stroke-linecap="round"');
  // сердечко-подвеска на жемчужной ниточке
  s += [0, 1, 2].map(i => C(50, f1(cy + ry + 10 + i * 2.6), 1.3, '#FFF8F2', 'style="stroke-width:.6"')).join('');
  s += heart(50, cy + ry + 17, 4.6, HOT) + star4(48.3, cy + ry + 15.2, 1.3, '#fff');
  // блёстки
  s += [[10, 26, 3.4], [90, 30, 3], [8, 104, 2.6], [92, 100, 3.2], [24, 10, 2.2], [78, 12, 2.4]].map(([x, y, r], i) => star4(x, y, r, i % 2 ? '#FFE08A' : '#fff', `stroke="${PINK}" stroke-width=".6" ${tw(i)}`)).join('');
  return s;
}

/* картина в списке вещей: бесплатная, на стену */
const CD_ITEM = { id: 'd_countdown', n: 'Кружевной отсчёт дней', c: 'decor', p: 0, st: 'pastel', pl: 'wall', w: 100, h: 130, cls: 'cd', r: 0,
  svg: () => laceCountdown(daysUntil(cdDate())) };
ITEMS.push(CD_ITEM); ITEM[CD_ITEM.id] = CD_ITEM;
