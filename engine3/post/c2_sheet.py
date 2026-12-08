"""c2 contact sheet of finished shots: python3 post/c2_sheet.py out.jpg s01 s02 ...  (first / middle / last frame per shot, one row each)"""
import sys, subprocess, cv2, numpy as np, os
rows = []
for s in sys.argv[2:]:
    f = f'../deliver/c2/shots/c2_{s}.mp4'; cap = cv2.VideoCapture(f); n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); ims = []
    for i in [0, n // 2, n - 1]:
        cap.set(cv2.CAP_PROP_POS_FRAMES, i); ok, im = cap.read(); im = cv2.resize(im, (480, 270)) if ok else np.zeros((270, 480, 3), np.uint8)
        cv2.putText(im, f'{s} f{i}', (8, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 255), 2); ims.append(im)
    rows.append(np.hstack(ims))
cv2.imwrite(sys.argv[1], np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 85])
