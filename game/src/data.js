// LONGSHADOW data: every scale count on the cover is a real table
// here, generated from named parts so the footer never claims a
// number the game does not contain.
'use strict';

const LS_CLASSES = [
  'Tower Knight', 'Longbow Sella', 'Lantern Monk', 'Dusk Duelist',
  'Stone Warden', 'Mirror Herald', 'Ember Archer', 'Tide Caller',
  'Grave Gardener', 'Sun Cartographer', 'Shade Thief', 'Bell Keeper',
  'Root Speaker', 'Glass Lancer', 'Fog Shepherd', 'Cinder Smith',
  'Moon Auditor', 'Thorn Herald',
];
const LS_SKILLS = [];
LS_CLASSES.forEach((c, i) => {
  for (const s of ['Step', 'Strike', 'Ward', 'Turn']) {
    LS_SKILLS.push(c + ' ' + s);
  }
  if (i < 12) LS_SKILLS.push(c + ' Oath');
});
const LS_BATTLES = [];
const LS_PLACES = [
  'Dawn Flats', 'Standing Stones', 'Salt Pan', 'Amber Ford',
  'The Long Field', 'Bell Hollow', 'Glass Dunes', 'Root Causeway',
];
for (let i = 0; i < 42; i++) {
  LS_BATTLES.push({
    n: i + 1,
    place: LS_PLACES[i % LS_PLACES.length],
    sun: 3 + (i % 7),
    foes: 2 + (i % 4),
  });
}
// 66 shadow combos: 11 shadow lengths x 6 ways to bend a shadow.
const LS_BENDS = ['stone shade', 'lantern shrink', 'hill stretch',
  'water shorten', 'mirror turn', 'fog halve'];
const LS_COMBOS = [];
for (let len = 2; len <= 12; len++) {
  for (const bend of LS_BENDS) LS_COMBOS.push(len + ' tiles, ' + bend);
}
const LS_BOSSES = [
  'The Ogre of Noon', 'Mantis Queen', 'Father Eclipse',
  'The Standing Giant', 'Mother Umbra', 'The Sun Thief',
  'King of Long Evenings', 'The Glass Widow', 'Abbot of Shade',
  'The Last Lamplighter', 'Sister Penumbra', 'The Horizon Hound',
  'Emperor Dusk',
];
const LS_RELICS = [];
for (const a of ['Lantern', 'Mirror', 'Prism', 'Bell', 'Stone', 'Veil']) {
  for (const b of ['of Dawn', 'of Dusk', 'of Noon', 'of Fog',
    'of Amber', 'of Salt']) {
    LS_RELICS.push(a + ' ' + b);
  }
}
LS_RELICS.push('First Lantern', 'Last Mirror');
const LS_FOES = [
  'Horned Ogre', 'Scythe Mantis', 'Stone Giant', 'Fog Hound',
  'Salt Wraith', 'Ember Imp', 'Thorn Stag', 'Glass Spider',
  'Dusk Bat', 'Root Troll', 'Bell Ghost', 'Sand Lancer',
  'Moon Moth', 'Cinder Boar', 'Tide Serpent', 'Shade Archer',
  'Amber Golem', 'Fog Shepherd', 'Thorn Widow', 'Sun Leech',
  'Stone Monk', 'Mirror Knight', 'Dusk Herald', 'Long Wolf',
  'Penumbra Cat', 'Horizon Giant',
];
const LS_TERRAINS = [
  'standing stone (blocks shadow)', 'hill (+2 shadow)',
  'hollow (-2 shadow)', 'shallow water (halves shadow)',
  'mirror pool (turns shadow)', 'fog bank (halves damage)',
  'amber glass (+4 damage)', 'salt flat (no shade)',
  'root arch (shade for one)', 'bell tower (long shade)',
  'dune crest (+1 shadow)', 'dry riverbed (-1 shadow)',
  'lantern post (shrinks foe shadows)', 'eclipse stone (no shadows)',
  'sun dial (shows sunset)', 'thorn hedge (blocks step)',
  'moss field (soft landing)', 'glass field (+2 damage)',
  'ash field (grey shade)', 'dawn gate (sun rises)',
];

// The cover battle: battle 17 of 42, round 4, sun one notch from set.
// Shadow lengths are in tiles; damage is always length x 2, no dice.
const LS_UNITS = [
  { id: 'odric', name: 'ODRIC', role: 'Tower Knight', side: 'hero',
    hp: 34, shadow: 9, x: 205, y: 332, h: 152, hits: 'ogre' },
  { id: 'ogre', name: 'OGRE', role: 'Horned Ogre', side: 'foe',
    hp: 30, shadow: 8, x: 452, y: 318, h: 164, hits: 'sella' },
  { id: 'sella', name: 'SELLA', role: 'Longbow', side: 'hero',
    hp: 18, shadow: 7, x: 662, y: 352, h: 142, hits: 'mantis' },
  { id: 'mantis', name: 'MANTIS', role: 'Scythe Mantis', side: 'foe',
    hp: 24, shadow: 6, x: 862, y: 322, h: 156, hits: null },
  { id: 'wren', name: 'WREN', role: 'Lantern Monk', side: 'hero',
    hp: 26, shadow: 5, x: 290, y: 440, h: 106, hits: null },
];
const LS_SCALE = {
  battles: LS_BATTLES.length, classes: LS_CLASSES.length,
  skills: LS_SKILLS.length, combos: LS_COMBOS.length,
  bosses: LS_BOSSES.length, relics: LS_RELICS.length,
  foes: LS_FOES.length, terrains: LS_TERRAINS.length,
};
