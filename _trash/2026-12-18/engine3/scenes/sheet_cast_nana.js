// Design sheet: Nana. node run.mjs sheet_cast_nana out/sheet_nana --frames 0:0
import { castSheet } from '/scenes/lib/cast_sheet.js';
export async function build(E) {
  const T = [['спереди', { turn: 0 }], ['3/4', { turn: 0.5 }], ['профиль', { turn: 1 }], ['3/4 влево', { turn: -0.5, pose: 'talk', gest: 0.7 }], ['спиной', { turn: 0.4, back: true }]];
  const row1 = T.map(([c, o]) => [c, Object.assign({ pose: 'relaxed', face: 'normal, level, dash' }, o)]);
  const row2 = [['слуховые аппараты (гл.1, 9+)', { turn: 0.7, hearingAids: true }], ['повязка на запястье (гл.10+)', { turn: 0.4, wristWrap: true, pose: 'relaxed' }], ['идёт', { pose: 'walk', turn: 1, phase: 0.3, gait: 'stroll' }],
    ['сидит', { pose: 'sit', turn: 0.6 }], ['указывает', { pose: 'point', turn: -0.6, hearingAids: true }], ['рядом: Кирито 18', { who: 'kirito', age: 18, turn: -0.5 }], ['Кирито 13', { who: 'kirito', age: 13, turn: -0.5, face: 'normal, level, grim, bandaged' }]];
  const heads = [['спокойна', { face: 'normal, level, dash', turn: 0.3, hearingAids: true }], ['улыбка', { face: 'happy, level, smile', turn: -0.3 }], ['строгая', { face: 'normal, frown, grim', turn: 0.6 }],
    ['слушает', { face: 'closed, level, dash', turn: 0.9, hearingAids: true }], ['грусть', { face: 'normal, sad, frown', turn: -0.2 }], ['Кирито: повязка', { who: 'kirito', face: 'normal, level, grim, wrap', turn: 0.5 }], ['в темноте', { face: 'normal, level, dash', turn: 0.6, hearingAids: true, dark: true }]];
  return castSheet(E, 'nana', [{ label: 'кардиган (бирюзовый акцент), очки на шнурке, пучок', items: row1 }, { label: 'детали и рост', items: row2 }], heads);
}
