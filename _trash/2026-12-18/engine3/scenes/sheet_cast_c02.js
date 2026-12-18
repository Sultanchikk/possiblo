// Design sheet: the supporting cast of chunks 2-9 (old boxers, Dex's cornerman, Dex's father, Dex's friends, the sparring partner).
// node run.mjs sheet_cast_c02 out/sheet_c02 --frames 0:0
import { castSheet } from '/scenes/lib/cast_sheet.js';
export async function build(E) {
  const row1 = [1, 2, 3, 4].map(n => [`старик ${n}`, { who: 'old_boxer', n, turn: [0.3, -0.4, 0.6, -0.2][n - 1], pose: ['relaxed', 'fist', 'talk', 'pocket'][n - 1], gest: 0.6 }])
    .concat([['угловой Декса', { who: 'cornerman', turn: 0.4, pose: 'hips' }], ['угловой спиной', { who: 'cornerman', turn: -0.4, back: true }], ['отец Декса', { who: 'dex_father', turn: -0.5, pose: 'relaxed' }], ['отец: телефон', { who: 'dex_father', turn: 0.6, pose: 'phone', face: 'normal, level, smirk' }]]);
  const row2 = [['друг 1 (13)', { who: 'dex_friend', n: 1, age: 13, turn: 0.4, pose: 'point', face: 'happy, level, smile' }], ['друг 2 (13)', { who: 'dex_friend', n: 2, age: 13, turn: -0.4, pose: 'relaxed', face: 'happy, level, smile' }],
    ['друг 1 (17)', { who: 'dex_friend', n: 1, turn: 1, pose: 'walk', phase: 0.3 }], ['спарринг-партнёр', { who: 'sparring_partner', turn: 0.5, pose: 'fist', face: 'normal, level, smirk' }], ['партнёр спиной', { who: 'sparring_partner', turn: -0.4, back: true }],
    ['Декс 13 для роста', { who: 'dex', outfit: 'street', age: 13, turn: -0.4 }], ['Кирито 18', { who: 'kirito', turn: -0.5 }], ['Нана', { who: 'nana', turn: -0.4 }]];
  const heads = [['старик 1', { who: 'old_boxer', n: 1, turn: 0.3 }], ['старик 2', { who: 'old_boxer', n: 2, turn: -0.3 }], ['старик 3', { who: 'old_boxer', n: 3, turn: 0.4 }], ['старик 4', { who: 'old_boxer', n: 4, turn: -0.5 }],
    ['угловой', { who: 'cornerman', turn: 0.3 }], ['отец', { who: 'dex_father', turn: 0.4 }], ['друг 2', { who: 'dex_friend', n: 2, age: 13, turn: -0.3 }], ['партнёр', { who: 'sparring_partner', turn: 0.4, face: 'normal, frown, snarl' }]];
  return castSheet(E, 'old_boxer', [{ label: 'зал Наны и угол Декса', items: row1 }, { label: 'друзья Декса, спарринг-партнёр, рост', items: row2 }], heads);
}
