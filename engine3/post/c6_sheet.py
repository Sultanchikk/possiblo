# contact sheet of finished c6 shots: one row per shot (first, middle, last frame) -> deliver/c6/sheet_<name>.jpg
# usage: python3 post/c6_sheet.py name s01 s02 ...
import sys, glob, os, cv2, numpy as np
name, shots = sys.argv[1], sys.argv[2:]; rows = []
for s in shots:
    d = f'out/c6_{s}p' if os.path.isdir(f'out/c6_{s}p') else f'out/c6_{s}'; fs = sorted(glob.glob(f'{d}/f_*.png'))
    if not fs: continue
    im = [cv2.resize(cv2.imread(fs[i]), (384, 216)) for i in (0, len(fs) // 2, len(fs) - 1)]
    lab = np.zeros((216, 90, 3), np.uint8); cv2.putText(lab, s, (8, 115), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (255, 255, 255), 2); rows.append(np.hstack([lab] + im))
cv2.imwrite(f'../deliver/c6/sheet_{name}.jpg', np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 82]); print('ok', len(rows))
