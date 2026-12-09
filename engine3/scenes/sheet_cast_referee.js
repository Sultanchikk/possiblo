// Design sheet: the referee. node run.mjs sheet_cast_referee out/sheet_referee --frames 0:0
import { castSheet } from '/scenes/lib/cast_sheet.js';
export async function build(E) {
  const T = [['спереди', { turn: 0 }], ['3/4', { turn: 0.5 }], ['профиль', { turn: 1 }], ['3/4 влево', { turn: -0.5, pose: 'talk', gest: 0.6 }], ['спиной', { turn: 0.4, back: true }]];
  const row1 = T.map(([c, o]) => [c, Object.assign({ pose: 'relaxed', face: 'normal, level, grim' }, o)]);
  const row2 = [['считает: 8', { pose: 'talk2', gest: 1, turn: 0.2, fingers: [3, 5], face: 'normal, frown, o' }], ['указывает', { pose: 'point', turn: 0.7, face: 'normal, frown, grim' }], ['машет: бой!', { pose: 'wave', turn: -0.3, face: 'normal, level, o' }],
    ['пожимает плечами', { pose: 'shrug', turn: 0.3, gest: 1, face: 'normal, raised, dash' }], ['идёт', { pose: 'walk', turn: 1, phase: 0.6 }], ['рядом: Декс', { who: 'dex', outfit: 'fight', turn: -0.5, pose: 'relaxed' }], ['Кирито 18', { who: 'kirito', turn: -0.5 }]];
  const heads = [['спокоен', { face: 'normal, level, grim', turn: 0.3 }], ['считает', { face: 'normal, frown, o', turn: -0.3 }], ['«сынок, открой глаза»', { face: 'normal, raised, eh', turn: 0.6 }], ['профиль', { face: 'normal, level, grim', turn: 1 }], ['в свете ринга', { face: 'normal, level, grim', turn: 0.5, dark: true }]];
  return castSheet(E, 'referee', [{ label: 'голубая рубашка, чёрная бабочка, лысина и седые усы', items: row1 }, { label: 'жесты и рост', items: row2 }], heads);
}
