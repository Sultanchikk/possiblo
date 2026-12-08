# Chunk 3 audio mix (copied from hook_audio.py and adapted): VOICE stem (narration n3/n4 cuts + whole dialogue clips from film/lines,
# levelled, presence EQ) and SFX stem (curated sfx_library cue sheet with synth fallbacks), SFX ducked under the voice, peak limit,
# loudness normalised. Then the preview: all shot mp4s from deliver/c3/shots (black for a missing one) at 720p + the mix.
# Cue times come from the shot timeline (post/c3_frames.mjs) and the per-shot cue offsets in scenes/lib/c3/cues.js (written by c3_lips.py).
# usage (from engine3/): python3 post/c3_audio.py [--no-preview]
import os, re, sys, json, glob, subprocess, numpy as np
from scipy.signal import lfilter, butter, sosfilt
from scipy.ndimage import minimum_filter1d, maximum_filter1d
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import c3_music
FPS = 30; SR = 44100; FILM = '../film'; LIB = '../sfx_library'; DEL = '../deliver/c3'; OUT = 'out'
FR = json.loads(re.search(r'FRAMES = (\{.*?\})', open('post/c3_frames.mjs').read()).group(1)); SH = sorted(FR, key=lambda s: int(s[1:]))
START = {}; n = 0
for s in SH: START[s] = n; n += FR[s]
TOTAL = n; DUR = TOTAL / FPS; L = int((DUR + 0.5) * SR); rng = np.random.default_rng(3)
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); USED = []
def T(shot, f=0): return (START[shot] + f) / FPS

def load(path, a=None, b=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(a)] if a is not None else []) + (['-to', str(b)] if b is not None else []) + ['-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).copy(); return x.reshape(-1, ch) if ch > 1 else x
def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
def peq(x, f0, g_db, q=1.0):
    A = 10 ** (g_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]; return lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0).astype(np.float32)
def rms(x): return float(np.sqrt(np.mean(np.square(x)) + 1e-12))

# ---------- VOICE: cue table from the shot list + cue offsets from cues.js
def voice(path, a, b, t, g=1.0):
    x = load(path, a, b, 1)
    if len(x) == 0: print('MISSING voice', path); return
    x = sosfilt(sos('highpass', 85, 4), x).astype(np.float32); x = peq(x, 3200, 3.0, 0.8); x = peq(x, 250, -2.0, 1.0)
    act = x[np.abs(x) > 0.02]; x = x * (0.12 / max(rms(act if len(act) > SR * 0.2 else x), 1e-4)) * g
    f = np.ones(len(x), np.float32); k = int(0.01 * SR); f[:k] = np.linspace(0, 1, k); f[-k:] = np.linspace(1, 0, k)
    s = int(t * SR); e = min(L, s + len(x)); VOX[s:e] += (x * f)[:e - s]
CUES = {}
for row in open(f'{DEL}/shotlist.md'):
    m = re.match(r'\| (\w+) \| `([^`]+)`(?: ([\d.]+)–([\d.]+))?', row)
    if m and not m.group(1).startswith('s'): CUES[m.group(1)] = (f'{FILM}/{m.group(2)}', m.group(3) and float(m.group(3)), m.group(4) and float(m.group(4)))
CUEAT = json.loads(re.search(r'CUEAT = (\{.*?\});', open('scenes/lib/c3/cues.js').read()).group(1))
for s, lst in CUEAT.items():
    for c, off in lst:
        if c in CUES: p, a, b = CUES[c]; voice(p, a, b, T(s, off))
        else: print('no source for cue', c)

# ---------- SFX helpers (as hook_audio.py)
def mono(x): return np.stack([x, x], 1).astype(np.float32)
def put(x, t, g=1.0, fi=0.005, fo=0.05):
    if x is None: return
    x = x.copy(); k = min(int(fi * SR), len(x))
    if k: x[:k] *= np.linspace(0, 1, k)[:, None]
    k = min(int(fo * SR), len(x))
    if k: x[-k:] *= np.linspace(1, 0, k)[:, None]
    s = int(t * SR); e = min(L, s + len(x)); SFX[s:e] += x[:e - s] * g
def env(n, a, d): t = np.arange(n) / SR; return (np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)).astype(np.float32)
def noise(sec, col='brown'):
    x = rng.standard_normal(int(sec * SR)).astype(np.float32)
    if col == 'brown': x = np.cumsum(x); x -= np.convolve(x, np.ones(2000) / 2000, 'same'); x /= np.abs(x).max() + 1e-6
    return x
def lp(x, f): return sosfilt(sos('lowpass', f), x, axis=0).astype(np.float32)
def hp(x, f): return sosfilt(sos('highpass', f), x, axis=0).astype(np.float32)
def sine(f, sec): return np.sin(2 * np.pi * f * np.arange(int(sec * SR)) / SR).astype(np.float32)
def S(f, t, g=1.0, a=0.0, d=None, peak=None, pre=0.03, fi=0.005, fo=0.08, lpf=None, hpf=None, bed=False):
    """place library file f at time t (loops a bed to length d). peak=(lo,hi): start at the loudest point in that window."""
    p = f'{LIB}/{f}'
    if not os.path.exists(p): print('MISSING', f); return
    if peak:
        x = load(p, peak[0], peak[1]); e = np.convolve(np.abs(x).mean(1), np.ones(441) / 441, 'same'); a = peak[0] + max(0, np.argmax(e) / SR - pre)
    x = load(p, a, None if d is None else a + d)
    if len(x) == 0: print('EMPTY', f); return
    if bed and d and len(x) < d * SR: x = np.resize(x, (int(d * SR), 2))
    if lpf: x = lp(x, lpf)
    if hpf: x = hp(x, hpf)
    x = x / (rms(x) / 0.1 + 1e-6) if bed else x / (np.abs(x).max() + 1e-6)
    USED.append(f); put(x.astype(np.float32), t, g, fi, fo)
def beat(t, g=0.9):
    for dt, gg, f in [(0, 1, 52), (0.22, 0.65, 46)]: put(mono(lp(sine(f, 0.3) * env(int(0.3 * SR), 0.004, 0.05), 140)), t + dt, g * gg)
def boom(t, g=0.7, f=40, d=0.6): put(mono(sine(f, 3 * d) * env(int(3 * d * SR), 0.003, d)), t, g)
def span(a, b): return T(b) - T(a)
UW = 700
DEEP = 'water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg'; DRIP = 'water/fs464251_Synthetic_Cave_Drips.wav.ogg'; SEACAVE = 'water/fs196717_Sea_Cave_2.ogg'
LAMP = 'fire/fs734665_Candle_oil_lamps_-_Lighting.ogg'; HEART = 'heartbeat/fs232481_RWHeart.wav.ogg'; THUD = 'impact/Dull_thud.ogg'
# A. platform at night (s01-s10): rain, wind, sea, foghorn; anchor scrape; over the rail
S('rain/fs768870_heavy_rain_outside.ogg', 0, 0.3, a=2, d=T('s11'), fi=0.4, fo=0.2, bed=True)
S('wind/fs518090_Strong_Wind_03.wav.ogg', 0, 0.22, a=5, d=T('s11'), fi=0.5, fo=0.2, bed=True)
S('water/fs574546_Waves_ocean_med_good_distinction_between_cu_Saint_John_19092.ogg', 0, 0.28, d=T('s11'), fi=0.5, fo=0.2, bed=True)
S('ship/fs507471_Long_Distant_Foghorn.aiff.ogg', T('s02', 6), 0.3, d=4.0, fo=1.0)
S('ship/fs883848_Spaceship_Engine_Room_Loop.ogg', T('s04'), 0.18, d=span('s04', 's05'), fi=0.2, fo=0.2, bed=True, lpf=500)
S('metal/fs351366_KnifeScrape01.mp3.ogg', T('s03'), 0.55, d=span('s03', 's04') + 0.2, lpf=2500)
S('metal/Rusty_metal_door_clasp_02.ogg', T('s02', 10), 0.3, d=1.0)
S('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', T('s10', 20), 0.6, peak=(0, 8), pre=0.5, d=1.6)
# B. the sink (s11-s19): splash, deep rumble, pressure creaks, ear tone, heartbeat, silence
S('water/Bathtub_water_splashes.ogg', T('s11'), 0.8, d=1.5)
S(DEEP, T('s11'), 0.22, a=3, d=span('s11', 's19'), fi=0.1, fo=0.4, bed=True, lpf=900)
for s in ('s14', 's16'): S('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', T(s, 6), 0.16, peak=(10, 40), pre=0.2, d=1.6, lpf=UW * 2)
put(mono(sine(3100, 2.6) * 0.05), T('s14', 10), 0.25, 0.3, 0.8)                          # ears ringing
S(HEART, T('s17'), 0.3, d=span('s17', 's19'), fo=0.2, lpf=400)
beat(T('s19', 12), 0.8)
# C. the rescue (s20-s23): chain clink, knife strikes, anchor drops away, water rush
S(DEEP, T('s20'), 0.35, a=10, d=span('s20', 's24'), fi=0.3, fo=0.3, bed=True, lpf=UW)
S('metal/Rusty_metal_door_clasp_02.ogg', T('s20', 22), 0.6, d=0.8, lpf=2000)
for f in (12, 30, 46): S('metal/fs726486_Impact_on_metal.ogg', T('s21', f), 0.7, peak=(0, 2.2), d=0.6, lpf=1800)
S('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', T('s22', 6), 0.4, peak=(0, 2.4), pre=0.6, lpf=UW * 2)
S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T('s23'), 0.5, a=2, d=span('s23', 's24') + 0.3, fi=0.05, fo=0.3, bed=True, lpf=1500)
# D-E. the cave (s24-s61): drips, the sea breathing in the pool, lamps; sand, grip, snoring
S(DRIP, T('s24'), 0.25, d=span('s24', 's62'), fi=1.0, fo=0.4, bed=True)
S(SEACAVE, T('s24'), 0.16, d=span('s24', 's62'), fi=1.5, fo=0.4, bed=True, lpf=1200)
S(LAMP, T('s26'), 0.15, d=span('s26', 's62'), fi=1.0, fo=0.4, bed=True)
S('crowd/fs675105_S13-03_Children_laughing.wav.ogg', T('s51', 8), 0.18, d=2.5, fi=0.2, fo=0.6, lpf=2500)
S('rock/fs144161_Gravel_Pit.wav.ogg', T('s52'), 0.22, d=span('s52', 's53'), fi=0.1, fo=0.2, hpf=1500)
put(mono(hp(lp(noise(1.2, 'white'), 2500), 600) * env(int(1.2 * SR), 0.05, 0.4)), T('s59', 12), 0.12)   # skin on skin
tt = np.arange(int(span('s60', 's62') * SR)) / SR; sn = lp(noise(len(tt) / SR), 300) * (np.maximum(0, np.sin(2 * np.pi * 0.33 * tt)) ** 3)
put(mono(sn.astype(np.float32)), T('s60'), 0.35, 0.3, 0.5)                                   # Toa snoring
# F. the drone (s62-s71): underwater, laughter in bubbles, whine rising, clamp, heartbeat, motor strain, shout, silence
S(DEEP, T('s62'), 0.45, a=20, d=span('s62', 's72'), fi=0.3, fo=0.1, bed=True, lpf=UW)
S('crowd/fs660407_Toddler_laughing_2_Years_old_.ogg', T('s62', 10), 0.3, d=2.0, lpf=900)
S('drone/fs822500_Drone_taking_off_and_landing.ogg', T('s64'), 0.55, d=span('s64', 's71'), fi=0.6, fo=0.8, bed=True, lpf=2200)
wl = span('s64', 's66'); ph = np.cumsum(np.linspace(500, 900, int(wl * SR))) / SR * 2 * np.pi; put(mono((np.sin(ph) * 0.12).astype(np.float32)), T('s64'), 0.35, 0.8, 0.2)
S('hydraulic/fs468094_Hydraulic_press.wav.ogg', T('s66', 4), 0.7, d=0.8, lpf=1500); S('metal/fs726486_Impact_on_metal.ogg', T('s66', 7), 0.6, peak=(0, 2.2), d=0.5, lpf=1500)
S(HEART, T('s67'), 0.9, d=span('s67', 's70'), fo=0.3, lpf=400); S(HEART, T('s69'), 0.6, d=span('s69', 's70'), lpf=300)
S('drone/fs683806_SFX_Electric_ACtuator_Under_Load_1.mp3.ogg', T('s68'), 0.5, d=span('s68', 's70'), fo=0.3, lpf=1800)
S('crowd/fs480802_R15-70-Males_Shouting.wav.ogg', T('s70', 10), 0.2, d=1.2, lpf=450)
# G. alone (s72-s84): only the hum of the deep; sobs
S(DEEP, T('s72'), 0.4, a=40, d=span('s72', 's85'), fi=1.2, fo=0.4, bed=True, lpf=300)
for s in ('s77', 's78', 's79'):
    for q in range(3): put(mono(lp(noise(0.35, 'white'), 900) * env(int(0.35 * SR), 0.02, 0.12)), T(s, 8 + 22 * q), 0.12)
# H. Nalu (s85-s109): water rush, back to the cave: drips, lamp; taps, heartbeat, fist thuds, flame, breathing, stone, rope
S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T('s86'), 0.5, a=5, d=span('s86', 's87'), fi=0.1, fo=0.3, bed=True, lpf=1500)
S(DRIP, T('s87'), 0.35, a=20, d=DUR - T('s87'), fi=0.4, fo=1.0, bed=True)
S(LAMP, T('s87'), 0.22, a=10, d=DUR - T('s87'), fi=0.5, fo=1.0, bed=True)
S(SEACAVE, T('s87'), 0.2, a=30, d=DUR - T('s87'), fi=1.0, fo=1.0, bed=True, lpf=1200)
for f in (10, 22): S('impact/fs395357_Hand_1.ogg', T('s94', f), 0.35, d=0.3, lpf=2000)
put(mono(hp(lp(noise(span('s95', 's96'), 'white'), 1800), 300) * (0.5 + 0.5 * np.sin(2 * np.pi * 3.2 * np.arange(int(span('s95', 's96') * SR)) / SR)) ** 2), T('s95'), 0.1, 0.2, 0.1)
beat(T('s96', 0), 0.8)
for s, f in (('s96', 12), ('s98', 8), ('s98', 26)): S(THUD, T(s, f), 1.0, d=0.8); boom(T(s, f), 0.6)
S(LAMP, T('s97'), 0.5, a=1.0, d=0.8, fo=0.3)
put(mono(hp(lp(noise(span('s102', 's103'), 'white'), 1500), 250) * (0.5 + 0.5 * np.sin(2 * np.pi * 1.1 * np.arange(int(span('s102', 's103') * SR)) / SR)) ** 2), T('s102'), 0.12, 0.3, 0.3)
S('rock/fs545562_kettlebell_concrete_drag_metal_rock_stone_earth.wav.ogg', T('s107', 30), 0.5, d=1.6, fo=0.4, lpf=3000)
S('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', T('s108', 4), 0.45, peak=(0, 18), pre=0.1, d=1.2, hpf=600)

# ---------- voice peak limiter (plosives like the "T" of "Ten meters" spike; tame them on the stem so the mix limiter never rides a line)
def plimit(x, ceil, att=0.002, rel=0.06):
    need = minimum_filter1d(np.minimum(1, ceil / np.maximum(np.abs(x), 1e-6)), int(att * SR) * 2 + 1)
    gr = lfilter([1 - np.exp(-1 / (rel * SR))], [1, -np.exp(-1 / (rel * SR))], 1 - need); return x * (1 - np.maximum(1 - need, gr))
VOX = plimit(VOX, np.percentile(np.abs(VOX[np.abs(VOX) > 0.02]), 99.9) * 0.8).astype(np.float32)
# ---------- duck SFX under the voice (-18 dB), limiter, loudness
e = np.abs(VOX); w = int(0.03 * SR); e = np.convolve(e, np.ones(w) / w, 'same'); on = (e > 0.015).astype(np.float32)
a_rel = np.exp(-1 / (0.35 * SR)); g = lfilter([1 - a_rel], [1, -a_rel], on); g = np.maximum(g, np.convolve(on, np.ones(w) / w, 'same'))
SFX *= ((1 - (1 - 10 ** (-18 / 20)) * np.clip(g, 0, 1)) * 0.6)[:, None]
for c0, c1 in [(T('s13', 7), T('s13', 32))]: SFX[int(c0 * SR):int(c1 * SR)] *= 0.15          # short lines: an extra dip under them
MUS = c3_music.score(T, None, L, SR); MUS *= 0.1 / (rms(MUS[np.abs(MUS).max(1) > 1e-4]) + 1e-6)   # synthesised score, own stem
gm = maximum_filter1d(on, int(0.8 * SR)); gm = lfilter([1 - np.exp(-1 / (0.12 * SR))], [1, -np.exp(-1 / (0.12 * SR))], gm)[:, None]   # hold across word gaps
MUS = (MUS * (1 - (1 - 10 ** (-24 / 20)) * np.clip(gm, 0, 1)) * 0.4).astype(np.float32)   # music ducks 24 dB under the voice
mix = SFX + MUS + VOX[:, None]; end = int(DUR * SR); fo = int(0.8 * SR); mix = mix[:end]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def lufs(x):                                                                                  # integrated loudness (ffmpeg ebur128)
    x.astype(np.float32).tofile('/tmp/c3_lufs.f32'); o = subprocess.run(['ffmpeg', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '/tmp/c3_lufs.f32', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1])
mix *= 10 ** ((-16 - lufs(mix)) / 20)                                                         # one static gain to -16 LUFS: the level never rides inside a line
pk = np.abs(mix).max(1); need = minimum_filter1d(np.minimum(1, 10 ** (-1.8 / 20) / np.maximum(pk, 1e-6)), int(0.01 * SR))
gr = lfilter([1 - np.exp(-1 / (0.08 * SR))], [1, -np.exp(-1 / (0.08 * SR))], 1 - need); mix *= (1 - np.maximum(1 - need, gr))[:, None]
os.makedirs(OUT, exist_ok=True); mix.astype(np.float32).tofile(f'{OUT}/c3_mix.f32'); VOX[:end].astype(np.float32).tofile(f'{OUT}/c3_vox.f32'); MUS[:end].astype(np.float32).tofile(f'{OUT}/c3_mus.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c3_mix.f32', f'{OUT}/c3_mix.wav'], check=True)
print(f'mix: {DUR:.1f} s -> {OUT}/c3_mix.wav; library samples used: {len(set(USED))}')
if '--no-preview' in sys.argv: sys.exit()
# ---------- preview: shots in order at 720p, black where a shot is missing, + the mix
lst = []; os.makedirs(f'{OUT}/c3_prev', exist_ok=True)
for s in SH:
    src = f'{DEL}/shots/c3_{s}.mp4'; dst = f'{OUT}/c3_prev/{s}.mp4'
    if os.path.exists(src): cmd = ['-i', src, '-vf', 'scale=1280:720,fps=30', '-frames:v', str(FR[s])]
    else: print('MISSING shot', s, '(black)'); cmd = ['-f', 'lavfi', '-i', f'color=c=black:s=1280x720:r=30', '-frames:v', str(FR[s])]
    subprocess.run(['ffmpeg', '-y', '-v', 'error'] + cmd + ['-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', dst], check=True); lst.append(f"file '{os.path.abspath(dst)}'")
open(f'{OUT}/c3_prev/list.txt', 'w').write('\n'.join(lst) + '\n')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/c3_prev/list.txt', '-i', f'{OUT}/c3_mix.wav', '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '128k', '-shortest', f'{DEL}/c3_preview.mp4'], check=True)
print('preview ->', f'{DEL}/c3_preview.mp4', f'{os.path.getsize(f"{DEL}/c3_preview.mp4") / 1e6:.1f} MB')
