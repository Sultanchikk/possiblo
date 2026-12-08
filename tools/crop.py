# Full-resolution crop for QA (faces, hands): python3 tools/crop.py <frame.png> <x0> <y0> <x1> <y1> <out.jpg> [scale]
import sys, cv2
im = cv2.imread(sys.argv[1]); x0, y0, x1, y1 = map(int, sys.argv[2:6]); s = float(sys.argv[7]) if len(sys.argv) > 7 else 1.0
c = im[y0:y1, x0:x1]; cv2.imwrite(sys.argv[6], cv2.resize(c, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC)); print(sys.argv[6])
