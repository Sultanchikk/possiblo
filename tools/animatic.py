#!/usr/bin/env python3
"""Animatic: one card per shot from shots/cNN.yml, with the real voice placed by `audio` (from shot_table.py timing).

usage: python3 tools/animatic.py film/<slug> <chunk numbers, e.g. 1 or 1-3> [out.mp4]
Cards show the shot id, size, camera, set, who does what, fx and the spoken line; a bar shows time inside the shot.
Checks pace and story before any art exists. Output defaults to film/<slug>/animatic/cNN.mp4.
"""
import sys, os, re, json, subprocess, textwrap
import numpy as np, cv2, yaml

fdir = sys.argv[1].rstrip('/'); spec = sys.argv[2]
a, b = (map(int, spec.split('-')) if '-' in spec else (int(spec), int(spec)))
out = sys.argv[3] if len(sys.argv) > 3 else f'{fdir}/animatic/c{a:02d}' + (f'-{b:02d}' if b != a else '') + '.mp4'
os.makedirs(os.path.dirname(out), exist_ok=True)
W, H, FPS, SR = 1280, 720, 24, 44100
shots = []
for n in range(a, b + 1): shots += yaml.safe_load(open(f'{fdir}/shots/c{n:02d}.yml', encoding='utf-8'))

def pcm(path, cache={}):
    if path not in cache:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        cache[path] = np.frombuffer(raw, np.float32)
    return cache[path]

total = sum(float(s['dur']) for s in shots)
audio = np.zeros(int((total + 1) * SR), np.float32)
tmp = out + '.video.mp4'
vw = cv2.VideoWriter(tmp, cv2.VideoWriter_fourcc(*'mp4v'), FPS, (W, H))
F = cv2.FONT_HERSHEY_SIMPLEX
def put(img, txt, y, scale=0.7, col=(230, 230, 230), th=1, x=40, wrap=70):
    for line in textwrap.wrap(str(txt), wrap) or ['']:
        cv2.putText(img, line, (x, y), F, scale, col, th, cv2.LINE_AA); y += int(34 * scale / 0.7)
    return y
KIND = {'narrator': (90, 60, 40), 'dialogue': (40, 70, 110), 'action': (40, 40, 110), 'silent': (60, 60, 60), 'hold': (30, 30, 30), 'card': (80, 40, 80)}
t0 = 0.0
for sh in shots:
    d = float(sh['dur'])
    for au in sh.get('audio') or []:
        x = pcm(f"{fdir}/lines/{au['file']}"); seg = x[int(au['start'] * SR):int(au['end'] * SR)].copy(); n = min(len(seg) // 2, int(0.008 * SR)); seg[:n] *= np.linspace(0, 1, n); seg[len(seg) - n:] *= np.linspace(1, 0, n)  # exact cut + 8 ms fades (tools/refine_cuts.py)
        i = int((t0 + au['at']) * SR); audio[i:i + len(seg)] += seg[:len(audio) - i]
    base = np.zeros((H, W, 3), np.uint8); base[:] = KIND.get(sh.get('kind'), (50, 50, 50))
    cv2.putText(base, f"{sh['id']}   {sh.get('kind')}   {d:.1f}s", (40, 60), F, 1.0, (255, 255, 255), 2, cv2.LINE_AA)
    y = put(base, f"{(sh.get('size') or '').upper()} / {sh.get('camera')} / set: {sh.get('set')}", 110, 0.75, (200, 220, 255))
    for c in sh.get('cast') or []:
        y = put(base, f"{c.get('who')}: {', '.join(c.get('do') or [])}" + (f"  face: {c['face']}" if c.get('face') else ''), y + 8, 0.65)
    if sh.get('fx'): y = put(base, 'fx: ' + ', '.join(map(str, sh['fx'])), y + 8, 0.6, (150, 230, 150))
    if sh.get('text'): y = put(base, f'TEXT: {sh["text"]}', y + 8, 0.8, (0, 220, 255), 2)
    if sh.get('note'): y = put(base, sh['note'], y + 8, 0.55, (170, 170, 170), wrap=95)
    sub = ' '.join(sh.get('lines') or [])
    if sub:
        yy = H - 40 - 36 * (len(textwrap.wrap(sub, 60)) - 1)
        put(base, sub, yy, 0.9, (255, 255, 255), 2, wrap=60)
    nf = max(1, round(d * FPS))
    for f in range(nf):
        img = base.copy(); cv2.rectangle(img, (0, H - 8), (int(W * (f + 1) / nf), H), (255, 255, 255), -1)
        cv2.putText(img, f'{int((t0 + f / FPS) // 60)}:{(t0 + f / FPS) % 60:04.1f}', (W - 150, 60), F, 0.8, (255, 255, 255), 2, cv2.LINE_AA)
        vw.write(img)
    t0 += nf / FPS
vw.release()
wav = out + '.wav'
audio = np.clip(audio[:int(t0 * SR)], -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', wav], input=audio.tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-i', wav, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', '-c:a', 'aac', '-b:a', '160k', '-shortest', out], check=True)
os.remove(tmp); os.remove(wav)
print(f'{out}: {len(shots)} shots, {int(t0 // 60)}:{t0 % 60:04.1f}')
