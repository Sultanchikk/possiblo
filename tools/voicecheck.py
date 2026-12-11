# Narrator vs background per voice line. Needs the voice stem written by the mix script (out/<name>_vox.f32, mono 44.1k) and the final mix wav.
# usage (from engine3/): python3 ../tools/voicecheck.py out/hook_vox.f32 out/hook_full.wav    -> every line should be >= 12 dB
# Measured only where the voice sounds (lead decision 2026-12-11): a hit placed in a pause between words or lines is an
# editing device, not masking. Lines are still words joined across pauses under 0.6 s.
import sys, subprocess, numpy as np
SR = 44100; v = np.fromfile(sys.argv[1], np.float32)
m = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[2], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
n = min(len(v), len(m)); v, m = v[:n], m[:n]; w = int(0.05 * SR); on = np.convolve(np.abs(v), np.ones(w) / w, 'same') > 0.015
d = np.diff(np.r_[0, on.astype(int), 0]); st, en = np.where(d == 1)[0], np.where(d == -1)[0]
segs = []; 
for a, b in zip(st, en):
    if segs and a - segs[-1][1] < 0.6 * SR: segs[-1][1] = b
    else: segs.append([a, b])
bad = 0
for a, b in segs:
    if b - a < 0.3 * SR: continue
    s = slice(a, b); g = np.dot(m[s], v[s]) / max(np.dot(v[s], v[s]), 1e-9); r = m[s] - g * v[s]; k = on[s]   # k: samples where the voice sounds
    db = 20 * np.log10(np.sqrt(np.mean((g * v[s][k]) ** 2)) / (np.sqrt(np.mean(r[k] ** 2)) + 1e-12)); bad += db < 12
    print(f'{a / SR:6.1f}-{b / SR:5.1f}s  voice above background: {db:5.1f} dB {"  <-- too low" if db < 12 else ""}')
print('OK' if not bad else f'{bad} line(s) below 12 dB: lower the SFX there')
