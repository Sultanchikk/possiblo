// Design sheet: the doctor. node run.mjs sheet_cast_doctor out/sheet_doctor --frames 0:0
import { castSheet } from '/scenes/lib/cast_sheet.js';
export async function build(E) {
  const T = [['спереди', { turn: 0 }], ['3/4', { turn: 0.5 }], ['профиль', { turn: 1 }], ['3/4 влево', { turn: -0.5, pose: 'talk', gest: 0.6 }], ['спиной', { turn: 0.4, back: true }]];
  const row1 = T.map(([c, o]) => [c, Object.assign({ pose: 'relaxed', face: 'normal, level, dash' }, o)]);
  const row2 = [['показывает 5', { pose: 'talk', gest: 1, turn: 0.3, fingers: 5 }], ['указывает', { pose: 'point', turn: 0.7 }], ['идёт', { pose: 'walk', turn: 1, phase: 0.3 }], ['операция', { outfit: 'surgery', turn: 0.4 }], ['операция 3/4', { outfit: 'surgery', turn: -0.6, pose: 'reach' }],
    ['рядом: Нана', { who: 'nana', turn: -0.5 }], ['Кирито 13 (бинты)', { who: 'kirito', age: 13, turn: -0.5, face: 'normal, level, grim, bandaged' }]];
  const heads = [['спокоен', { face: 'normal, level, dash', turn: 0.3 }], ['говорит', { face: 'normal, raised, eh', turn: -0.4 }], ['серьёзен', { face: 'normal, frown, grim', turn: 0.7 }], ['маска', { outfit: 'surgery', face: 'normal, level, dash', turn: 0.3 }], ['профиль', { face: 'normal, level, dash', turn: 1 }]];
  return castSheet(E, 'doctor', [{ label: 'длинный белый халат, стетоскоп, очки', items: row1 }, { label: 'жесты, операционная, рост', items: row2 }], heads);
}
