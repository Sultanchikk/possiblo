# Contact sheet: python3 tools/sheet.py <frames dir | video.mp4> <out.jpg> [n=12] [cols=4]
import sys, glob, cv2, numpy as np
src, out = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 12; cols = int(sys.argv[4]) if len(sys.argv) > 4 else 4
if src.endswith(('.mp4', '.mov', '.webm')):
    cap = cv2.VideoCapture(src); N = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); fps = cap.get(cv2.CAP_PROP_FPS) or 30; ims = []
    for i in np.linspace(0, N - 1, n).astype(int):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(i)); ok, im = cap.read(); ims.append((im, f'{i / fps:.1f}s'))
else:
    fs = sorted(glob.glob(f'{src}/*.png')); idx = np.linspace(0, len(fs) - 1, min(n, len(fs))).astype(int); ims = [(cv2.imread(fs[i]), fs[i].split('/')[-1][2:7]) for i in idx]
tiles = []
for im, lab in ims: t = cv2.resize(im, (480, 270)); cv2.putText(t, lab, (8, 26), 0, 0.8, (0, 255, 255), 2); tiles.append(t)
while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
cv2.imwrite(out, np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)])); print(out)
