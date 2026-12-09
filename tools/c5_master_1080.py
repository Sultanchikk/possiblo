# lead: c5 1080p master = deliver/c5/shots + c5_post.py looks (flashback grade, chalk) + audio from c5_preview.mp4
import sys, subprocess, numpy as np
sys.path.insert(0, 'post'); import c5_post as P
W, H = 1920, 1080; out = sys.argv[1]
ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-i', '../deliver/c5/c5_preview.mp4',
    '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], stdin=subprocess.PIPE)
for s in P.T:
    n = s['n']; raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'../deliver/c5/shots/c5_s{n:02d}.mp4', '-vf', 'scale=1920:1080', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8); k = len(a) // (W * H * 3); fr = [a[i * W * H * 3:(i + 1) * W * H * 3].reshape(H, W, 3).copy() for i in range(k)]
    while len(fr) < s['frames']: fr.append(fr[-1].copy())
    for f in range(s['frames']):
        img = fr[f]
        if n <= 6: img = P.grade_flashback(img, f + n * 1000)
        ff.stdin.write(P.chalk(n, img, f, None).tobytes())
    print(n, end=' ', flush=True)
ff.stdin.close(); ff.wait(); print('done', out)
