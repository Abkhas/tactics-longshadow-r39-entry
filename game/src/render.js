// LONGSHADOW render: a calm, spacious sheet. The board is most of
// the frame, five giant silhouettes stand in long shadows, and the
// only text is the law, one headline, three priced options and the
// scale strip. Nothing else competes with the decision.
'use strict';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const INK = '#23202e', CREAM = '#f6ecd4', PAPER = '#f2e3c2';
const SUN = '#e8873a', RED = '#b3372c', TEAL = '#1f6f6b';
const SHADOW = 'rgba(43,40,74,0.55)';

function tx(s, x, y, size, color, weight, align) {
  ctx.fillStyle = color;
  ctx.font = (weight || 700) + ' ' + size + 'px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function poly(pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}
function disc(x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function ellipse(x, y, rx, ry, fill) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}

// A shadow is a long tapering band running away from the sun, with
// its tile length and damage printed once, large, in the middle.
function drawShadow(u, target, tiles, danger) {
  const x0 = u.x + 14, y0 = u.y;
  const x1 = target ? target.x - 6 : u.x + tiles * 26;
  const y1 = target ? target.y + 4 : u.y + 26;
  poly([[x0, y0 - 20], [x1, y1 - 9], [x1 + 28, y1 + 11], [x0 + 8, y0 + 18]],
    danger ? 'rgba(150,42,36,0.50)' : SHADOW);
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - 24;
  rr(mx - 52, my - 19, 104, 38, 19);
  ctx.fillStyle = danger ? RED : INK; ctx.fill();
  tx(tiles + ' = ' + shadowDamage(tiles), mx, my + 1, 25,
    '#ffffff', 900, 'center');
}

function drawKnight(u) {
  const x = u.x, y = u.y, h = u.h;
  poly([[x - 8, y], [x - 52, y], [x - 30, y - h * 0.72]], TEAL); // cape
  rr(x - 30, y - h * 0.78, 58, h * 0.78, 10); ctx.fillStyle = INK; ctx.fill();
  poly([[x - 30, y - h * 0.78], [x + 28, y - h * 0.78],
    [x + 28, y - h * 0.30], [x - 1, y - h * 0.16],
    [x - 30, y - h * 0.30]], '#2e4a63'); // tower shield
  disc(x - 1, y - h * 0.55, 13, SUN);
  disc(x - 2, y - h * 0.90, 17, INK); // helm
  poly([[x - 18, y - h * 0.98], [x - 58, y - h * 0.86],
    [x - 16, y - h * 0.82]], RED); // plume
  ctx.strokeStyle = INK; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x + 42, y); ctx.lineTo(x + 42, y - h * 1.08);
  ctx.stroke();
  poly([[x + 42, y - h * 1.22], [x + 32, y - h * 1.04],
    [x + 52, y - h * 1.04]], INK); // spearhead
}
function drawOgre(u) {
  const x = u.x, y = u.y, h = u.h;
  ellipse(x, y - h * 0.42, 56, h * 0.42, '#7a3527'); // belly
  ellipse(x, y - h * 0.30, 40, h * 0.28, '#9a4a33');
  disc(x, y - h * 0.92, 30, '#7a3527'); // head
  poly([[x - 30, y - h * 0.98], [x - 68, y - h * 1.22],
    [x - 6, y - h * 1.06]], '#a8895a'); // horn
  poly([[x + 30, y - h * 0.98], [x + 68, y - h * 1.22],
    [x + 6, y - h * 1.06]], '#a8895a');
  disc(x - 11, y - h * 0.94, 4, CREAM); disc(x + 11, y - h * 0.94, 4, CREAM);
  ctx.strokeStyle = '#7a3527'; ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 44, y - h * 0.66);
  ctx.lineTo(x + 78, y - h * 0.96); ctx.stroke(); // raised arm
  ctx.strokeStyle = '#5a3d22'; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(x + 78, y - h * 0.96);
  ctx.lineTo(x + 94, y - h * 1.20); ctx.stroke(); // club
  disc(x + 96, y - h * 1.23, 16, '#5a3d22');
  ctx.strokeStyle = '#7a3527'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(x - 44, y - h * 0.62);
  ctx.lineTo(x - 74, y - h * 0.30); ctx.stroke();
}
function drawArcher(u) {
  const x = u.x, y = u.y, h = u.h;
  poly([[x - 16, y], [x + 20, y], [x + 6, y - h * 0.62],
    [x - 8, y - h * 0.62]], '#2e5d3a'); // cloak
  disc(x, y - h * 0.80, 16, INK);
  poly([[x - 6, y - h * 0.94], [x - 34, y - h * 0.62],
    [x - 12, y - h * 0.70]], INK); // ponytail
  ctx.strokeStyle = '#5a3d22'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x + 34, y - h * 0.52, h * 0.46, -1.25, 1.25);
  ctx.stroke(); // great bow
  ctx.strokeStyle = 'rgba(35,32,46,0.7)'; ctx.lineWidth = 2;
  const bx = x + 34 + Math.cos(1.25) * h * 0.46;
  const by = y - h * 0.52 + Math.sin(1.25) * h * 0.46;
  const ty = y - h * 0.52 - Math.sin(1.25) * h * 0.46;
  ctx.beginPath(); ctx.moveTo(bx, ty); ctx.lineTo(bx, by); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x + 6, y - h * 0.58);
  ctx.lineTo(x + 58, y - h * 0.52); ctx.stroke(); // arrow arm
}
function drawMantis(u) {
  const x = u.x, y = u.y, h = u.h;
  ellipse(x + 26, y - h * 0.30, 52, h * 0.24, '#4a2d63'); // abdomen
  ctx.strokeStyle = '#4a2d63'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const dx of [-6, 22, 48]) {
    ctx.beginPath(); ctx.moveTo(x + dx, y - h * 0.24);
    ctx.lineTo(x + dx - 16, y); ctx.stroke(); // legs
  }
  poly([[x - 34, y - h * 0.30], [x - 6, y - h * 0.78],
    [x + 22, y - h * 0.30]], '#5d3a7d'); // thorax
  poly([[x - 24, y - h * 0.92], [x + 16, y - h * 0.92],
    [x - 4, y - h * 0.70]], '#4a2d63'); // triangle head
  disc(x - 13, y - h * 0.88, 6, '#ffd166');
  disc(x + 5, y - h * 0.88, 6, '#ffd166');
  ctx.strokeStyle = '#5d3a7d'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(x - 14, y - h * 0.66);
  ctx.lineTo(x - 62, y - h * 0.92); ctx.stroke(); // scythe arm
  poly([[x - 62, y - h * 0.92], [x - 88, y - h * 0.68],
    [x - 54, y - h * 0.74]], '#7d529e');
  ctx.beginPath(); ctx.moveTo(x + 8, y - h * 0.64);
  ctx.lineTo(x - 30, y - h * 0.40); ctx.stroke();
}
function drawMonk(u, lanternLit) {
  const x = u.x, y = u.y, h = u.h;
  poly([[x - 38, y], [x + 38, y], [x + 14, y - h * 0.66],
    [x - 14, y - h * 0.66]], '#8a5a1e'); // bell robe
  disc(x, y - h * 0.80, 17, '#c98d54');
  ctx.strokeStyle = INK; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x + 40, y); ctx.lineTo(x + 40, y - h * 1.06);
  ctx.stroke(); // lantern pole
  if (lanternLit) {
    const g = ctx.createRadialGradient(x + 40, y - h * 0.98, 4,
      x + 40, y - h * 0.98, 74);
    g.addColorStop(0, 'rgba(255,205,92,0.85)');
    g.addColorStop(1, 'rgba(255,205,92,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x + 40, y - h * 0.98, 74, 0, Math.PI * 2);
    ctx.fill();
  }
  rr(x + 26, y - h * 1.10, 28, 34, 6);
  ctx.fillStyle = lanternLit ? '#ffd166' : '#d9b878'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
}
const DRAW = { odric: drawKnight, ogre: drawOgre, sella: drawArcher,
  mantis: drawMantis, wren: drawMonk };

function drawBoard(mode) {
  // Dawn sky and plain: mostly empty, on purpose.
  const sky = ctx.createLinearGradient(0, 96, 0, 478);
  sky.addColorStop(0, '#f7e3b8'); sky.addColorStop(1, PAPER);
  ctx.fillStyle = sky; ctx.fillRect(0, 96, 1024, 382);
  disc(58, mode === 'resolved' ? 330 : 292, 104, SUN); // low sun
  disc(58, mode === 'resolved' ? 330 : 292, 82, '#f2a24b');
  ctx.fillStyle = 'rgba(190,150,90,0.35)';
  ctx.beginPath(); ctx.ellipse(760, 478, 620, 66, 0, Math.PI, 0);
  ctx.fill(); // one far hill
  ctx.strokeStyle = 'rgba(120,95,55,0.20)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 392 + i * 22); ctx.lineTo(1024, 372 + i * 22);
    ctx.stroke();
  }
  // Standing stones: shade you can step into.
  poly([[716, 402], [748, 402], [740, 300], [722, 300]], '#8d8574');
  poly([[120, 470], [146, 470], [140, 404], [126, 404]], '#9a927e');
  tx('SHADE', 732, 418, 15, '#6b5b3e', 900, 'center');
  ctx.strokeStyle = 'rgba(107,91,62,0.55)'; ctx.lineWidth = 3;
  for (const [bx, by] of [[330, 150], [386, 132], [282, 178]]) {
    ctx.beginPath();
    ctx.arc(bx - 11, by, 11, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(bx + 11, by, 11, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  const sunset = mode === 'cover';
  for (const u of LS_UNITS) {
    if (!u.hits) continue;
    const tiles = sunset ? sunsetTiles(u) : u.shadow;
    drawShadow(u, lsUnit(u.hits), tiles, u.id === 'ogre');
  }
  for (const u of LS_UNITS) {
    ellipse(u.x, u.y + 6, 52, 10, 'rgba(120,95,55,0.30)');
    if (u.id === 'wren') drawMonk(u, mode === 'resolved');
    else DRAW[u.id](u);
    const label = u.name + '  ' + u.hp;
    ctx.font = '900 21px "Segoe UI", Arial, sans-serif';
    const w = ctx.measureText(label).width + 24;
    rr(u.x - w / 2, u.y + 10, w, 30, 15);
    ctx.fillStyle = u.side === 'foe' ? RED : TEAL; ctx.fill();
    tx(label, u.x, u.y + 26, 21, '#ffffff', 900, 'center');
  }
}

function drawTop(headline, headlineColor) {
  ctx.fillStyle = INK; ctx.fillRect(0, 0, 1024, 58);
  tx('LONGSHADOW', 28, 30, 36, CREAM, 900);
  tx('DAMAGE = SHADOW LENGTH × 2 · NO MISS', 996, 30, 25, '#ffd166',
    900, 'right');
  tx(headline, 28, 78, 29, headlineColor || RED, 900);
  tx('Battle 17/42 · Round 4', 996, 78, 19, '#6b5b3e', 700, 'right');
}
function drawFooter() {
  ctx.fillStyle = INK; ctx.fillRect(0, 596, 1024, 44);
  const s = LS_SCALE;
  tx(s.battles + ' BATTLES · ' + s.classes + ' CLASSES · ' + s.skills +
    ' SKILLS · ' + s.combos + ' SHADOW COMBOS · ' + s.bosses +
    ' BOSSES · ' + s.relics + ' RELICS · ' + s.foes + ' FOES · ' +
    s.terrains + ' TERRAINS', 512, 619, 17, CREAM, 800, 'center');
}
function drawOptions() {
  const opts = pricedOptions();
  opts.forEach((o, i) => {
    const x = 24 + i * 332;
    rr(x, 486, 316, 98, 14);
    ctx.fillStyle = i === 0 ? '#f3d9d2' : '#fffaf0'; ctx.fill();
    ctx.strokeStyle = i === 0 ? RED : '#c9b183'; ctx.lineWidth = 3;
    ctx.stroke();
    disc(x + 30, 516, 19, i === 0 ? RED : TEAL);
    tx(String(o.n), x + 30, 517, 24, '#ffffff', 900, 'center');
    tx(o.title, x + 60, 516, 19, INK, 900);
    tx(o.lines[0], x + 22, 548, 17, i === 0 ? RED : INK, 800);
    tx(o.lines[1], x + 22, 572, 16, '#5c4f36', 700);
  });
}

function drawCover() {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 640);
  drawTop('Sunset: every shadow +2 — Ogre 20 kills Sella 18.');
  drawBoard('cover');
  // Giant KPI beside the archer the sunset is about to kill.
  rr(566, 128, 262, 50, 14); ctx.fillStyle = RED; ctx.fill();
  tx('SELLA 18 → DEAD', 697, 154, 28, '#ffffff', 900, 'center');
  drawOptions();
  drawFooter();
}
function drawResolved(chosen) {
  const o = pricedOptions()[chosen - 1];
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 640);
  drawTop(o.n + ' · ' + o.title + ' — resolved, no dice rolled.',
    TEAL);
  drawBoard('resolved');
  rr(212, 486, 600, 98, 14); ctx.fillStyle = '#fffaf0'; ctx.fill();
  ctx.strokeStyle = '#c9b183'; ctx.lineWidth = 3; ctx.stroke();
  tx(o.lines[0], 512, 522, 24, INK, 900, 'center');
  tx(o.lines[1], 512, 556, 21, '#5c4f36', 700, 'center');
  drawFooter();
}
function drawCodex() {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 640);
  drawTop('One law. Everything else is where you stand.', TEAL);
  drawBoard('codex');
  const rows = [
    'Stand in a shadow, take its length × 2. No miss, no dice.',
    'Sunset lengthens every shadow. Dawn shortens them.',
    'Stones block shadows. Hills stretch them. Water halves them.',
    'Lanterns shrink foe shadows. Mirrors turn them around.',
    'Bosses move the sun itself — read the shadow, then move.',
  ];
  rows.forEach((r, i) => {
    tx((i + 1) + '  ' + r, 70, 508 + i * 18, 19, INK, 700);
  });
  drawFooter();
}
function drawLedger() {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 640);
  drawTop('42 battles, one sun, west to east.', TEAL);
  ctx.fillStyle = '#f7e3b8'; ctx.fillRect(0, 96, 1024, 382);
  disc(90, 300, 84, SUN); disc(90, 300, 64, '#f2a24b');
  LS_BATTLES.forEach((b, i) => {
    const x = 190 + (i % 14) * 58;
    const y = 180 + Math.floor(i / 14) * 104 + (i % 3) * 14;
    disc(x, y, b.n === 17 ? 17 : 10, b.n === 17 ? RED : TEAL);
    if (b.n === 17) tx('17', x, y + 1, 17, '#ffffff', 900, 'center');
  });
  tx('You are here: battle 17, the Standing Stones. The sun sets ' +
    'in one round.', 512, 530, 23, INK, 800, 'center');
  tx('13 bosses move the sun · 38 relics bend shadows · ' +
    '20 terrains price where you stand', 512, 564, 20, '#5c4f36',
    700, 'center');
  drawFooter();
}
function drawScreen(name, chosen) {
  if (name === 'resolved') drawResolved(chosen || 1);
  else if (name === 'codex') drawCodex();
  else if (name === 'ledger') drawLedger();
  else drawCover();
}
