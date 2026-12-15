// LONGSHADOW sim: one law, exact arithmetic, no miss roll anywhere.
// A unit strikes whoever stands in its shadow for shadow-length x 2.
// At sunset every shadow grows 2 tiles. Standing in shade blocks a
// shadow entirely. A raised lantern shrinks foe shadows by 3 tiles.
'use strict';

function lsUnit(id) { return LS_UNITS.find(u => u.id === id); }
function shadowDamage(tiles) { return tiles * 2; }
function sunsetTiles(unit) { return unit.shadow + 2; }
function sunsetDamage(unit) { return shadowDamage(sunsetTiles(unit)); }

// What happens if the turn simply ends: the sun sets, every shadow
// lengthens, and everyone standing in one takes the new number.
function sunsetForecast() {
  return LS_UNITS.filter(u => u.hits).map(u => {
    const target = lsUnit(u.hits);
    const dmg = sunsetDamage(u);
    return {
      from: u.id, to: target.id, tiles: sunsetTiles(u), dmg,
      hpAfter: target.hp - dmg, dead: dmg >= target.hp,
    };
  });
}

// The three priced answers on the cover. Ending the turn blind is
// option 1, and option 1 kills your own archer: negative-EV by design.
function pricedOptions() {
  const ogre = lsUnit('ogre'), sella = lsUnit('sella');
  const mantis = lsUnit('mantis'), wren = lsUnit('wren');
  const odric = lsUnit('odric');
  const ogreSunset = sunsetDamage(ogre);            // 10 tiles = 20
  const odricSunset = sunsetDamage(odric);          // 11 tiles = 22
  const sellaSunset = sunsetDamage(sella);          // 9 tiles = 18
  const shadeTiles = 4;                             // stone shade
  const lanternTiles = ogre.shadow - 3;              // 5 tiles = 10
  return [
    {
      n: 1, title: 'LET THE SUN SET',
      lines: [
        'Ogre ' + ogreSunset + ' kills Sella ' + sella.hp + ' — DEAD.',
        'Ogre ' + ogre.hp + ' → ' + (ogre.hp - odricSunset) +
          ' · Mantis ' + mantis.hp + ' → ' + (mantis.hp - sellaSunset),
      ],
      sellaAfter: sella.hp - ogreSunset,
      ogreAfter: ogre.hp - odricSunset,
      mantisAfter: mantis.hp - sellaSunset,
    },
    {
      n: 2, title: 'SELLA STEPS INTO SHADE',
      lines: [
        'She lives at ' + sella.hp + ' behind the stone.',
        'Her shadow ' + sella.shadow + ' → ' + shadeTiles +
          ': Mantis ' + mantis.hp + ' → ' +
          (mantis.hp - shadowDamage(shadeTiles)),
      ],
      sellaAfter: sella.hp,
      ogreAfter: ogre.hp - shadowDamage(odric.shadow),
      mantisAfter: mantis.hp - shadowDamage(shadeTiles),
    },
    {
      n: 3, title: 'RAISE THE LANTERN',
      lines: [
        'Relic 1/3 · Wren ' + wren.hp + ' → ' + (wren.hp - 6) + ' HP.',
        'Foe shadows −3: Sella ' + sella.hp + ' → ' +
          (sella.hp - shadowDamage(lanternTiles)) + ', lives',
      ],
      sellaAfter: sella.hp - shadowDamage(lanternTiles),
      ogreAfter: ogre.hp - shadowDamage(odric.shadow),
      mantisAfter: mantis.hp - shadowDamage(sella.shadow),
      wrenAfter: wren.hp - 6,
    },
  ];
}

if (typeof module !== 'undefined') {
  module.exports = { shadowDamage, sunsetDamage, sunsetForecast,
    pricedOptions, LS_SCALE };
}
