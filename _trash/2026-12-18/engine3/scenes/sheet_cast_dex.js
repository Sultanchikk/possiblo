// Design sheet: Dex (the rival). node run.mjs sheet_cast_dex out/sheet_dex --frames 0:0
import { castSheet } from '/scenes/lib/cast_sheet.js';
export async function build(E) {
  const T = [['спереди', { turn: 0 }], ['3/4', { turn: 0.5 }], ['профиль', { turn: 1 }], ['3/4 влево', { turn: -0.5 }], ['спиной', { turn: 0.4, back: true }]];
  const fight = T.map(([c, o]) => [c, Object.assign({ outfit: 'fight', age: 18, pose: 'fist', face: 'normal, level, smirk' }, o)]);
  const row2 = [['улица 18', { outfit: 'street', age: 18, pose: 'pocket', turn: 0.4 }], ['улица 18 идёт', { outfit: 'street', age: 18, pose: 'walk', turn: 1, phase: 0.2, gait: 'brisk' }],
    ['зал 13', { outfit: 'gym', age: 13, pose: 'fist', turn: 0.5 }], ['улица 13', { outfit: 'street', age: 13, pose: 'talk', turn: -0.5, gest: 1 }], ['13 спиной', { outfit: 'street', age: 13, back: true, turn: -0.4 }],
    ['рядом: Кирито 18', { who: 'kirito', age: 18, turn: -0.5 }], ['Кирито 13', { who: 'kirito', age: 13, turn: -0.5 }]];
  const heads = [['ухмылка', { outfit: 'fight', face: 'normal, level, smirk', turn: 0.3 }], ['ярость', { outfit: 'fight', face: 'rage, frown, teeth', turn: 0.4 }], ['оскал', { outfit: 'fight', face: 'rage, frown, snarl', turn: -0.4 }],
    ['удивлён', { outfit: 'fight', face: 'normal, raised, o', turn: 0 }], ['нокаут', { outfit: 'fight', face: 'closed, raised, zigzag', turn: 0.5 }], ['13: грусть', { outfit: 'street', age: 13, face: 'normal, sad, frown', turn: -0.3 }], ['в темноте арены', { outfit: 'fight', face: 'rage, frown, teeth', turn: 0.6, dark: true }]];
  return castSheet(E, 'dex', [{ label: 'бой (18): красные перчатки, красные трусы', items: fight }, { label: 'вне ринга и возраст', items: row2 }], heads);
}
