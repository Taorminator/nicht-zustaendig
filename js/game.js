/* NICHT ZUSTÄNDIG! – Spiellogik und Oberfläche. Der Zustand S ist reines JSON und wird gespeichert. */
(() => {
'use strict';
const D = window.DATA, A = window.Art, K = D.klammer;
const $ = s => document.querySelector(s);
const stage = $('#stage');
const L = { pm: $('#l-pm'), app: $('#l-app'), cases: $('#l-cases'), kl: $('#l-kl'), modal: $('#l-modal'), full: $('#l-full') };
{ const d = document.createElement('div'); d.id = 'l-menu'; stage.appendChild(d); L.menu = d; }
const KEY = 'nz-save-1', OKEY = 'nz-opt';
const nDays = () => (S && S.lvl === 2 ? 15 : 10), M2 = () => !!S && S.lvl === 2, dd = () => (M2() ? S.day - 8 : S.day);
let S = null;
const R = { modal: null, app: null, menu: null, bub: null, bubT: 0, tut: -1, spawn: 0, fresh: 0, prHero: null, mood: 0, splash: true, h: null, b: null };
let opt = { mute: false, hot: false, mus: true };

/* ---------- Kleinkram ---------- */
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
const cache = {};
const pic = (k, f) => cache[k] || (cache[k] = f().toDataURL());
const por = id => pic('p' + id, () => A.portrait(id));
const ico = id => pic('i' + id, () => A.icon(id));
const klImg = m => pic('k' + m, () => A.klammer(m));
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const eur = n => (n < 0 ? '−' : '') + Math.abs(Math.round(n)).toLocaleString('de-DE') + ' €';
const sg = n => (n > 0 ? '+' : '−') + Math.abs(n).toLocaleString('de-DE');
const cos = a => a[Math.floor(Math.random() * a.length)];
function rnd() { S.r = (S.r + 0x6D2B79F5) | 0; let t = S.r; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const H = id => D.heroes[id];
const hero = id => S.heroes.find(h => h.id === id);
const active = id => { const h = hero(id); return !!h && !h.leaving; };
const best = l => l.slice().sort((a, b) => b.status - a.status)[0];
const tops = () => best(S.heroes.filter(h => H(h.id).solo)) || best(S.heroes);
const charts = () => S.heroes.map(h => ({ id: h.id, own: 1, name: H(h.id).name, status: h.status })).concat(S.rivals.map(r => ({ id: r.id, name: D.rivals.find(x => x.id === r.id).name, status: r.status }))).sort((a, b) => b.status - a.status);
function fill(t, hid) {
  const d = hid && H(hid), tp = S.heroes.length ? H(tops().id).name : 'niemand';
  return t.replace(/\{h\}/g, d ? d.name : '').replace(/\{(er|Er|ihn|ihm|sein)\}/g, (m, k) => (d && d.p ? d.p[k] : k)).replace(/\{top\}/g, tp);
}

/* ---------- Ton ---------- */
let AC;
function tone(f, t0, d, type = 'square', v = .05) { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); }
const SND = {
  ding: () => { tone(880, 0, .12); tone(1320, .1, .22); }, chord: () => { tone(196, 0, .45, 'sawtooth', .06); tone(147, 0, .45, 'sawtooth', .06); },
  ok: () => { tone(660, 0, .08); tone(990, .07, .14); }, bad: () => { tone(220, 0, .15); tone(165, .12, .28); }, click: () => tone(1200, 0, .03, 'square', .03),
  cash: () => { tone(1568, 0, .06); tone(2093, .06, .16); }, tada: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .32, 'triangle', .07)),
  stamp: () => { tone(90, 0, .25, 'sawtooth', .12); tone(60, .02, .3, 'square', .1); }, tick: () => tone(1000, 0, .04, 'square', .04),
};
function audio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended' && !document.hidden) AC.resume(); } catch (e) {} return AC; }
function snd(k) { if (opt.mute || !audio()) return; try { SND[k] && SND[k](); } catch (e) {} }

/* ---------- Musik: Warteschleife in C-Dur, bei knapper Frist schneller ---------- */
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
const MCH = [[48, 59, 64, 67], [45, 60, 64, 67], [50, 60, 65, 69], [43, 59, 62, 65]];
const MEL = [[76, 0, 79, 76, 0, 74, 72, 0], [72, 0, 76, 72, 0, 69, 0, 0], [77, 0, 81, 77, 0, 76, 74, 0], [74, 0, 71, 0, 74, 0, 79, 0],
  [84, 0, 83, 79, 0, 76, 0, 79], [81, 0, 79, 76, 0, 72, 0, 0], [77, 0, 76, 74, 0, 77, 81, 0], [79, 0, 0, 74, 71, 0, 67, 0]];
const MUS = { t: 0, i: 0, loop: 0 };
// Stufe 2: Chefetagen-Jazz. Dm7 – G7 – Cmaj7 – A7, geswingt, mit laufendem Bass
const JB = [[38, 41, 45, 44], [43, 47, 50, 49], [48, 52, 55, 46], [45, 49, 52, 51]];
const JC = [[65, 69, 72, 76], [65, 69, 71, 76], [64, 67, 71, 74], [61, 64, 67, 71]];
const JM = [[74, 0, 77, 81, 0, 79, 77, 0], [79, 0, 77, 74, 71, 0, 69, 0], [72, 0, 0, 76, 79, 0, 83, 0], [81, 0, 79, 0, 76, 73, 0, 0],
  [0, 74, 77, 81, 84, 0, 81, 0], [83, 0, 80, 79, 0, 77, 74, 0], [76, 0, 0, 0, 79, 76, 72, 0], [73, 0, 76, 79, 0, 82, 81, 0]];
function mnote(m, t, d, type, v) { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = hz(m); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .03); }
function music() {
  if (!AC || opt.mute || !opt.mus || AC.state !== 'running' || document.hidden) return;
  const urgent = S && !R.splash && S.phase === 'day' && !paused() && S.open.some(o => o.left / o.total < .28);
  const jazz = M2() && !R.splash;
  const e = 60 / (jazz ? (urgent ? 172 : 126) : urgent ? 144 : 106) / 2;
  if (MUS.t < AC.currentTime) MUS.t = AC.currentTime + .06;
  while (jazz && MUS.t < AC.currentTime + .3) {
    const bar = MUS.i >> 3, pos = MUS.i & 7, k = bar % 4, t = MUS.t;
    if (!(pos % 2)) { mnote(JB[k][pos >> 1], t, e * 1.9, 'triangle', .1); mnote(103, t, .05, 'square', .004); }
    if (pos === 3 || pos === 7) mnote(103, t, .03, 'square', .003);
    if (pos === 3 || (pos === 6 && bar % 2)) JC[k].forEach(n => mnote(n, t, e * 1.1, 'triangle', .02));
    const m = MUS.loop % 3 === 2 ? 0 : JM[bar][pos]; if (m) { mnote(m, t, e * 2.2, 'triangle', .05); mnote(m, t, e * 1.2, 'sine', .03); }
    MUS.t += e * (pos % 2 ? .68 : 1.32); MUS.i = (MUS.i + 1) % 64; if (!MUS.i) MUS.loop++;
  }
  while (MUS.t < AC.currentTime + .3) {
    const bar = MUS.i >> 3, pos = MUS.i & 7, c = MCH[bar % 4], t = MUS.t;
    if (pos === 0 || pos === 4) mnote(c[0] - 12, t, e * 1.7, 'triangle', .085);
    if (pos === 3 || pos === 7) mnote(c[0] - 5, t, e * .9, 'triangle', .07);
    if (pos === 2 || pos === 5) for (let k = 1; k < 4; k++) mnote(c[k], t, e * .8, 'square', .011);
    if (pos % 2) mnote(96, t, .03, 'square', .006);
    const m = MUS.loop % 3 === 2 ? 0 : MEL[bar][pos]; if (m) mnote(m, t, e * 1.8, 'square', .026);
    MUS.t += e * (pos % 2 ? .9 : 1.1); MUS.i = (MUS.i + 1) % 64; if (!MUS.i) MUS.loop++;
  }
}

/* ---------- Bausteine ---------- */
const win = (cls, title, body, style = '', attr = '') => { const x = /^pm/.test(cls) ? ['exit', 'Dienst beenden'] : /^app/.test(cls) ? ['appclose', 'Schließen'] : null; return `<div class="win ${cls}" style="${style}" ${attr}><div class="wi"><div class="tb${x ? ' hx' : ''}">${title}${x ? `<span class="x" data-act="${x[0]}" title="${x[1]}"></span>` : ''}</div>${body}</div></div>`; };
const dlg = (title, body, style = '', cls = '') => `<div class="win dlg ${cls}" style="${style}"><div class="wi"><div class="tb">${title}</div>${body}</div></div>`;
const bar = (v, cls = '') => `<div class="bar ${cls}"><i style="width:${clamp(v)}%"></i></div>`;
const chipHtml = ch => (ch && ch.length ? `<div class="fx">${ch.map(c => `<span class="${c[1] ? 'g' : 'r'}">${c[0]}</span>`).join('')}</div>` : '');

let PORT = false, SH = 480, READY = false;
function fit() {
  const de = document.documentElement, vw = de.clientWidth || innerWidth, vh = de.clientHeight || innerHeight;
  const p = vw / vh < .8, w = p ? 320 : 640, h = p ? Math.max(500, Math.min(760, Math.round(320 * vh / vw))) : 480;
  const s = Math.min(vw / w, vh / h);
  stage.style.width = w + 'px'; stage.style.height = h + 'px'; stage.style.setProperty('--sh', h + 'px');
  stage.style.transform = `translate(-50%,-50%) scale(${s})`;
  const ch = p !== PORT || h !== SH; PORT = p; SH = h; stage.classList.toggle('port', p);
  if (ch && READY && !R.splash) rAll();
}

/* ---------- Spielstand ---------- */
function fresh(seed) {
  return { v: 2, seed, r: seed, day: 1, kasse: 10000, ruf: 50, verd: 5, streik: 15, nr: 0,
    heroes: Object.keys(D.heroes).filter(k => D.heroes[k].start).map(k => ({ id: k, status: D.heroes[k].status, gear: D.heroes[k].gear })),
    rivals: D.rivals.map(r => ({ id: r.id, status: r.status })), cands: D.cands.slice(), fundus: D.fundus0.map(x => ({ n: x.n, v: x.v })),
    merch: {}, flags: {}, later: [], used: [], todo: [], open: [], total: 0, doneToday: 0, prLeft: 2, klLeft: 2, phase: 'day', sold: 0, done: 0, miss: 0 };
}
function save() { if (S && S.phase !== 'end') return store.set(KEY, S); }

/* ---------- Wirkungen ---------- */
function applyFx(e, hid) {
  const out = []; if (!e) return out;
  const add = (t, good) => out.push([t, good]);
  if (e.kasse) { S.kasse += e.kasse; add('Kasse ' + sg(e.kasse) + ' €', e.kasse > 0); }
  if (e.ruf) { S.ruf = clamp(S.ruf + e.ruf); add('Ruf ' + sg(e.ruf), e.ruf > 0); }
  if (e.verd) { S.verd = clamp(S.verd + e.verd); add('Verdacht ' + sg(e.verd), e.verd < 0); }
  if (e.streik) { S.streik = clamp(S.streik + e.streik); add('Streiklaune ' + sg(e.streik), e.streik < 0); }
  const per = (m, key, label) => {
    if (m == null) return; const map = typeof m === 'number' ? { [hid || 'top']: m } : m;
    for (const k in map) {
      const list = k === 'all' ? S.heroes : [k === 'top' ? tops() : hero(k)].filter(Boolean); if (!list.length) continue;
      list.forEach(h => { h[key] = clamp(h[key] + map[k]); });
      add(`${label} ${k === 'all' ? 'aller Helden' : H(list[0].id).name} ${sg(map[k])}`, map[k] > 0);
    }
  };
  per(e.st, 'status', 'Beliebtheit'); per(e.gear, 'gear', 'Ausrüstung');
  if (e.gearSet != null) { const h = hero(hid); if (h) { toFundus(h); h.gear = e.gearSet; add(`Ausrüstung ${H(h.id).name}: ${e.gearSet} %`, true); } }
  if (e.rival != null) {
    const map = typeof e.rival === 'number' ? { all: e.rival } : e.rival;
    for (const k in map) { S.rivals.forEach(r => { if (k === 'all' || r.id === k) r.status = clamp(r.status + map[k]); }); add(`Konkurrenz ${sg(map[k])}`, map[k] < 0); }
  }
  if (e.flag) S.flags[e.flag] = 1;
  if (e.later) S.later.push({ day: S.day + e.later[0], id: e.later[1] });
  if (e.fundus) { S.fundus.push({ n: e.fundus.n, v: e.fundus.v }); add('Fundus +1', true); }
  if (e.out) { const h = hero(e.out); if (h) { h.leaving = 1; add(`${H(h.id).name} scheidet aus`, false); } }
  if (e.hire) { const d = H(e.hire); S.cands = S.cands.filter(x => x !== e.hire); S.heroes.push({ id: e.hire, status: d.status, gear: d.gear }); add(`Neu im Dienst: ${d.name}`, true); }
  return out;
}
function toFundus(h) { const d = H(h.id); if (S.fundus.length < 7) S.fundus.push({ n: `${d.gearName} von ${d.name.replace(/^Die /, 'den ')}, getragen`, v: 120 + h.status * 6 }); }
const merchInc = (h, m) => Math.round(h.status * (4.99 - m.p) * 2.4 * (.55 + m.q / 220) / 10) * 10;
function dead() { return S.kasse < -4000 ? 'pleite' : S.ruf <= 0 ? 'ruf' : S.verd >= 100 ? 'verd' : S.streik >= 100 ? 'streik' : null; }

/* ---------- Tagesablauf ---------- */
function okCase(id) {
  const c = D.cases[id]; if (!c) return false;
  if (c.hero && c.hero !== '*' && !active(c.hero)) return false;
  if (c.hero === '*' && !S.heroes.some(h => H(h.id).solo && !h.leaving)) return false;
  if (c.need && !S.flags[c.need]) return false;
  if (c.needMerch && !Object.keys(S.merch).length) return false;
  if (c.needSold && S.sold < c.needSold) return false;
  if (c.minStreik && S.streik < c.minStreik) return false;
  if (c.cast && !S.cands.length) return false;
  return true;
}
const unread = () => (S.mails || []).filter(m => !m.read).length;
function mail(k) { S.mails = S.mails || []; if (S.mails.some(m => m.k === k)) return false; S.mails.unshift({ k, day: S.day, read: 0 }); return true; }
function offers() {
  let pool = D.kauf.filter(k => active(k.hero)); const out = [];
  while (out.length < 2 && pool.length) { const k = pool[Math.floor(rnd() * pool.length)]; out.push({ id: k.id }); pool = pool.filter(x => x.hero !== k.hero); }
  S.offers = out;
}
function buildDay() {
  const d = S.day, ids = [];
  S.later = S.later.filter(l => { if (l.day <= d) { ids.push(l.id); return false; } return true; });
  (D.scripted[d] || []).forEach(id => ids.push(id));
  const list = ids.filter(okCase), free = a => a.filter(id => !S.used.includes(id) && okCase(id)); let pool = M2() ? free(D.random2) : free(D.random); if (M2() && pool.length < 3) pool = pool.concat(free(D.random));
  while (list.length < D.perDay(d) && pool.length) {
    const id = pool.splice(Math.floor(rnd() * pool.length), 1)[0]; S.used.push(id);
    const max = /final$/.test(list[list.length - 1] || '') ? list.length - 1 : list.length;
    list.splice(Math.floor(rnd() * (max + 1)), 0, id);
  }
  S.todo = list; S.total = list.length; S.doneToday = 0; S.open = [];
}
function startDay() {
  S.phase = 'day'; buildDay(); offers(); R.app = null; R.spawn = 1.5;
  let neu = 0; for (let d = 1; d <= S.day; d++) (D.mailDays[d] || []).forEach(k => { if (mail(k)) neu++; });
  if (S.day >= 2) S.flags.ff = 1;
  save(); rAll();
  if (S.day === 1 && !S.flags.tut) { R.tut = 0; tutStep(); } else say(`${D.days[S.day - 1]}, Tag ${S.day} von ${nDays()}. ${neu ? cos(K.post) : cos(K.neu)}`, 0, neu ? 7 : 5);
}
function tutStep() {
  if (R.tut >= K.tut.length) { R.tut = -1; S.flags.tut = 1; R.bub = null; R.spawn = .6; rKl(); return; }
  say(K.tut[R.tut], R.tut === 2 ? 1 : 0, 0, [['Weiter', 'tut'], ['Ja, ja.', 'tutskip']]);
}
function spawn() {
  while (S.todo.length && !okCase(S.todo[0])) { S.todo.shift(); S.total--; }
  if (!S.todo.length || S.open.length >= 3) return;
  const id = S.todo.shift(), c = D.cases[id];
  let hid = c.hero || null;
  if (hid === '*') hid = pick(S.heroes.filter(h => H(h.id).solo && !h.leaving)).id;
  const fr = Math.round((c.frist || 52) * (1 - (dd() - 1) * .025));
  const used = S.open.map(o => o.slot); let slot = 0; while (used.includes(slot)) slot++;
  S.open.push({ id, hid, left: fr, total: fr, slot, n: ++S.nr });
  R.fresh = S.nr; R.spawn = 15 - dd() * .5; snd('ding'); L.app.classList.remove('front');
  if ((S.day === 4 || S.day === 8) && S.doneToday === 1 && !S.flags['gpf' + S.day]) { S.flags['gpf' + S.day] = 1; setTimeout(gpf, 3500); }
  rCases(); rHud();
}
function paused() { return !!(R.modal && !R.modal.nopause) || R.tut >= 0 || !!R.menu; }
function tick() {
  if (!S || R.splash || S.phase !== 'day' || paused()) return;
  const dt = .1; R.spawn -= dt;
  for (const o of S.open) {
    o.left -= dt;
    const el = L.cases.querySelector(`[data-n="${o.n}"] .prog`);
    if (el) { const f = clamp(1 - o.left / o.total, 0, 1); el.firstChild.style.width = `calc(${f * 100}% - 2px)`; el.classList.toggle('hotp', f > .72); }
    if (o.left < 9 && !o.warned) { o.warned = 1; snd('tick'); say(cos(K.eng), 2, 5); }
  }
  const exp = S.open.find(o => o.left <= 0); if (exp) return missed(exp);
  if (S.todo.length && S.open.length < 3 && R.spawn <= 0) spawn();
  if (!S.todo.length && !S.open.length && !R.modal) endDay();
}
const caseOpts = o => { const c = D.cases[o.id]; return c.cast ? S.cands.map(id => [`${H(id).name} einstellen`, H(id).hired, { hire: id }]) : c.o; };
function closeCase(o) { S.open = S.open.filter(x => x !== o); S.doneToday++; }
function choose(n, i, pre) {
  const o = S.open.find(x => x.n === +n); if (!o || R.modal) return;
  const op = caseOpts(o)[i]; if (!op) return;
  let text = op[1], e = op[2];
  if (e.fn === 'solo') { const h = tops(); if (h.gear >= 45) { text = D.finale.ok; e = { ruf: 10, st: { top: 10 } }; } else { text = D.finale.bad; e = { ruf: -9, st: { top: -8 } }; } }
  text = (pre || '') + fill(text, o.hid);
  closeCase(o); S.done++;
  const ch = applyFx(e, o.hid), good = ch.filter(c => c[1]).length, badn = ch.length - good;
  snd(badn > good ? 'bad' : 'ok'); rCases(); rHud();
  note(badn > good ? 'warn' : good ? 'ok' : 'info', `Vermerk zu Vorgang ${nr(o)}`, text, ch, () => {
    if (Math.random() < .3) say(cos(badn > good ? K.mies : K.gut), badn > good ? 1 : 0, 5);
    if (!S.open.length) R.spawn = Math.min(R.spawn, R.app ? 7 : 1.2);
    after();
  });
}
function missed(o) {
  const c = D.cases[o.id]; closeCase(o); S.miss++;
  const ch = applyFx(c.miss[1], o.hid); snd('chord'); rCases(); rHud();
  note('stop', 'FRISTVERSÄUMNIS', fill(c.miss[0], o.hid), ch, () => { say(cos(K.miss), 1, 5); if (!S.open.length) R.spawn = Math.min(R.spawn, 1.2); after(); }, 'Mea culpa');
}
function after() {
  const k = dead(); if (k) return ending(k);
  save(); rAll();
  if (S.kasse < 0 && !R.wArm) { R.wArm = 1; say(cos(K.arm), 2, 7); }
  else if (S.verd >= 70 && !R.wVerd) { R.wVerd = 1; say(cos(K.verd), 2, 7); }
  else if (S.streik >= 70 && !R.wStreik) { R.wStreik = 1; say(cos(K.streik), 2, 7); }
}
function gpf() {
  if (!S || S.phase !== 'day' || R.splash) return;
  if (R.modal || R.tut >= 0) return void setTimeout(gpf, 2500);
  snd('chord');
  R.modal = { nopause: 1, html: dlg('Anwendungsfehler', `<div class="mb"><img src="${ico('stop')}"><div class="tx"><b>HELDENAKT.EXE</b> hat eine allgemeine Schutzverletzung in Modul <b>CAPE.DLL</b> bei 0001:0815 verursacht.<br><br>Ihre Fristen laufen selbstverständlich weiter.</div></div><div class="mbb"><button class="btn def" data-act="close">Schließen</button><button class="btn" data-act="gpf2">Ignorieren</button></div>`, 'width:360px', 'gpf'), then: () => rAll() };
  rModal();
}

function endDay() {
  S.phase = 'report'; const lines = []; let sum = 0;
  const add = (t, amt) => { lines.push([t, amt || 0]); if (amt) { S.kasse += amt; sum += amt; } };
  const strike = S.streik >= 70;
  if (strike) add('Dienst nach Vorschrift: Die Helden lesen vor jedem Einsatz die Vorschrift. Ganz.');
  S.heroes.forEach(h => {
    const d = H(h.id), opa = S.flags.opa && h.id === 'duper'; let p = .4 + .55 * h.gear / 100; if (strike) p -= .25; if (opa) p -= .15;
    if (rnd() < p) { add(`<b>${d.name}</b> ${pick(d.ok)}`, Math.round((700 + h.status * 12) / 10) * 10); h.status = clamp(h.status + 2); S.ruf = clamp(S.ruf + 1); }
    else { add(`<b>${d.name}</b> ${pick(d.bad)}`, -ri(3, 8) * 100); h.status = clamp(h.status - 3); S.ruf = clamp(S.ruf - 2); }
    h.gear = clamp(Math.round(h.gear - ri(6, 12) * d.wear * (opa ? 1.5 : 1)));
  });
  for (const id of Object.keys(S.merch)) {
    const h = hero(id), m = S.merch[id]; if (!h) { delete S.merch[id]; continue; }
    add(`Sockenverkauf „${H(id).name}“`, merchInc(h, m));
    if (m.q < 45 && rnd() < .3) { add('Reklamationen: Die Socken färben ab. Auf Füße, Teppiche und Haustiere.', -250); S.ruf = clamp(S.ruf - 2); }
  }
  if (hero('spinner') && rnd() < .5) { add('Spinnerman hat wieder etwas gepostet. Die Pressestelle „ordnet ein“.'); S.ruf = clamp(S.ruf - 2); }
  add('Gehälter, Miete, Kaffee, Formulare', -(S.heroes.reduce((a, h) => a + H(h.id).pay, 0) + 300));
  S.heroes = S.heroes.filter(h => { if (!h.leaving) return true; add(`<b>${H(h.id).name}</b> räumt den Spind. Der Locher fehlt seitdem.`); delete S.merch[h.id]; return false; });
  S.rivals.forEach(r => { r.status = clamp(r.status + ri(-1, 3)); });
  S.prLeft = 2; S.klLeft = 2; S.tmLeft = 2; S.sum = sum; (S.team || []).forEach(t => { t.l = clamp(t.l + 4); });
  snd('cash');
  const body = `<div class="rl">${lines.map((l, i) => `<div style="animation-delay:${i * .22}s"><span>${l[0]}</span>${l[1] ? `<i class="${l[1] > 0 ? 'g' : 'r'}">${sg(l[1])} €</i>` : ''}</div>`).join('')}<div class="sum" style="animation-delay:${lines.length * .22}s"><span>Tagesergebnis</span><i class="${sum >= 0 ? 'g' : 'r'}">${sg(sum)} €</i></div></div><div class="mbb" style="padding-top:8px"><button class="btn def" data-act="close">${S.day >= nDays() ? 'Akte schließen' : 'Feierabend'}</button></div>`;
  R.modal = { html: dlg(`Tagesabschluss – ${D.days[S.day - 1]}, Tag ${S.day} von ${nDays()}`, body, '', 'rep'), then: () => { const k = dead(); if (k) return ending(k); S.phase = 'abend'; save(); rAll(); say(cos(K.abend), 0, 7); } };
  rAll(); rModal();
}
function nextDay() { if (S.phase !== 'abend') return; if (S.day >= nDays()) return ending(M2() ? 'ende2' : 'ende'); S.day++; R.wArm = R.wVerd = R.wStreik = 0; startDay(); }

/* ---------- Anzeige ---------- */
const nr = o => `${String(o.n).padStart(4, '0')}/${S.day}`;
function clockStr() { const m = S.phase === 'day' ? Math.round((S.total ? S.doneToday / S.total : 0) * 480 / 5) * 5 : 480; return `${String(8 + Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }
function rHud() {
  if (!S) { L.pm.innerHTML = ''; L.menu.innerHTML = ''; return; }
  const menus = { datei: [['save', 'Speichern'], ['new', 'Neue Probezeit…'], ['shred', 'Akte vernichten…'], 0, ['exit', 'Beenden…']], opt: [['mute', `Ton: ${opt.mute ? 'aus' : 'an'}`], ['mus', `Musik: ${opt.mus ? 'an' : 'aus'}`], ['hot', `Farbschema: ${opt.hot ? 'Behördengrau' : 'Hotdog-Stand'}`], 0, ['nokl', 'Schnippy abschalten', 1]], hilfe: [['kl', 'Tipp von Schnippy'], ['about', 'Info…']].concat(S.flags.ff ? [0, ['ffshop', 'FristFuchs24 (Anzeige)']] : []) };
  const drop = R.menu ? `<div class="drop">${menus[R.menu].map(m => (m ? `<div class="${m[2] ? 'dis' : ''}" data-act="${m[0]}">${m[1]}</div>` : '<hr>')).join('')}</div>` : '';
  const m = (k, t) => `<span class="${R.menu === k ? 'on' : ''}" data-act="menu" data-arg="${k}"><u>${t[0]}</u>${t.slice(1)}</span>`;
  const post = S.todo.length + S.open.length;
  const hud = `<div class="cell ${S.kasse < 0 ? 'alarm' : ''}">Kasse <b class="${S.kasse < 0 ? 'neg' : ''}">${eur(S.kasse)}</b></div>
    <div class="cell ${S.ruf <= 20 ? 'alarm' : ''}">Ruf ${bar(S.ruf)}<b>${S.ruf}</b></div>
    <div class="cell ${S.verd >= 75 ? 'alarm' : ''}">Verdacht ${bar(S.verd, 'r')}<b>${S.verd}</b></div>
    <div class="cell ${S.streik >= 75 ? 'alarm' : ''}">${PORT ? 'Streik' : 'Streiklaune'} ${bar(S.streik, 'r')}<b>${S.streik}</b></div>
    ${S.phase === 'abend' ? `<button class="btn def" data-act="next">${S.day >= nDays() ? 'Zur Abschlussprüfung ▶' : 'Nächster Arbeitstag ▶'}</button>` : `<div class="cell" style="margin-left:auto">Vorgänge <b>${post}</b></div>`}`;
  const icons = PORT ? [['akte', 'Akte'], ['presse', 'Presse'], ['merch', 'Merch'], ['klein', 'Anzeigen', S.fundus.length], ['post', 'Post', unread()]] : [['akte', 'Heldenakte'], ['presse', 'Pressestelle'], ['merch', 'Merch'], ['klein', 'Kleinkram-Anzeigen', S.fundus.length], ['post', 'Post', unread()]];
  if (M2()) icons.push(['team', 'Team']);
  L.pm.innerHTML = win('pm', PORT ? (M2() ? 'Referatsleitung Innendienst' : 'Innendienst Spezialkräfte') : (M2() ? 'Programm-Manager – Referatsleitung Innendienst Spezialkräfte' : 'Programm-Manager – Innendienst Spezialkräfte'), `<div class="menubar">${m('datei', 'Datei')}${m('opt', 'Optionen')}${m('hilfe', 'Hilfe')}<span class="pz" data-act="pause" title="Ausstempeln (Taste P)">Pause</span><span class="clock">${D.days[S.day - 1]}, Tag ${S.day}/${nDays()} · ${clockStr()}${PORT ? '' : ' Uhr'}</span></div><div class="hud">${hud}</div>`)
    + win('grp' + (M2() ? ' g6' : ''), 'Programme', `<div class="gb">${icons.map(i => `<div class="ico" data-act="app" data-arg="${i[0]}"><img src="${ico(i[0])}"><span>${i[1]}</span>${i[2] ? `<b class="n">${i[2]}</b>` : ''}</div>`).join('')}</div>`);
  L.menu.innerHTML = drop;
  { const d = L.menu.firstChild, o = L.pm.querySelector('.menubar span.on'); if (d && o) { let x = 0, y = o.offsetHeight, el = o; while (el && el !== stage) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } d.style.left = Math.min(x, (PORT ? 320 : 640) - d.offsetWidth - 2) + 'px'; d.style.top = y + 'px'; } }
}
function caseHtml(o, top, idx) {
  const c = D.cases[o.id], img = c.ic ? ico(c.ic) : por(o.hid), opts = caseOpts(o);
  const cards = c.cast ? `<div class="cands">${S.cands.map(id => `<div class="cand"><img src="${por(id)}"><b>${H(id).name}</b><br>${H(id).cv}</div>`).join('')}</div>` : '';
  const f = clamp(1 - o.left / o.total, 0, 1);
  const body = `<div class="cb"><div class="ch"><img src="${img}"><div><b>Von:</b> ${fill(c.from, o.hid)}<br><b>Betreff:</b> ${fill(c.re, o.hid)}</div></div>
    <div class="ct">${c.ic === 'finn' ? 'Hi,' : M2() ? 'Sehr geehrte Referatsleitung,' : 'Sehr geehrte Sachbearbeitung,'}<br>${fill(c.t, o.hid)}${cards}<div class="sig">${c.sig || ''}</div></div>
    <div class="frist">Frist: <div class="prog ${f > .72 ? 'hotp' : ''}"><i style="width:calc(${f * 100}% - 2px)"></i></div>${M2() && !c.nodel ? `<button class="btn sm zb" data-act="deleg" data-arg="${o.n}" title="Ein Untergebener entscheidet. Irgendwie.">Delegieren</button>` : ''}${o.zb ? '<span class="zbst">Zwischenbescheid erteilt</span>' : S.flags.ff ? `<button class="btn sm zb" data-act="zb" data-arg="${o.n}" title="Zwischenbescheid: setzt die Frist zurück">Wegatmen (${S.zb || 0})</button>` : ''}</div></div>
    <div class="cbtns">${opts.map((op, i) => `<button class="btn" data-act="opt" data-arg="${o.n},${i}">${top ? `<u>${i + 1}</u>&nbsp; ` : ''}${fill(op[0], o.hid)}</button>`).join('')}</div>`;
  return win(`case ${top ? '' : 'off'} ${R.fresh === o.n ? 'new' : ''}`, `Vorgang ${nr(o)}`, body, `--s:${PORT ? idx : o.slot}`, `data-n="${o.n}"`);
}
function rCases() {
  if (!S) { L.cases.innerHTML = ''; return; }
  L.cases.innerHTML = S.open.map((o, i) => caseHtml(o, i === S.open.length - 1, i)).join(''); R.fresh = 0;
  L.cases.querySelectorAll('.case').forEach(el => { const t = el.offsetTop, h = el.offsetHeight, lim = PORT ? SH - 64 : 476; if (t + h > lim) el.style.top = Math.max(PORT ? 86 : 60, lim - h) + 'px'; });
}
function rModal() { L.modal.classList.toggle('on', !!R.modal); L.modal.innerHTML = R.modal ? R.modal.html : ''; }
function rKl() {
  if (R.splash || !S || S.phase === 'end') { L.kl.innerHTML = ''; return; }
  const b = R.bub;
  L.kl.innerHTML = (b ? `<div class="bub">${b.btns ? '' : '<span class="x" data-act="hush">×</span>'}${b.t}${b.btns ? `<div class="bb">${b.btns.map((x, i) => `<button class="btn sm ${i ? '' : 'def'}" data-act="${x[1]}">${x[0]}</button>`).join('')}</div>` : ''}</div>` : '') + `<img class="kl" src="${klImg(b ? R.mood : 0)}" data-act="kl" title="Schnippy">`;
}
function say(t, mood = 0, secs = 6, btns) { clearTimeout(R.bubT); R.bub = { t, btns }; R.mood = mood; rKl(); if (secs) R.bubT = setTimeout(() => { R.bub = null; rKl(); }, secs * 1000); }
function note(icon, title, text, ch, then, btn) {
  R.modal = { html: dlg(title, `<div class="mb"><img src="${ico(icon)}"><div class="tx">${text}${chipHtml(ch)}</div></div><div class="mbb"><button class="btn def" data-act="close">${btn || cos(D.okBtn)}</button></div>`, 'width:390px'), then };
  rModal();
}
function rAll() { look(); rHud(); rApp(); rCases(); rKl(); rModal(); }

/* ---------- Programme ---------- */
function rApp() {
  if (!S || !R.app) { L.app.innerHTML = ''; return; }
  let title, body;
  if (R.app === 'akte') {
    title = 'Heldenakte – [PERSONAL.DBF]';
    body = S.heroes.map(h => { const d = H(h.id); return `<div class="row"><img src="${por(h.id)}"><div class="nm"><b>${d.name}</b>${h.leaving ? ' (räumt den Spind)' : ''}<small>${d.sub}</small></div><div class="bars"><div><span>Beliebtheit</span>${bar(h.status)}</div><div><span>Ausrüstung</span>${bar(h.gear, 'b')}</div></div><div class="rb"><button class="btn sm" data-act="shop" data-arg="${h.id}">Ausrüsten…</button>${M2() ? `<button class="btn sm" data-act="fire" data-arg="${h.id}" ${h.leaving || S.heroes.filter(x => !x.leaving).length <= 2 ? 'disabled' : ''}>Absetzen</button>` : ''}</div></div>`; }).join('')
      + `<div class="note">Gut ausgerüstete Helden schaffen ihre Einsätze. Die anderen schaffen Kollateralschäden.</div>`;
  } else if (R.app === 'presse') {
    title = 'Pressestelle – [HELDEN-CHARTS.TXT]';
    if (!R.prHero || !hero(R.prHero)) R.prHero = best(S.heroes).id;
    const ch = charts(), topRival = ch.find(x => !x.own);
    body = `<div class="cols"><div><div class="note"><b>Helden-Charts</b> (amtlich beglaubigt)</div><div class="list">${ch.map((x, i) => `<div class="${x.own ? 'own' : ''} ${x.id === R.prHero ? 'sel' : ''}" ${x.own ? `data-act="prsel" data-arg="${x.id}"` : ''}>${i + 1}. ${x.name}${x.own ? '' : ' (Konkurrenz)'}<i>${x.status}</i></div>`).join('')}</div><div class="note">Fett: Ihre Leute. Anklicken, um jemanden auszuwählen.<br>Pressekontingent heute: <b>${S.prLeft} von 2</b></div></div>
      <div><div class="note"><b>Maßnahme für ${H(R.prHero).name}</b></div><div class="acts">${D.pr.map(a => `<button class="btn" data-act="pr" data-arg="${a.id}" ${S.prLeft ? '' : 'disabled'}><b>${a.l} (${eur(a.cost)})</b>${a.id === 'dreck' ? `Ziel: ${topRival.name}. ` : ''}${a.d}</button>`).join('')}</div></div></div>`;
  } else if (R.app === 'merch') {
    title = 'Merch – [SOCKEN.XLS]';
    body = `<div class="note">Fan-Socken, Verkaufspreis amtlich festgesetzt auf 4,99 €. Je beliebter der Held, desto mehr Paare.</div>` + S.heroes.map(h => { const d = H(h.id), m = S.merch[h.id];
      return `<div class="row"><img src="${por(h.id)}"><div class="nm"><b>${d.name}</b><small>${m ? `Einkauf ${m.p.toFixed(2).replace('.', ',')} € je Paar · Güte ${m.q} % · bringt etwa ${eur(merchInc(h, m))} am Tag` : 'Noch keine Kollektion. Die Konkurrenz hat schon Bettwäsche.'}</small></div>${m ? '<b>läuft</b>' : `<button class="btn sm" data-act="haggle" data-arg="${h.id}">Auflegen (500 €)…</button>`}</div>`; }).join('');
  } else if (R.app === 'team') {
    title = 'Team – [UNTERGEB.DBF]';
    body = `<div class="note">Ihre Untergebenen. Führungsmaßnahmen heute: <b>${S.tmLeft} von 2</b>. Wer keine Laune mehr hat, schreibt eine Überlastungsanzeige.</div>` + S.team.map(t => { const d = D.team[t.id]; return `<div class="row"><img src="${ico(d.ic)}"><div class="nm"><b>${d.name}</b><small>${d.sub}</small></div><div class="bars"><div><span>Laune</span>${bar(t.l, t.l < 25 ? 'r' : '')}</div></div><div class="rb"><button class="btn sm" data-act="lead" data-arg="${t.id}" ${S.tmLeft ? '' : 'disabled'}>Führen…</button></div></div>`; }).join('')
      + `<div class="note">Tipp der Personalstelle: Delegieren Sie Vorgänge. Das kostet nur die Laune anderer.</div>`;
  } else if (R.app === 'post') {
    title = 'Post – [EINGANG.MBX]';
    const ms = S.mails || [];
    body = `<div class="note">Ungelesen: <b>${unread()}</b>. Löschen ist nicht vorgesehen. Die Aufbewahrungsfrist beträgt zehn Jahre.</div>` + (ms.length ? ms.map(m => { const d = D.mails[m.k]; return `<div class="item mail ${m.read ? '' : 'neu'}"><img src="${ico(m.read ? 'post2' : 'post')}"><span><b>${d.from.split(' &lt;')[0]}</b><br>${d.re}</span><small>${D.days[m.day - 1]}, Tag ${m.day}</small><button class="btn sm" data-act="mread" data-arg="${m.k}">Lesen</button></div>`; }).join('') : '<div class="note">Keine Nachrichten. Genießen Sie es. Es bleibt nicht so.</div>');
  } else {
    title = 'Kleinkram-Anzeigen – [FUNDUS.LST]';
    body = `<div class="note">Was im Fundus liegt, kann weg. Inserate heute: <b>${S.klLeft} von 2</b></div>` + (S.fundus.length ? S.fundus.map((f, i) => `<div class="item"><span>${f.n}</span><b>VB ${eur(f.v)}</b><button class="btn sm" data-act="sell" data-arg="${i}" ${S.klLeft ? '' : 'disabled'}>Inserieren</button></div>`).join('') : '<div class="note">Der Fundus ist leer. Neue Ausrüstung kaufen, dann wandert die alte hierher.</div>')
      + `<div class="note" style="margin-top:6px"><b>Angebote in Ihrer Nähe</b> (gebraucht, ohne Gewähr, ohne Rücknahme, ohne Worte)</div>` + ((S.offers || []).length ? S.offers.map((o, i) => { const k = D.kauf.find(x => x.id === o.id), h = hero(k.hero); return `<div class="item kauf"><span><b>${k.n}</b><br><small>${k.who} · für ${H(k.hero).name}${h ? ` (Ausrüstung jetzt ${h.gear} %)` : ''} · Zustand laut Anzeige: „${k.zu}“</small></span><b>${eur(k.cost)}</b><button class="btn sm" data-act="kauf" data-arg="${i}" ${o.sold || !h ? 'disabled' : ''}>${o.sold ? 'Abgeholt' : 'Kaufen'}</button></div>`; }).join('') : '<div class="note">Heute nichts. Nur ein Klavier zum Selbstabholen, 4. Stock.</div>');
  }
  L.app.innerHTML = win('app', title, `<div class="ab">${body}<div class="mbb" style="padding:6px 0 0"><button class="btn" data-act="appclose">Schließen</button></div></div>`);
}
function shopDlg(hid) {
  const d = H(hid);
  R.modal = { html: dlg(`Bestellung: ${d.gearName}`, `<div class="mb"><img src="${por(hid)}" style="width:48px;height:48px;border:1px solid #000"><div class="tx">Neue Ausrüstung für <b>${d.name}</b>. Die alte wandert in den Fundus. Bei wem bestellen Sie?</div></div><div class="mbb col">${D.shops.map(s => `<button class="btn" data-act="buy" data-arg="${hid},${s.id}"><b>${s.n} – ${eur(s.cost)}</b><br><span style="font-weight:400">${s.d}</span></button>`).join('')}<button class="btn" data-act="close" style="text-align:center">Lieber doch nicht</button></div>`, 'width:400px'), then: () => rAll() };
  rModal();
}
function leadDlg(tid) {
  const d = D.team[tid];
  R.modal = { html: dlg(`Führungsmaßnahme: ${d.name}`, `<div class="mb"><img src="${ico(d.ic)}"><div class="tx">Wie möchten Sie <b>${d.name}</b> heute führen? Die Maßnahme wird dokumentiert. Von ${d.name}.</div></div><div class="mbb col">${D.boss.map(b => `<button class="btn" data-act="boss" data-arg="${tid},${b.id}"><b>${b.l}</b><br><span style="font-weight:400">${b.d}</span></button>`).join('')}<button class="btn" data-act="close" style="text-align:center">Heute mal nicht</button></div>`, 'width:400px'), then: () => rAll() };
  rModal();
}
function haggleDlg() {
  const h = R.h, d = H(h.hid), end = h.pat <= 0;
  R.modal = { html: dlg('Ferngespräch nach Shenzhen (R-Gespräch abgelehnt)', `<div class="chat"><img src="${ico('li')}" style="float:left;margin:0 8px 2px 0"><span class="who">Frau Li:</span> ${h.line}</div>
    <div class="terms"><div class="cell">Einkauf <b>${h.price.toFixed(2).replace('.', ',')} €</b></div><div class="cell">Güte <b>${h.q} %</b></div><div class="cell">Geduld <b>${'●'.repeat(Math.max(0, h.pat))}${'○'.repeat(3 - Math.max(0, h.pat))}</b></div></div>
    <div class="mbb" style="padding-top:8px">${end ? '' : `<button class="btn" data-act="hfeil">Feilschen</button><button class="btn" data-act="hdin" ${h.d >= 2 ? 'disabled' : ''}>DIN-Siegel verlangen</button>`}<button class="btn def" data-act="hdeal">Unterschreiben (500 €)</button>${end ? '' : '<button class="btn" data-act="close">Auflegen</button>'}</div>`, 'width:430px'), then: () => rAll() };
  rModal();
}
function buyerDlg() {
  const b = R.b, it = S.fundus[b.idx];
  const btns = b.gone ? '<button class="btn def" data-act="close">Anzeige bleibt drin</button>' : b.scam ? `<button class="btn" data-act="baccept">Annehmen (${eur(b.offer)})</button><button class="btn def" data-act="close">Blockieren</button>` : `<button class="btn def" data-act="baccept">Annehmen (${eur(b.offer)})</button>${b.round < 2 ? '<button class="btn" data-act="bcounter">„Preis ist VB, nicht geschenkt.“</button>' : ''}<button class="btn" data-act="close">Blockieren</button>`;
  R.modal = { html: dlg('Kleinkram-Anzeigen – 1 neue Nachricht', `<div class="note" style="padding:8px 10px 0"><b>Ihre Anzeige:</b> ${it.n} · VB ${eur(it.v)}</div><div class="chat"><span class="who">${b.who.n}:</span> ${b.line}${b.gone ? '' : `<br><b>Angebot: ${eur(b.offer)}</b>`}</div><div class="mbb" style="padding-top:8px">${btns}</div>`, 'width:420px'), then: () => rAll() };
  rModal();
}

/* ---------- Ende ---------- */
/* ---------- FristFuchs24: Zwischenbescheide ---------- */
const FF = D.ff;
function mailDlg(k) {
  const m = D.mails[k], isFF = !!m.ff; snd('click');
  R.modal = { html: dlg('Post – Nachricht', `<div class="ffm"><div class="ffh"><img src="${ico(m.ic || 'post')}"><div><b>Von:</b> ${m.from}<br><b>Betreff:</b> ${m.re}</div></div><div class="fft">${m.t}</div>${isFF ? `<div class="ffs">${FF.small} <a data-act="ffunsub">Abmelden</a></div>` : ''}</div>
    <div class="mbb">${isFF ? `<button class="btn def" data-act="ffshop">${m.yes}</button><button class="btn" data-act="ffno">${m.no}</button>` : `<button class="btn def" data-act="mclose">${m.btn || 'Abheften'}</button>`}</div>`, 'width:400px', 'ff'), then: () => rAll() };
  rModal();
}
function ffShop() {
  const n = S.zb || 0, full = n >= 3;
  R.modal = { html: dlg('FristFuchs24 – Ihr Warenkorb (wurde für Sie gefüllt)', `<div class="ffm"><div class="ffh"><img src="${ico('fuchs')}"><div><b>Zwischenbescheid</b> (Original, fast)<br>${FF.what}</div></div>
    <div class="ffhot">${FF.hot}</div>
    <div class="ffck" data-act="ffabo"><i>X</i><span>${FF.abo}</span></div>
    <div class="ffn">Ihr Vorrat: <b>${n} von 3</b>${full ? ' – ' + FF.full : ''}</div></div>
    <div class="mbb col"><button class="btn def" data-act="ffbuy" data-arg="1" ${full ? 'disabled' : ''}>1 Zwischenbescheid – ${eur(FF.p1)}</button><button class="btn" data-act="ffbuy" data-arg="3" ${n ? 'disabled' : ''}>Sparpaket: 3 zum Preis von 3 – ${eur(FF.p1 * 3)}</button></div>
    <div class="ffs c"><a data-act="ffno">${FF.no}</a></div>`, 'width:380px', 'ff'), then: () => rAll() };
  rModal();
}
function ffPay(k) {
  const amt = FF.p1 * k, vd = FF.verd * k;
  S.kasse -= amt; S.verd = clamp(S.verd + vd); S.zb = (S.zb || 0) + k; snd('cash'); rHud();
  const btc = (amt / 71000).toFixed(4).replace('.', ',');
  R.modal = { html: dlg('ÜBERWEIS.EXE – Auftrag wird ausgeführt', `<div class="ffm"><table class="fftx"><tr><td>Auftraggeber</td><td>${FF.payer}</td></tr><tr><td>Empfänger</td><td class="mono">${FF.addr}</td></tr><tr><td>Betrag</td><td>${eur(amt)} = ${btc} BTC <small>(${FF.kurs})</small></td></tr><tr><td>Zweck</td><td>${FF.zweck}</td></tr></table>
    <div class="prog ffp"><i></i></div><div class="ffsteps">${FF.steps.map((t, i) => `<div style="animation-delay:${.5 + i * .65}s">${t}</div>`).join('')}</div></div>
    <div class="mbb ffgo" style="animation-delay:${.6 + FF.steps.length * .65}s"><button class="btn def" data-act="ffdone" data-arg="${k}">Quittung abheften</button></div>`, 'width:390px', 'ff'), then: () => rAll() };
  rModal();
}

function ending(kind) {
  const ch = charts(), pos = ch.findIndex(x => x.own) + 1, own = S.heroes.reduce((a, h) => a + h.status, 0);
  S.score = 0; const score = S.score = Math.round(S.kasse / 100 + S.ruf * 2 + own / 2 + (pos === 1 ? 40 : pos === 2 ? 20 : 0) - S.verd - S.streik / 2 - S.miss * 5);
  const lv2 = M2(); if (lv2) S.score = S.score + Math.round(S.team.reduce((a, t) => a + t.l, 0) / 6); const score2 = S.score;
  const ov = D.over[kind], rk = (lv2 ? D.lvl2.ranks : D.ranks).find(r => score2 >= r.min);
  S.phase = 'end'; S.over = kind; store.set(KEY, S); R.modal = null; R.bub = null; R.app = null;
  const rows = [['Kasse', eur(S.kasse)], ['Ruf des Amts', S.ruf], ['Verdacht der Innenrevision', S.verd], ['Streiklaune', S.streik], ['Bester Held in den Charts', pos ? `Platz ${pos}` : '–'], ['Vorgänge erledigt / Fristen versäumt', `${S.done} / ${S.miss}`], ['Punkte laut Beurteilungsbogen', score2]];
  if (lv2) rows.splice(4, 0, ['Laune des Teams', Math.round(S.team.reduce((a, t) => a + t.l, 0) / S.team.length)], ['Nebentätigkeit', kind === 'ende2' ? 'Erzschurke (genehmigt)' : 'wird geprüft']);
  L.full.innerHTML = dlg(ov ? (lv2 ? 'Führungsaufgabe vorzeitig beendet' : 'Probezeit vorzeitig beendet') : lv2 ? 'Beurteilung der Führungskraft (durch das Team)' : 'Abschlussprüfung durch den Rechnungshof', `<div class="cb2"><h1>DIENSTZEUGNIS</h1><h2>Innendienst Spezialkräfte · ${ov ? `${lv2 ? 'Referatsleitung · ' : ''}ausgeschieden an Tag ${S.day} von ${nDays()}` : `${lv2 ? 'Referatsleitung · ' : ''}${nDays()} von ${nDays()} Arbeitstagen überstanden`}</h2>
    <div class="rank">${ov ? ov.t : rk.t}</div><p>${ov ? ov.s : rk.s}</p>
    <table>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
    <img class="seal" src="${pic('seal', A.seal)}"></div><div class="mbb" style="padding-top:8px">${kind === 'ende' ? '<button class="btn def" data-act="promo">Beförderung annehmen ▶</button><button class="btn" data-act="new">Neue Probezeit</button>' : '<button class="btn def" data-act="new">Neue Probezeit beantragen</button>'}<button class="btn" data-act="quit">Zum Titelbild</button></div>`, '', 'cert');
  L.full.classList.add('on'); rAll(); snd(ov ? 'chord' : 'tada');
}
function title() {
  S = null; R.splash = true; R.modal = null; R.app = null; R.menu = null; R.bub = null; R.tut = -1; clearTimeout(R.bubT);
  const sv = store.get(KEY), has = sv && sv.v === 2;
  L.full.innerHTML = `<div class="splash">
    <div class="stamp">NICHT<br>ZUSTÄNDIG!</div>
    <div class="sub">Die Superhelden-Verwaltungs-Simulation</div>
    ${win('smenu', 'Dienstantritt', `<p>Die Welt geht unter. Bitte ziehen Sie eine Nummer.</p><div class="mbb col"><button class="btn def" data-act="new">Dienst antreten</button>${has ? `<button class="btn" data-act="cont">${sv.phase === 'end' ? 'Dienstzeugnis ansehen' : `Dienst fortsetzen (Tag ${sv.day} von ${sv.lvl === 2 ? 15 : 10})`}</button><button class="btn" data-act="tshred">Akte vernichten…</button>` : ''}</div><div class="shq"><p>Die Akte wird vernichtet, nach DIN 66399. Eine Wiederherstellung ist nicht vorgesehen. Auch nicht für Sie.</p><div class="mbb col"><button class="btn" data-act="shred2">Schreddern</button><button class="btn def" data-act="tshredno">Doch nicht</button></div></div>`)}
    <div class="bub">${cos(K.splash)}</div><img class="kl" src="${klImg(1)}" data-act="splashkl">
  </div>`;
  L.full.classList.add('on'); rAll();
  setTimeout(() => { if (R.splash) { stage.classList.add('shake'); snd('stamp'); setTimeout(() => stage.classList.remove('shake'), 450); } }, 1150);
}
function begin(state) { S = state; R.splash = false; R.wArm = R.wVerd = R.wStreik = 0; L.full.classList.remove('on'); L.full.innerHTML = ''; snd('tada'); }

/* ---------- Aktionen ---------- */
const acts = {
  new() { if (S && S.phase !== 'end' && !R.splash) { R.menu = null; R.modal = { html: dlg('Neue Probezeit', `<div class="mb"><img src="${ico('warn')}"><div class="tx">Der laufende Spielstand wird überschrieben. Ein Widerspruch ist nicht vorgesehen.</div></div><div class="mbb"><button class="btn" data-act="new2">Neu anfangen</button><button class="btn def" data-act="close">Abbrechen</button></div>`, 'width:340px'), then: () => rAll() }; return rAll(); } acts.new2(); },
  new2() { const q = new URLSearchParams(location.search).get('seed'); begin(fresh(q ? +q : (Date.now() % 1e9) | 0)); startDay(); },
  cont() { const sv = store.get(KEY); if (!sv) return; begin(sv); if (S.phase === 'end') return ending(S.over); S.open.forEach(o => { o.left = o.total; o.warned = 0; }); R.spawn = 1.5; if (S.phase === 'report') S.phase = 'abend'; rAll(); say(`Willkommen zurück. Es ist ${D.days[S.day - 1]}, Tag ${S.day}. Nichts hat sich von selbst erledigt.`, 0, 6); },
  quit() { save(); title(); },
  exit() {
    if (!S || R.splash || R.modal) return; R.menu = null;
    R.modal = { html: dlg('Dienst beenden', `<div class="mb"><img src="${ico('warn')}"><div class="tx">Sie verlassen den Dienst. Ihre Akte bleibt in diesem Browser gespeichert, bis Sie sie vernichten.<br><br><b>Bitte denken Sie ans Ausstempeln.</b> Nicht ausgestempelte Zeit gilt als Freizeit. Ausgestempelte auch.</div></div><div class="mbb"><button class="btn" data-act="quit">Ausstempeln und gehen</button><button class="btn def" data-act="close">Weiterarbeiten</button></div>`, 'width:360px'), then: () => rAll() };
    snd('click'); rAll();
  },
  pause() {
    if (!S || R.splash || R.modal || S.phase === 'end') return; R.menu = null;
    const now = clockStr(), n = S.pausen = (S.pausen || 0) + 1;
    R.modal = { html: `<div class="pcover"><b>AUSGESTEMPELT</b><span>Der Dienstbetrieb ruht. Die Weltlage nicht.</span></div>` + dlg('Stempeluhr – Dienstunterbrechung', `<div class="mb"><img src="${ico('norm')}"><div class="tx">Sie haben um <b>${now} Uhr</b> ausgestempelt. Alle Fristen ruhen (§ 12 Abs. 3 Pausenordnung).<table class="stk"><tr><td>Kommen</td><td>08:00</td></tr><tr><td>Gehen</td><td>${now}</td></tr><tr><td>Pause Nr.</td><td>${n} (wird notiert)</td></tr><tr><td>Grund</td><td>${cos(['Kaffee', 'Kaffee (dienstlich)', 'Bildschirmpause nach DIN', 'Toner riechen', 'kurz die Wand ansehen', 'Privatgespräch, dienstlich veranlasst'])}</td></tr></table>Die Pause ist keine Arbeitszeit. Der Weg zur Kaffeemaschine auch nicht.</div></div><div class="mbb"><button class="btn def" data-act="close">Einstempeln und weiterarbeiten</button></div>`, 'width:370px'), then: () => rAll() };
    snd('stamp'); rAll();
  },
  shred() {
    if (!S || R.modal) return; R.menu = null;
    R.modal = { html: dlg('Akte vernichten', `<div class="mb"><img src="${ico('warn')}"><div class="tx">Die Akte wird vernichtet: Spielstand, Dienstzeugnis, alles. Nach DIN 66399, Sicherheitsstufe 7 (Partikel höchstens 5 mm²).<br><br>Eine Wiederherstellung ist nicht vorgesehen. Auch nicht für Sie.</div></div><div class="mbb"><button class="btn" data-act="shred2">Schreddern</button><button class="btn def" data-act="close">Abbrechen</button></div>`, 'width:360px'), then: () => rAll() };
    snd('click'); rAll();
  },
  shred2() { store.del(KEY); snd('chord'); title(); },
  tshred() { const m = document.querySelector('.smenu'); if (m) m.classList.add('q'); snd('click'); },
  tshredno() { const m = document.querySelector('.smenu'); if (m) m.classList.remove('q'); },
  menu(k) { R.menu = R.menu === k ? null : k; snd('click'); rHud(); repaint(); },
  save() { R.menu = null; const ok = save(); rHud(); say(ok ? K.save : 'Speichern fehlgeschlagen: Dieser Browser gibt mir keinen Aktenschrank. Typisch.', ok ? 0 : 2, 6); },
  mus() { opt.mus = !opt.mus; store.set(OKEY, opt); R.menu = null; rHud(); audio(); say(opt.mus ? 'Die Warteschleifenmusik läuft wieder. Sie werden gleich verbunden. Nicht.' : 'Musik aus. Die Stille ist jetzt Ihre Verantwortung.', 0, 6); },
  mute() { opt.mute = !opt.mute; store.set(OKEY, opt); R.menu = null; rHud(); snd('ding'); },
  hot() { opt.hot = !opt.hot; store.set(OKEY, opt); stage.classList.toggle('hot', opt.hot); R.menu = null; rHud(); say(opt.hot ? 'Farbschema „Hotdog-Stand“. Der Betriebsarzt ist informiert.' : 'Zurück zu Behördengrau. Ihre Augen danken es Ihnen formlos.', opt.hot ? 2 : 0, 6); },
  nokl() { R.menu = null; rHud(); say('Diese Option ist aus Gründen der Barrierefreiheit gesperrt. Ich bleibe.', 1, 6); },
  about() { R.menu = null; rHud(); note('info', 'Info über Programm-Manager', '<b>HELDOS 3.11 für Arbeitsgruppen</b><br>Dieses Produkt ist lizenziert für: Innendienst Spezialkräfte<br><br>Erweiterter Modus für 386-PCs<br>Arbeitsspeicher: 412 KB frei<br>Systemressourcen: 3 % frei (wie Ihr Budget)', null, () => rAll(), 'OK'); },
  kl() { R.menu = null; rHud(); say(cos(K.tips), 0, 8); },
  splashkl() { const b = L.full.querySelector('.bub'); if (b) b.textContent = cos(K.splash); snd('click'); },
  promo() {
    if (!S || S.over !== 'ende') return;
    S.lvl = 2; S.day = 11; S.over = null; S.phase = 'day'; S.tmLeft = 2; S.team = Object.keys(D.team).map(id => ({ id, l: D.team[id].l }));
    R.splash = false; L.full.classList.remove('on'); L.full.innerHTML = ''; snd('tada'); startDay();
    note('ok', 'Ernennungsurkunde (Ausfertigung 1 von 7)', D.lvl2.urkunde, null, () => { rAll(); }, 'Dienst antreten');
  },
  lead(tid) { if (!S.tmLeft) return; snd('click'); leadDlg(tid); },
  boss(arg) {
    const [tid, bid] = arg.split(','), t = S.team.find(x => x.id === tid), b = D.boss.find(x => x.id === bid), d = D.team[tid]; if (!t || !b || !S.tmLeft) return;
    S.tmLeft--; const ch = applyFx(b.fx); t.l = clamp(t.l + b.dl); ch.push([`Laune ${d.name} ${sg(b.dl)}`, b.dl > 0]);
    let text = b.r[tid], over = false;
    if (t.l <= 0) { over = true; t.l = 45; S.verd = clamp(S.verd + 8); S.streik = clamp(S.streik + 8); text += '<br><br>' + D.lvl2.over.replace('{n}', d.name); ch.push(['Verdacht +8', false], ['Streiklaune +8', false]); }
    snd(b.dl > 0 ? 'ok' : 'stamp'); note(over ? 'warn' : 'info', `Führungsmaßnahme: ${d.name}`, text, ch, after);
  },
  deleg(n) {
    const o = S.open.find(x => x.n === +n); if (!o || R.modal || !M2() || D.cases[o.id].nodel) return;
    const t = S.team.slice().sort((a, b) => b.l - a.l)[0]; if (!t || t.l < 15) return say(D.lvl2.nodel, 1, 6);
    const ops = caseOpts(o), i = Math.floor(Math.random() * ops.length), d = D.team[t.id]; t.l = clamp(t.l - 15);
    choose(o.n, i, `<b>${d.name}:</b> „${cos(D.lvl2.del)}“<br><b>Entscheidung:</b> ${fill(ops[i][0], o.hid)}<br><small>(Laune ${d.name} −15)</small><br><br>`);
  },
  fire(hid) {
    const h = hero(hid); if (!h || h.leaving || !M2() || S.heroes.filter(x => !x.leaving).length <= 2) return;
    h.leaving = 1; S.kasse -= 600; S.streik = clamp(S.streik + 8); S.ruf = clamp(S.ruf - 2);
    snd('stamp'); note('warn', 'Personalmaßnahme', D.lvl2.fire.replace('{n}', H(hid).name), [['Kasse −600 € (Abfindung)', false], ['Streiklaune +8', false], ['Ruf −2', false], [`${H(hid).name} scheidet aus (spart ${eur(H(hid).pay)} am Tag)`, true]], after);
  },
  mread(k) { const m = (S.mails || []).find(x => x.k === k); if (!m) return; m.read = 1; save(); rHud(); rApp(); mailDlg(k); },
  mclose() { R.modal = null; rModal(); snd('click'); rAll(); },
  kauf(i) {
    const o = (S.offers || [])[+i]; if (!o || o.sold) return; const k = D.kauf.find(x => x.id === o.id), h = hero(k.hero); if (!h) return;
    o.sold = 1; S.kasse -= k.cost; toFundus(h);
    const oops = rnd() < k.oops; h.gear = oops ? ri(8, 16) : ri(k.q[0], k.q[1]);
    const ch = [['Kasse ' + sg(-k.cost) + ' €', false], [`Ausrüstung ${H(k.hero).name}: ${h.gear} %`, !oops], ['Fundus +1', true]];
    if (oops) { h.status = clamp(h.status - 2); ch.push([`Beliebtheit ${H(k.hero).name} −2`, false]); }
    snd(oops ? 'bad' : 'cash'); note(oops ? 'warn' : 'ok', 'Abholung (nur Barzahlung, Hinterhof)', oops ? k.bad : k.r, ch, after);
  },
  ffshop() { R.menu = null; snd('click'); rHud(); ffShop(); },
  ffno() { R.modal = null; rModal(); snd('click'); rAll(); say(cos(FF.kno), 1, 6); },
  ffunsub() { snd('bad'); R.modal.html = dlg('Abmeldung', `<div class="mb"><img src="${ico('info')}"><div class="tx">${FF.unsub}</div></div><div class="mbb"><button class="btn def" data-act="ffno">Na gut</button></div>`, 'width:360px'); rModal(); },
  ffabo() { snd('bad'); say(FF.kabo, 1, 6); },
  ffbuy(k) { k = +k; if ((S.zb || 0) + k > 3) return; ffPay(k); },
  ffdone(k) { k = +k; R.modal = null; note('ok', 'Zahlung bestätigt', fill(FF.done[k === 3 ? 1 : 0]), [['Kasse ' + sg(-FF.p1 * k) + ' €', false], ['Verdacht +' + FF.verd * k, false], ['Zwischenbescheid +' + k, true]], after); },
  zb(n) {
    const o = S.open.find(x => x.n === +n); if (!o || o.zb || R.modal) return;
    if (!(S.zb > 0)) return acts.ffshop();
    S.zb--; o.zb = 1; o.left = o.total; o.warned = 0; snd('stamp' in SND ? 'stamp' : 'ok'); rCases(); save(); say(cos(FF.kzb), 0, 5);
  },
  hush() { clearTimeout(R.bubT); R.bub = null; rKl(); },
  tut() { R.tut++; snd('click'); tutStep(); },
  tutskip() { R.tut = 99; tutStep(); },
  close() { const m = R.modal; R.modal = null; rModal(); snd('click'); if (m && m.then) m.then(); else after(); },
  gpf2() { R.modal.html = dlg('Anwendungsfehler', `<div class="mb"><img src="${ico('stop')}"><div class="tx">Das Ignorieren wurde ignoriert.<br><br>Fehler 0x00000BAD: KEINE_ZUSTÄNDIGKEIT</div></div><div class="mbb"><button class="btn def" data-act="close">Schließen</button></div>`, 'width:360px', 'gpf'); snd('chord'); rModal(); },
  opt(arg) { const [n, i] = arg.split(','); choose(n, +i); },
  next() { snd('click'); nextDay(); },
  app(k) { R.app = R.app === k ? null : k; snd('click'); L.app.classList.add('front'); if (R.app && S.phase === 'day' && !S.open.length) R.spawn = Math.max(R.spawn, 7); rApp(); if (R.app && !S.flags['app' + k]) { S.flags['app' + k] = 1; say(K.app[k], 0, 8); } },
  appclose() { R.app = null; rApp(); },
  shop(hid) { shopDlg(hid); },
  buy(arg) {
    const [hid, sid] = arg.split(','), s = D.shops.find(x => x.id === sid), h = hero(hid), d = H(hid);
    S.kasse -= s.cost; toFundus(h);
    const oops = s.oops && rnd() < s.oops; h.gear = oops ? 12 : ri(s.q[0], s.q[1]);
    const ch = [['Kasse ' + sg(-s.cost) + ' €', false], [`Ausrüstung ${d.name}: ${h.gear} %`, !oops], ['Fundus +1', true]];
    if (oops) { h.status = clamp(h.status - 3); ch.push([`Beliebtheit ${d.name} −3`, false]); }
    snd(oops ? 'bad' : 'cash'); note(oops ? 'warn' : 'ok', `Lieferung von ${s.n.split(/[,–]/)[0].trim()}`, oops ? s.bad : s.r, ch, after);
  },
  prsel(id) { R.prHero = id; rApp(); },
  pr(id) {
    if (!S.prLeft) return; const a = D.pr.find(x => x.id === id), h = hero(R.prHero), d = H(h.id);
    S.prLeft--; S.kasse -= a.cost; const ch = [['Kasse ' + sg(-a.cost) + ' €', false]]; let text = a.r, bad = false;
    if (a.rival) { const t = charts().find(x => !x.own), r = S.rivals.find(x => x.id === t.id); r.status = clamp(r.status + a.rival); text = text.replace('{r}', t.name); ch.push([`${t.name} ${sg(a.rival)}`, true]); }
    else if (a.risk && rnd() < a.risk) { bad = true; text = a.bad; h.status = clamp(h.status - 6); ch.push([`Beliebtheit ${d.name} −6`, false]); }
    else { const v = ri(a.st[0], a.st[1]); h.status = clamp(h.status + v); ch.push([`Beliebtheit ${d.name} +${v}`, true]); }
    if (a.verd) { S.verd = clamp(S.verd + a.verd); ch.push([`Verdacht +${a.verd}`, false]); }
    snd(bad ? 'bad' : 'ok'); note(bad ? 'warn' : 'ok', `Pressestelle: ${a.l}`, fill(text, h.id), ch, after);
  },
  haggle(hid) { R.h = { hid, price: 2.6, q: 60, pat: 3, f: 0, d: 0, line: fill(D.li.open, hid) }; snd('ding'); haggleDlg(); },
  hfeil() { const h = R.h; h.price = Math.round((h.price - .35) * 100) / 100; h.q = Math.max(10, h.q - 9); h.pat--; h.line = D.li.feil[h.f++ % 3]; if (h.pat <= 0) { h.price = Math.round((h.price + .2) * 100) / 100; h.line += ' ' + D.li.out; } snd('click'); haggleDlg(); },
  hdin() { const h = R.h; if (h.d >= 2) return; h.price = Math.round((h.price + .3) * 100) / 100; h.q = Math.min(100, h.q + 18); h.line = D.li.din[h.d++]; snd('click'); haggleDlg(); },
  hdeal() { const h = R.h, he = hero(h.hid); S.kasse -= 500; S.merch[h.hid] = { p: h.price, q: h.q }; snd('cash');
    note('ok', 'Vertrag unterzeichnet', fill(D.li.deal, h.hid).replace('{p}', h.price.toFixed(2).replace('.', ',')) + ` Erwarteter Erlös: etwa ${eur(merchInc(he, S.merch[h.hid]))} am Tag.${h.q < 45 ? ' Bei dieser Güte ist mit Reklamationen zu rechnen.' : ''}`, [['Kasse −500 €', false], ['Sockenkollektion läuft', true]], after); },
  sell(i) {
    if (!S.klLeft) return; S.klLeft--; const it = S.fundus[+i], isScam = rnd() < .14, who = isScam ? D.scam : pick(D.buyers);
    R.b = { idx: +i, who, scam: isScam, round: 0, line: who.open, offer: isScam ? it.v * 3 : Math.max(10, Math.round(it.v * (.38 + rnd() * .27) / 10) * 10) };
    snd('ding'); buyerDlg();
  },
  bcounter() { const b = R.b; b.round++; if (rnd() < .68 - b.round * .16) { b.offer = Math.round(b.offer * 1.32 / 10) * 10; b.line = b.who.counter; snd('click'); } else { b.gone = 1; b.line = b.who.no; snd('bad'); } buyerDlg(); },
  baccept() {
    const b = R.b, it = S.fundus[b.idx]; S.fundus.splice(b.idx, 1);
    if (b.scam) { S.kasse -= 200; snd('bad'); return note('stop', 'Betrugsmeldung der Plattform', D.scam.yes, [['Kasse −200 €', false], ['Fundus −1', false]], after); }
    S.kasse += b.offer; S.sold++; snd('cash');
    note('ok', 'Verkauft!', `<b>${b.who.n}:</b> ${b.who.yes}<br><br>„${it.n}“ ist weg. Sie haben das Geld sofort in die Kasse gelegt. Vorbildlich.`, [['Kasse ' + sg(b.offer) + ' €', true]], after);
  },
};

// Erzwingt ein vollständiges Neuzeichnen der Bühne (gegen stehenbleibende Menüreste auf Handy-Browsern)
function repaint() { stage.style.opacity = '.999'; requestAnimationFrame(() => requestAnimationFrame(() => { stage.style.opacity = ''; })); }
stage.addEventListener('click', e => {
  const a = e.target.closest('[data-act]'), ce = e.target.closest('.case');
  if (R.menu && !(a && (a.dataset.act === 'menu' || a.closest('.drop')))) { R.menu = null; rHud(); repaint(); }
  const ae = e.target.closest('.app'); if (ae || ce) L.app.classList.toggle('front', !!ae);
  if (ce && S && !R.modal) { const n = +ce.dataset.n, i = S.open.findIndex(o => o.n === n); if (i >= 0 && i < S.open.length - 1) { S.open.push(S.open.splice(i, 1)[0]); snd('click'); rCases(); return; } }
  if (!a || a.disabled || a.classList.contains('dis') && a.dataset.act !== 'nokl') return;
  const f = acts[a.dataset.act]; if (f) f(a.dataset.arg, a);
});
addEventListener('keydown', e => {
  if (R.modal || R.splash || (S && S.phase === 'end')) { if (e.key === 'Enter') { const b = (R.modal ? L.modal : L.full).querySelector('.btn.def'); if (b) b.click(); } return; }
  if (R.tut >= 0) { if (e.key === 'Enter') acts.tut(); return; }
  if (S && S.phase === 'day' && S.open.length && /^[wW]$/.test(e.key) && S.flags.ff) return acts.zb(S.open[S.open.length - 1].n);
  if (S && !R.splash && !R.modal && /^[pP]$/.test(e.key)) return acts.pause();
  if (S && S.phase === 'day' && S.open.length && /^[dD]$/.test(e.key) && M2()) return acts.deleg(S.open[S.open.length - 1].n);
  if (S && S.phase === 'day' && S.open.length && /^[123]$/.test(e.key)) choose(S.open[S.open.length - 1].n, +e.key - 1);
});
addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 250)); addEventListener('load', fit);

opt = Object.assign(opt, store.get(OKEY) || {}); stage.classList.toggle('hot', opt.hot);
const TILE = [`url(${A.tile().toDataURL()})`, `url(${A.tile(1).toDataURL()})`]; let tileNow = -1;
function look() { const e = M2() && !R.splash ? 1 : 0; if (e === tileNow) return; tileNow = e; stage.style.backgroundImage = TILE[e]; stage.classList.toggle('edel', !!e); }
look();
{ const l = document.createElement('link'); l.rel = 'icon'; l.href = ico('akte'); document.head.appendChild(l); }
fit(); title(); READY = true; setInterval(tick, 100); setInterval(music, 90);
addEventListener('pointerdown', e => {
  if (!opt.mute) audio();
  // Offenes Menü sofort schließen, sobald irgendwo anders hingetippt wird (ohne Neuaufbau, damit der Klick sein Ziel behält)
  if (R.menu && !(e.target.closest && e.target.closest('.menubar'))) {
    const inDrop = e.target.closest && e.target.closest('.drop'); if (inDrop) return;
    R.menu = null; L.menu.innerHTML = ''; L.pm.querySelectorAll('.menubar span.on').forEach(x => x.classList.remove('on')); repaint();
  }
}, true);
document.addEventListener('visibilitychange', () => { if (!AC) return; try { document.hidden ? AC.suspend() : AC.resume(); } catch (e) {} });
window.NZ = { get S() { return S; }, R, acts, D, choose, nextDay, tick, start(seed) { begin(fresh(seed)); startDay(); } };
})();
