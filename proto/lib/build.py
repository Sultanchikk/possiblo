# Build one chapter page: proto/lib/*.js + the chapter's own js -> <chapter dir>/<name>.html
#   python3 proto/lib/build.py proto/<slug>/cNN
# <chapter dir>/build.json: {"film": "<slug>", "chapter": "cNN", "files": ["cNN.js", ...]}
# Injects SHOTS (from film/<slug>/shots/cNN.yml: id, T0, n, dur, audio, frame-exact like engine3/post/chapter.py)
# and LIPS[shot][speaker] = per-frame voice loudness 0..1 (for lip-sync of on-screen speakers).
import sys, os, json, subprocess, numpy as np, yaml
D = os.path.abspath(sys.argv[1]); LIB = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(LIB, '..', '..'))
cfg = json.load(open(f'{D}/build.json')); FILM = f'{ROOT}/film/{cfg["film"]}'; CH = cfg['chapter']
shots = yaml.safe_load(open(f'{FILM}/shots/{CH}.yml')); FPS = 30; t = 0.0; S = []
for s in shots:
    n = int(round(s['dur'] * FPS)); S.append({'id': s['id'], 'T0': round(t, 6), 'n': n, 'dur': n / FPS, 'audio': s.get('audio') or []}); t += n / FPS
def pcm(f):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
LIPS = {}
for s in S:
    for a in s['audio']:
        spk = a['file'].split('_')[0] if '_' in a['file'] else 'narrator'
        if a['file'].startswith('n0'): continue
        x = pcm(f'{FILM}/lines/{a["file"]}')[int(a['start'] * 16000):int(a['end'] * 16000)]
        env = LIPS.setdefault(s['id'], {}).setdefault(spk, [0.0] * s['n'])
        for f in range(s['n']):
            tt = f / FPS - a['at']; i = int(tt * 16000)
            if 0 <= i < len(x): seg = x[i:i + 533]; env[f] = max(env[f], float(np.sqrt(np.mean(seg ** 2)) if len(seg) else 0))
for sid in LIPS:
    for k, v in LIPS[sid].items(): m = max(v) or 1; LIPS[sid][k] = [round(min(1, x / m * 1.3), 3) for x in v]
js = ''.join(open(f'{LIB}/{f}').read() + '\n' for f in ['rig.js', 'cast.js', 'light3d.js', 'arena.js', 'fx.js', 'sonar.js', 'cast_town.js'])
js += f'const SHOTS = {json.dumps(S)};\nconst LIPS = {json.dumps(LIPS)};\nwindow.DUR = {t:.6f};\n'
js += ''.join(open(f'{D}/{f}').read() + '\n' for f in cfg['files'])
html = ('<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head><body><canvas id="c"></canvas><script>\n'
        + js + "\nwindow.renderFrame = function (t) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over'; chapterFrame(t); };\n"
        + "document.fonts.load('46px \"Marker Felt\"').finally(() => { window.READY = true; });\n</script></body></html>\n")
out = f'{D}/{CH}.html'; open(out, 'w').write(html); print('built', out, f'{t:.2f} s, {len(S)} shots, lips: {list(LIPS)}')
