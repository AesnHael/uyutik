'use strict';
/* =========================================================
   Уютик — логика приложения
   ========================================================= */
const KEY = 'uyutik_save_v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dstr(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return dstr(new Date(y, m - 1, d + n)); };
const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;

/* ---------- иконки ---------- */
const COIN = `<svg viewBox="0 0 32 32"><circle cx="16" cy="17.2" r="13" fill="#E39A1A"/><circle cx="16" cy="15" r="13" fill="#FFCB45"/><circle cx="16" cy="15" r="9.6" fill="#FFDD78"/><path d="M16 9.4l1.75 3.55 3.9.57-2.83 2.75.67 3.9L16 18.33l-3.49 1.84.67-3.9-2.83-2.75 3.9-.57z" fill="#F2A72C"/><path d="M8.2 10.2Q11 5.4 17 4.8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".75"/></svg>`;
const FLAME = on => `<svg viewBox="0 0 32 32"><path d="M16 3c1 5 7.5 7.5 7.5 15.2a7.5 7.5 0 0 1-15 0c0-4.2 2.1-6.4 3.7-8.4.3 2.6 1.5 3.8 2.7 4.2C14.3 9.6 15.6 6.1 16 3z" fill="${on ? '#FF8A5B' : '#E3D5DD'}"/><path d="M16 14.2c.6 3 4.2 4.1 4.2 8.2a4.2 4.2 0 0 1-8.4 0c0-2.3 1.3-3.4 2.3-4.4.3 1.2.9 1.9 1.5 2.1.1-2.4.2-4.1.4-5.9z" fill="${on ? '#FFD35A' : '#F2E9EE'}"/></svg>`;
const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
const SPARK = c => `<svg viewBox="0 0 20 20"><path d="M10 0Q10 10 20 10Q10 10 10 20Q10 10 0 10Q10 10 10 0Z" fill="${c}"/></svg>`;

/* ---------- состояние ---------- */
const MILESTONES = { 3: 15, 7: 50, 14: 100, 21: 150, 30: 300, 50: 400, 75: 500, 100: 1000 };
function defaultState() {
  return {
    v: 1, name: 'Лина', coins: 50, xp: 0, best: 0, welcomed: false,
    tasks: [
      { id: uid(), title: 'Выпить стакан воды 💧', pts: 5, daily: true, d: null },
      { id: uid(), title: 'Зарядка или прогулка', pts: 15, daily: true, d: null },
      { id: uid(), title: 'Позаниматься учёбой 1 час', pts: 30, daily: false, d: null }
    ],
    days: {}, bonus: {}, owned: {},
    worn: { hair: 'hair_long', top: 'top_tee', bottom: 'bot_shorts', shoes: 'sh_sneakers', dress: null, head: null, face: null, neck: null, bag: null },
    rooms: { home: newRoom('home') }, cur: 'home',
    set: { sound: true }
  };
}
/* новая комната: обои, пол и стартовые вещи из её описания */
function newRoom(rid, owned) {
  const t = ROOM_OF[rid], taken = owned ? id => Object.values(owned.rooms || {}).some(r => r.items.some(p => p.id === id)) : () => false;
  return { wall: t.wall, floor: t.floor, items: t.start.filter(([id]) => !taken(id)).map(([id, x, y]) => ({ u: uid(), id, x, y, f: 0 })), hero: { x: rid === 'home' ? 140 : 190, y: 452 } };
}
function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
  const d = defaultState();
  if (!s || typeof s !== 'object') s = d;
  if (s.room && !s.rooms) { s.rooms = { home: s.room }; s.cur = 'home'; } // раньше комната была одна — она становится спальней
  delete s.room;
  for (const k in d) if (s[k] === undefined) s[k] = d[k];
  s.worn = Object.assign({}, d.worn, s.worn);
  s.set = Object.assign({}, d.set, s.set);
  if (!s.rooms || typeof s.rooms !== 'object') s.rooms = {};
  if (!s.rooms.home) s.rooms.home = d.rooms.home;
  for (const k of Object.keys(s.rooms)) {
    if (!ROOM_OF[k]) { delete s.rooms[k]; continue; }
    const base = { wall: ROOM_OF[k].wall, floor: ROOM_OF[k].floor, items: [], hero: { x: 190, y: 452 } };
    const r = s.rooms[k] = Object.assign(base, s.rooms[k]);
    r.items = (r.items || []).filter(p => ITEM[p.id]);
    if (!ITEM[r.wall]) r.wall = base.wall; if (!ITEM[r.floor]) r.floor = base.floor;
    s.owned['room_' + k] = true; s.owned[r.wall] = true; s.owned[r.floor] = true;
  }
  if (!s.rooms[s.cur]) s.cur = 'home';
  if (!s.set.cdPlaced) { // кружевной отсчёт дней один раз вешаем в спальню Лины
    s.set.cdPlaced = 1;
    if (!Object.values(s.rooms).some(r => r.items.some(p => p.id === 'd_countdown'))) s.rooms.home.items.push({ u: uid(), id: 'd_countdown', x: 272, y: 206, f: 0 });
  }
  ITEMS.forEach(it => { if (it.p === 0) s.owned[it.id] = true; });
  if (s.name === 'Мила') s.name = 'Лина'; // героиню переименовали — прогресс остаётся
  return s;
}
let S = load();
const RM = () => S.rooms[S.cur];
const placedIn = id => Object.keys(S.rooms).find(k => S.rooms[k].items.some(p => p.id === id)) || null;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('Не получилось сохранить 😿 Освободи немного памяти'); }
}

/* ---------- звуки (синтезируются, без файлов) ---------- */
const Snd = {
  ctx: null,
  ac() {
    if (!S.set.sound) return null;
    try {
      if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; this.ctx = new AC(); }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { return null; }
    return this.ctx;
  },
  note(f, t, d, type = 'sine', v = 0.12) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.05);
  },
  play(fn) { const c = this.ac(); if (c) fn(c.currentTime + 0.01); },
  tap() { this.play(t => this.note(900, t, 0.05, 'sine', 0.04)); },
  pop() { this.play(t => { this.note(520, t, 0.08, 'sine', 0.08); this.note(780, t + 0.05, 0.1, 'sine', 0.06); }); },
  coin() { this.play(t => { this.note(1318, t, 0.07, 'square', 0.025); this.note(1976, t + 0.055, 0.2, 'sine', 0.07); }); },
  done() { this.play(t => [784, 988, 1175, 1568].forEach((f, i) => this.note(f, t + i * 0.07, 0.3, 'triangle', 0.09))); },
  buy() { this.play(t => { [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => this.note(f, t + i * 0.06, 0.35, 'triangle', 0.08)); [2093, 2637, 3136].forEach((f, i) => this.note(f, t + 0.4 + i * 0.08, 0.25, 'sine', 0.03)); }); },
  err() { this.play(t => { this.note(260, t, 0.16, 'triangle', 0.1); this.note(196, t + 0.12, 0.22, 'triangle', 0.09); }); },
  fanfare() { this.play(t => [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => this.note(f, t + i * 0.09, 0.32, 'triangle', 0.08))); }
};
const unlockAudio = () => { Snd.ac(); document.removeEventListener('touchstart', unlockAudio); };
document.addEventListener('touchstart', unlockAudio, { passive: true });

/* ---------- шапка ---------- */
function lvlInfo(xp) { let l = 1; while (25 * (l + 1) * l <= xp) l++; const a = 25 * l * (l - 1), b = 25 * (l + 1) * l; return { l, frac: (xp - a) / (b - a), left: b - xp }; }
function streak() { let d = today(), n = 0; if (!(S.days[d] && S.days[d].n > 0)) d = addDays(d, -1); while (S.days[d] && S.days[d].n > 0) { n++; d = addDays(d, -1); } return n; }
let shownCoins = null, numAnim = null;
function setCoins(anim) {
  const el = $('#coinNum'), to = S.coins;
  if (!anim || shownCoins === null) { shownCoins = to; el.textContent = to; return; }
  const from = shownCoins, t0 = performance.now(), dur = 650; shownCoins = to;
  cancelAnimationFrame(numAnim);
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e); if (k < 1) numAnim = requestAnimationFrame(step); };
  numAnim = requestAnimationFrame(step);
}
function updMeta() {
  const L = lvlInfo(S.xp);
  $('#lvlNum').textContent = L.l;
  $('#lvlArc').setAttribute('stroke-dasharray', `${(L.frac * 94.25).toFixed(1)} 100`);
  const s = streak();
  $('#streakNum').textContent = s;
  $('#flameIc').innerHTML = FLAME(s > 0);
  const left = visibleTasks().filter(t => !isDone(t)).length, dot = $('#taskDot');
  dot.style.display = left ? 'grid' : 'none'; dot.textContent = left;
}
function bumpPill() { const p = $('#coinPill'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }

/* ---------- навигация ---------- */
let tab = 'room';
function go(name) {
  if (name !== 'room' && editMode) setEdit(false);
  tab = name;
  $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'scr-' + name));
  $('#fab').classList.toggle('hide', name !== 'tasks');
  if (name === 'room') nextAuto = Math.min(nextAuto, Date.now() + 2500);
  renderTab();
}
function renderTab() {
  if (tab === 'room') { renderRoomTabs(); sizeStage(); renderRoom(); renderRoomBar(); }
  else if (tab === 'tasks') renderTasks();
  else if (tab === 'shop') renderShop();
  else if (tab === 'wardrobe') renderWardrobe();
}
$('#tabbar').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b && b.dataset.tab !== tab) { Snd.tap(); go(b.dataset.tab); } });

/* =========================================================
   КОМНАТА
   ========================================================= */
const stage = $('#stage'), itemsEl = $('#items');
let editMode = false, sel = null, drag = null, sayTimer = null;
const HERO_W = 96, HERO_H = HERO_W * 316 / 200;
function sizeStage() {
  const w = $('#roomWrap').clientWidth, h = $('#roomWrap').clientHeight;
  if (!w || !h) return;
  const sw = Math.floor(Math.min(w, h * 0.75));
  stage.style.width = sw + 'px'; stage.style.height = Math.floor(sw / 0.75) + 'px';
  stage.style.setProperty('--u', (sw / 360) + 'px');
  applySurfaces();
}
function applySurfaces() {
  const u = stage.clientWidth / 360 || 1, w = ITEM[RM().wall], f = ITEM[RM().floor];
  const wall = $('#wall'), fl = $('#floorIn');
  wall.style.backgroundImage = tileURL(w); wall.style.backgroundSize = `${w.tw * u}px ${w.th * u}px`;
  fl.style.backgroundImage = tileURL(f); fl.style.backgroundSize = `${f.tw * u * 1.1}px ${f.th * u * 1.1}px`;
}
const zOf = (pl, y) => pl === 'rug' ? 1 : pl === 'wall' ? 2 : 10 + Math.round(y);
/* слой предмета: базовый по месту + сдвиг z (кнопки «вперёд/назад» в «Обустроить») */
const zP = p => Math.max(0, (p === RM().hero ? zOf('floor', p.y) : zOf(ITEM[p.id].pl, p.y)) + (p.z || 0));
function sparkOv(r) {
  const c = r > 1 ? '#FFD35A' : '#FFFFFF';
  return `<div class="spark-ov">${[[8, 12], [86, 30], [20, 78], [74, 86]].map(([x, y], i) => `<div style="position:absolute;left:${x}%;top:${y}%" class="tw2">${SPARK(c).replace('<svg', `<svg class="tw" style="width:12px;height:12px;animation-delay:${i * 0.45}s"`)}</div>`).join('')}</div>`;
}
function renderRoom() {
  stage.classList.toggle('night', skyPhase() === 'night');
  stage.classList.toggle('out', !!ROOM_OF[S.cur].out);
  stage.classList.toggle('edit', editMode);
  let html = '';
  for (const p of RM().items) {
    const it = ITEM[p.id];
    html += `<div class="it ${it.cls || ''} ${sel === p.u ? 'sel' : ''}" data-u="${p.u}" style="left:${p.x / 3.6}%;top:${p.y / 4.8}%;width:${it.w / 3.6}%;z-index:${zP(p)}"><div style="${p.f ? 'transform:scaleX(-1)' : ''}">${roomItemSVG(it)}</div>${it.r ? sparkOv(it.r) : ''}</div>`;
  }
  const h = RM().hero;
  html += `<div class="it hero-it ${sel === 'hero' ? 'sel' : ''}" data-u="hero" style="left:${h.x / 3.6}%;top:${h.y / 4.8}%;width:${HERO_W / 3.6}%;z-index:${zP(h)}">${heroSVG(S.worn)}</div>`;
  if (editMode && sel) html += toolsHTML();
  const w = editMode ? null : ensureWish();
  if (w) {
    const left = w.p - S.coins, x = clamp(h.x + 46, 36, 324), y = Math.max(h.y - HERO_H + 4, 78);
    html += `<button class="wish ${left <= 0 ? 'ready' : ''}" style="left:${x / 3.6}%;top:${y / 4.8}%" aria-label="Мечта: ${esc(w.n)}"><div class="wt st-${w.st}">${itemThumb(w)}</div><span>${left > 0 ? 'ещё ' + left : 'хватает!'}</span></button>`;
  }
  itemsEl.innerHTML = html;
}
function selPos() {
  if (sel === 'hero') return { x: RM().hero.x, y: RM().hero.y, h: HERO_H };
  const p = RM().items.find(i => i.u === sel); if (!p) return null;
  return { x: p.x, y: p.y, h: ITEM[p.id].h };
}
function toolsHTML() {
  const sp = selPos(); if (!sp) return '';
  const top = Math.max(sp.y - sp.h, 26);
  return `<div class="it-tools" id="itTools" style="left:${clamp(sp.x, 50, 310) / 3.6}%;top:${top / 4.8}%">` +
    `<button data-act="up" aria-label="Вперёд"><svg viewBox="0 0 24 24" fill="none" stroke="#F06E9C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="11" height="10" rx="2" opacity=".45"/><rect x="8" y="6" width="11" height="10" rx="2" fill="#FFE3EE"/><path d="M13.5 13.5v-4M11.5 11.2l2-2 2 2"/></svg></button><button data-act="down" aria-label="Назад"><svg viewBox="0 0 24 24" fill="none" stroke="#F06E9C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="11" height="10" rx="2" opacity=".45"/><rect x="3" y="11" width="11" height="10" rx="2" fill="#FFE3EE"/><path d="M8.5 13.5v3M6.8 14.8l1.7 1.7 1.7-1.7"/></svg></button>` + (sel !== 'hero' ? `<button data-act="flip" aria-label="Отразить"><svg viewBox="0 0 24 24" fill="none" stroke="#F06E9C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M8 7 3 12l5 5V7ZM16 7l5 5-5 5V7Z"/></svg></button>` +
      `<button data-act="store" aria-label="Убрать"><svg viewBox="0 0 24 24" fill="none" stroke="#F06E9C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z"/><path d="M3 4h18v4H3zM10 12h4"/></svg></button>` : '<button data-act="none" aria-label="Это я">💖</button>') + `</div>`;
}
function placeTools() { const t = $('#itTools'), sp = selPos(); if (!t || !sp) return; t.style.left = clamp(sp.x, 50, 310) / 3.6 + '%'; t.style.top = Math.max(sp.y - sp.h, 26) / 4.8 + '%'; }
function setEdit(on) { editMode = on; sel = null; drag = null; renderRoom(); renderRoomBar(); }
function greetText() {
  const h = new Date().getHours(), g = h < 5 ? 'Доброй ночи' : h < 12 ? 'Доброе утро' : h < 18 ? 'Добрый день' : 'Добрый вечер';
  const d = S.days[today()] || { n: 0, p: 0 }, left = visibleTasks().filter(t => !isDone(t)).length;
  if (d.n === 0) return `${g}! ☀️ Сегодня ещё нет выполненных дел — начнём с маленького?`;
  if (left === 0) return `Все дела на сегодня сделаны! 🎉 Заработано <b>+${d.p}</b>. Я тобой горжусь!`;
  return `${g}! Сделано дел: <b>${d.n}</b>, заработано <b>+${d.p}</b>. Осталось: <b>${left}</b> 💪`;
}
function renderRoomBar() {
  const bar = $('#roomBar');
  if (!editMode) {
    bar.innerHTML = `<div class="greet"><div><b>${esc(S.name)}:</b> ${greetText()}</div></div>
      <div class="room-btns"><button class="btn soft" id="editBtn">✏️ Обустроить</button><button class="btn soft" id="wallBtn">🎨 Обои и пол</button></div>`;
    $('#editBtn').onclick = () => { Snd.tap(); setEdit(true); toast('Перетаскивай вещи пальцем ✨'); };
    $('#wallBtn').onclick = () => { Snd.tap(); openSurfaces(); };
  } else {
    const fits = it => (it.rm || 'home') === (ROOM_OF[S.cur].out ? 'out' : S.cur) || it.c === 'pet' ? 0 : 1;
    const inv = ITEMS.filter(it => (it.c === 'furniture' || it.c === 'decor' || it.c === 'pet') && S.owned[it.id] && !placedIn(it.id)).sort((a, b) => fits(a) - fits(b));
    bar.innerHTML = `<div class="tray" id="tray">${inv.length ? inv.map(it => `<button data-id="${it.id}" aria-label="${esc(it.n)}">${roomItemSVG(it)}</button>`).join('') : '<div class="empty">Все вещи уже расставлены. Новые ждут в магазине 🛍️</div>'}</div>
      <div class="room-btns"><button class="btn soft" id="wallBtn">🎨 Обои и пол</button><button class="btn pri" id="doneBtn">Готово</button></div>`;
    $('#doneBtn').onclick = () => { Snd.pop(); setEdit(false); };
    $('#wallBtn').onclick = () => { Snd.tap(); openSurfaces(); };
    $('#tray').onclick = e => { const b = e.target.closest('button[data-id]'); if (b) { placeItem(b.dataset.id); renderRoomBar(); } };
  }
}
/* ---------- переключатель комнат ---------- */
function renderRoomTabs() {
  const own = ROOMS.filter(r => S.rooms[r.rid]);
  $('#roomTabs').innerHTML = own.map(r => `<button class="chip ${r.rid === S.cur ? 'on' : ''}" data-r="${r.rid}">${r.ic} ${esc(r.n)}</button>`).join('') +
    `<button class="chip add" data-r="+">＋ ${own.length < ROOMS.length ? 'Ещё комнаты' : 'Магазин'}</button>`;
  const on = $('#roomTabs .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function goRoom(rid) {
  if (!S.rooms[rid]) return;
  S.cur = rid; sel = null; drag = null; save();
  if (tab !== 'room') { go('room'); return; }
  renderRoomTabs(); applySurfaces(); renderRoom(); renderRoomBar();
  stage.animate([{ opacity: 0.25, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
}
$('#roomTabs').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return; Snd.tap();
  if (b.dataset.r === '+') { shopTab = 'room'; shopStyle = 'all'; shopRm = 'all'; go('shop'); $('#scr-shop').scrollTop = 0; return; }
  if (b.dataset.r !== S.cur) goRoom(b.dataset.r);
});
function placeItem(id) {
  const it = ITEM[id];
  const pos = it.pl === 'wall' ? { x: 180, y: 150 } : it.pl === 'rug' ? { x: 180, y: 446 } : { x: 190, y: 420 };
  const p = { u: uid(), id, x: pos.x + Math.round(Math.random() * 30 - 15), y: pos.y, f: 0 };
  RM().items.push(p); sel = p.u; save(); Snd.pop(); renderRoom();
}
function yRange(pl) { return pl === 'wall' ? [28, 288] : pl === 'rug' ? [300, 478] : [262, 478]; }
stage.addEventListener('pointerdown', e => {
  if (!editMode) return;
  const tool = e.target.closest('#itTools button');
  if (tool) {
    e.preventDefault();
    const act = tool.dataset.act, i = RM().items.findIndex(p => p.u === sel);
    if (act === 'up' || act === 'down') {
      const obj = sel === 'hero' ? RM().hero : RM().items[i];
      if (obj) {
        const all = RM().items.concat([RM().hero]).filter(o => o !== obj), zc = zP(obj);
        const others = all.map(zP).filter(z => act === 'up' ? z >= zc : z <= zc);
        if (!others.length) toast(act === 'up' ? 'Уже впереди всех ✨' : 'Уже позади всех');
        else {
          const tz = act === 'up' ? Math.min(...others) + 1 : Math.max(0, Math.max(...others) - 1);
          obj.z = (obj.z || 0) + (tz - zc); Snd.tap();
          if (act === 'down' && tz === zc) toast('Дальше назад некуда');
        }
      }
    }
    if (act === 'flip' && i >= 0) { RM().items[i].f = RM().items[i].f ? 0 : 1; Snd.tap(); }
    if (act === 'store' && i >= 0) { RM().items.splice(i, 1); sel = null; Snd.pop(); renderRoomBar(); }
    save(); renderRoom(); return;
  }
  const el = e.target.closest('.it');
  if (!el) { if (sel) { sel = null; renderRoom(); } return; }
  const u = el.dataset.u;
  const obj = u === 'hero' ? RM().hero : RM().items.find(p => p.u === u);
  if (!obj) return;
  if (sel !== u) { sel = u; renderRoom(); }
  drag = { u, obj, el: itemsEl.querySelector(`[data-u="${u}"]`), sx: e.clientX, sy: e.clientY, ox: obj.x, oy: obj.y, pl: u === 'hero' ? 'floor' : ITEM[obj.id].pl, moved: false };
  try { stage.setPointerCapture(e.pointerId); } catch (_) { }
  e.preventDefault();
});
stage.addEventListener('pointermove', e => {
  if (!drag) return;
  const k = 360 / stage.clientWidth, dx = (e.clientX - drag.sx) * k, dy = (e.clientY - drag.sy) * k;
  if (!drag.moved && Math.hypot(dx, dy) < 3) return;
  drag.moved = true;
  const [y0, y1] = yRange(drag.pl);
  drag.obj.x = Math.round(clamp(drag.ox + dx, 8, 352)); drag.obj.y = Math.round(clamp(drag.oy + dy, y0, y1));
  drag.el.style.left = drag.obj.x / 3.6 + '%'; drag.el.style.top = drag.obj.y / 4.8 + '%'; drag.el.style.zIndex = zP(drag.obj);
  placeTools();
});
const endDrag = () => { if (drag) { if (drag.moved) save(); drag = null; } };
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

const PHRASES = ['Ты молодец! 💖', 'Маленькие шаги — большие перемены ✨', 'Я в тебя верю!', 'Давай сделаем ещё одно дело? 🌸', 'Не забудь попить водички 💧', 'Горжусь тобой!', 'Обнимашки! 🤗',
  'Ты справишься с чем угодно 💪', 'Отдых — тоже важное дело ☁️', 'Посмотри, как у нас уютно!', 'Каждое дело приближает нас к мечте 🌟', 'Сегодня отличный день, чтобы стать лучше',
  'Ты сияешь! ✨', 'Глубокий вдох… и вперёд! 🌷', 'Главное — не идеально, а регулярно', 'Улыбнись, тебе идёт 😊'];

/* ---------- мечты героини: она просит конкретные вещи ---------- */
const rnd = a => a[Math.floor(Math.random() * a.length)];
const nm = it => it.n.includes('«') ? it.n : `«${it.n}»`;
function pickWish(exclude) {
  const pool = ITEMS.filter(it => it.p > 0 && !S.owned[it.id] && it.id !== exclude);
  if (!pool.length) return null;
  let cand = pool.filter(it => it.p > S.coins * 0.6 && it.p <= S.coins + 250);
  if (cand.length < 3) cand = pool.slice().sort((a, b) => a.p - b.p).slice(0, 8);
  return rnd(cand).id;
}
function ensureWish() { if (!S.wish || !ITEM[S.wish] || S.owned[S.wish]) { S.wish = pickWish(); save(); } return S.wish ? ITEM[S.wish] : null; }
function wantLine(it) {
  const n = nm(it);
  if (it.c === 'clothes') return rnd([`Хочу вот это: ${n}! 😍`, `${n} — моя мечта 💭`, `Мне так нравится ${n}… 💕`, `Посмотри: ${n}! Хочу-хочу! 🥺`, `${n}… Вот бы примерить! 👗`]);
  if (it.c === 'room') return rnd([`Давай купим комнату ${n}? Там будет так уютно! 🏡`, `Я мечтаю о новой комнате: ${n} ✨`, `Представь, у нас появится ${n}! 🥺`]);
  if (it.c === 'pet') return rnd([`${n} — хочу такого друга! 🐾`, `Можно нам ${n}? Я буду заботиться! 🥺`, `${n} — ну какая прелесть! 💕`]);
  if (it.c === 'wall' || it.c === 'floor') return rnd([`${n} — вот бы у нас было так! 🎨`, `Давай сделаем ремонт? ${n} — такая красота! 🎨`]);
  return rnd([`${n} так украсит нашу комнату! 🏡`, `Представь, у нас дома — ${n}! ✨`, `Хочу, чтобы у нас было это: ${n} 💭`]);
}
function wishLine(it) {
  const left = it.p - S.coins;
  return wantLine(it) + (left <= 0 ? ' Монеток уже хватает — купим? 🛍️' : ` Ещё ${left} ${plural(left, 'монетка', 'монетки', 'монеток')} — и наше! 💪`);
}
function heroPhrase(auto) {
  const w = ensureWish(), r = Math.random(), s = streak();
  if (w && r < 0.5) return wishLine(w);
  if (r < 0.8) {
    const o = ITEMS.filter(it => it.p > 0 && !S.owned[it.id] && it.id !== S.wish);
    if (o.length) { const it = rnd(o); return rnd([`В магазине есть ${nm(it)} — такая прелесть! 😍`, `Ой, я видела в магазине: ${nm(it)}… ✨`, `А ещё мне нравится ${nm(it)}! Только тсс 🤫`, `Знаешь, что было бы классно? ${nm(it)}! 💖`, wantLine(it)]); }
  }
  if (s >= 2 && r < 0.88) return `Серия ${s} ${plural(s, 'день', 'дня', 'дней')} подряд — так держать! 🔥`;
  return rnd(PHRASES);
}
function say(text) {
  $$('.say', stage).forEach(x => x.remove());
  const b = document.createElement('div'); b.className = 'say'; b.textContent = text;
  b.style.left = clamp(RM().hero.x, 80, 280) / 3.6 + '%'; b.style.top = (RM().hero.y - HERO_H - 4) / 4.8 + '%';
  stage.appendChild(b); stage.classList.add('talking');
  clearTimeout(sayTimer); sayTimer = setTimeout(() => { b.remove(); stage.classList.remove('talking'); }, Math.max(2800, text.length * 65));
}
let nextAuto = Date.now() + 3000;
setInterval(() => { // иногда Лина заговаривает сама
  if (tab !== 'room' || editMode || document.hidden || sheet.classList.contains('show') || stage.classList.contains('talking')) return;
  if (Date.now() < nextAuto) return;
  nextAuto = Date.now() + 22000 + Math.random() * 20000;
  say(heroPhrase(true));
}, 1500);
stage.addEventListener('click', e => {
  if (editMode) return;
  if (e.target.closest('.wish')) { Snd.tap(); openItem(S.wish); return; }
  if (e.target.closest('.it.cd')) { Snd.tap(); openCountdown(); return; }
  const h = e.target.closest('.hero-it'); if (!h) return;
  const svg = h.querySelector('.hero'); svg.classList.remove('jump'); void svg.getBoundingClientRect(); svg.classList.add('jump');
  say(heroPhrase(false)); Snd.pop(); nextAuto = Date.now() + 25000;
  const r = h.getBoundingClientRect(); hearts(r.left + r.width / 2, r.top + r.height * 0.3);
});
function openCountdown() {
  const big = () => `<svg viewBox="-4 0 108 132" xmlns="http://www.w3.org/2000/svg">${laceCountdown(daysUntil(cdDate()))}</svg>`;
  openSheet(`<h3 class="center">Отсчёт дней 🎀</h3><div class="cd-big" id="cdBig">${big()}</div>
    <p class="note center" style="margin-top:4px">Столько дней осталось до даты:</p>
    <input class="inp" id="cdDate" type="date" value="${esc(cdDate())}">
    <p class="note">Число каждый день уменьшается само. Картину можно передвинуть или повесить в другую комнату через «✏️ Обустроить».</p>
    <div class="acts"><button class="btn pri wide" id="cdOk">Готово 💕</button></div>`, body => {
    const inp = $('#cdDate', body);
    inp.onchange = () => { if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(inp.value)) return; S.set.wdate = inp.value; save(); $('#cdBig', body).innerHTML = big(); renderRoom(); };
    $('#cdOk', body).onclick = () => { closeSheet(); Snd.pop(); };
  });
}
function openSurfaces() {
  const own = c => ITEMS.filter(it => it.c === c && S.owned[it.id]);
  const row = (c, cur) => `<div class="swrow">${own(c).map(it => `<button class="swb ${cur === it.id ? 'on' : ''}" data-id="${it.id}" aria-label="${esc(it.n)}"><div class="swatch" style="background-image:${tileURL(it)};background-size:${bgSize(it, 0.8)}"></div></button>`).join('')}</div>`;
  openSheet(`<h3>Обои и пол</h3><label class="lb">Обои</label>${row('wall', RM().wall)}<label class="lb">Пол</label>${row('floor', RM().floor)}
    <p class="note">Больше обоев и полов — в магазине, во вкладке «Обои и пол».</p><div class="acts"><button class="btn lav wide" id="toShopS">🛍️ В магазин</button></div>`, body => {
    body.onclick = e => {
      const b = e.target.closest('.swb');
      if (b) { const it = ITEM[b.dataset.id]; RM()[it.c] = it.id; save(); applySurfaces(); Snd.tap(); $$('.swb', body).forEach(x => { if (ITEM[x.dataset.id].c === it.c) x.classList.toggle('on', x === b); }); }
      if (e.target.id === 'toShopS') { closeSheet(); shopTab = 'surface'; shopStyle = 'all'; go('shop'); }
    };
  });
}

/* =========================================================
   ЗАДАНИЯ
   ========================================================= */
const isDone = t => t.d === today();
function visibleTasks() { const t = today(); return S.tasks.filter(x => x.daily || !x.d || x.d === t); }
function plural(n, a, b, c) { const m = n % 10, h = n % 100; return (m === 1 && h !== 11) ? a : (m >= 2 && m <= 4 && (h < 12 || h > 14)) ? b : c; }
function renderTasks() {
  const s = streak(), t = today(), d = S.days[t] || { n: 0, p: 0 };
  const names = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], now = new Date(), wd = (now.getDay() + 6) % 7;
  let week = '';
  for (let i = 0; i < 7; i++) { const ds = addDays(t, i - wd), done = S.days[ds] && S.days[ds].n > 0; week += `<div class="wd ${done ? 'done' : ''} ${ds === t ? 'today' : ''}"><i>${done ? '✓' : ds < t ? '·' : ''}</i>${names[i]}</div>`; }
  const hint = (d.n === 0 && s > 0) ? 'Сделай дело сегодня, чтобы не потерять серию!' : s === 0 ? 'Выполни любое дело, чтобы зажечь огонёк' : `Рекорд: ${Math.max(S.best, s)}`;
  $('#streakCard').innerHTML = `<div class="sc-top"><div class="sc-flame">${FLAME(s > 0)}</div><div><div class="sc-num">${s}</div><div class="sc-lbl">${plural(s, 'день', 'дня', 'дней')} подряд · ${hint}</div></div><div class="sc-today">сегодня<b>+${d.p}</b></div></div><div class="week">${week}</div>`;
  const list = visibleTasks(), todo = list.filter(x => !isDone(x)).sort((a, b) => (b.daily - a.daily)), done = list.filter(isDone);
  const row = x => `<div class="task ${isDone(x) ? 'done' : ''}" data-id="${x.id}"><button class="chk" aria-label="Выполнено">${CHECK}</button><div class="tb"><div class="tt">${esc(x.title)}</div><div class="tm">${x.daily ? '🔁 каждый день' : '✦ разовое'}</div></div><div class="pts">${COIN}+${x.pts}</div></div>`;
  let html = '';
  if (!list.length) html = `<div class="empty-st"><div class="big">🌷</div>Здесь пока пусто.<br>Нажми <b>«+»</b>, чтобы добавить первое дело и получать за него баллы!</div>`;
  else {
    html += `<div class="sec">На сегодня · ${todo.length}</div>` + (todo.length ? todo.map(row).join('') : `<div class="empty-st"><div class="big">🎉</div>Все дела сделаны! Можно отдохнуть или добавить ещё.</div>`);
    if (done.length) html += `<div class="sec">Выполнено · ${done.length}</div>` + done.map(row).join('');
  }
  $('#taskList').innerHTML = html;
  updMeta();
}
$('#taskList').addEventListener('click', e => {
  const card = e.target.closest('.task'); if (!card) return;
  const t = S.tasks.find(x => x.id === card.dataset.id); if (!t) return;
  if (e.target.closest('.chk')) { isDone(t) ? uncheckTask(t) : completeTask(t, card); }
  else { Snd.tap(); openTaskSheet(t.id); }
});
function completeTask(t, card) {
  const before = lvlInfo(S.xp).l, td = today();
  t.d = td; S.coins += t.pts; S.xp += t.pts;
  const day = S.days[td] || { n: 0, p: 0 }; day.n++; day.p += t.pts; S.days[td] = day;
  let bonus = 0, s = 0;
  if (day.n === 1) { s = streak(); if (s > S.best) S.best = s; if (MILESTONES[s] && S.bonus[td] !== s) { bonus = MILESTONES[s]; S.bonus[td] = s; S.coins += bonus; S.xp += bonus; } }
  save();
  card.classList.add('done'); Snd.done();
  flyCoins(card.querySelector('.chk'), t.pts);
  setTimeout(() => { renderTasks(); }, 450);
  const after = lvlInfo(S.xp).l;
  if (bonus) setTimeout(() => { celebrate('🔥', `${s} ${plural(s, 'день', 'дня', 'дней')} подряд!`, `Бонус за серию: +${bonus}`); setCoins(true); }, 1300);
  else if (after > before) setTimeout(() => celebrate('🌟', `Уровень ${after}!`, 'Ты становишься лучше каждый день'), 1300);
  if (bonus && after > before) setTimeout(() => celebrate('🌟', `Уровень ${after}!`, 'Ты становишься лучше каждый день'), 3900);
}
function uncheckTask(t) {
  if (S.coins < t.pts) { Snd.err(); toast('Эти баллы уже потрачены — отменить не получится 💸'); return; }
  const td = today(), day = S.days[td] || { n: 1, p: t.pts };
  S.coins -= t.pts; S.xp = Math.max(0, S.xp - t.pts); day.n = Math.max(0, day.n - 1); day.p = Math.max(0, day.p - t.pts); S.days[td] = day; t.d = null;
  save(); Snd.tap(); setCoins(true); renderTasks(); toast(`Отменено: −${t.pts}`);
}
const SUGG = ['💧 Выпить воды', '📚 Учёба 1 час', '🧘 Зарядка', '🚶 Прогулка 30 минут', '🧹 Уборка', '📖 Почитать книгу', '🛏️ Лечь до 23:00', '🥗 Полезный обед', '🗣️ Английский 15 минут'];
function openTaskSheet(id) {
  const t = id ? S.tasks.find(x => x.id === id) : null;
  let pts = t ? t.pts : 10, daily = t ? t.daily : false, delArm = false;
  openSheet(`<h3>${t ? 'Изменить дело' : 'Новое дело'}</h3>
    <input class="inp" id="tName" maxlength="70" placeholder="Например: прогулка 30 минут" value="${t ? esc(t.title) : ''}" autocomplete="off">
    ${t ? '' : `<div class="sugg">${SUGG.map(s => `<button>${s}</button>`).join('')}</div>`}
    <label class="lb">Сколько баллов даёт?</label>
    <div class="ptsrow"><button id="pMinus" aria-label="Меньше">−</button><div class="ptsbig">${COIN}<span id="pVal">${pts}</span></div><button id="pPlus" aria-label="Больше">+</button></div>
    <input type="range" id="pRange" min="1" max="100" value="${pts}">
    <div class="qp">${[5, 10, 20, 30, 50, 100].map(v => `<button data-v="${v}">${v}</button>`).join('')}</div>
    <div class="row" id="dailyRow"><div class="rt">Ежедневное<div class="rs">Будет появляться каждый день</div></div><div class="sw ${daily ? 'on' : ''}" id="dailySw"></div></div>
    <div class="acts"><button class="btn pri wide" id="tSave">${t ? 'Сохранить' : 'Добавить дело'}</button>${t ? '<button class="btn danger wide" id="tDel">Удалить дело</button>' : ''}</div>`, body => {
    const val = $('#pVal', body), rng = $('#pRange', body), name = $('#tName', body);
    const setP = v => { pts = clamp(Math.round(v), 1, 100); val.textContent = pts; rng.value = pts; rng.style.setProperty('--p', ((pts - 1) / 99 * 100) + '%'); };
    setP(pts);
    rng.oninput = () => setP(+rng.value);
    $('#pMinus', body).onclick = () => { setP(pts - (pts > 20 ? 5 : 1)); Snd.tap(); };
    $('#pPlus', body).onclick = () => { setP(pts + (pts >= 20 ? 5 : 1)); Snd.tap(); };
    $$('.qp button', body).forEach(b => b.onclick = () => { setP(+b.dataset.v); Snd.tap(); });
    $$('.sugg button', body).forEach(b => b.onclick = () => { name.value = b.textContent.replace(/^\S+\s/, '') + ' ' + b.textContent.split(' ')[0]; Snd.tap(); });
    $('#dailyRow', body).onclick = () => { daily = !daily; $('#dailySw', body).classList.toggle('on', daily); Snd.tap(); };
    $('#tSave', body).onclick = () => {
      const title = name.value.trim();
      if (!title) { name.classList.add('shake'); setTimeout(() => name.classList.remove('shake'), 400); name.focus(); Snd.err(); return; }
      if (t) { t.title = title; t.pts = pts; t.daily = daily; }
      else S.tasks.push({ id: uid(), title, pts, daily, d: null });
      save(); closeSheet(); Snd.pop(); renderTasks(); toast(t ? 'Сохранено ✓' : 'Дело добавлено ✨');
    };
    const del = $('#tDel', body);
    if (del) del.onclick = () => {
      if (!delArm) { delArm = true; del.textContent = 'Точно удалить? Нажми ещё раз'; return; }
      S.tasks = S.tasks.filter(x => x.id !== t.id); save(); closeSheet(); renderTasks(); toast('Дело удалено');
    };
  });
}
$('#fab').onclick = () => { Snd.tap(); openTaskSheet(null); };

/* =========================================================
   МАГАЗИН
   ========================================================= */
const SHOP_TABS = [['clothes', 'Одежда'], ['room', 'Комнаты'], ['furniture', 'Мебель'], ['decor', 'Декор'], ['pet', 'Зверята'], ['surface', 'Обои']];
const RM_CHIPS = [['all', 'Все комнаты'], ['home', '🛏️ Спальня'], ['living', '🛋️ Гостиная'], ['bath', '🛁 Ванная'], ['kitchen', '🍰 Кухня'], ['out', '🌳 Двор и сад']];
let shopRm = 'all';
const CL_TYPES = [['all', 'Все вещи'], ['hair', 'Причёски'], ['dress', 'Платья'], ['top', 'Верх'], ['bottom', 'Низ'], ['shoes', 'Обувь'], ['acc', 'Аксессуары']];
let shopTab = 'clothes', shopStyle = 'all', shopType = 'all';
const inTab = it => shopTab === 'surface' ? (it.c === 'wall' || it.c === 'floor') : it.c === shopTab;
const isAcc = s => s === 'head' || s === 'face' || s === 'neck' || s === 'bag';
function renderShop() {
  ensureWish();
  $('#shopSeg').innerHTML = SHOP_TABS.map(([k, n]) => `<button class="${k === shopTab ? 'on' : ''}" data-k="${k}">${n}</button>`).join('');
  const pool = ITEMS.filter(inTab);
  const styles = ['all', ...Object.keys(STYLE).filter(s => pool.some(it => it.st === s))];
  let chips = '';
  if (shopTab === 'furniture' || shopTab === 'decor') chips += RM_CHIPS.filter(([k]) => k === 'all' || pool.some(it => (it.rm || 'home') === k)).map(([k, n]) => `<button class="chip ${shopRm === k ? 'on' : ''}" data-m="${k}">${n}</button>`).join('') + '<span style="flex:none;width:6px"></span>';
  if (shopTab === 'clothes') chips += CL_TYPES.map(([k, n]) => `<button class="chip ${shopType === k ? 'on' : ''}" data-t="${k}">${n}</button>`).join('') + '<span style="flex:none;width:6px"></span>';
  chips += styles.map(s => `<button class="chip ${shopStyle === s ? 'on' : ''}" data-s="${s}" ${(shopTab === 'clothes' || shopTab === 'furniture' || shopTab === 'decor') && shopStyle !== s ? 'style="background:#FFF6FA"' : ''}>${s === 'all' ? '✦ Все стили' : STYLE[s]}</button>`).join('');
  $('#shopChips').innerHTML = chips;
  let list = pool.filter(it => shopStyle === 'all' || it.st === shopStyle);
  if ((shopTab === 'furniture' || shopTab === 'decor') && shopRm !== 'all') list = list.filter(it => (it.rm || 'home') === shopRm);
  if (shopTab === 'clothes' && shopType !== 'all') list = list.filter(it => shopType === 'acc' ? isAcc(it.s) : it.s === shopType);
  list.sort((a, b) => (!!S.owned[a.id] - !!S.owned[b.id]) || (a.p - b.p));
  $('#shopGrid').innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="empty-st" style="grid-column:1/-1">Тут пока ничего нет — попробуй другой стиль 🙈</div>';
}
function cardHTML(it) {
  const own = !!S.owned[it.id];
  const price = own ? `<div class="cp own">✓ Уже есть</div>` : `<div class="cp ${S.coins < it.p ? 'cant' : ''}">${COIN}${it.p}</div>`;
  const badge = (it.r === 2 ? '<span class="badge leg">✦ легенда</span>' : it.r === 1 ? '<span class="badge rare">✨ редкое</span>' : '') +
    (!own && it.id === S.wish ? '<span class="badge wishb">💭 мечта</span>' : '');
  return `<button class="card r${it.r}" data-id="${it.id}">${badge}<div class="thumb st-${it.st}">${itemThumb(it)}</div><div class="cn">${esc(it.n)}</div>${price}</button>`;
}
$('#shopSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; shopTab = b.dataset.k; shopStyle = 'all'; shopType = 'all'; shopRm = 'all'; Snd.tap(); renderShop(); $('#scr-shop').scrollTop = 0; });
$('#shopChips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; if (b.dataset.t) shopType = b.dataset.t; if (b.dataset.m) shopRm = b.dataset.m; if (b.dataset.s) shopStyle = b.dataset.s; Snd.tap(); renderShop(); });
$('#shopGrid').addEventListener('click', e => { const b = e.target.closest('.card'); if (b) { Snd.tap(); openItem(b.dataset.id); } });

function wearOn(worn, it) {
  const w = Object.assign({}, worn);
  if (it.s === 'dress') { w.top = null; w.bottom = null; }
  if (it.s === 'top' || it.s === 'bottom') w.dress = null;
  w[it.s] = it.id; return w;
}
function miniRoom(wall, floor) {
  return `<div class="mini-room"><div class="w" style="background-image:${tileURL(wall)};background-size:${bgSize(wall, 1)}"></div><div class="f" style="background-image:${tileURL(floor)};background-size:${floor.tw * 0.8}px ${floor.th * 0.8}px"></div><div class="b"></div></div>`;
}
function openItem(id) {
  const it = ITEM[id], own = !!S.owned[id];
  let prev;
  if (it.c === 'clothes') prev = heroSVG(wearOn(S.worn, it));
  else if (it.c === 'wall' || it.c === 'floor') prev = miniRoom(it.c === 'wall' ? it : ITEM[RM().wall], it.c === 'floor' ? it : ITEM[RM().floor]);
  else if (it.c === 'room') prev = roomThumb(it);
  else prev = roomItemSVG(it);
  const cat = it.c === 'clothes' ? SLOT_NAME[it.s] : it.c === 'room' ? 'Комната' : it.c === 'pet' ? 'Зверёк' : it.c === 'furniture' ? 'Мебель' : it.c === 'decor' ? 'Декор' : it.c === 'wall' ? 'Обои' : 'Пол';
  const incl = it.c === 'room' ? `<p class="note center">В комплекте: ${[it.wall, it.floor, ...it.start.map(x => x[0])].map(i => esc(ITEM[i].n)).join(', ')}</p>` : '';
  const rt = it.r === 2 ? '<span class="tag leg">✦ Легендарное</span>' : it.r === 1 ? '<span class="tag rare">✨ Редкое</span>' : '';
  let acts;
  if (!own) {
    const can = S.coins >= it.p;
    acts = `<button class="btn ${can ? 'pri' : 'off'} wide" id="buyBtn">${can ? `Купить за ${it.p}` : `Нужно ${it.p} · не хватает ${it.p - S.coins}`} ${COIN}</button>` +
      (it.id === S.wish ? `<button class="btn lav wide" data-act="rewish">💭 Пусть ${esc(S.name)} помечтает о другом</button>` : '<button class="btn lav wide" data-act="wish">💭 Сделать мечтой</button>') +
      (it.c === 'clothes' ? '<p class="note center">Выше — примерка: так вещь будет смотреться на героине 💕</p>' : '') + incl;
  } else acts = ownActs(it);
  openSheet(`<div class="det-prev st-${it.st} r${it.r}">${prev}</div><div class="det-name">${esc(it.n)}</div>
    <div class="tags"><span class="tag">${cat}</span><span class="tag">${STYLE[it.st]}</span>${rt}${!own && it.id === S.wish ? `<span class="tag" style="background:#FFE3EC;color:#F06E9C">💭 Мечта: ${esc(S.name)}</span>` : ''}${own ?'<span class="tag" style="background:#E0F7EE;color:#2E9C74">✓ Куплено</span>' : ''}</div>
    <div class="acts">${acts}</div>`, body => {
    const bb = $('#buyBtn', body); if (bb) bb.onclick = () => buy(id, bb);
    body.querySelectorAll('[data-act]').forEach(b => b.onclick = () => itemAct(it, b.dataset.act));
  });
}
function ownActs(it) {
  if (it.c === 'clothes') {
    const on = S.worn[it.s] === it.id;
    return (on ? (it.s === 'hair' ? '<button class="btn off wide">Уже надето ✓</button>' : '<button class="btn soft wide" data-act="unwear">Снять</button>') : '<button class="btn pri wide" data-act="wear">Надеть 💕</button>') + '<button class="btn lav wide" data-act="wardrobe">Открыть гардероб</button>';
  }
  if (it.c === 'room') return S.cur === it.rid ? '<button class="btn mint wide" data-act="goroom">Ты уже здесь · посмотреть 🏡</button>' : '<button class="btn pri wide" data-act="goroom">Перейти в комнату 🏡</button>';
  if (it.c === 'wall' || it.c === 'floor') return RM()[it.c] === it.id ? '<button class="btn off wide">Уже в этой комнате ✓</button>' : `<button class="btn pri wide" data-act="apply">Применить: ${esc(ROOM_OF[S.cur].n)}</button>`;
  const where = placedIn(it.id);
  return where ? `<button class="btn mint wide" data-act="room">Стоит: ${ROOM_OF[where].ic} ${esc(ROOM_OF[where].n)} · посмотреть</button>` : `<button class="btn pri wide" data-act="place">Поставить: ${ROOM_OF[S.cur].ic} ${esc(ROOM_OF[S.cur].n)}</button>`;
}
function itemAct(it, act) {
  if (act === 'wear') { S.worn = wearOn(S.worn, it); save(); Snd.pop(); toast('Надето! Красотка 💖'); openItem(it.id); renderShop(); }
  if (act === 'unwear') { S.worn[it.s] = null; save(); Snd.tap(); openItem(it.id); }
  if (act === 'wardrobe') { closeSheet(); wrTab = it.s === 'hair' || it.s === 'dress' || it.s === 'top' || it.s === 'bottom' || it.s === 'shoes' ? it.s : 'acc'; go('wardrobe'); }
  if (act === 'apply') { RM()[it.c] = it.id; save(); Snd.pop(); closeSheet(); go('room'); }
  if (act === 'place') { closeSheet(); go('room'); setEdit(true); placeItem(it.id); renderRoomBar(); toast('Перетащи на нужное место ✨'); }
  if (act === 'room') { closeSheet(); const w = placedIn(it.id); if (w) S.cur = w; sel = null; go('room'); }
  if (act === 'goroom') { closeSheet(); goRoom(it.rid); }
  if (act === 'wish') { S.wish = it.id; save(); Snd.pop(); toast(`${S.name}: «${nm(it)} — теперь моя мечта! Копим 💕»`); openItem(it.id); renderShop(); }
  if (act === 'rewish') { S.wish = pickWish(it.id); save(); Snd.tap(); const w = ITEM[S.wish]; toast(w ? `${S.name}: «Тогда хочу вот это: ${nm(w)} 💭»` : 'Мечты закончились — у нас уже всё есть! 🎉'); openItem(it.id); renderShop(); }
}
function buy(id, btn) {
  const it = ITEM[id];
  if (S.owned[id]) return;
  if (S.coins < it.p) { btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); Snd.err(); toast(`Не хватает ${it.p - S.coins} — выполни ещё пару дел 💪`); return; }
  S.coins -= it.p; S.owned[id] = true;
  if (it.c === 'room' && !S.rooms[it.rid]) { S.rooms[it.rid] = newRoom(it.rid, S); [it.wall, it.floor, ...it.start.map(x => x[0])].forEach(i => { S.owned[i] = true; }); }
  save();
  Snd.buy(); confetti(it.r); setCoins(true); bumpPill();
  if (id === S.wish) { S.wish = null; ensureWish(); celebrate('💭', 'Мечта сбылась!', `${S.name} так рада: ${it.n} 💕`); }
  else if (it.r) celebrate(it.r > 1 ? '👑' : '✨', it.r > 1 ? 'Легендарная покупка!' : 'Редкая вещь твоя!', it.n);
  else toast('Покупка! Ура ✨');
  if (it.c === 'room') toast(`Новая комната: ${it.ic} ${it.n}! Она уже в «Комнате» вверху 🏡`);
  openItem(id); renderShop();
}

/* =========================================================
   ГАРДЕРОБ
   ========================================================= */
const WR_TABS = [['hair', 'Причёски'], ['dress', 'Платья'], ['top', 'Верх'], ['bottom', 'Низ'], ['shoes', 'Обувь'], ['acc', 'Аксессуары']];
let wrTab = 'dress';
function renderWardrobe() {
  $('#wrStage').innerHTML = `<div class="wr-name">${esc(S.name)}</div><button class="wr-clear" id="wrClear">Снять всё</button>${heroSVG(S.worn)}`;
  $('#wrClear').onclick = () => { for (const k in S.worn) if (k !== 'hair') S.worn[k] = null; save(); Snd.pop(); renderWardrobe(); };
  $('#wrChips').innerHTML = WR_TABS.map(([k, n]) => `<button class="chip ${wrTab === k ? 'on' : ''}" data-k="${k}">${n}</button>`).join('');
  const list = CLOTHES.filter(it => S.owned[it.id] && (wrTab === 'acc' ? isAcc(it.s) : it.s === wrTab));
  $('#wrGrid').innerHTML = list.length ? list.map(it => `<button class="wcard ${S.worn[it.s] === it.id ? 'on' : ''}" data-id="${it.id}"><span class="ck">${CHECK}</span><div class="thumb st-${it.st}">${clothesThumb(it)}</div><div class="wn">${esc(it.n)}</div></button>`).join('')
    : `<div class="empty-st" style="grid-column:1/-1"><div class="big">🛍️</div>Здесь пока пусто.<br>Красивые вещи ждут в магазине!<br><br><button class="btn pri" id="wrShop">В магазин</button></div>`;
  const ws = $('#wrShop'); if (ws) ws.onclick = () => { shopTab = 'clothes'; shopType = wrTab; shopStyle = 'all'; go('shop'); };
}
$('#wrChips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { wrTab = b.dataset.k; Snd.tap(); renderWardrobe(); } });
$('#wrGrid').addEventListener('click', e => {
  const b = e.target.closest('.wcard'); if (!b) return;
  const it = ITEM[b.dataset.id];
  if (S.worn[it.s] === it.id) { if (it.s === 'hair') { toast('Причёску нельзя снять — но можно выбрать другую 🙂'); return; } S.worn[it.s] = null; Snd.tap(); }
  else { S.worn = wearOn(S.worn, it); Snd.pop(); }
  save(); renderWardrobe();
  const h = $('#wrStage .hero'); if (h) h.classList.add('jump');
});

/* =========================================================
   ШТОРКА, ТОСТ, ЭФФЕКТЫ
   ========================================================= */
const sheet = $('#sheet'), sheetBg = $('#sheetBg');
function openSheet(html, mount) {
  $('#sheetBody').innerHTML = html; sheet.scrollTop = 0; sheet.style.transform = '';
  sheetBg.classList.add('show'); sheet.classList.add('show');
  if (mount) mount($('#sheetBody'));
}
function closeSheet() { sheetBg.classList.remove('show'); sheet.classList.remove('show'); sheet.style.transform = ''; if (document.activeElement) document.activeElement.blur(); }
sheetBg.addEventListener('click', closeSheet);
(() => { // свайп вниз, чтобы закрыть
  let y0 = null, dy = 0;
  sheet.addEventListener('touchstart', e => { if (sheet.scrollTop > 0 || e.target.closest('input,textarea')) { y0 = null; return; } y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
  sheet.addEventListener('touchmove', e => { if (y0 === null) return; dy = e.touches[0].clientY - y0; if (dy > 0) { sheet.style.transition = 'none'; sheet.style.transform = `translateY(${dy}px)`; } }, { passive: true });
  sheet.addEventListener('touchend', () => { if (y0 === null) return; sheet.style.transition = ''; if (dy > 110) closeSheet(); else sheet.style.transform = ''; y0 = null; });
})();
let toastT = null;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2300); }
const fx = $('#fx');
function flyCoins(from, pts) {
  const r = from.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
  const tr = $('#coinIc').getBoundingClientRect(), x1 = tr.left + tr.width / 2, y1 = tr.top + tr.height / 2;
  const n = Math.min(12, 3 + Math.ceil(pts / 10));
  burst(x0, y0, 12);
  const pl = document.createElement('div'); pl.className = 'plus'; pl.textContent = '+' + pts; pl.style.left = x0 + 'px'; pl.style.top = y0 + 'px'; fx.appendChild(pl);
  pl.animate([{ transform: 'translate(-50%,-50%) scale(.5)', opacity: 0 }, { transform: 'translate(-50%,-120%) scale(1.15)', opacity: 1, offset: .3 }, { transform: 'translate(-50%,-260%) scale(1)', opacity: 0 }], { duration: 1200, easing: 'ease-out' }).onfinish = () => pl.remove();
  let landed = 0;
  setTimeout(() => { if (shownCoins !== S.coins) setCoins(true); updMeta(); }, 2600); // на случай, если анимация прервалась
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div'); el.className = 'fly'; el.innerHTML = COIN; el.style.left = x0 + 'px'; el.style.top = y0 + 'px'; el.style.opacity = 0; fx.appendChild(el);
    const sx = Math.random() * 110 - 55, sy = -40 - Math.random() * 60;
    const a = el.animate([
      { transform: 'translate(0,0) scale(.3)', opacity: 0 },
      { transform: `translate(${sx}px,${sy}px) scale(1.1)`, opacity: 1, offset: .3 },
      { transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(.55)`, opacity: 1 }
    ], { duration: 900, delay: 80 + i * 70, easing: 'cubic-bezier(.5,0,.5,1)', fill: 'forwards' });
    a.onfinish = () => { el.remove(); landed++; Snd.coin(); bumpPill(); if (landed === 1) setCoins(true); if (landed === n) updMeta(); };
  }
}
function burst(x, y, n, colors = ['#FFD35A', '#FF9EBB', '#B8A4F4', '#93DDC2']) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div'); p.className = 'prt'; p.innerHTML = SPARK(colors[i % colors.length]); p.style.left = x + 'px'; p.style.top = y + 'px'; fx.appendChild(p);
    const a = Math.PI * 2 * i / n + Math.random() * 0.4, d = 40 + Math.random() * 45;
    p.animate([{ transform: 'translate(0,0) scale(.2) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(1.2) rotate(90deg)`, opacity: 1, offset: .6 }, { transform: `translate(${Math.cos(a) * d * 1.2}px,${Math.sin(a) * d * 1.2 + 10}px) scale(0) rotate(180deg)`, opacity: 0 }], { duration: 750, easing: 'ease-out' }).onfinish = () => p.remove();
  }
}
function hearts(x, y) {
  for (let i = 0; i < 5; i++) {
    const p = document.createElement('div'); p.className = 'prt'; p.style.width = p.style.height = '18px';
    p.innerHTML = `<svg viewBox="0 0 20 20"><path d="${heartD(10, 10, 8)}" fill="${['#FF8FB3', '#FFB3CC', '#FF6FA0'][i % 3]}"/></svg>`;
    p.style.left = x + 'px'; p.style.top = y + 'px'; fx.appendChild(p);
    const dx = Math.random() * 70 - 35;
    p.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 0 }, { transform: `translate(${dx * 0.5}px,-30px) scale(1)`, opacity: 1, offset: .3 }, { transform: `translate(${dx}px,-90px) scale(.8)`, opacity: 0 }], { duration: 1200, delay: i * 90, easing: 'ease-out' }).onfinish = () => p.remove();
  }
}
function confetti(r = 0) {
  const cols = r > 1 ? ['#FFD35A', '#F6C744', '#FFF3B0', '#FF9EBB', '#B8A4F4'] : ['#FF8FB3', '#FFD35A', '#93DDC2', '#B8A4F4', '#9CCBF5', '#FFC79E'];
  const W = window.innerWidth, n = r ? 70 : 45;
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div'); c.className = 'confetti'; c.style.background = cols[i % cols.length];
    const x = W / 2 + (Math.random() - 0.5) * 80; c.style.left = x + 'px'; c.style.top = '40%'; fx.appendChild(c);
    const dx = (Math.random() - 0.5) * W * 1.1, up = -150 - Math.random() * 220, rot = Math.random() * 720 - 360;
    c.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${dx * 0.6}px,${up}px) rotate(${rot / 2}deg)`, opacity: 1, offset: .35 }, { transform: `translate(${dx}px,${window.innerHeight * 0.6}px) rotate(${rot}deg)`, opacity: 0 }], { duration: 1600 + Math.random() * 900, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = () => c.remove();
  }
}
function celebrate(e, t1, t2) {
  Snd.fanfare(); confetti(1);
  const w = document.createElement('div'); w.className = 'celebrate'; w.innerHTML = `<div class="cb"><div class="e">${e}</div><div class="t1">${esc(t1)}</div><div class="t2">${esc(t2)}</div></div>`;
  document.body.appendChild(w); setTimeout(() => w.remove(), 2500);
}

/* =========================================================
   НАСТРОЙКИ, РЕЗЕРВНАЯ КОПИЯ, ПРИВЕТСТВИЕ
   ========================================================= */
const SHARE_IC = `<svg class="ios-share" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>`;
const installSteps = () => `<ol class="steps"><li>Открой эту страницу в <b>Safari</b></li><li>Нажми ${SHARE_IC} <b>«Поделиться»</b> внизу экрана</li><li>Выбери <b>«На экран «Домой»»</b> → <b>«Добавить»</b></li></ol>`;
function exportCode() { return 'UYUTIK1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
/* Терпеливо читаем код копии: лишний текст до/после, переносы строк, пробелы,
   невидимые символы из Заметок/мессенджеров и «умная» пунктуация не мешают. */
function codeParts(raw, tag) {
  let t = String(raw || '').normalize('NFKC');
  const up = t.toUpperCase(), i = up.indexOf(tag);
  if (i >= 0) t = t.slice(i + 7).replace(/^[\s\u00A0\u200B-\u200D\u2028\u2029\u2060\uFEFF]*[:\uFF1A]?/, '');
  else { const j = t.indexOf('eyJ'); if (j >= 0) t = t.slice(j); }
  const m = t.match(/^[A-Za-z0-9+/=_\-\s\u00A0\u200B-\u200D\u2028\u2029\u2060\uFEFF]+/);
  if (m) t = m[0];
  const parts = t.split(/[\s]+/).filter(Boolean);
  return parts;
}
function parseBackup(raw) {
  const parts = codeParts(raw, 'UYUTIK1');
  // если после кода приписано слово латиницей — отбрасываем хвост по кусочку
  for (let n = parts.length; n > 0; n--) {
    let s = parts.slice(0, n).join('').replace(/[^A-Za-z0-9+/=_-]/g, '').replace(/-/g, '+').replace(/_/g, '/').replace(/=+/g, '');
    while (s.length % 4) s += '=';
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(s))));
      if (data && typeof data === 'object' && typeof data.coins === 'number') return data;
    } catch (e) {}
  }
  throw new Error('bad');
}
/* Код для письма — сжатый (gzip), чтобы письмо было коротким. Если телефон
   не умеет сжимать, отдаём обычный код UYUTIK1 — он тоже восстанавливается. */
async function exportCodeZ() {
  if (!window.CompressionStream) return exportCode();
  try {
    const bytes = new TextEncoder().encode(JSON.stringify(S));
    const buf = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    return 'UYUTIK2:' + btoa(bin);
  } catch (e) { return exportCode(); }
}
async function gunzipB64(s) {
  const bin = atob(s), u = new Uint8Array(bin.length);
  for (let k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k);
  return JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}
/* читает и старый код (UYUTIK1), и сжатый из письма (UYUTIK2); можно вставить письмо целиком */
async function readBackup(raw) {
  if (String(raw || '').toUpperCase().indexOf('UYUTIK2') < 0) return parseBackup(raw);
  if (!window.DecompressionStream) throw new Error('old');
  const parts = codeParts(raw, 'UYUTIK2');
  for (let n = parts.length; n > 0; n--) {
    let s = parts.slice(0, n).join('').replace(/[^A-Za-z0-9+/=_-]/g, '').replace(/-/g, '+').replace(/_/g, '/').replace(/=+/g, '');
    while (s.length % 4) s += '=';
    try {
      const data = await gunzipB64(s);
      if (data && typeof data === 'object' && typeof data.coins === 'number') return data;
    } catch (e) {}
  }
  throw new Error('bad');
}
const okMail = m => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m || '');
const fmtDate = s => { const [y, m, d] = s.split('-'); return `${d}.${m}.${y}`; };
function mailLast() {
  if (!S.set.mailAt) return 'Копию на почту ещё не отправляли';
  const n = Math.round((new Date(today()) - new Date(S.set.mailAt)) / 864e5);
  return `Последняя копия на почту: ${fmtDate(S.set.mailAt)}` + (n === 0 ? ' (сегодня)' : n === 1 ? ' (вчера)' : ` (${n} дн. назад)`);
}
async function mailParts() {
  const L = lvlInfo(S.xp), st = streak(), now = new Date();
  const owned = ITEMS.filter(it => S.owned[it.id] && it.p > 0).length, total = ITEMS.filter(it => it.p > 0).length;
  const rooms = Object.keys(S.rooms).map(k => (ROOM_OF[k] && ROOM_OF[k].n) || k).join(', ');
  const tasks = S.tasks.length ? S.tasks.map(t => `• ${t.title} — ${t.pts} б.${t.daily ? ' (каждый день)' : ''}`) : ['(пока нет заданий)'];
  const body = [
    `Копия прогресса Уютика от ${fmtDate(today())}, ${pad(now.getHours())}:${pad(now.getMinutes())}`, '',
    `Героиня: ${S.name}`,
    `Монетки: ${S.coins}`,
    `Уровень: ${L.l}`,
    `Серия: ${st} дн. (рекорд ${Math.max(S.best, st)})`,
    `Куплено вещей: ${owned} из ${total}`,
    `Комнаты: ${rooms}`, '',
    'Мои задания:', ...tasks, '',
    'Как восстановить на новом телефоне: открой Уютик → ⚙️ Настройки → «Резервная копия». Скопируй это письмо целиком (или только код ниже), вставь в поле и нажми «Восстановить из кода в поле».', '',
    'Код копии:', await exportCodeZ()
  ].join('\n');
  return { subject: `Уютик — мой прогресс ${fmtDate(today())}`, body };
}
function openSettings() {
  const L = lvlInfo(S.xp), ownedCnt = ITEMS.filter(it => S.owned[it.id] && it.p > 0).length, total = ITEMS.filter(it => it.p > 0).length;
  openSheet(`<h3>Настройки</h3>
    <label class="lb">Имя героини</label><input class="inp" id="sName" maxlength="20" value="${esc(S.name)}">
    <div class="row" id="sndRow"><div class="rt">Звуки<div class="rs">Монетки, покупки, нажатия. На iPhone звук не слышен в беззвучном режиме</div></div><div class="sw ${S.set.sound ? 'on' : ''}" id="sndSw"></div></div>
    <div class="row"><div class="rt">Прогресс<div class="rs">Уровень ${L.l} · до следующего ${L.left} · куплено ${ownedCnt} из ${total} вещей · рекорд серии ${Math.max(S.best, streak())}</div></div></div>
    ${isStandalone() ? '' : `<label class="lb">Установка на iPhone</label><div class="row" style="display:block">${installSteps()}</div>`}
    <label class="lb">Копия на почту ✉️</label>
    <p class="note" style="margin:0 4px">Отправь себе письмо: в нём монетки, уровень, серия, все задания и код копии. Сменишь телефон — вставь письмо ниже, и всё вернётся.</p>
    <input class="inp" id="mEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Твоя почта, например name@gmail.com" value="${esc(S.set.email || '')}">
    <div class="acts"><button class="btn pri wide" id="bMail">✉️ Отправить копию на почту</button>
    <button class="btn soft wide" id="bGmail">Отправить через приложение Gmail</button></div>
    <p class="note center" id="mLast">${mailLast()}</p>
    <label class="lb">Резервная копия</label>
    <p class="note" style="margin:0 4px">Весь прогресс хранится на этом устройстве. Можно ещё скопировать код и сохранить его в Заметках — по нему тоже всё восстанавливается.</p>
    <div class="acts"><button class="btn lav wide" id="bCopy">📋 Скопировать код копии</button>
    <textarea class="inp" id="bText" placeholder="Вставь сюда код копии или письмо целиком, чтобы восстановить прогресс"></textarea>
    <button class="btn soft wide" id="bPaste">📥 Вставить код из буфера и восстановить</button>
    <button class="btn soft wide" id="bLoad">Восстановить из кода в поле</button>
    <button class="btn danger wide" id="bReset">Начать заново</button></div>
    <p class="note center">Уютик · работает без интернета</p>`, body => {
    $('#sName', body).oninput = e => { S.name = e.target.value.trim() || 'Лина'; save(); };
    $('#sndRow', body).onclick = () => { S.set.sound = !S.set.sound; save(); $('#sndSw', body).classList.toggle('on', S.set.sound); Snd.tap(); };
    $('#bCopy', body).onclick = async () => {
      const code = exportCode(), ta = $('#bText', body);
      try { await navigator.clipboard.writeText(code); toast('Код скопирован! Сохрани его в Заметках 📝'); }
      catch (e) { ta.value = code; ta.focus(); ta.select(); toast('Выдели текст в поле и скопируй вручную'); }
    };
    const em = $('#mEmail', body);
    em.oninput = () => { S.set.email = em.value.trim(); save(); };
    const sendMail = async gmail => {
      const to = em.value.trim();
      if (!okMail(to)) { Snd.err(); em.focus(); toast(to ? 'Проверь адрес почты 👆' : 'Впиши свою почту 👆'); return; }
      S.set.email = to;
      const { subject, body: text } = await mailParts();
      const q = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      S.set.mailAt = today(); save(); $('#mLast', body).textContent = mailLast(); Snd.pop();
      location.href = gmail ? `googlegmail://co?to=${encodeURIComponent(to)}&${q}` : `mailto:${encodeURIComponent(to).replace('%40', '@')}?${q}`;
      toast('Письмо готово — осталось нажать «Отправить» 💌');
    };
    $('#bMail', body).onclick = () => sendMail(false);
    $('#bGmail', body).onclick = () => sendMail(true);
    const restore = async v => {
      try {
        const data = await readBackup(v);
        localStorage.setItem(KEY, JSON.stringify(data)); S = load(); save(); closeSheet(); shownCoins = null; setCoins(); updMeta(); renderTab(); toast('Прогресс восстановлен 💖');
        return true;
      } catch (e) { Snd.err(); toast(e && e.message === 'old' ? 'Этот телефон не может открыть сжатый код — обнови iOS' : 'Код не подошёл — проверь, что скопирован целиком'); return false; }
    };
    $('#bLoad', body).onclick = () => {
      const v = $('#bText', body).value;
      if (!v.trim()) { Snd.err(); toast('Сначала вставь код в поле 👆'); return; }
      restore(v);
    };
    $('#bPaste', body).onclick = async () => {
      let v = '';
      try { v = await navigator.clipboard.readText(); } catch (e) {}
      if (!v || !v.trim()) { const ta = $('#bText', body); ta.focus(); toast('Не получилось прочитать буфер — зажми поле и нажми «Вставить»'); return; }
      $('#bText', body).value = v;
      restore(v);
    };
    let arm = 0; const rb = $('#bReset', body);
    rb.onclick = () => {
      if (arm < 1) { arm++; rb.textContent = 'Всё удалится! Нажми ещё раз'; return; }
      localStorage.removeItem(KEY); S = load(); S.welcomed = true; save(); closeSheet(); shownCoins = null; setCoins(); updMeta(); go('room'); toast('Начинаем с чистого листа ✨');
    };
  });
}
$('#setBtn').onclick = () => { Snd.tap(); openSettings(); };
$('#lvlBtn').onclick = () => { const L = lvlInfo(S.xp); Snd.tap(); toast(`Уровень ${L.l} · до следующего ещё ${L.left} баллов`); };
$('#streakPill').onclick = () => { Snd.tap(); go('tasks'); };
$('#coinPill').onclick = () => { Snd.tap(); go('shop'); };
function welcome() {
  openSheet(`<div class="welcome-hero">${heroSVG(S.worn)}</div><h3 class="center">Привет! Я ${esc(S.name)} 💕</h3>
    <ol class="steps"><li>Добавляй свои настоящие дела во вкладке <b>«Задания»</b> и сама решай, сколько баллов они дают</li>
    <li>Отмечай выполненное — получай монетки ${COIN.replace('<svg', '<svg style="display:inline;width:18px;height:18px;vertical-align:-4px"')} и копи серию дней 🔥</li>
    <li>Покупай мне наряды, мебель и декор в <b>«Магазине»</b> и обустраивай нашу комнату</li></ol>
    <p class="note">Для начала у тебя есть <b>50 монеток</b> — загляни в магазин!</p>
    ${isStandalone() ? '' : `<p class="note"><b>Совет:</b> добавь меня на экран «Домой», чтобы открывать как настоящее приложение:</p>${installSteps()}`}
    <div class="acts"><button class="btn pri wide" id="wGo">Начнём! ✨</button></div>`, body => {
    $('#wGo', body).onclick = () => { S.welcomed = true; save(); closeSheet(); Snd.fanfare(); };
  });
}

/* =========================================================
   ЗАПУСК
   ========================================================= */
$('#gdefs-in').innerHTML = DEFS;
$('#coinIc').innerHTML = COIN;
setCoins(); updMeta();
go(['tasks', 'shop', 'wardrobe'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'room');
if (!S.welcomed) setTimeout(welcome, 350);
/* мягкое напоминание: если копию на почту не отправляли неделю — раз в 3 дня подсказываем */
setTimeout(() => {
  const ago = s => s ? Math.round((new Date(today()) - new Date(s)) / 864e5) : 1e9;
  if (!S.welcomed || sheet.classList.contains('show') || ago(S.set.mailAt) < 7 || ago(S.set.nag) < 3) return;
  S.set.nag = today(); save();
  toast(S.set.mailAt ? 'Давно не было копии на почту ✉️ Она в ⚙️ настройках' : 'Сохрани прогресс себе на почту ✉️ — это в ⚙️ настройках');
}, 4000);
let lastDay = today(), lastMin = new Date().getMinutes();
window.addEventListener('resize', () => { if (tab === 'room') { sizeStage(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { lastDay = today(); updMeta(); if (!drag) renderTab(); } });
setInterval(() => {
  const d = today(), m = new Date().getMinutes();
  if (d !== lastDay) { lastDay = d; updMeta(); if (!drag && !editMode) renderTab(); }
  else if (m !== lastMin && tab === 'room' && !drag && !editMode) renderRoom();
  lastMin = m;
}, 20000);
/* ---------- автообновление ----------
   Когда на сайте появляется новая версия, новый service worker скачивает её в фоне
   и берёт управление — тогда страница один раз перезагружается и сразу показывает новое.
   Прогресс (localStorage) при этом не трогается. */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  const busy = () => sheet.classList.contains('show') || !!drag || editMode;
  const reloadWhenFree = () => {
    if (reloading) return;
    if (busy()) { setTimeout(reloadWhenFree, 1500); return; }
    reloading = true; save();
    try { sessionStorage.setItem('uyutik_updated', '1'); } catch (e) { }
    location.reload();
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) reloadWhenFree(); });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      // iPhone часто не перезапускает приложение, а «будит» его — проверяем обновление и при возврате
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => { }); });
    }).catch(() => { });
  });
  try { if (sessionStorage.getItem('uyutik_updated')) { sessionStorage.removeItem('uyutik_updated'); setTimeout(() => toast('Игра обновилась ✨ Прогресс на месте'), 600); } } catch (e) { }
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
