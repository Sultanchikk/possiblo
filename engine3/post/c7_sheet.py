# c7 contact sheet with shot/frame labels: python3 engine3/post/c7_sheet.py <dir of sNN_f_XXXXX.png> <out.jpg> [cols]
import sys, glob, cv2, numpy as np, os
src, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
fs = sorted(glob.glob(f'{src}/*.png')); tiles = []
for f in fs:
    b = os.path.basename(f)[:-4]; lab = 's' + b.split('_')[0][1:] + ' f' + str(int(b.split('_')[-1]))
    t = cv2.resize(cv2.imread(f), (640, 360), interpolation=cv2.INTER_AREA); cv2.putText(t, lab, (10, 32), 0, 0.9, (0, 0, 0), 4); cv2.putText(t, lab, (10, 32), 0, 0.9, (0, 255, 255), 2); tiles.append(t)
while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
rows = [np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)]; cv2.imwrite(out, np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 85]); print(out)
