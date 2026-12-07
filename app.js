(function () {
'use strict';

/* ================= constants ================= */
var KEY = 'calorieCat.v1';
var RESET_HOUR = 3;            // the day (and the bar) resets at 3 am
var WIGGLE = 50;               // goal + 50 kcal room
var LB = 0.45359237;
var MEALS = [{ id: 'Breakfast', at: 8 }, { id: 'Lunch', at: 13 }, { id: 'Dinner', at: 20 }];
var CATS = { I: 'Indian', S: 'Salads', T: 'Italian', N: 'Snacks', W: 'Sweets', D: 'Drinks', F: 'Fruits & nuts', O: 'Other' };
var FOOD_FILTERS = ['All', 'Indian', 'Salads', 'Italian', 'Snacks', 'Sweets', 'Drinks', 'Fruits & nuts', 'Other', 'My foods'];
var WK_FILTERS = ['All', 'Cardio', 'Strength', 'Bodyweight', 'Yoga & more', 'Sports', 'My workouts'];
var INTENSITY = ['Light', 'Moderate', 'Vigorous'];

var FOODS = window.FOOD_ROWS.trim().split('\n').map(function (line) {
  var p = line.split('|');
  return { n: p[0], cat: CATS[p[1]], k: +p[2], u: p[3], w: p[4] || '', l: p[5] || '', a: p[6] || '', p: +p[7] || 0 };
});
/* protein shake builder: base liquids per 100 ml, add-ons per serving */
var SHAKE_BASES = [
  { id: 'water', label: 'Water', k: 0, p: 0 }, { id: 'toned', label: 'Toned milk', k: 58, p: 3.1 },
  { id: 'full', label: 'Full cream milk', k: 66, p: 3.2 }, { id: 'skim', label: 'Skimmed milk', k: 35, p: 3.4 },
  { id: 'almond', label: 'Almond milk', k: 15, p: 0.5 }, { id: 'soy', label: 'Soy milk', k: 45, p: 3.3 },
  { id: 'oat', label: 'Oat milk', k: 45, p: 1 }
];
var SHAKE_SIZES = [200, 250, 350];
var SHAKE_ADDONS = [
  { id: 'banana', label: 'Banana', sub: '1 medium', k: 105, p: 1.3 }, { id: 'pb', label: 'Peanut butter', sub: '1 tbsp', k: 90, p: 3.8 },
  { id: 'oats', label: 'Oats', sub: '2 tbsp', k: 75, p: 2.6 }, { id: 'honey', label: 'Honey', sub: '1 tsp', k: 21, p: 0 },
  { id: 'chia', label: 'Chia seeds', sub: '1 tbsp', k: 60, p: 2 }, { id: 'almonds', label: 'Almonds', sub: '5 pieces', k: 35, p: 1.3 },
  { id: 'dates', label: 'Dates', sub: '2 pieces', k: 45, p: 0.4 }, { id: 'cocoa', label: 'Cocoa powder', sub: '1 tsp', k: 10, p: 0.6 }
];
var POWDER_KCAL_PER_G_PROTEIN = 5;   // typical whey: ~24 g protein ≈ 120 kcal per scoop
var WORKOUTS = window.WORKOUTS;

/* ================= storage ================= */
var db = load();
function load() {
  try { var d = JSON.parse(localStorage.getItem(KEY)); if (d && d.days) return d; } catch (e) {}
  return { settings: null, weights: {}, days: {}, customFoods: [], customWorkouts: [], recent: [], liftUnit: 'kg', hideBanner: false };
}
(function migrateProtein() {
  var byName = {}; FOODS.forEach(function (f) { byName[f.n] = f; });
  Object.keys(db.days).forEach(function (k) {
    db.days[k].food.forEach(function (e) {
      if (e.protein != null) return;
      var f = byName[e.name];
      if (e.name === 'Protein shake' && e.grams) e.protein = round1(e.grams * 0.75);
      else e.protein = f && e.grams != null ? round1(e.grams * f.p / 100) : 0;
    });
  });
})();
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('Could not save — storage full?'); } }
if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function () {}); }

/* ================= helpers ================= */
function $(s) { return document.querySelector(s); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fmt(n) { return Math.round(n).toLocaleString('en-IN'); }
function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : NaN; }
function round1(n) { return Math.round(n * 10) / 10; }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function dayKey(d) { d = new Date((d || new Date()).getTime() - RESET_HOUR * 3600e3); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function monthKey() { return dayKey().slice(0, 7); }
function fmtTime(ts) { var d = new Date(ts), h = d.getHours(), m = d.getMinutes(); return ((h % 12) || 12) + ':' + pad(m) + ' ' + (h < 12 ? 'am' : 'pm'); }
function fmtDay(key, withYear) {
  var p = key.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]);
  return d.toLocaleDateString('en-GB', withYear ? { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' } : { weekday: 'short', day: 'numeric', month: 'short' });
}
function monthName(mk) { var p = mk.split('-'); return new Date(+p[0], +p[1] - 1, 1).toLocaleDateString('en-GB', { month: 'long' }); }
function hourOfDay(ts) { var d = new Date(ts); var h = d.getHours() + d.getMinutes() / 60; return h < RESET_HOUR ? h + 24 : h; }
function pick(list, seed) { var h = 0; for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0; return list[h % list.length]; }

function getDay(key) {
  key = key || dayKey();
  if (!db.days[key]) db.days[key] = { sections: MEALS.map(function (m) { return { id: m.id, name: m.id }; }), food: [], work: [] };
  return db.days[key];
}
function sortedSections(day) {
  return day.sections.slice().sort(function (a, b) { return secHour(a) - secHour(b); });
}
function secHour(s) { var m = MEALS.filter(function (x) { return x.id === s.id; })[0]; return m ? m.at : hourOfDay(s.ts); }
function totals(key) {
  var d = getDay(key);
  var eaten = d.food.reduce(function (s, e) { return s + e.kcal; }, 0);
  var burnt = d.work.reduce(function (s, e) { return s + e.kcal; }, 0);
  var protein = d.food.reduce(function (s, e) { return s + (e.protein || 0); }, 0);
  return { eaten: eaten, burnt: burnt, net: Math.max(0, eaten - burnt), protein: protein };
}
function limit() { return db.settings.goal + WIGGLE; }
function pct(n) { return Math.max(0, Math.min(1, n / limit())) * 100; }
function weightKg() { return db.settings.weightKg; }
function showWeight() { var s = db.settings; return s.unit === 'lb' ? round1(s.weightKg / LB) + ' lb' : round1(s.weightKg) + ' kg'; }

/* ================= cats (original doodles) ================= */
var EARS = '<path d="M16 44 L20 10 L42 28 Z" fill="#fff" stroke="#3A2E33" stroke-width="SW" stroke-linejoin="round"/><path d="M84 44 L80 10 L58 28 Z" fill="#fff" stroke="#3A2E33" stroke-width="SW" stroke-linejoin="round"/>';
var HEAD = '<ellipse cx="50" cy="56" rx="38" ry="32" fill="#fff" stroke="#3A2E33" stroke-width="SW"/>';
var NOSE = '<path d="M47 61 h6 l-3 3 z" fill="#E9799A"/>';
var BLUSH = '<ellipse cx="29" cy="66" rx="6" ry="3.5" fill="#F7C6D3"/><ellipse cx="71" cy="66" rx="6" ry="3.5" fill="#F7C6D3"/>';
var WHISK = '<path d="M4 60 h14 M6 68 l12 -3 M96 60 h-14 M94 68 l-12 -3" stroke="#3A2E33" stroke-width="2" stroke-linecap="round"/>';
function cat(kind, w) {
  var sw = w < 60 ? 4 : 3, inner = '<path d="M23 20 L25 32 L33 27 Z" fill="#F7C6D3"/><path d="M77 20 L75 32 L67 27 Z" fill="#F7C6D3"/>';
  var face;
  if (kind === 'shades') face = '<rect x="25" y="46" width="21" height="13" rx="5" fill="#3A2E33"/><rect x="54" y="46" width="21" height="13" rx="5" fill="#3A2E33"/><path d="M46 51 h8" stroke="#3A2E33" stroke-width="3"/><path d="M29 49 h5 M58 49 h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' + NOSE + '<path d="M43 69 q7 5 14 0" fill="none" stroke="#3A2E33" stroke-width="2.5" stroke-linecap="round"/>';
  else if (kind === 'gym') face = '<path d="M14 40 q36 -14 72 0 l-2 9 q-34 -12 -68 0 z" fill="#E9799A"/><path d="M31 57 q5 -7 10 0 M59 57 q5 -7 10 0" fill="none" stroke="#3A2E33" stroke-width="' + sw + '" stroke-linecap="round"/>' + NOSE + '<path d="M44 69 q6 5 12 0" fill="none" stroke="#3A2E33" stroke-width="3" stroke-linecap="round"/><path d="M86 52 q5 8 0 12 q-5 -4 0 -12 z" fill="#9FD3F0"/>';
  else if (kind === 'side') face = '<ellipse cx="37" cy="55" rx="7" ry="6" fill="#fff" stroke="#3A2E33" stroke-width="2.5"/><ellipse cx="63" cy="55" rx="7" ry="6" fill="#fff" stroke="#3A2E33" stroke-width="2.5"/><circle cx="41" cy="56" r="3" fill="#3A2E33"/><circle cx="67" cy="56" r="3" fill="#3A2E33"/><path d="M29 52 h16 M55 52 h16" stroke="#3A2E33" stroke-width="3" stroke-linecap="round"/>' + NOSE + '<path d="M45 69 h10" stroke="#3A2E33" stroke-width="2.5" stroke-linecap="round"/>';
  else face = '<path d="M31 54 q5 -7 10 0 M59 54 q5 -7 10 0" fill="none" stroke="#3A2E33" stroke-width="' + sw + '" stroke-linecap="round"/>' + BLUSH + NOSE + '<path d="M44 67 q3 4 6 0 q3 4 6 0" fill="none" stroke="#3A2E33" stroke-width="2.5" stroke-linecap="round"/>';
  return '<svg width="' + w + '" height="' + Math.round(w * 0.92) + '" viewBox="0 0 100 92" aria-hidden="true">' + EARS.replace(/SW/g, sw) + (w >= 60 && kind !== 'gym' ? inner : '') + HEAD.replace('SW', sw) + face + (w >= 60 ? WHISK : '') + '</svg>';
}
var PEEK = '<svg class="peek" width="74" height="58" viewBox="0 0 100 78" aria-hidden="true">' + EARS.replace(/SW/g, 3) +
  '<path d="M12 78 a38 34 0 0 1 76 0 z" fill="#fff" stroke="#3A2E33" stroke-width="3"/><ellipse cx="37" cy="58" rx="7" ry="6" fill="#fff" stroke="#3A2E33" stroke-width="2.5"/><ellipse cx="63" cy="58" rx="7" ry="6" fill="#fff" stroke="#3A2E33" stroke-width="2.5"/><circle cx="41" cy="59" r="3" fill="#3A2E33"/><circle cx="67" cy="59" r="3" fill="#3A2E33"/><path d="M29 55 h16 M55 55 h16" stroke="#3A2E33" stroke-width="3" stroke-linecap="round"/><path d="M47 67 h6 l-3 3 z" fill="#E9799A"/><ellipse cx="30" cy="78" rx="9" ry="5" fill="#fff" stroke="#3A2E33" stroke-width="2.5"/><ellipse cx="70" cy="78" rx="9" ry="5" fill="#fff" stroke="#3A2E33" stroke-width="2.5"/></svg>';
var FLAME = '<svg class="flame" id="barFlame" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 1c2 5 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 5 3 5-1-5 0-9 1-13z" fill="#F59A5B"/><path d="M12 12c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1.5.5 2.5 1.5 2.5-.5-2.5 0-4.5.5-6.5z" fill="#FFD36E"/></svg>';

var I = {
  back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B5E63" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  excel: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/><path d="M9.5 12l5 6M14.5 12l-5 6"/></svg>',
  bowl: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/></svg>',
  dumbbell: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/></svg>'
};

/* ================= the bar ================= */
function bar(opts) {
  var t = totals(), lim = limit(), over = t.net > lim, left = lim - t.net;
  var color = over ? 'var(--peach)' : 'var(--green)';
  var leftHtml = over ? '<b style="color:var(--peach-ink)">' + fmt(-left) + ' extra</b>' : '<b style="color:var(--green-ink)">' + fmt(left) + ' left</b>';
  var msg = '';
  if (opts.home) {
    if (t.eaten === 0 && t.burnt === 0) msg = 'Fresh bar! Resets every night at 3 am.';
    else if (over) msg = pick(['A little extra today, totally fine. Fresh bar at 3 am.', 'Bit of a feast day. Tomorrow’s a fresh bowl.', 'Some days are loaf days. All good.'], dayKey());
    else msg = pick(['Resets at 3 am · you’re doing great', 'u ate? proud of u', 'hydrate, bestie', 'slow and steady, like a sleepy cat'], dayKey());
  }
  return '<section class="card bar-card' + (opts.home ? '' : ' compact') + '" aria-label="Today’s calories">' + (opts.home ? PEEK : '') +
    '<div class="between" style="align-items:baseline"><span class="eyebrow">Today</span><span class="bar-num">' + fmt(t.net) + '<small> / ' + fmt(lim) + ' kcal' + (opts.home ? '' : ' · ' + (over ? fmt(-left) + ' extra' : fmt(left) + ' left')) + '</small></span></div>' +
    '<div class="bar-wrap"><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="' + lim + '" aria-valuenow="' + Math.round(t.net) + '"><div class="ghost" id="barGhost"></div><div class="fill" id="barFill" style="width:' + pct(t.net) + '%;background:' + color + '"></div><div class="tick" style="left:' + (db.settings.goal / lim * 100) + '%"></div></div>' + FLAME + '</div>' +
    (opts.home ? '<div class="bar-stats"><span>Eaten <b>' + fmt(t.eaten) + '</b></span><span>Burnt <b>−' + fmt(t.burnt) + '</b></span><span>' + leftHtml + '</span></div><p class="bar-msg">' + msg + '</p>' : '') +
    proteinBar(t) + '</section>';
}
function proteinBar(t) {
  var goal = db.settings.protein, got = Math.round(t.protein), hit = got >= goal;
  return '<div class="prot"><div class="between" style="align-items:baseline"><span class="eyebrow">Protein</span><span class="bar-num p-num">' + got + '<small> / ' + goal + ' g · ' +
    (hit ? '<b style="color:var(--pink-ink)">goal hit!</b>' : (goal - got) + ' g to go') + '</small></span></div>' +
    '<div class="bar-wrap p-wrap"><div class="track" role="progressbar" aria-label="Protein" aria-valuemin="0" aria-valuemax="' + goal + '" aria-valuenow="' + got + '"><div class="fill" style="width:' + Math.min(100, got / goal * 100) + '%;background:var(--pink)"></div></div></div></div>';
}
function burnFx(oldNet) {
  var fill = $('#barFill'), ghost = $('#barGhost'), flame = $('#barFlame');
  if (!fill) return;
  var to = fill.style.width;
  ghost.style.width = pct(oldNet) + '%';
  fill.style.transition = 'none';
  fill.style.width = pct(oldNet) + '%';
  void fill.offsetWidth;
  fill.style.transition = '';
  fill.style.width = to;
  flame.style.left = 'calc(' + parseFloat(to) + '% - 17px)';
  flame.classList.remove('go'); void flame.offsetWidth; flame.classList.add('go');
  setTimeout(function () { ghost.style.transition = 'opacity .4s'; ghost.style.opacity = '0'; }, 900);
}

/* ================= toast + sheet ================= */
var toastTimer;
function toast(text, undo) {
  var el = $('#toast');
  el.innerHTML = '<span>' + esc(text) + '</span>' + (undo ? '<button data-act="undo">Undo</button>' : '');
  el._undo = undo || null;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); el._undo = null; }, undo ? 4500 : 2200);
}
function sheet(title, body, yesLabel, onYes) {
  var bg = document.createElement('div');
  bg.className = 'sheet-bg';
  bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><h2>' + esc(title) + '</h2><p class="muted" style="font-size:15px">' + esc(body) + '</p>' +
    '<button class="cta" data-s="yes">' + esc(yesLabel) + '</button><button class="outline" data-s="no">Keep it</button></div>';
  bg.addEventListener('click', function (e) {
    var b = e.target.closest('[data-s]');
    if (e.target === bg || (b && b.dataset.s === 'no')) bg.remove();
    else if (b && b.dataset.s === 'yes') { bg.remove(); onYes(); }
  });
  document.body.appendChild(bg);
}

/* ================= routing ================= */
function go(h) { if (location.hash === h) render(); else location.hash = h; }
window.addEventListener('hashchange', render);
var lastDay = dayKey();
setInterval(function () { if (dayKey() !== lastDay) { lastDay = dayKey(); render(); } }, 60000);
document.addEventListener('visibilitychange', function () { if (!document.hidden && dayKey() !== lastDay) { lastDay = dayKey(); render(); } });

function render() {
  var app = $('#app'), h = location.hash || '#/';
  var needSetup = !db.settings || db.settings.month !== monthKey() || !db.settings.protein;
  if (needSetup || h === '#/setup') { app.innerHTML = viewSetup(needSetup); window.scrollTo(0, 0); return; }
  if (h === '#/food') app.innerHTML = viewFood();
  else if (h.indexOf('#/add/') === 0) { app.innerHTML = viewAdd(decodeURIComponent(h.slice(6))); afterAdd(); }
  else if (h === '#/workout') { app.innerHTML = viewWorkout(); afterWorkout(); }
  else if (h === '#/plan') { app.innerHTML = viewPlan(); afterPlan(); }
  else app.innerHTML = viewHome();
  window.scrollTo(0, 0);
}

/* ================= setup ================= */
var setupUnit = null;
function viewSetup(isNew) {
  var s = db.settings, mk = monthKey();
  if (!setupUnit) setupUnit = s ? s.unit : 'kg';
  var w = s ? (setupUnit === 'lb' ? round1(s.weightKg / LB) : round1(s.weightKg)) : '';
  var first = !s, onlyProtein = s && s.month === mk && !s.protein;
  return '<div class="screen">' +
    (isNew ? '' : '<div class="row"><button class="iconbtn" data-act="home" aria-label="Back home">' + I.back + '</button></div>') +
    '<div class="setup-cat">' + cat('shades', 132) + '<div style="display:flex;flex-direction:column;gap:6px">' +
    '<span class="eyebrow" style="color:var(--pink-ink)">' + monthName(mk) + ' check-in</span>' +
    '<h1>' + (first ? 'Hello! Let’s<br>set you up' : onlyProtein ? 'New: a<br>protein goal' : isNew ? 'New month,<br>new numbers' : 'Update your<br>numbers') + '</h1>' +
    '<p class="muted" style="font-size:14px">' + (onlyProtein ? 'Add your daily protein target below.' : 'Three quick things. I’ll ask again next month.') + '</p></div></div>' +
    '<div class="card panel" style="padding:20px"><div class="field"><label for="sw">Your weight</label><div class="row" style="gap:8px">' +
    '<input id="sw" class="big-in" inputmode="decimal" placeholder="e.g. 60" value="' + w + '">' +
    '<div class="seg" role="group" aria-label="Weight unit"><button data-act="sunit" data-v="kg" class="' + (setupUnit === 'kg' ? 'on' : '') + '" aria-pressed="' + (setupUnit === 'kg') + '">kg</button><button data-act="sunit" data-v="lb" class="' + (setupUnit === 'lb' ? 'on' : '') + '" aria-pressed="' + (setupUnit === 'lb') + '">lb</button></div>' +
    '</div></div><p class="note">Used to estimate calories burnt in workouts.</p></div>' +
    '<div class="card panel" style="padding:20px"><div class="field"><label for="sg">Daily calorie goal</label><div class="row" style="gap:8px">' +
    '<input id="sg" class="big-in" inputmode="numeric" placeholder="e.g. 1600" value="' + (s ? s.goal : '') + '"><span class="muted" style="font-weight:700;width:40px">kcal</span></div></div>' +
    '<p class="note" style="font-size:13px">Bar limit = goal <b style="color:var(--green-ink)">+50 kcal</b> wiggle room.</p></div>' +
    '<div class="card panel" style="padding:20px"><div class="field"><label for="sp">Daily protein goal</label><div class="row" style="gap:8px">' +
    '<input id="sp" class="big-in" inputmode="numeric" placeholder="e.g. 70" value="' + (s && s.protein ? s.protein : '') + '"><span class="muted" style="font-weight:700;width:40px">g</span></div></div>' +
    '<p class="note" style="font-size:13px">Counted from what you eat. Shows as a second bar under calories.</p></div>' +
    '<button class="cta sticky" data-act="savesetup">Let’s go</button></div>';
}
function saveSetup() {
  var wv = num($('#sw').value), gv = Math.round(num($('#sg').value)), pv = Math.round(num($('#sp').value));
  var kg = setupUnit === 'lb' ? wv * LB : wv;
  if (!(kg >= 25 && kg <= 300)) return toast('Pop in a weight between 25 and 300 kg');
  if (!(gv >= 800 && gv <= 6000)) return toast('Pop in a goal between 800 and 6000 kcal');
  if (!(pv >= 10 && pv <= 400)) return toast('Pop in a protein goal between 10 and 400 g');
  var mk = monthKey();
  db.settings = { month: mk, weightKg: round1(kg), unit: setupUnit, goal: gv, protein: pv };
  db.weights[mk] = round1(kg);
  save(); setupUnit = null;
  go('#/');
}

/* ================= home ================= */
function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function viewHome() {
  var d = getDay(), meals = d.sections.filter(function (s) { return d.food.some(function (e) { return e.sec === s.id; }); }).length;
  var banner = (isIOS() && !navigator.standalone && !db.hideBanner) ?
    '<div class="card banner"><span style="flex:1">Install me: tap <b>Share</b> → <b>Add to Home Screen</b>. Data saved here in Safari stays in Safari, so set up inside the installed app.</span><button class="x" data-act="hidebanner" aria-label="Dismiss tip">' + I.x + '</button></div>' : '';
  return '<div class="screen">' +
    '<div class="between"><span class="pill">' + fmtDay(dayKey()) + '</span><button class="excel" data-act="excel" aria-label="Export log to Excel">' + I.excel + 'Excel</button></div>' + banner +
    '<section class="card hello"><div><h1>Hello<span style="color:var(--pink)">!</span></h1>' +
    '<button class="goal-link" data-act="setup" aria-label="Edit weight and goal">Goal today · <u>' + fmt(db.settings.goal) + ' kcal</u><br>+50 wiggle room</button></div><img class="hello-img" src="img-hello.webp" alt="">' + '</section>' +
    '<nav class="tiles">' +
    '<button class="tile" data-act="food" style="background:var(--pink-soft)"><img class="tile-img" src="img-food.jpg" alt=""><span><b>Food</b><small>' + (d.food.length ? meals + (meals === 1 ? ' meal' : ' meals') + ' · ' + fmt(totals().eaten) + ' kcal' : 'Nothing yet') + '</small></span></button>' +
    '<button class="tile" data-act="workout" style="background:var(--green-soft)"><img class="tile-img" src="img-workout.jpg" alt=""><span><b>Workout</b><small>' + (d.work.length ? d.work.length + ' today · −' + fmt(totals().burnt) + ' kcal' : 'Nothing yet') + '</small></span></button>' +
    '</nav>' + planTile() + '<div style="margin-top:auto;padding-top:46px">' + bar({ home: true }) + '</div></div>';
}
function planTile() {
  var d = todayAbbr(), pr = planProgress(d);
  return '<button class="tile wide" data-act="plan" style="background:var(--teal-soft)"><img class="tile-img" src="img-plan.jpg" alt="">' +
    '<span style="flex:1;min-width:0"><b>Workout plan</b><small>' + DAY_FULL[d] + ' · ' + esc(dayFocus(d)) + '</small>' +
    (pr.total ? '<small class="plan-prog">' + pr.done + ' of ' + pr.total + ' done</small>' : '') + '</span></button>';
}

/* ================= food log ================= */
function viewFood() {
  var d = getDay(), secs = sortedSections(d);
  var html = '<div class="screen">' + header('Food', fmtDay(dayKey()), '<img class="hcat" src="img-food.jpg" alt="">', 'u ate? proud') ;
  secs.forEach(function (s) {
    var items = d.food.filter(function (e) { return e.sec === s.id; }).sort(function (a, b) { return a.ts - b.ts; });
    var tot = items.reduce(function (a, e) { return a + e.kcal; }, 0);
    var sub = s.ts ? fmtTime(s.ts) : (items[0] ? fmtTime(items[0].ts) : '');
    html += '<section class="card meal"><div class="between" style="padding-bottom:4px"><div class="row" style="gap:8px;align-items:baseline"><h2>' + esc(s.name) + '</h2><span class="note">' + sub + '</span></div>' +
      '<div class="row" style="gap:4px"><span style="font-size:14px;font-weight:800">' + fmt(tot) + ' kcal</span>' +
      '<button class="plus" data-act="add" data-sec="' + esc(s.id) + '" aria-label="Add to ' + esc(s.name) + '" style="margin-left:6px">' + I.plus + '</button>' +
      '<button class="x" data-act="delsec" data-sec="' + esc(s.id) + '" aria-label="Remove ' + esc(s.name) + '">' + I.x + '</button></div></div>';
    if (!items.length) html += '<p class="empty">Not logged yet — tap + to add</p>';
    items.forEach(function (e) {
      html += '<div class="item"><div class="row" style="flex-wrap:wrap;gap:4px 8px;min-width:0"><span class="nm">' + esc(e.name) + '</span><span class="chip">' + esc(e.portion) + '</span></div>' +
        '<div class="row" style="gap:0"><span class="kc" style="text-align:right">' + fmt(e.kcal) + '<br><small class="pg">' + Math.round(e.protein || 0) + ' g protein</small></span><button class="x" data-act="delfood" data-id="' + e.id + '" aria-label="Delete ' + esc(e.name) + '">' + I.x + '</button></div></div>';
    });
    html += '</section>';
  });
  var missing = MEALS.filter(function (m) { return !d.sections.some(function (s) { return s.id === m.id; }); });
  html += '<button class="outline" data-act="snack">+ Add a snack</button>';
  if (missing.length) html += '<div class="row" style="flex-wrap:wrap;gap:8px">' + missing.map(function (m) { return '<button class="soft" data-act="restore" data-sec="' + m.id + '">+ ' + m.id + '</button>'; }).join('') + '</div>';
  return html + '<div class="sticky">' + bar({}) + '</div></div>';
}
function header(title, sub, catSvg, bubble) {
  return '<div class="row head" style="gap:12px"><button class="iconbtn" data-act="home" aria-label="Back home">' + I.back + '</button>' +
    '<div style="flex:1;min-width:0"><h1>' + title + '</h1><small>' + sub + '</small></div>' +
    '<div class="row" style="gap:6px">' + (bubble ? '<span class="bubble">' + bubble + '</span>' : '') + catSvg + '</div></div>';
}

/* ================= add food ================= */
var A = null;
var STOP = { a: 1, an: 1, of: 1, bowl: 1, bowls: 1, katori: 1, katoris: 1, cup: 1, cups: 1, glass: 1, glasses: 1, plate: 1, plates: 1, piece: 1, pieces: 1, pc: 1, pcs: 1, slice: 1, slices: 1, serving: 1, servings: 1, with: 1, and: 1, the: 1, mug: 1, scoop: 1, scoops: 1, portion: 1, size: 1, sized: 1 };
var NUMW = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 };
var SIZEW = { small: 0, smol: 0, little: 0, mini: 0, medium: 1, normal: 1, regular: 1, med: 1, large: 2, big: 2, huge: 2 };
function parseQuery(raw) {
  var s = ' ' + raw.toLowerCase().replace(/½/g, ' 0.5 ').replace(/[^a-z0-9.\s]/g, ' ') + ' ';
  var out = { terms: [], qty: null, size: null, grams: null };
  var gm = s.match(/\s(\d+(?:\.\d+)?)\s*(g|gm|gms|gram|grams|ml)\s/);
  if (gm) { out.grams = +gm[1]; s = s.replace(gm[0], ' '); }
  var nm = s.match(/\s(\d+(?:\.\d+)?)\s/);
  if (nm) { out.qty = +nm[1]; s = s.replace(nm[0], ' '); }
  s.split(/\s+/).forEach(function (w) {
    if (!w) return;
    if (NUMW[w] != null) { if (out.qty == null) out.qty = NUMW[w]; return; }
    if (SIZEW[w] != null) { out.size = SIZEW[w]; return; }
    if (STOP[w]) return;
    out.terms.push(w);
  });
  return out;
}
function allFoods() {
  return FOODS.concat(db.customFoods.map(function (f) { return { n: f.n, cat: 'My foods', custom: true, kcal: f.kcal, prot: f.protein || 0, label: f.label, a: '' }; }));
}
function matchTerm(hay, t) {
  if (hay.indexOf(t) >= 0) return true;
  if (t.length > 3 && /s$/.test(t) && hay.indexOf(t.slice(0, -1)) >= 0) return true;
  if (t.length > 4 && /es$/.test(t) && hay.indexOf(t.slice(0, -2)) >= 0) return true;
  return false;
}
function searchFoods(q, filter) {
  var list = allFoods().filter(function (f) { return filter === 'All' || f.cat === filter; });
  if (!q.terms.length) {
    if (filter !== 'All') return list.sort(function (a, b) { return a.n.localeCompare(b.n); });
    return db.recent.map(function (n) { return list.filter(function (f) { return f.n === n; })[0]; }).filter(Boolean);
  }
  var scored = [];
  list.forEach(function (f) {
    var name = f.n.toLowerCase(), hay = name + ' ' + f.a.toLowerCase() + ' ' + f.cat.toLowerCase();
    if (!q.terms.every(function (t) { return matchTerm(hay, t); })) return;
    var sc = 0, t0 = q.terms[0];
    if (name.indexOf(t0) === 0) sc += 4;
    if (name === t0 || name.indexOf(t0 + ' (') === 0) sc += 3;
    if ((' ' + name).indexOf(' ' + t0) >= 0) sc += 2;
    if (q.terms.every(function (t) { return matchTerm(name, t); })) sc += 2;
    if (db.recent.indexOf(f.n) >= 0) sc += 1;
    scored.push({ f: f, sc: sc });
  });
  return scored.sort(function (a, b) { return b.sc - a.sc || a.f.n.length - b.f.n.length; }).slice(0, 40).map(function (x) { return x.f; });
}
function portionsFor(f) {
  if (f.custom) return [{ label: f.label || '1 serving', g: null, kcal: f.kcal, prot: f.prot || 0 }];
  var unit = (f.u === 'C' || f.u === 'G') ? 'ml' : 'g';
  function p(label, g) { return { label: label, g: g, unit: unit, kcal: g * f.k / 100, prot: g * f.p / 100 }; }
  switch (f.u) {
    case 'B': return [p('Small bowl', 150), p('Medium bowl', 250), p('Large bowl', 350)];
    case 'S': return [p('Small plate', 200), p('Medium plate', 300), p('Large plate', 400)];
    case 'C': return [p('Small cup', 100), p('Regular cup', 150), p('Large mug', 250)];
    case 'G': return [p('Small glass', 200), p('Regular glass', 250), p('Large glass', 350)];
    case 'T': return [p('1 tsp', 5), p('1 tbsp', 15)];
    case 'X': return f.w.split(';').map(function (s) { var q = s.split(':'); return p(q[0], +q[1]); });
    default: {
      var w = +f.w, L = f.l || 'piece';
      if (w < 10 || L === 'handful' || L === 'scoop' || L === 'packet' || L === 'bar') return [p('1 ' + L, w)];
      return [p('Small ' + L, Math.round(w * 0.75)), p('Normal ' + L, w), p('Large ' + L, Math.round(w * 1.3))];
    }
  }
}
function defaultIdx(f, size) {
  var n = portionsFor(f).length;
  if (size != null) return n === 3 ? size : n === 2 ? (size === 0 ? 0 : 1) : Math.min(size, n - 1);
  return n === 3 ? 1 : n === 2 && f.u === 'T' ? 1 : 0;
}
function viewAdd(secId) {
  var d = getDay(), sec = d.sections.filter(function (s) { return s.id === secId; })[0];
  if (!sec) { setTimeout(function () { go('#/food'); }); return ''; }
  A = { sec: sec, raw: '', q: parseQuery(''), filter: 'All', sel: null, idx: 0, qty: 1, exact: false, grams: '', results: [], custom: false };
  return '<div class="screen">' +
    '<div class="row" style="gap:12px"><button class="iconbtn" data-act="food" aria-label="Back to food log">' + I.back + '</button><h1 style="font-size:24px;flex:1">Add to ' + esc(sec.name) + '</h1></div>' +
    '<div class="search"><label for="q" class="sr">Search food</label>' + I.search + '<input id="q" data-in="q" type="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Try “2 roti” or “small bowl dal”"></div>' +
    '<div class="chips" id="fchips"></div><div id="addBody"></div></div>';
}
function afterAdd() { if (!A) return; renderChips(); renderAddBody(); }
function renderChips() {
  $('#fchips').innerHTML = FOOD_FILTERS.map(function (c) { return '<button class="fchip' + (A.filter === c ? ' on' : '') + '" data-act="ffilter" data-v="' + c + '" aria-pressed="' + (A.filter === c) + '">' + c + '</button>'; }).join('');
}
function renderAddBody() {
  var el = $('#addBody'); if (!el) return;
  if (A.sel) { el.innerHTML = A.sel.u === 'Q' ? shakePanel() : portionPanel(); return; }
  A.results = searchFoods(A.q, A.filter);
  var html = '';
  if (A.results.length) {
    html += '<div class="card results">' + (!A.q.terms.length && A.filter === 'All' ? '<div class="sec-label eyebrow">Recent</div>' : '') +
      A.results.map(function (f, i) {
        return '<button class="res" data-act="pickfood" data-i="' + i + '"><span style="min-width:0"><b>' + esc(f.n) + '</b><small>' + esc(f.cat) + '</small></span><span class="per">' +
          (f.u === 'Q' ? 'build it' : f.custom ? fmt(f.kcal) + ' kcal · ' + round1(f.prot || 0) + ' g P / ' + esc(f.label) : fmt(f.k) + ' / 100 ' + ((f.u === 'C' || f.u === 'G') ? 'ml' : 'g')) + '</span></button>';
      }).join('') + '</div>';
  } else if (A.q.terms.length) {
    html += '<p class="muted" style="text-align:center;padding:10px 0">No match for “' + esc(A.q.terms.join(' ')) + '” yet.</p>';
  } else {
    html += '<div class="card panel" style="align-items:center;text-align:center;padding:24px 18px">' + cat('side', 72) +
      '<p class="muted" style="font-size:14px">Search anything — “2 roti”, “medium bowl rajma”, “200 g paneer”. Or tap a category above.</p></div>';
  }
  html += A.custom ? customFoodForm() : '<p style="text-align:center;padding:6px 0 4px"><button class="link" data-act="customfood">Can’t find it? Add your own</button></p>';
  el.innerHTML = html;
}
function customFoodForm() {
  var guess = A.q.terms.join(' ');
  return '<div class="card panel"><h3 style="font-size:18px">Add your own food</h3>' +
    '<div class="field"><label for="cfn">Name</label><input id="cfn" value="' + esc(guess ? guess.charAt(0).toUpperCase() + guess.slice(1) : '') + '" placeholder="e.g. Mom’s veg cutlet"></div>' +
    '<div class="grid2"><div class="field"><label for="cfk">Calories</label><input id="cfk" inputmode="numeric" placeholder="kcal"></div>' +
    '<div class="field"><label for="cfp">Protein</label><input id="cfp" inputmode="decimal" placeholder="g (optional)"></div></div>' +
    '<div class="field"><label for="cfl">For</label><input id="cfl" value="1 serving"></div>' +
    '<button class="cta" data-act="savecustomfood">Save to my foods</button></div>';
}
function selectFood(f) {
  A.sel = f; A.exact = false; A.grams = '';
  if (f.u === 'Q') { A.shake = { base: 'water', size: 1, powder: '', add: {} }; renderAddBody(); return; }
  A.idx = defaultIdx(f, A.q.size);
  A.qty = A.q.qty && A.q.qty > 0 ? A.q.qty : 1;
  if (A.q.grams && !f.custom) { A.exact = true; A.grams = A.q.grams; A.qty = 1; }
  renderAddBody();
}
function shakeTotals() {
  var S = A.shake, b = SHAKE_BASES.filter(function (x) { return x.id === S.base; })[0], ml = SHAKE_SIZES[S.size];
  var pw = Math.max(0, num(S.powder) || 0), k = b.k * ml / 100 + pw * POWDER_KCAL_PER_G_PROTEIN, p = b.p * ml / 100 + pw;
  SHAKE_ADDONS.forEach(function (a) { if (S.add[a.id]) { k += a.k; p += a.p; } });
  return { kcal: k, protein: p, powder: pw, base: b, ml: ml };
}
function currentFoodProtein() {
  var f = A.sel; if (!f) return 0;
  if (f.u === 'Q') return shakeTotals().protein;
  if (A.exact) { var g = num(A.grams); return g > 0 ? g * f.p / 100 : 0; }
  return portionsFor(f)[A.idx].prot * A.qty;
}
function addLabel(k) { return 'Add to ' + esc(A.sec.name) + ' · ≈ ' + fmt(k) + ' kcal · ' + Math.round(currentFoodProtein()) + ' g'; }
function currentFoodKcal() {
  var f = A.sel; if (!f) return 0;
  if (f.u === 'Q') { var t = shakeTotals(); return t.powder > 0 ? t.kcal : 0; }
  if (A.exact) { var g = num(A.grams); return g > 0 ? g * f.k / 100 : 0; }
  return portionsFor(f)[A.idx].kcal * A.qty;
}
function qtyStr(q) { return q === 0.5 ? '½' : (q % 1 ? String(q).replace('.5', '½').replace(/^0/, '') : String(q)); }
function portionPanel() {
  var f = A.sel, ps = portionsFor(f), unit = (f.u === 'C' || f.u === 'G') ? 'ml' : 'g';
  var opts = ps.map(function (p, i) {
    var on = !A.exact && i === A.idx;
    return '<button class="opt' + (on ? ' on' : '') + '" data-act="psize" data-i="' + i + '" aria-pressed="' + on + '"><b>' + esc(p.label) + '</b><small>' + (p.g != null ? '≈ ' + p.g + ' ' + p.unit + ' · ' : '') + fmt(p.kcal) + ' kcal · ' + round1(p.prot) + ' g P</small></button>';
  });
  if (!f.custom) opts.push('<button class="opt' + (A.exact ? ' on' : '') + '" data-act="pexact" aria-pressed="' + A.exact + '"><b>Exact amount</b><small>type ' + (unit === 'ml' ? 'ml' : 'grams') + '</small></button>');
  var k = currentFoodKcal();
  return '<div class="card panel">' +
    '<div class="between"><span style="min-width:0"><b style="font-size:16px">' + esc(f.n) + '</b><br><small class="muted">' + esc(f.cat) + (f.custom ? '' : ' · ' + fmt(f.k) + ' kcal · ' + round1(f.p) + ' g protein / 100 ' + unit) + '</small></span><button class="link" data-act="unpick">Change</button></div>' +
    '<div class="between"><h3 style="font-size:18px">How much?</h3><div class="row" style="gap:6px"><span class="bubble">smol or big?</span>' + cat('side', 34) + '</div></div>' +
    '<div class="grid2">' + opts.join('') + '</div>' +
    (A.exact ?
      '<div class="field"><label for="eg">Amount (' + unit + ')</label><input id="eg" data-in="grams" inputmode="decimal" value="' + esc(A.grams) + '" placeholder="e.g. 180"></div>' :
      '<div class="between"><span style="font-size:14px;font-weight:700">Quantity</span><div class="step"><button data-act="qminus" aria-label="Less">−</button><span>' + qtyStr(A.qty) + '</span><button data-act="qplus" aria-label="More">+</button></div></div>') +
    '<p class="note">Approximate — home recipes vary.</p></div>' +
    '<button class="cta sticky" id="addBtn" data-act="addfood"' + (k > 0 ? '' : ' disabled') + '>' + addLabel(k) + '</button>';
}
function shakePanel() {
  var S = A.shake, t = shakeTotals(), k = currentFoodKcal();
  var bases = SHAKE_BASES.map(function (b) { var on = S.base === b.id; return '<button class="fchip' + (on ? ' on' : '') + '" data-act="sbase" data-v="' + b.id + '" aria-pressed="' + on + '">' + b.label + '</button>'; }).join('');
  var sizes = SHAKE_SIZES.map(function (ml, i) { var on = S.size === i; return '<button class="opt' + (on ? ' on' : '') + '" data-act="ssize" data-i="' + i + '" aria-pressed="' + on + '" style="align-items:center"><b>' + ml + ' ml</b><small>' + ['Small', 'Regular', 'Large'][i] + '</small></button>'; }).join('');
  var adds = SHAKE_ADDONS.map(function (a) { var on = !!S.add[a.id]; return '<button class="opt' + (on ? ' on' : '') + '" data-act="sadd" data-v="' + a.id + '" aria-pressed="' + on + '"><b>' + (on ? '✓ ' : '+ ') + a.label + '</b><small>' + a.sub + ' · ' + a.k + ' kcal</small></button>'; }).join('');
  return '<div class="card panel">' +
    '<div class="between"><span><b style="font-size:16px">Protein shake</b><br><small class="muted">Build it your way</small></span><button class="link" data-act="unpick">Change</button></div>' +
    '<div class="field"><label for="spw">Protein from powder (g)</label><input id="spw" data-in="powder" inputmode="decimal" value="' + esc(S.powder) + '" placeholder="from the label, e.g. 24"></div>' +
    '<div class="field"><span style="font-size:13px;font-weight:800">Mixed with</span><div class="chips" style="margin:0 -14px;padding:0 14px">' + bases + '</div></div>' +
    '<div class="grid3">' + sizes + '</div>' +
    '<div class="field"><span style="font-size:13px;font-weight:800">Add-ons</span><div class="grid2">' + adds + '</div></div>' +
    '<p class="note" id="shakeNote">' + shakeNote(t) + '</p></div>' +
    '<button class="cta sticky" id="addBtn" data-act="addfood"' + (k > 0 ? '' : ' disabled') + '>' + addLabel(k) + '</button>';
}
function shakeNote(t) {
  return t.powder > 0 ? 'Total ≈ ' + Math.round(t.protein) + ' g protein (powder ' + round1(t.powder) + ' g + ' + round1(t.protein - t.powder) + ' g from ' + (t.base.id === 'water' ? 'add-ons' : 'milk & add-ons') + '). Powder calories estimated at ~5 kcal per g of protein.' : 'Enter the protein from your powder to continue.';
}
function addFood() {
  var f = A.sel, k = Math.round(currentFoodKcal()), prot = round1(currentFoodProtein());
  if (!(k > 0)) return toast(f.u === 'Q' ? 'Add the protein from your powder' : 'Pick an amount first');
  var portion, grams = null, unit = (f.u === 'C' || f.u === 'G') ? 'ml' : 'g';
  if (f.u === 'Q') {
    var t = shakeTotals(), adds = SHAKE_ADDONS.filter(function (a) { return A.shake.add[a.id]; }).map(function (a) { return a.label.toLowerCase(); });
    portion = round1(t.powder) + ' g powder protein · ' + t.base.label.toLowerCase() + ' ' + t.ml + ' ml' + (adds.length ? ' + ' + adds.join(', ') : '');
    grams = t.ml; unit = 'ml';
  } else if (A.exact) { grams = num(A.grams); portion = fmt(grams) + ' ' + unit; }
  else {
    var p = portionsFor(f)[A.idx];
    portion = (A.qty === 1 ? '' : qtyStr(A.qty) + ' × ') + p.label.charAt(0).toLowerCase() + p.label.slice(1);
    portion = portion.charAt(0).toUpperCase() + portion.slice(1);
    if (p.g != null) grams = Math.round(p.g * A.qty);
  }
  var d = getDay(), now = Date.now();
  d.food.push({ id: uid(), ts: now, sec: A.sec.id, meal: A.sec.name, name: f.n, portion: portion, grams: grams, unit: f.custom ? '' : unit, kcal: k, protein: prot });
  db.recent = [f.n].concat(db.recent.filter(function (n) { return n !== f.n; })).slice(0, 12);
  save();
  go('#/food');
  toast(pick(['Added', 'Logged, nom nom', 'Yum, added'], String(now)) + ' · ' + fmt(k) + ' kcal · ' + Math.round(prot) + ' g protein');
}

/* ================= workout ================= */
var W = null;
function viewWorkout() {
  var d = getDay(), items = d.work.slice().sort(function (a, b) { return a.ts - b.ts; });
  var burnt = items.reduce(function (s, e) { return s + e.kcal; }, 0);
  W = { raw: '', filter: 'All', sel: null, inp: {}, results: [], custom: false };
  var html = '<div class="screen">' + header('Workout', 'Body weight · ' + showWeight() + ' (' + monthName(db.settings.month).slice(0, 3) + ')', '<img class="hcat" src="img-workout.jpg" alt="">', '');
  html += '<section class="card meal"><div class="between" style="padding-bottom:4px"><h2>Done today</h2><span style="font-size:14px;font-weight:800;color:var(--green-ink)">−' + fmt(burnt) + ' kcal</span></div>';
  if (!items.length) html += '<p class="empty">Nothing yet — search below to log one</p>';
  items.forEach(function (e) {
    html += '<div class="item"><div style="min-width:0"><span class="nm">' + esc(e.name) + '</span><br><small class="muted">' + esc(e.detail) + ' · ' + fmtTime(e.ts) + '</small></div>' +
      '<div class="row" style="gap:0"><span class="kc" style="color:var(--green-ink)">−' + fmt(e.kcal) + '</span><button class="x" data-act="delwork" data-id="' + e.id + '" aria-label="Delete ' + esc(e.name) + '">' + I.x + '</button></div></div>';
  });
  html += '</section>';
  html += '<section class="card panel" style="padding:16px"><h2 style="font-size:19px">Log a workout</h2>' +
    '<div class="search"><label for="wq" class="sr">Search workouts</label>' + I.search + '<input id="wq" data-in="wq" type="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Try “incline walk” or “squat”"></div>' +
    '<div class="chips" id="wchips" style="margin:0 -16px;padding:0 16px"></div><div id="wBody" style="display:flex;flex-direction:column;gap:12px"></div></section>';
  return html + '<div class="sticky">' + bar({}) + '</div></div>';
}
function afterWorkout() { if (!W) return; renderWChips(); renderWBody(); }
function renderWChips() {
  $('#wchips').innerHTML = WK_FILTERS.map(function (c) { return '<button class="fchip' + (W.filter === c ? ' on' : '') + '" data-act="wfilter" data-v="' + c + '" aria-pressed="' + (W.filter === c) + '">' + c + '</button>'; }).join('');
}
function allWorkouts() { return WORKOUTS.concat(db.customWorkouts.map(function (c) { return { n: c.n, c: 'My workouts', t: 'custom', kcal: c.kcal }; })); }
function searchWorkouts() {
  var terms = W.raw.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(Boolean);
  var list = allWorkouts().filter(function (w) { return W.filter === 'All' || w.c === W.filter; });
  if (!terms.length) return W.filter === 'All' ? [] : list;
  return list.filter(function (w) { var hay = (w.n + ' ' + (w.a || '') + ' ' + w.c).toLowerCase().replace(/-/g, ' '); return terms.every(function (t) { return matchTerm(hay, t.replace(/-/g, ' ')); }); })
    .sort(function (a, b) { var t = terms[0]; return (b.n.toLowerCase().indexOf(t) === 0) - (a.n.toLowerCase().indexOf(t) === 0) || a.n.length - b.n.length; }).slice(0, 30);
}
function renderWBody() {
  var el = $('#wBody'); if (!el) return;
  if (W.sel) { el.innerHTML = workoutForm(); return; }
  W.results = searchWorkouts();
  var html = '';
  if (W.results.length) html += '<div class="results" style="padding:0;margin:0 -6px">' + W.results.map(function (w, i) {
    return '<button class="res" data-act="pickwork" data-i="' + i + '"><span><b>' + esc(w.n) + '</b><small>' + esc(w.c) + '</small></span></button>'; }).join('') + '</div>';
  else if (W.raw.trim()) html += '<p class="muted" style="text-align:center">No match yet.</p>';
  html += W.custom ? customWorkForm() : '<p style="text-align:center"><button class="link" data-act="customwork">Can’t find it? Add your own</button></p>';
  el.innerHTML = html;
}
function customWorkForm() {
  return '<div class="field"><label for="cwn">Workout name</label><input id="cwn" value="' + esc(W.raw.trim()) + '" placeholder="e.g. Dance class"></div>' +
    '<div class="field"><label for="cwk">Calories burnt</label><input id="cwk" inputmode="numeric" placeholder="kcal"></div>' +
    '<button class="cta green" data-act="savecustomwork">Log it</button>';
}
function selectWorkout(w) {
  W.sel = w;
  var u = db.liftUnit || 'kg';
  if (w.t === 'tread') W.inp = { mode: 'dist', dist: '1', min: '20', speed: String(w.speed), incline: String(w.incline) };
  else if (w.t === 'met') W.inp = { min: '30', int: 1 };
  else if (w.t === 'lift') W.inp = { wt: u === 'kg' ? '10' : '20', unit: u, reps: '12', sets: '3' };
  else if (w.t === 'bw') W.inp = { reps: '12', sets: '3' };
  else if (w.t === 'hold') W.inp = { secs: '30', sets: '3' };
  else W.inp = { kcal: String(w.kcal) };
  renderWBody();
}
function fieldHtml(id, label, val, mode) {
  return '<div class="field"><label for="wf-' + id + '">' + label + '</label><input id="wf-' + id + '" data-in="w-' + id + '" inputmode="' + (mode || 'decimal') + '" value="' + esc(val) + '"></div>';
}
function segHtml(act, opts, cur) {
  return '<div class="seg" role="group">' + opts.map(function (o) { return '<button data-act="' + act + '" data-v="' + o[0] + '" class="' + (String(cur) === String(o[0]) ? 'on' : '') + '" aria-pressed="' + (String(cur) === String(o[0])) + '">' + o[1] + '</button>'; }).join('') + '</div>';
}
function workoutForm() {
  var w = W.sel, v = W.inp, f = '';
  if (w.t === 'tread') {
    f = '<div class="between"><span style="font-size:13px;font-weight:800">Log by</span>' + segHtml('wmode', [['dist', 'Distance'], ['time', 'Time']], v.mode) + '</div>' +
      '<div class="grid3">' + (v.mode === 'dist' ? fieldHtml('dist', 'Km', v.dist) : fieldHtml('min', 'Minutes', v.min, 'numeric')) + fieldHtml('speed', 'Speed km/h', v.speed) + fieldHtml('incline', 'Incline', v.incline) + '</div>' +
      '<p class="note">Treadmill incline level ≈ % slope. Use 0 for flat.</p>';
  } else if (w.t === 'met') {
    f = fieldHtml('min', 'Minutes', v.min, 'numeric') + '<div class="field"><span style="font-size:13px;font-weight:800">How hard?</span>' + segHtml('wint', INTENSITY.map(function (x, i) { return [i, x]; }), v.int) + '</div>';
  } else if (w.t === 'lift') {
    f = '<div class="field"><label for="wf-wt">Weight</label><div class="row" style="gap:8px"><input id="wf-wt" data-in="w-wt" inputmode="decimal" value="' + esc(v.wt) + '" style="flex:1">' + segHtml('wunit', [['kg', 'kg'], ['lb', 'lb']], v.unit) + '</div></div>' +
      '<div class="grid2">' + fieldHtml('reps', 'Reps', v.reps, 'numeric') + fieldHtml('sets', 'Sets', v.sets, 'numeric') + '</div>';
  } else if (w.t === 'bw') {
    f = '<div class="grid2">' + fieldHtml('reps', 'Reps', v.reps, 'numeric') + fieldHtml('sets', 'Sets', v.sets, 'numeric') + '</div>';
  } else if (w.t === 'hold') {
    f = '<div class="grid2">' + fieldHtml('secs', 'Seconds', v.secs, 'numeric') + fieldHtml('sets', 'Sets', v.sets, 'numeric') + '</div>';
  } else {
    f = fieldHtml('kcal', 'Calories burnt', v.kcal, 'numeric');
  }
  var k = workoutKcal();
  return '<div class="between" style="background:var(--bg);border-radius:14px;padding:10px 12px"><span><b style="font-size:16px">' + esc(w.n) + '</b><br><small class="muted">' + esc(w.c) + '</small></span><button class="link" data-act="unpickwork">Change</button></div>' + f +
    '<p class="note" id="wEst" style="font-size:13px">' + estText(k) + '</p>' +
    '<button class="cta green" id="logBtn" data-act="logwork"' + (k > 0 ? '' : ' disabled') + '>Log it · −' + fmt(k) + ' kcal</button>';
}
function estText(k) { return W.sel.t === 'custom' ? 'Saved to My workouts for next time.' : 'Burns about <b style="color:var(--green-ink)">' + fmt(k) + ' kcal</b> at your ' + showWeight() + ' body weight'; }
function workoutKcal() {
  var w = W.sel, v = W.inp, kg = weightKg(), k = 0;
  if (w.t === 'tread') {
    var spd = num(v.speed), G = Math.max(0, num(v.incline) || 0) / 100, S = spd * 1000 / 60;
    var mins = v.mode === 'dist' ? num(v.dist) / spd * 60 : num(v.min);
    var vo2 = w.run ? 0.2 * S + 0.9 * S * G + 3.5 : 0.1 * S + 1.8 * S * G + 3.5;
    k = spd > 0 ? vo2 * kg / 1000 * 5 * mins : 0;
  } else if (w.t === 'met') k = w.mets[v.int] * kg * num(v.min) / 60;
  else if (w.t === 'lift' || w.t === 'bw') {
    var reps = num(v.reps), sets = num(v.sets);
    var load = w.t === 'lift' ? num(v.wt) * (v.unit === 'lb' ? LB : 1) : w.bw * kg;
    var total = reps * sets, activeH = total * (w.s || 4) / 3600, restH = sets * 60 / 3600;
    k = w.met * kg * activeH + 2 * kg * restH + (load > 0 ? load : 0) * 9.81 * w.rom * total / 4184 / 0.25;
  } else if (w.t === 'hold') k = w.met * kg * num(v.secs) * num(v.sets) / 3600;
  else k = num(v.kcal);
  return isFinite(k) && k > 0 ? Math.round(k) : 0;
}
function workoutDetail() {
  var w = W.sel, v = W.inp;
  if (w.t === 'tread') return (v.mode === 'dist' ? num(v.dist) + ' km' : num(v.min) + ' min') + ' · ' + num(v.speed) + ' km/h · incline ' + (num(v.incline) || 0);
  if (w.t === 'met') return num(v.min) + ' min · ' + INTENSITY[v.int].toLowerCase();
  if (w.t === 'lift') return num(v.wt) + ' ' + v.unit + ' × ' + num(v.reps) + ' reps × ' + num(v.sets) + ' sets';
  if (w.t === 'bw') return num(v.reps) + ' reps × ' + num(v.sets) + ' sets';
  if (w.t === 'hold') return num(v.secs) + ' s × ' + num(v.sets) + ' sets';
  return 'Custom';
}
function updateEstimate() {
  var k = workoutKcal(), b = $('#logBtn'), e = $('#wEst');
  if (b) { b.disabled = !(k > 0); b.textContent = 'Log it · −' + fmt(k) + ' kcal'; }
  if (e) e.innerHTML = estText(k);
}
function logWorkout(name, detail, k) {
  var oldNet = totals().net, d = getDay(), now = Date.now();
  d.work.push({ id: uid(), ts: now, name: name, detail: detail, kcal: k });
  save();
  render();
  requestAnimationFrame(function () { burnFx(oldNet); });
  toast(pick(['Zoomies achieved', 'Gym cat approves', 'Burn, baby, burn', 'Look at you go'], String(now)) + ' · −' + fmt(k) + ' kcal');
}


/* ================= workout plan (from her Google Sheet) ================= */
var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
var DAY_FULL = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
function todayAbbr() { var p = dayKey().split('-'); return DAYS[(new Date(+p[0], +p[1] - 1, +p[2]).getDay() + 6) % 7]; }
function parseCSV(text) {
  var rows = [], row = [], f = '', q = false, i, c;
  for (i = 0; i < text.length; i++) {
    c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows;
}
var LIB = {}; WORKOUTS.forEach(function (w) { LIB[w.n] = w; });
var PLAN_MATCH = [
  [/pullover/, { t: 'lift', rom: 0.6, met: 3.5 }], [/\bfl(y|ies|ye)\b/, 'Cable fly'],
  [/dead ?bug/, { t: 'bw', rom: 0.2, bw: 0.3, met: 3, s: 2 }], [/shoulder tap/, { t: 'bw', rom: 0.1, bw: 0.3, met: 3.8, s: 1.5 }],
  [/incline push/, { t: 'bw', rom: 0.3, bw: 0.5, met: 3.5, s: 3 }], [/side plank/, 'Side plank'], [/plank/, 'Plank'], [/wall sit/, 'Wall sit'],
  [/arnold/, 'Arnold press'], [/shoulder press|overhead press/, 'Shoulder press'], [/chest press|bench press/, 'Dumbbell chest press'],
  [/lat pull/, 'Lat pulldown'], [/cable row/, 'Seated cable row'], [/barbell.*row/, 'Barbell row'], [/upright row/, 'Upright row'], [/row/, 'Dumbbell row'],
  [/hammer curl/, 'Hammer curl'], [/leg curl/, 'Leg curl'], [/curl/, 'Bicep curl'], [/lateral raise/, 'Lateral raise'], [/front raise/, 'Front raise'],
  [/overhead tricep|tricep extension/, 'Overhead tricep extension'], [/kickback/, 'Tricep kickbacks'], [/pushdown/, 'Tricep pushdown'],
  [/leg press/, 'Leg press'], [/leg extension/, 'Leg extension'], [/step.?up/, 'Step-ups'], [/calf raise/, 'Calf raises'], [/lunge/, 'Lunges'],
  [/squat/, 'Goblet squat'], [/hip thrust|glute bridge/, 'Hip thrust'], [/deadlift/, 'Deadlift'],
  [/mountain climber/, 'Mountain climbers'], [/bicycle crunch/, 'Bicycle crunches'], [/crunch/, 'Crunches'], [/push.?up/, 'Push-ups'],
  [/burpee/, 'Burpees'], [/jumping jack/, 'Jumping jacks'], [/russian twist/, 'Russian twists'], [/leg raise/, 'Leg raises'], [/pull.?up|chin.?up/, 'Pull-ups']
];
function planParams(name, hold) {
  var n = name.toLowerCase();
  for (var i = 0; i < PLAN_MATCH.length; i++) {
    if (!PLAN_MATCH[i][0].test(n)) continue;
    var m = PLAN_MATCH[i][1], w = typeof m === 'string' ? LIB[m] : m;
    if (w && (hold ? w.t === 'hold' : w.t !== 'hold')) return w;
    break;
  }
  return hold ? { t: 'hold', met: 3.8 } : { t: 'lift', rom: 0.4, met: 3.5 };
}
var CARDIO = {
  incline: { label: 'Incline walk', speed: 5, incline: 5 }, walk: { label: 'Walk', speed: 4.5, incline: 0 },
  cycle: { label: 'Cycling', met: 6.8 }, elliptical: { label: 'Elliptical', met: 5 }, swim: { label: 'Swimming', met: 8.3 },
  dance: { label: 'Dance', met: 4.5 }, other: { label: 'Other cardio', met: 5 }
};
function parsePlan(csv) {
  var plan = {}, cur = null;
  DAYS.forEach(function (d) { plan[d] = { focus: '', title: '', cardio: '', ex: [] }; });
  parseCSV(csv).forEach(function (r) {
    var a = (r[0] || '').trim(), sr = (r[1] || '').trim(), dcol = (r[5] || '').trim();
    var d3 = dcol.slice(0, 1).toUpperCase() + dcol.slice(1, 3).toLowerCase();
    if (plan[d3] && dcol.length <= 9) { plan[d3].focus = (r[6] || '').trim(); plan[d3].cardio = (r[7] || '').trim(); }
    var m = a.match(/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b\s*[:\-–]?\s*(.*)$/i);
    if (m && !sr) { cur = m[1].slice(0, 1).toUpperCase() + m[1].slice(1, 3).toLowerCase(); plan[cur].title = m[2].trim(); return; }
    if (!cur || !a || /^exercise$/i.test(a)) return;
    var core = /^core\s*:\s*/i.test(a), raw = a.replace(/^core\s*:\s*/i, '');
    var note = (raw.match(/\(([^)]*)\)/) || ['', ''])[1], name = raw.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    var nums = sr.match(/\d+(\.\d+)?/g) || [], hold = /\bsec|\bseconds?\b|\d\s*s\b/i.test(sr);
    var link = (r[2] || '').trim();
    plan[cur].ex.push({
      key: cur + '|' + a, name: name, note: note, core: core, sr: sr, link: /^https:\/\//i.test(link) ? link : '',
      hold: hold, each: /each/i.test(sr), sets: +nums[0] || 3, reps: hold ? 0 : (+nums[1] || 10), secs: hold ? (+nums[1] || 30) : 0,
      w: planParams(name, hold)
    });
  });
  DAYS.forEach(function (d) {
    var day = plan[d], t = (day.cardio + ' ' + day.focus).toLowerCase(), m = day.cardio.match(/\d+/);
    day.cmins = m ? +m[0] : 20;
    day.ctype = /incline/.test(day.cardio.toLowerCase()) ? 'incline' : /walk/.test(t) ? 'walk' : /swim/.test(t) ? 'swim' : /cycl|bike/.test(t) ? 'cycle' : /dance|zumba/.test(t) ? 'dance' : 'other';
  });
  return plan;
}
function planCount(p) { return DAYS.reduce(function (s, d) { return s + p[d].ex.length; }, 0); }
var planCsv = (db.plan && db.plan.csv) || window.PLAN_CSV, PLAN = parsePlan(planCsv), planSyncing = false;
if (!planCount(PLAN)) { planCsv = window.PLAN_CSV; PLAN = parsePlan(planCsv); }
db.planEdits = db.planEdits || {};
function syncPlan(manual) {
  if (planSyncing || !window.fetch || !window.PLAN_SHEET_CSV_URL) return;
  planSyncing = true;
  var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 10000);
  fetch(window.PLAN_SHEET_CSV_URL + '&t=' + Date.now(), { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
    .then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); })
    .then(function (txt) {
      var p = parsePlan(txt); if (!planCount(p)) throw new Error('empty');
      var changed = txt !== planCsv; planCsv = txt; PLAN = p; db.plan = { csv: txt, at: Date.now() }; save();
      if (manual) toast(changed ? 'Plan updated from your sheet' : 'Plan is up to date');
      refreshPlanUI(changed);
    })
    .catch(function () { if (manual) toast('Couldn’t reach the sheet — using the saved plan'); })
    .then(function () { clearTimeout(to); planSyncing = false; });
}
function refreshPlanUI(changed) {
  var h = location.hash || '#/', busy = document.activeElement && /INPUT|SELECT/.test(document.activeElement.tagName);
  if (busy) return;
  if (h === '#/plan') { var s = $('#planSync'); if (s) s.textContent = planSyncText(); if (changed) renderPlanBody(); }
  else if ((h === '#/' || h === '') && changed) render();
}
function planSyncText() { return db.plan && db.plan.at ? 'From your sheet · synced ' + (dayKey(new Date(db.plan.at)) === dayKey() ? fmtTime(db.plan.at) : fmtDay(dayKey(new Date(db.plan.at)))) : 'From your Gym sheet'; }
function exVals(ex) {
  var e = db.planEdits[ex.key] || {};
  return { sets: e.sets != null ? e.sets : String(ex.sets), reps: e.reps != null ? e.reps : String(ex.reps), secs: e.secs != null ? e.secs : String(ex.secs), wt: e.wt != null ? e.wt : '', unit: e.unit || db.liftUnit || 'kg' };
}
function cardioVals(d) { var e = db.planEdits[d + '|cardio'] || {}; return { mins: e.mins != null ? e.mins : String(PLAN[d].cmins), type: e.type || PLAN[d].ctype }; }
function exKcal(ex, v) {
  var w = ex.w, kg = weightKg(), sets = num(v.sets), mult = ex.each ? 2 : 1, k;
  if (!(sets > 0)) return 0;
  if (ex.hold) k = w.met * kg * num(v.secs) * sets * mult / 3600;
  else {
    var total = num(v.reps) * sets * mult;
    var load = w.t === 'bw' ? w.bw * kg : (num(v.wt) || 0) * (v.unit === 'lb' ? LB : 1);
    k = w.met * kg * total * (w.s || 4) / 3600 + 2 * kg * sets * 60 / 3600 + Math.max(0, load) * 9.81 * w.rom * total / 4184 / 0.25;
  }
  return isFinite(k) && k > 0 ? Math.max(1, Math.round(k)) : 0;
}
function cardioKcal(v) {
  var c = CARDIO[v.type] || CARDIO.other, mins = num(v.mins), kg = weightKg(), k;
  if (c.speed) { var S = c.speed * 1000 / 60, G = c.incline / 100; k = (0.1 * S + 1.8 * S * G + 3.5) * kg / 1000 * 5 * mins; }
  else k = c.met * kg * mins / 60;
  return isFinite(k) && k > 0 ? Math.round(k) : 0;
}
function exDetail(ex, v) {
  var side = ex.each ? ' each side' : '';
  if (ex.hold) return 'Plan · ' + num(v.secs) + ' s' + side + ' × ' + num(v.sets) + ' sets';
  return 'Plan · ' + (ex.w.t !== 'bw' && num(v.wt) > 0 ? num(v.wt) + ' ' + v.unit + ' × ' : '') + num(v.reps) + ' reps' + side + ' × ' + num(v.sets) + ' sets';
}
function planEntry(key) { var w = getDay().work; for (var i = 0; i < w.length; i++) if (w[i].plan === key) return w[i]; return null; }
var PL = { day: null };
function viewPlan() {
  if (!PL.day) PL.day = todayAbbr();
  return '<div class="screen">' + header('Workout plan', '<span id="planSync">' + planSyncText() + '</span>', '<img class="hcat" src="img-plan.jpg" alt="">', '') +
    '<div class="chips" id="pdays"></div><div id="planBody" style="display:flex;flex-direction:column;gap:14px"></div>' +
    '<div class="sticky" id="barSlot">' + bar({}) + '</div></div>';
}
function afterPlan() { renderPlanDays(); renderPlanBody(); }
function renderPlanDays() {
  var today = todayAbbr();
  $('#pdays').innerHTML = DAYS.map(function (d) {
    var on = PL.day === d;
    return '<button class="fchip' + (on ? ' on' : '') + '" data-act="pday" data-v="' + d + '" aria-pressed="' + on + '">' + d + (d === today ? ' <span class="today-dot" aria-label="today"></span>' : '') + '</button>';
  }).join('');
}
function planProgress(d) {
  var day = PLAN[d], total = day.ex.length + (day.cardio ? 1 : 0), done = 0, kc = 0;
  day.ex.forEach(function (ex) { var e = planEntry(ex.key); if (e) { done++; kc += e.kcal; } });
  if (day.cardio) { var c = planEntry(d + '|cardio'); if (c) { done++; kc += c.kcal; } }
  return { total: total, done: done, kcal: kc };
}
function dayFocus(d) { return PLAN[d].title || PLAN[d].focus || 'No plan'; }
var TICK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function renderPlanBody() {
  var el = $('#planBody'); if (!el) return;
  var d = PL.day, day = PLAN[d], pr = planProgress(d), html = '';
  var rest = /^rest\b/i.test(day.focus) && !day.ex.length;
  html += '<section class="card panel"><span class="eyebrow">' + DAY_FULL[d] + (d === todayAbbr() ? ' · today' : '') + '</span><h2 style="font-size:22px">' + esc(dayFocus(d)) + '</h2>' +
    (pr.total ? '<p class="note" style="font-size:13px">' + pr.done + ' of ' + pr.total + ' done today' + (pr.kcal ? ' · −' + fmt(pr.kcal) + ' kcal' : '') + '</p>' : '') +
    (rest ? '<p class="note" style="font-size:13px">Rest day. Stretch, hydrate, nap like a cat.</p>' : !day.ex.length ? '<p class="note" style="font-size:13px">No exercise list for ' + DAY_FULL[d] + ' in the sheet yet.</p>' : '') +
    (d !== todayAbbr() ? '<p class="note">Ticking logs it to today (' + fmtDay(dayKey()) + ').</p>' : '') + '</section>';
  day.ex.forEach(function (ex, i) {
    var v = exVals(ex), done = !!planEntry(ex.key), k = exKcal(ex, v), f = function (fld, label, val, mode) {
      return '<div class="field"><label for="pf-' + i + '-' + fld + '">' + label + '</label><input id="pf-' + i + '-' + fld + '" data-in="pl" data-i="' + i + '" data-f="' + fld + '" inputmode="' + (mode || 'numeric') + '" value="' + esc(v[fld]) + '"></div>';
    };
    var fields = ex.hold ? f('sets', 'Sets', v.sets) + f('secs', 'Seconds', v.secs) :
      (ex.w.t !== 'bw' ? '<div class="field"><label for="pf-' + i + '-wt">Weight <button class="unit" data-act="punit" data-i="' + i + '" aria-label="Switch weight unit">' + v.unit + '</button></label><input id="pf-' + i + '-wt" data-in="pl" data-i="' + i + '" data-f="wt" inputmode="decimal" placeholder="–" value="' + esc(v.wt) + '"></div>' : '') +
      f('sets', 'Sets', v.sets) + f('reps', 'Reps', v.reps);
    html += '<section class="card pex' + (done ? ' done' : '') + '"><div class="between" style="align-items:flex-start">' +
      '<div style="min-width:0"><b class="nm">' + esc(ex.name) + '</b>' + (ex.core ? ' <span class="chip">Core</span>' : '') + '<br><small class="muted">' + esc(ex.sr) + (ex.note ? ' · ' + esc(ex.note) : '') + '</small></div>' +
      '<button class="pcheck' + (done ? ' on' : '') + '" data-act="ptick" data-i="' + i + '" aria-pressed="' + done + '" aria-label="Mark ' + esc(ex.name) + ' done">' + TICK + '</button></div>' +
      '<div class="grid3">' + fields + '</div>' +
      '<div class="between"><span class="note" id="pk-' + i + '">≈ ' + fmt(k) + ' kcal' + (ex.each ? ' (both sides)' : '') + '</span>' +
      (ex.link ? '<a class="link" href="' + esc(ex.link) + '" target="_blank" rel="noopener">▶ How to</a>' : '') + '</div></section>';
  });
  if (day.cardio) {
    var cv = cardioVals(d), cdone = !!planEntry(d + '|cardio'), ck = cardioKcal(cv);
    html += '<section class="card pex' + (cdone ? ' done' : '') + '"><div class="between" style="align-items:flex-start"><div><b class="nm">Cardio</b><br><small class="muted">' + esc(day.cardio) + '</small></div>' +
      '<button class="pcheck' + (cdone ? ' on' : '') + '" data-act="ptick" data-i="c" aria-pressed="' + cdone + '" aria-label="Mark cardio done">' + TICK + '</button></div>' +
      '<div class="chips" style="margin:0 -14px;padding:0 14px">' + Object.keys(CARDIO).map(function (t) { var on = cv.type === t; return '<button class="fchip' + (on ? ' on' : '') + '" data-act="ctype" data-v="' + t + '" aria-pressed="' + on + '">' + CARDIO[t].label + '</button>'; }).join('') + '</div>' +
      '<div class="grid3"><div class="field"><label for="pf-c-mins">Minutes</label><input id="pf-c-mins" data-in="pl" data-i="c" data-f="mins" inputmode="numeric" value="' + esc(cv.mins) + '"></div></div>' +
      '<span class="note" id="pk-c">≈ ' + fmt(ck) + ' kcal</span></section>';
  }
  html += '<p class="note" style="text-align:center">Did something else? Log it in <button class="link" data-act="workout" style="font-size:12px">Workout</button> · <button class="link" data-act="psync" style="font-size:12px">Refresh from sheet</button></p>';
  el.innerHTML = html;
}
function refreshBar() { var s = $('#barSlot'); if (s) s.innerHTML = bar({}); }
function planItem(i) {
  var d = PL.day;
  if (i === 'c') { var cv = cardioVals(d), c = CARDIO[cv.type] || CARDIO.other; return { key: d + '|cardio', name: c.label, detail: 'Plan · ' + num(cv.mins) + ' min', kcal: cardioKcal(cv) }; }
  var ex = PLAN[d].ex[+i], v = exVals(ex);
  return { key: ex.key, name: ex.name, detail: exDetail(ex, v), kcal: exKcal(ex, v) };
}
function togglePlan(i) {
  var it = planItem(i), day = getDay(), e = planEntry(it.key), oldNet = totals().net;
  if (e) { day.work = day.work.filter(function (x) { return x !== e; }); save(); renderPlanBody(); refreshBar(); toast('Unticked · removed from today’s log'); return; }
  if (!(it.kcal > 0)) return toast('Check the numbers first');
  day.work.push({ id: uid(), ts: Date.now(), name: it.name, detail: it.detail, kcal: it.kcal, plan: it.key });
  save(); renderPlanBody(); refreshBar();
  requestAnimationFrame(function () { burnFx(oldNet); });
  var pr = planProgress(PL.day);
  toast((pr.done === pr.total ? 'Plan complete! Gym cat is proud' : pick(['Ticked', 'Nice one', 'One down', 'Zoomies achieved'], it.key + pr.done)) + ' · −' + fmt(it.kcal) + ' kcal');
}
function planInput(i, fld, val) {
  var key = i === 'c' ? PL.day + '|cardio' : PLAN[PL.day].ex[+i].key;
  db.planEdits[key] = db.planEdits[key] || {}; db.planEdits[key][fld] = val;
  var it = planItem(i), e = planEntry(key), el = $('#pk-' + i);
  if (el) el.textContent = '≈ ' + fmt(it.kcal) + ' kcal' + (i !== 'c' && PLAN[PL.day].ex[+i].each ? ' (both sides)' : '');
  if (e && it.kcal > 0) { e.kcal = it.kcal; e.detail = it.detail; e.name = it.name; refreshBar(); }
  save();
}

/* ================= Excel export ================= */
function exportExcel() {
  if (!window.XLSX) return toast('Excel tool didn’t load — open once with internet');
  var keys = Object.keys(db.days).sort(), food = [], work = [];
  keys.forEach(function (k) {
    var d = db.days[k], label = fmtDay(k, true);
    d.food.slice().sort(function (a, b) { return a.ts - b.ts; }).forEach(function (e) {
      food.push({ 'Date': label, 'Time': fmtTime(e.ts), 'Meal': e.meal, 'Food': e.name, 'Portion': e.portion, 'Approx amount': e.grams != null ? e.grams + ' ' + (e.unit || 'g') : '', 'Calories (kcal)': e.kcal, 'Protein (g)': round1(e.protein || 0) });
    });
    d.work.slice().sort(function (a, b) { return a.ts - b.ts; }).forEach(function (e) {
      work.push({ 'Date': label, 'Time': fmtTime(e.ts), 'Workout': e.name, 'Details': e.detail, 'Calories burnt (kcal)': e.kcal });
    });
  });
  if (!food.length && !work.length) return toast('Nothing to export yet');
  var wb = XLSX.utils.book_new();
  var ws1 = XLSX.utils.json_to_sheet(food, { header: ['Date', 'Time', 'Meal', 'Food', 'Portion', 'Approx amount', 'Calories (kcal)', 'Protein (g)'] });
  ws1['!cols'] = [{ wch: 18 }, { wch: 9 }, { wch: 11 }, { wch: 26 }, { wch: 30 }, { wch: 14 }, { wch: 15 }, { wch: 12 }];
  var ws2 = XLSX.utils.json_to_sheet(work, { header: ['Date', 'Time', 'Workout', 'Details', 'Calories burnt (kcal)'] });
  ws2['!cols'] = [{ wch: 18 }, { wch: 9 }, { wch: 26 }, { wch: 34 }, { wch: 20 }];
  XLSX.utils.book_append_sheet(wb, ws1, 'Food');
  XLSX.utils.book_append_sheet(wb, ws2, 'Workout');
  var out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  var type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  var name = 'calorie-log-' + dayKey() + '.xlsx';
  var blob = new Blob([out], { type: type });
  var file = null;
  try { file = new File([blob], name, { type: type }); } catch (e) {}
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: 'Calorie log' }).catch(function (e) { if (e && e.name !== 'AbortError') download(blob, name); });
  } else download(blob, name);
}
function download(blob, name) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
}

/* ================= events ================= */
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  var act = b.dataset.act, d;
  switch (act) {
    case 'home': go('#/'); break;
    case 'food': go('#/food'); break;
    case 'workout': go('#/workout'); break;
    case 'plan': PL.day = null; go('#/plan'); break;
    case 'pday': PL.day = b.dataset.v; renderPlanDays(); renderPlanBody(); break;
    case 'ptick': togglePlan(b.dataset.i); break;
    case 'psync': syncPlan(true); break;
    case 'ctype': planInput('c', 'type', b.dataset.v); renderPlanBody(); break;
    case 'punit': {
      e.preventDefault();
      var pex = PLAN[PL.day].ex[+b.dataset.i], pv = exVals(pex), nu = pv.unit === 'kg' ? 'lb' : 'kg', pw = num(pv.wt);
      db.liftUnit = nu; planInput(b.dataset.i, 'unit', nu);
      if (pw > 0) planInput(b.dataset.i, 'wt', String(round1(nu === 'lb' ? pw / LB : pw * LB)));
      renderPlanBody(); break;
    }
    case 'setup': setupUnit = null; go('#/setup'); break;
    case 'sunit': {
      var inp = $('#sw'), v = num(inp.value), was = setupUnit;
      setupUnit = b.dataset.v;
      if (v > 0 && was !== setupUnit) inp.value = round1(setupUnit === 'lb' ? v / LB : v * LB);
      b.parentNode.querySelectorAll('button').forEach(function (x) { var on = x.dataset.v === setupUnit; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      break;
    }
    case 'savesetup': saveSetup(); break;
    case 'hidebanner': db.hideBanner = true; save(); render(); break;
    case 'excel': exportExcel(); break;
    case 'add': go('#/add/' + encodeURIComponent(b.dataset.sec)); break;
    case 'snack': {
      d = getDay(); var id = 's' + Date.now();
      var n = d.sections.filter(function (s) { return /^Snack/.test(s.name); }).length;
      d.sections.push({ id: id, name: n ? 'Snack ' + (n + 1) : 'Snack', ts: Date.now() });
      save(); go('#/add/' + encodeURIComponent(id)); break;
    }
    case 'restore': d = getDay(); d.sections.push({ id: b.dataset.sec, name: b.dataset.sec }); save(); render(); break;
    case 'delsec': {
      d = getDay(); var sid = b.dataset.sec, sec = d.sections.filter(function (s) { return s.id === sid; })[0];
      var cnt = d.food.filter(function (x) { return x.sec === sid; }).length;
      var doIt = function () { d.sections = d.sections.filter(function (s) { return s.id !== sid; }); d.food = d.food.filter(function (x) { return x.sec !== sid; }); save(); render(); };
      if (cnt) sheet('Remove ' + sec.name + '?', 'Its ' + cnt + (cnt === 1 ? ' item' : ' items') + ' will be removed from today too.', 'Remove', doIt); else doIt();
      break;
    }
    case 'delfood': case 'delwork': {
      d = getDay(); var list = act === 'delfood' ? d.food : d.work, idx = -1;
      list.forEach(function (x, i) { if (x.id === b.dataset.id) idx = i; });
      if (idx < 0) break;
      var gone = list.splice(idx, 1)[0]; save(); render();
      toast('Removed ' + gone.name, function () { list.splice(idx, 0, gone); save(); render(); });
      break;
    }
    case 'undo': { var t = $('#toast'); if (t._undo) { t._undo(); t._undo = null; t.classList.remove('show'); } break; }
    case 'ffilter': A.filter = b.dataset.v; A.sel = null; renderChips(); renderAddBody(); break;
    case 'pickfood': selectFood(A.results[+b.dataset.i]); break;
    case 'unpick': A.sel = null; renderAddBody(); var qi = $('#q'); if (qi) qi.focus(); break;
    case 'psize': A.exact = false; A.idx = +b.dataset.i; renderAddBody(); break;
    case 'sbase': A.shake.base = b.dataset.v; renderAddBody(); break;
    case 'ssize': A.shake.size = +b.dataset.i; renderAddBody(); break;
    case 'sadd': A.shake.add[b.dataset.v] = !A.shake.add[b.dataset.v]; renderAddBody(); break;
    case 'pexact': A.exact = true; renderAddBody(); var eg = $('#eg'); if (eg) eg.focus(); break;
    case 'qminus': A.qty = Math.max(0.5, A.qty - (A.qty <= 1 ? 0.5 : 1)); renderAddBody(); break;
    case 'qplus': A.qty = A.qty < 1 ? 1 : A.qty + 1; renderAddBody(); break;
    case 'addfood': addFood(); break;
    case 'customfood': A.custom = true; renderAddBody(); break;
    case 'savecustomfood': {
      var nm = $('#cfn').value.trim(), kc = Math.round(num($('#cfk').value)), lb = $('#cfl').value.trim() || '1 serving', pt = $('#cfp').value.trim() === '' ? 0 : round1(num($('#cfp').value));
      if (!nm) return toast('Give it a name');
      if (!(kc > 0)) return toast('Add the calories');
      if (!(pt >= 0 && pt <= 300)) return toast('Protein should be between 0 and 300 g');
      db.customFoods = db.customFoods.filter(function (f) { return f.n !== nm; }).concat([{ n: nm, kcal: kc, protein: pt, label: lb }]);
      save(); A.custom = false;
      selectFood({ n: nm, cat: 'My foods', custom: true, kcal: kc, prot: pt, label: lb, a: '' });
      break;
    }
    case 'wfilter': W.filter = b.dataset.v; W.sel = null; renderWChips(); renderWBody(); break;
    case 'pickwork': selectWorkout(W.results[+b.dataset.i]); break;
    case 'unpickwork': W.sel = null; renderWBody(); break;
    case 'wmode': W.inp.mode = b.dataset.v; renderWBody(); break;
    case 'wint': W.inp.int = +b.dataset.v; renderWBody(); break;
    case 'wunit': {
      var was2 = W.inp.unit, wv = num(W.inp.wt); W.inp.unit = b.dataset.v; db.liftUnit = W.inp.unit; save();
      if (wv > 0 && was2 !== W.inp.unit) W.inp.wt = String(round1(W.inp.unit === 'lb' ? wv / LB : wv * LB));
      renderWBody(); break;
    }
    case 'logwork': { var k = workoutKcal(); if (k > 0) logWorkout(W.sel.n, workoutDetail(), k); break; }
    case 'customwork': W.custom = true; renderWBody(); break;
    case 'savecustomwork': {
      var wn = $('#cwn').value.trim(), wk = Math.round(num($('#cwk').value));
      if (!wn) return toast('Give it a name');
      if (!(wk > 0)) return toast('Add the calories burnt');
      db.customWorkouts = db.customWorkouts.filter(function (c) { return c.n !== wn; }).concat([{ n: wn, kcal: wk }]);
      save(); logWorkout(wn, 'Custom', wk); break;
    }
  }
});
document.addEventListener('input', function (e) {
  var k = e.target.dataset && e.target.dataset.in; if (!k) return;
  if (k === 'q') { A.raw = e.target.value; A.q = parseQuery(A.raw); A.sel = null; A.custom = false; renderAddBody(); }
  else if (k === 'grams' || k === 'powder') {
    if (k === 'grams') A.grams = e.target.value; else A.shake.powder = e.target.value;
    var kc = currentFoodKcal(), b = $('#addBtn'), n = $('#shakeNote');
    if (b) { b.disabled = !(kc > 0); b.innerHTML = addLabel(kc); }
    if (n) n.textContent = shakeNote(shakeTotals());
  }
  else if (k === 'wq') { W.raw = e.target.value; W.sel = null; W.custom = false; renderWBody(); }
  else if (k.indexOf('w-') === 0) { W.inp[k.slice(2)] = e.target.value; updateEstimate(); }
  else if (k === 'pl') planInput(e.target.dataset.i, e.target.dataset.f, e.target.value);
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target.id === 'q' && A && A.results[0]) { e.target.blur(); selectFood(A.results[0]); }
  if (e.key === 'Enter' && e.target.id === 'wq' && W && W.results[0]) { e.target.blur(); selectWorkout(W.results[0]); }
});

/* test hook (harmless) */
window.__cc = { db: function () { return db; }, parseQuery: parseQuery, portionsFor: portionsFor, foods: FOODS, dayKey: dayKey, plan: function () { return PLAN; }, parsePlan: parsePlan };

render();
syncPlan(false);
document.addEventListener('visibilitychange', function () { if (!document.hidden && (!db.plan || Date.now() - db.plan.at > 30 * 60e3)) syncPlan(false); });
})();
