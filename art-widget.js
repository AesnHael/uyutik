'use strict';
/* =========================================================
   Виджет «Отсчёт дней» — розово-белое кружево.
   На iPhone виджеты на экран «Домой» умеют ставить только приложения из App Store,
   поэтому виджет — это скрипт для бесплатного приложения Scriptable.
   Уютик подставляет выбранную дату и копирует код; превью рисуется тут же в SVG
   по той же геометрии, что и в самом виджете.
   ========================================================= */
const WIDGET_DEFAULT_DATE = '2029-07-01';

/* сколько дней от сегодня до даты 'ГГГГ-ММ-ДД' (прошедшая дата — 0) */
function daysUntil(iso) {
  const [y, m, d] = String(iso || WIDGET_DEFAULT_DATE).split('-').map(Number);
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((new Date(y, m - 1, d) - t0) / 864e5));
}

/* общая геометрия кружева: точки для фона, фестонов, дырочек, строчки, цветочков и бантика */
function laceGeo(W, H, k = 100) {
  const u = Math.min(W, H) / k, g = { u, dots: [], sc: [], holes: [], stitch: [], flowers: [] };
  for (let y = 4 * u, row = 0; y < H; y += 9 * u, row++) for (let x = (row % 2 ? 8.5 : 4) * u; x < W; x += 9 * u) g.dots.push([x, y]);
  const m = 10 * u, r = 4.4 * u, x0 = m, y0 = m, x1 = W - m, y1 = H - m;
  Object.assign(g, { m, r, x0, y0, x1, y1 });
  const nx = Math.max(3, Math.round((x1 - x0) / (1.7 * r))), ny = Math.max(3, Math.round((y1 - y0) / (1.7 * r)));
  const off = 1.5 * u;
  for (let i = 0; i <= nx; i++) {
    const x = x0 + (x1 - x0) * i / nx, cx = i === 0 ? -off : i === nx ? off : 0;
    g.sc.push([x, y0], [x, y1]); g.holes.push([x + cx, y0 - off], [x + cx, y1 + off]);
  }
  for (let i = 1; i < ny; i++) {
    const y = y0 + (y1 - y0) * i / ny;
    g.sc.push([x0, y], [x1, y]); g.holes.push([x0 - off, y], [x1 + off, y]);
  }
  const s = 5 * u, sx0 = x0 + s, sy0 = y0 + s, sx1 = x1 - s, sy1 = y1 - s, st = 3.2 * u;
  const line = (ax, ay, bx, by) => { const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / st)); for (let i = 0; i < n; i++) g.stitch.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]); };
  line(sx0 + 4 * u, sy0, sx1 - 4 * u, sy0); line(sx1, sy0 + 4 * u, sx1, sy1 - 4 * u); line(sx1 - 4 * u, sy1, sx0 + 4 * u, sy1); line(sx0, sy1 - 4 * u, sx0, sy0 + 4 * u);
  g.flowers = [[sx0, sy0], [sx1, sy0], [sx0, sy1], [sx1, sy1]];
  g.bow = [W / 2, y0 + 0.5 * u];
  return g;
}

/* превью в приложении (SVG) */
function laceSVG(n, W = 170, H = 170) {
  const g = laceGeo(W, H, 72), u = g.u, C = (x, y, r, f, ex = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${f}"${ex}/>`;
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="lace-w"><rect width="${W}" height="${H}" fill="#FFD3E1"/>`;
  s += g.dots.map(([x, y]) => C(x, y, 1.3 * u, '#fff', ' opacity=".55"')).join('');
  s += g.sc.map(([x, y]) => C(x, y, g.r, '#fff')).join('');
  s += `<rect x="${g.x0}" y="${g.y0}" width="${g.x1 - g.x0}" height="${g.y1 - g.y0}" fill="#fff"/>`;
  s += g.holes.map(([x, y]) => C(x, y, 1.2 * u, '#F7A8C4')).join('');
  s += g.stitch.map(([x, y]) => C(x, y, 0.6 * u, '#F7A8C4')).join('');
  g.flowers.forEach(([x, y]) => {
    for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; s += C(x + Math.cos(a) * 1.9 * u, y + Math.sin(a) * 1.9 * u, 1.5 * u, '#F9B9CF'); }
    s += C(x, y, 1.1 * u, '#fff');
  });
  const [bx, by] = g.bow, b = u;
  s += `<g fill="#F48FB1" stroke="#E2709A" stroke-width="${0.6 * b}">
    <path d="M${bx - 1.5 * b} ${by + 1 * b} L${bx - 5 * b} ${by + 9 * b} L${bx - 2 * b} ${by + 8 * b} L${bx - 0.5 * b} ${by + 10 * b} L${bx + 0.4 * b} ${by + 1.5 * b} Z"/>
    <path d="M${bx + 1.5 * b} ${by + 1 * b} L${bx + 5 * b} ${by + 9 * b} L${bx + 2 * b} ${by + 8 * b} L${bx + 0.5 * b} ${by + 10 * b} L${bx - 0.4 * b} ${by + 1.5 * b} Z"/>
    <ellipse cx="${bx - 5.2 * b}" cy="${by}" rx="${5 * b}" ry="${3.6 * b}"/><ellipse cx="${bx + 5.2 * b}" cy="${by}" rx="${5 * b}" ry="${3.6 * b}"/>
    <circle cx="${bx}" cy="${by}" r="${2.3 * b}"/></g>`;
  const txt = String(n), fs = Math.min(0.31 * H, (g.x1 - g.x0 - 10 * u) / (0.62 * txt.length));
  const T = (dy, f) => `<text x="${W / 2}" y="${H / 2 + 3 * u + dy}" text-anchor="middle" dominant-baseline="central" font-family="ui-rounded,'SF Pro Rounded',-apple-system,system-ui,sans-serif" font-weight="900" font-size="${fs.toFixed(1)}" fill="${f}">${txt}</text>`;
  return s + T(3 * u / 1.7, '#FFB8CF') + T(0, '#EC5F92') + '</svg>';
}

/* код виджета для Scriptable. Внутри нет обратных кавычек и обратных слэшей —
   его можно спокойно хранить в строке и копировать. __DATE__ заменяется на выбранную дату. */
const WIDGET_SRC = `// Уютик — виджет «Отсчёт дней» 🎀
// Дата отсчёта. Можно поменять тут или написать дату в поле Parameter у виджета, например 01.07.2029
var TARGET = "__DATE__";

var BG = new Color("#FFD3E1"), HOLE = new Color("#F7A8C4"), PETAL = new Color("#F9B9CF");
var ROSE = new Color("#EC5F92"), BOW = new Color("#F48FB1"), BOWL = new Color("#E2709A"), WHITE = new Color("#FFFFFF");

function parseDate(s) {
  if (!s) return null;
  var p = String(s).replace(/[^0-9]+/g, " ").trim().split(" ");
  if (p.length < 3) return null;
  var y, m, d;
  if (p[0].length === 4) { y = +p[0]; m = +p[1]; d = +p[2]; } else { d = +p[0]; m = +p[1]; y = +p[2]; }
  if (y < 100) y += 2000;
  if (!(y > 1900 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
  return new Date(y, m - 1, d);
}
function daysLeft(t) {
  var t0 = new Date(); t0.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((t - t0) / 86400000));
}
function circ(c, x, y, r, col) { c.setFillColor(col); c.fillEllipse(new Rect(x - r, y - r, 2 * r, 2 * r)); }
function poly(c, pts, fill, line, lw) {
  var p = new Path(); p.move(new Point(pts[0][0], pts[0][1]));
  for (var i = 1; i < pts.length; i++) p.addLine(new Point(pts[i][0], pts[i][1]));
  p.closeSubpath();
  c.addPath(p); c.setFillColor(fill); c.fillPath();
  c.addPath(p); c.setStrokeColor(line); c.setLineWidth(lw); c.strokePath();
}
function oval(c, x, y, rx, ry, fill, line, lw) {
  var r = new Rect(x - rx, y - ry, 2 * rx, 2 * ry);
  c.setFillColor(fill); c.fillEllipse(r); c.setStrokeColor(line); c.setLineWidth(lw); c.strokeEllipse(r);
}

function lace(W, H, k) {
  var c = new DrawContext(); c.size = new Size(W, H); c.opaque = true; c.respectScreenScale = false;
  var u = Math.min(W, H) / k, i, j2, x, y;
  c.setFillColor(BG); c.fillRect(new Rect(0, 0, W, H));
  var dot = new Color("#FFFFFF", 0.55);
  for (y = 4 * u, j2 = 0; y < H; y += 9 * u, j2++) for (x = (j2 % 2 ? 8.5 : 4) * u; x < W; x += 9 * u) circ(c, x, y, 1.3 * u, dot);
  var m = 10 * u, r = 4.4 * u, x0 = m, y0 = m, x1 = W - m, y1 = H - m, k2;
  var nx = Math.max(3, Math.round((x1 - x0) / (1.7 * r))), ny = Math.max(3, Math.round((y1 - y0) / (1.7 * r))), off = 1.5 * u;
  var holes = [];
  for (i = 0; i <= nx; i++) {
    x = x0 + (x1 - x0) * i / nx; var cx = i === 0 ? -off : (i === nx ? off : 0);
    circ(c, x, y0, r, WHITE); circ(c, x, y1, r, WHITE);
    holes.push([x + cx, y0 - off], [x + cx, y1 + off]);
  }
  for (i = 1; i < ny; i++) {
    y = y0 + (y1 - y0) * i / ny;
    circ(c, x0, y, r, WHITE); circ(c, x1, y, r, WHITE);
    holes.push([x0 - off, y], [x1 + off, y]);
  }
  c.setFillColor(WHITE); c.fillRect(new Rect(x0, y0, x1 - x0, y1 - y0));
  for (i = 0; i < holes.length; i++) circ(c, holes[i][0], holes[i][1], 1.2 * u, HOLE);
  var s = 5 * u, sx0 = x0 + s, sy0 = y0 + s, sx1 = x1 - s, sy1 = y1 - s, st = 3.2 * u;
  function line(ax, ay, bx, by) {
    var L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)), n = Math.max(1, Math.round(L / st));
    for (var j = 0; j < n; j++) circ(c, ax + (bx - ax) * j / n, ay + (by - ay) * j / n, 0.6 * u, HOLE);
  }
  line(sx0 + 4 * u, sy0, sx1 - 4 * u, sy0); line(sx1, sy0 + 4 * u, sx1, sy1 - 4 * u);
  line(sx1 - 4 * u, sy1, sx0 + 4 * u, sy1); line(sx0, sy1 - 4 * u, sx0, sy0 + 4 * u);
  var fl = [[sx0, sy0], [sx1, sy0], [sx0, sy1], [sx1, sy1]];
  for (i = 0; i < 4; i++) {
    for (k2 = 0; k2 < 5; k2++) { var a = k2 * Math.PI * 2 / 5 - Math.PI / 2; circ(c, fl[i][0] + Math.cos(a) * 1.9 * u, fl[i][1] + Math.sin(a) * 1.9 * u, 1.5 * u, PETAL); }
    circ(c, fl[i][0], fl[i][1], 1.1 * u, WHITE);
  }
  var bx = W / 2, by = y0 + 0.5 * u, b = u, lw = 0.6 * u;
  poly(c, [[bx - 1.5 * b, by + b], [bx - 5 * b, by + 9 * b], [bx - 2 * b, by + 8 * b], [bx - 0.5 * b, by + 10 * b], [bx + 0.4 * b, by + 1.5 * b]], BOW, BOWL, lw);
  poly(c, [[bx + 1.5 * b, by + b], [bx + 5 * b, by + 9 * b], [bx + 2 * b, by + 8 * b], [bx + 0.5 * b, by + 10 * b], [bx - 0.4 * b, by + 1.5 * b]], BOW, BOWL, lw);
  oval(c, bx - 5.2 * b, by, 5 * b, 3.6 * b, BOW, BOWL, lw);
  oval(c, bx + 5.2 * b, by, 5 * b, 3.6 * b, BOW, BOWL, lw);
  oval(c, bx, by, 2.3 * b, 2.3 * b, BOW, BOWL, lw);
  return c.getImage();
}

var target = parseDate(args.widgetParameter) || parseDate(TARGET) || new Date(2029, 6, 1);
var n = daysLeft(target);
var fam = config.widgetFamily || "small";
var w = new ListWidget();

if (fam.indexOf("accessory") === 0) {
  if (fam === "accessoryCircular") w.addAccessoryWidgetBackground = true;
  var at = w.addText(fam === "accessoryInline" ? "♡ " + n : String(n));
  at.font = Font.heavyRoundedSystemFont(fam === "accessoryCircular" ? 22 : 30);
  at.minimumScaleFactor = 0.4; at.lineLimit = 1; at.centerAlignText();
} else {
  var wide = fam === "medium" || fam === "extraLarge";
  var tall = fam === "large";
  w.backgroundImage = wide ? lace(1080, 510, 72) : (tall ? lace(1080, 1134, 100) : lace(510, 510, 72));
  w.setPadding(14, wide ? 40 : 30, 0, wide ? 40 : 30);
  w.addSpacer();
  var row = w.addStack(); row.addSpacer();
  var t = row.addText(String(n));
  row.addSpacer();
  t.font = Font.heavyRoundedSystemFont(tall ? 110 : (wide ? 64 : 54));
  t.textColor = ROSE; t.minimumScaleFactor = 0.3; t.lineLimit = 1;
  t.shadowColor = new Color("#FFB8CF"); t.shadowRadius = 0; t.shadowOffset = new Point(0, 3);
  w.addSpacer();
}
var next = new Date(); next.setHours(24, 0, 30, 0);
w.refreshAfterDate = next;

if (config.runsInWidget) Script.setWidget(w);
else await w.presentSmall();
Script.complete();
`;
function widgetCode(iso) { return WIDGET_SRC.replace('__DATE__', iso || WIDGET_DEFAULT_DATE); }
