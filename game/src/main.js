// LONGSHADOW entry: keyboard and mouse over the exact forecast.
// 1/2/3 take the priced option, E ends the turn blind (option 1, the
// negative-EV line), U undoes, C codex, M ledger, Esc back to battle.
// Clicking a unit reads its shadow aloud in one line.
'use strict';

let lsScreen = (location.hash || '#cover').slice(1);
let lsChosen = 1;
function lsShow(name) { lsScreen = name; drawScreen(name, lsChosen); }
lsShow(lsScreen);
document.addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k === '1' || k === '2' || k === '3') {
    lsChosen = Number(k); lsShow('resolved');
  } else if (k === 'e') { lsChosen = 1; lsShow('resolved'); }
  else if (k === 'u' || k === 'escape') lsShow('cover');
  else if (k === 'c') lsShow('codex');
  else if (k === 'm') lsShow('ledger');
});
cv.addEventListener('click', ev => {
  const r = cv.getBoundingClientRect();
  const px = (ev.clientX - r.left) * 1024 / r.width;
  const py = (ev.clientY - r.top) * 640 / r.height;
  if (lsScreen !== 'cover') { lsShow('cover'); return; }
  for (const u of LS_UNITS) {
    if (Math.abs(px - u.x) < 52 && py > u.y - u.h && py < u.y + 44) {
      drawCover();
      const target = u.hits ? lsUnit(u.hits).name : 'no one';
      rr(24, 104, 560, 40, 10); ctx.fillStyle = INK; ctx.fill();
      tx(u.name + ' ' + u.hp + ' HP · shadow ' + u.shadow + ' = ' +
        shadowDamage(u.shadow) + ' on ' + target + ' · sunset ' +
        sunsetDamage(u), 44, 125, 20, '#ffd166', 800);
      return;
    }
  }
});
