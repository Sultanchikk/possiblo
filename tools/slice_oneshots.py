# Cut a long SFX take with many events into one-shots: python3 tools/slice_oneshots.py <in.ogg> <out_prefix> [max_len_s] [thr_db]
# Onsets from a 10 ms RMS envelope; each event runs until it drops 30 dB under its own peak (capped), with a short fade out.
import sys, subprocess, numpy as np, os
src, pre = sys.argv[1], sys.argv[2]; MX = float(sys.argv[3]) if len(sys.argv) > 3 else 0.8; THR = float(sys.argv[4]) if len(sys.argv) > 4 else -28
SR = 44100
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
H = SR // 100; env = np.array([np.sqrt(np.mean(x[i:i + H] ** 2)) + 1e-9 for i in range(0, len(x) - H, H)]); db = 20 * np.log10(env / env.max())
os.makedirs(os.path.dirname(pre), exist_ok=True); i, n = 0, 0
while i < len(db):
    if db[i] > THR and (i == 0 or db[i] - db[max(0, i - 3)] > 6):
        s = max(0, i - 1); pk = db[i:i + 20].max(); j = i + 1
        while j < len(db) and j - s < MX * 100 and db[j] > pk - 30: j += 1
        if j - s >= 6:
            seg = x[s * H:j * H].copy(); f = min(len(seg) // 4, int(0.04 * SR)); seg[-f:] *= np.linspace(1, 0, f); seg /= max(1e-6, np.abs(seg).max()) / 0.9
            out = f'{pre}_{n:02d}.ogg'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libvorbis', '-q:a', '5', out], input=seg.tobytes(), check=True); n += 1
        i = j + 3
    else: i += 1
print(src, '->', n, 'one-shots')
