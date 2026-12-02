/* app.js – Regelmaskinen. Mönster och deras allmänna regel (Lgr22 MA.7-9.2.4:
   mönster i talföljder och geometriska mönster – hur de beskrivs och uttrycks
   generellt). Allt ritas i kod, ingen bildfil, ingen talsyntes – bara
   förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.BL;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0,
  klar: false, ljud: true, samling: 0, steg: 0
};
let ACC = [];          /* blandade brickor för uppgiften just nu */
let duckTimer = null;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas: mönstret ritas i kod ---------- */
const farg = (namn, fallback) => getComputedStyle(document.documentElement)
  .getPropertyValue(namn).trim() || fallback;

let duk, ctx, scen;

function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function ritaRutor(cx, cy, antal, cell, ink, papper, gron) {
  const kol = Math.max(1, Math.ceil(Math.sqrt(antal)));
  const rad = Math.ceil(antal / kol);
  const bw = kol * cell, bh = rad * cell;
  const x0 = cx - bw / 2, y0 = cy - bh / 2;
  for (let k = 0; k < antal; k += 1) {
    const i = k % kol, j = Math.floor(k / kol);
    const x = x0 + i * cell, y = y0 + j * cell;
    ctx.fillStyle = gron;
    ctx.fillRect(x + 1.5, y + 1.5, cell - 3, cell - 3);
    ctx.fillStyle = papper;
    ctx.fillRect(x + cell * 0.32, y + cell * 0.32, cell * 0.36, cell * 0.36);
  }
  return { bw: bw, bh: bh };
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const papper = farg('--papper', '#FBF7EF');
  const ink = farg('--ink', '#2C2A26');
  const gron = farg('--accent', '#2E7D4F');
  const kant = farg('--kant', '#E3D9C7');
  const guld = farg('--guld', '#E8B94A');
  const damp = farg('--damp', '#6E6758');
  ctx.fillStyle = farg('--papper', '#FBF7EF');
  ctx.fillStyle = papper;
  ctx.fillRect(0, 0, w, h);

  const n = niva(), u = uppgift();

  if (n.typ === 'uttryck') {
    /* regel-lappen: linjerat block med uttrycket stort och platsfrågan bredvid */
    const lw = Math.min(w * 0.82, 620), lh = Math.min(h * 0.6, 220);
    const x0 = Math.round((w - lw) / 2), y0 = Math.round((h - lh) / 2);
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = kant; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x0, y0, lw, lh, 20);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = gron;
    ctx.fillRect(x0 + 18, y0 + 18, lw - 36, 4);
    ctx.fillStyle = ink;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 ' + Math.max(30, Math.min(72, lw / 6)) + 'px system-ui, sans-serif';
    ctx.fillText(u.regel, x0 + lw / 2, y0 + lh * 0.46);
    ctx.fillStyle = damp;
    ctx.font = '700 ' + Math.max(15, Math.min(26, lw / 22)) + 'px system-ui, sans-serif';
    ctx.fillText('n = ' + u.p + '  →  ?', x0 + lw / 2, y0 + lh * 0.78);
    ctx.fillStyle = guld;
    ctx.beginPath(); ctx.arc(x0 + 14, y0 + lh - 14, 8, 0, Math.PI * 2); ctx.fill();
    return;
  }

  /* talföljd / geometriskt mönster: visat antal bilder sida vid sida */
  const visat = n.visat;
  const margX = Math.max(24, w * 0.05), margTop = 24, margBot = 46;
  const boxW = (w - 2 * margX) / visat;
  const boxH = h - margTop - margBot;
  for (let k = 1; k <= visat; k += 1) {
    const antal = u.a * k + u.b;
    const kol = Math.max(1, Math.ceil(Math.sqrt(antal)));
    const rad = Math.ceil(antal / kol);
    const cell = Math.min((boxW - 18) / kol, (boxH - 46) / rad, 58);
    const cx = margX + (k - 0.5) * boxW;
    const cy = margTop + (boxH - 40) / 2;
    ritaRutor(cx, cy, antal, cell, ink, papper, gron);
    ctx.fillStyle = ink;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = '700 ' + Math.max(13, Math.min(20, boxW / 7)) + 'px system-ui, sans-serif';
    ctx.fillText(String(antal), cx, margTop + boxH - 16);
    ctx.fillStyle = damp;
    ctx.font = '600 ' + Math.max(11, Math.min(15, boxW / 9)) + 'px system-ui, sans-serif';
    ctx.fillText('n = ' + k, cx, h - 12);
  }
}

/* ---------- uppgiftsflöde ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function blanda(u, nv) {
  const a = D.alternativ(u, nv).slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  /* garantra att ordningen varierar mot "rätt först" när det går */
  if (a.length === 3 && a[0].ratt && a[1].t === D.alternativ(u, nv)[1].t) {
    a.push(a.shift());
  }
  return a;
}

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function byggSvar() {
  const wrap = $('#svar');
  wrap.innerHTML = '';
  ACC = blanda(uppgift(), niva());
  ACC.forEach(function (alt, idx) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svarKnapp';
    b.textContent = alt.t;
    b.setAttribute('aria-label', 'Svar ' + alt.t);
    b.dataset.idx = String(idx);
    b.addEventListener('click', function () { svara(idx); });
    wrap.appendChild(b);
  });
}

function startaBild(tyst) {
  S.klar = false;
  S.fel = 0;
  clearTimeout(duckTimer);
  if (duckTimer) duckTimer = null;
  const u = uppgift();
  /* L3: visa alltid läget före frågan – regel-kortet ritas i canvas */
  $('#fragText').textContent = D.fraga(u, niva());
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#kotte').innerHTML = kotten('tanker');
  $('#kotte').className = 'hopp';
  setTimeout(function () { const k = $('#kotte'); if (k) k.className = ''; }, 300);
  visaPrickar();
  byggSvar();
  layout();
  if (!tyst) tala(D.fraga(u, niva()));
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function svara(idx) {
  if (S.klar) return;
  const alt = ACC[idx];
  const btn = $('#svar').children[idx];
  if (alt.ratt) {
    S.klar = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      S.samling += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    const txt = D.bra(uppgift(), niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = 'ratt';
    btn.classList.add('ratt');
    $('#kotte').innerHTML = kotten('firar');
    $('#kotte').className = 'hopp';
    tala(txt);
    skicka('round_done', Math.round((S.samling / (D.nivaer.length * D.FIGURER)) * 100));
    visaPrickar();
    stegaVidare(1500);
    return;
  }
  S.fel += 1;
  if (btn) btn.classList.add('felval');
  if (S.fel === 1) {
    const txt = D.fel1(niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = '';
    tala(txt);
    return;
  }
  /* andra felet: visa rätt svar, pulsera rätt bricka, gå vidare utan förlust */
  S.klar = true;
  const txt = D.fel2(uppgift(), niva());
  $('#svarText').textContent = txt;
  $('#svarText').className = '';
  tala(txt);
  skicka('hint');
  ACC.forEach(function (a, i2) {
    const b = $('#svar').children[i2];
    if (!b) return;
    b.disabled = true;
    if (a.ratt) b.classList.add('pulse');
  });
  stegaVidare(1800);
}

function stegaVidare(extra) {
  duckTimer = setTimeout(function () {
    if ($('#spel').hidden || !S.klar) return;
    S.i += 1;
    if (S.i >= niva().uppgifter.length) return klartNiva();
    startaBild();
  }, extra);
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    (D.nivaer.length * D.FIGURER) + ' stjärnor.';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#kotte').innerHTML = kotten('glad');
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length, true);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      S.samling = 0;
      startaNiva(0, true);
    } else {
      startaNiva(n2, true);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    if (ev.key >= '1' && ev.key <= '3') {
      const b = $('#svar').children[Number(ev.key) - 1];
      if (b && !b.disabled) b.click();
      ev.preventDefault();
    }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, niva: niva,
    uppgift: uppgift, svara: svara, ACC: function () { return ACC; },
    kotten: kotten, talord: D.talord
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();