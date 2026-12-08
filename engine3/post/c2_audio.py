# Chunk 2 audio (copied from hook_audio.py): VOICE stem (n2 narration + film/lines dialogue clips, levelled, presence EQ), SFX cue sheet
# hand-picked from ../sfx_library, SFX ducked -14 dB under the voice, MUSIC stem (post/c2_music.py) ducked -24 dB, peak limiter, loudnorm -16 LUFS. Times are chunk-local seconds
# (deliver/c2/shotlist.md). Also builds the chunk preview: concat of deliver/c2/shots/c2_sNN.mp4 + this mix -> deliver/c2/c2_preview.mp4 (720p, crf 26).
# usage (from engine3/): python3 post/c2_audio.py
import os, sys, glob, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scipy.signal import lfilter, butter, sosfilt
OUT = 'out'; MUS_G = 0.4; FPS = 30; SR = 44100; TTS = '../film/Trench_TTS'; LINES = '../film/lines'; LIB = '../sfx_library'; NAR = f'{TTS}/n2.mp3'
SHOTS = sorted(glob.glob('../deliver/c2/shots/c2_s[0-9][0-9].mp4'))
def nframes(p): return int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip())
TOTAL = sum(nframes(p) for p in SHOTS); DUR = TOTAL / FPS; L = int((DUR + 0.5) * SR); rng = np.random.default_rng(7)
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); USED = []
def load(path, a=None, b=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(a)] if a is not None else []) + (['-to', str(b)] if b is not None else []) + ['-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).copy(); return x.reshape(-1, ch) if ch > 1 else x
def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
def peq(x, f0, g_db, q=1.0):                                   # RBJ peaking EQ
    A = 10 ** (g_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]; return lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0).astype(np.float32)
def rms(x): return float(np.sqrt(np.mean(np.square(x)) + 1e-12))

def voice(path, a, b, t, g=1.0):
    if t >= DUR: return
    x = load(path, a, b, 1); x = sosfilt(sos('highpass', 85, 4), x).astype(np.float32); x = peq(x, 3200, 3.0, 0.8); x = peq(x, 250, -2.0, 1.0)
    act = x[np.abs(x) > 0.02]; x = x * (0.12 / max(rms(act if len(act) > SR * 0.2 else x), 1e-4)) * g      # speech RMS -18 dBFS
    f = np.ones(len(x), np.float32); k = int(0.01 * SR); f[:k] = np.linspace(0, 1, k); f[-k:] = np.linspace(1, 0, k)
    s = int(t * SR); e = min(L, s + len(x)); VOX[s:e] += (x * f)[:e - s]
# ---------- SFX helpers: library sample (trimmed to its first loud onset) or synth fallback
def lib(cat, i=0, dur=None, onset=True, skip=0.0):
    fs = sorted(glob.glob(f'{LIB}/{cat}/*'))
    if not fs: return None
    p = fs[i % len(fs)]; x = load(p, skip, None if dur is None else skip + dur + 2)
    if len(x) < SR * 0.05: return None
    if onset:
        e = np.abs(x).mean(1); thr = e.max() * 0.3; k = int(np.argmax(e > thr)); x = x[max(0, k - int(0.01 * SR)):]
    if dur: x = x[:int(dur * SR)]
    USED.append(os.path.relpath(p, LIB)); return x / (np.abs(x).max() + 1e-6)
def loop(cat, sec, i=0):                                        # bed: loop a sample to length with crossfades
    x = lib(cat, i, onset=False)
    if x is None or len(x) < SR: return None
    out = np.zeros((int(sec * SR), 2), np.float32); xf = int(0.5 * SR); p = 0
    while p < len(out):
        seg = x[:len(out) - p].copy(); w = np.ones(len(seg), np.float32); k = min(xf, len(seg) // 2)
        if k > 0: w[:k] = np.linspace(0, 1, k); w[-k:] = np.linspace(1, 0, k)
        out[p:p + len(seg)] += seg * w[:, None]; p += max(len(seg) - xf, 1)
    return out / (rms(out) / 0.1 + 1e-6)                        # beds normalised to RMS 0.1
def mono(x): return np.stack([x, x], 1).astype(np.float32)
def put(x, t, g=1.0, fi=0.005, fo=0.05):
    if x is None: return
    x = x.copy(); k = min(int(fi * SR), len(x))
    if k: x[:k] *= np.linspace(0, 1, k)[:, None]
    k = min(int(fo * SR), len(x))
    if k: x[-k:] *= np.linspace(1, 0, k)[:, None]
    s = int(t * SR); e = min(L, s + len(x))
    if e > s: SFX[s:e] += x[:e - s] * g
def env(n, a, d): t = np.arange(n) / SR; return (np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)).astype(np.float32)
def noise(sec, col='brown'):
    x = rng.standard_normal(int(sec * SR)).astype(np.float32)
    if col == 'brown': x = np.cumsum(x); x -= np.convolve(x, np.ones(2000) / 2000, 'same'); x /= np.abs(x).max() + 1e-6
    return x
def lp(x, f): return sosfilt(sos('lowpass', f), x, axis=0).astype(np.float32)
def hp(x, f): return sosfilt(sos('highpass', f), x, axis=0).astype(np.float32)
def sine(f, sec): return np.sin(2 * np.pi * f * np.arange(int(sec * SR)) / SR).astype(np.float32)
def either(x, fallback): return x if x is not None else fallback
def beat(t, g=0.9):
    for dt, gg, f in [(0, 1, 52), (0.22, 0.65, 46)]: put(mono(lp(sine(f, 0.3) * env(int(0.3 * SR), 0.004, 0.05), 140)), t + dt, g * gg)
def rotor(t0, sec, rate, g):
    tt = np.arange(int(sec * SR)) / SR; am = 0.55 + 0.45 * np.abs(np.sin(np.pi * rate * tt)) ** 3
    h = lib('helicopter', 0, onset=False);
    if h is not None and len(h) > SR: base = np.resize(h, (int(sec * SR), 2)) * 0.8
    else: base = mono(lp(noise(sec), 400)); base = base * am[:, None]
    put(base, t0, g, 0.05, 0.1)

def S(f, t, g=1.0, a=0.0, d=None, peak=None, pre=0.03, fi=0.005, fo=0.08, lpf=None, hpf=None, bed=False):
    """place library file f at time t. peak=(lo,hi): start at the loudest point inside that window of the file (minus pre)."""
    p = f'{LIB}/{f}'
    if peak:
        x = load(p, peak[0], peak[1]); e = np.convolve(np.abs(x).mean(1), np.ones(441) / 441, 'same'); a = peak[0] + max(0, np.argmax(e) / SR - pre)
    x = load(p, a, None if d is None else a + d)
    if len(x) == 0: print('MISSING', f); return
    if lpf: x = lp(x, lpf)
    if hpf: x = hp(x, hpf)
    x = x / (rms(x) / 0.1 + 1e-6) if bed else x / (np.abs(x).max() + 1e-6)
    USED.append(f); put(x.astype(np.float32), t, g, fi, fo)

# ---------- VOICE: narration (n2 phrases, see shotlist voice table) and dialogue clips
for a, b, t in [(0.00, 4.33, 0.4), (4.88, 8.87, 5.2), (9.43, 12.35, 9.7), (12.93, 16.37, 13.3), (16.97, 25.11, 17.4), (25.50, 30.10, 26.1), (30.62, 36.30, 31.3),
                (36.74, 41.01, 38.0), (41.35, 44.54, 42.7), (45.06, 46.10, 57.6), (46.55, 48.34, 100.4), (48.80, 49.81, 112.9), (50.26, 52.59, 115.3)]: voice(NAR, a, b, t)
for clip, t in [('ceo_01', 46.6), ('ceo_02', 53.4), ('ceo_03', 66.0), ('ceo_04', 71.6), ('mom_01', 59.1), ('mom_02', 84.6), ('mom_03', 96.7), ('dad_01', 81.0), ('dad_02', 89.5),
                ('kirito_kid_01', 83.3), ('kirito_kid_02', 87.3), ('kirito_kid_03', 92.6)]: voice(f'{LINES}/{clip}.mp3', None, None, t, 0.95)

# ---------- SFX cue sheet (chunk-local seconds)
UW = 700
# s01-s03 (0-6.2): Guam morning: birds, sprinkler, then the kitchen: fridge hum, whispered argument (muffled voices), spoon clink
S('nature/fs546794_city_morning_with_birds_and_traffic.ogg', 0, 0.35, a=4, d=2.6, fi=0.3, fo=0.4, bed=True, hpf=300)
S('nature/fs434024_Bird_Robin_Isolated.ogg', 0.3, 0.35, peak=(0, 6), d=2.0, fo=0.4)
S('nature/fs149239_AMB_Ext_Sprinklers_001.wav.ogg', 0, 0.45, a=1, d=2.5, fi=0.2, fo=0.3, bed=True)
S('house/fs200979_Refridgerator_hum.wav.ogg', 2.4, 0.25, a=2, d=10.4, fi=0.2, fo=0.6, bed=True)
for clip, t in [('dad_01', 2.6), ('mom_01', 3.4), ('dad_02', 4.3)]: S(f'../film/lines/{clip}.mp3', t, 0.10, d=1.0, lpf=500, fi=0.05, fo=0.2)
S('glass/fs730951_Wine_Glass_Clinking.ogg', 5.05, 0.25, peak=(0, 3), d=0.5, hpf=800)
S('ui/fs634325_Click_mouse_movements.ogg', 6.75, 0.4, peak=(0, 3), d=0.4)
# s05-s08 (7.8-16.9): the drone feed and the trench: deep bubbly rumble, electric hum of the feed, sonar ping
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', 7.8, 0.32, a=2, d=9.1, fi=0.3, fo=0.5, bed=True, lpf=900)
S('electric/fs222679_AC-buzz_02.ogg', 7.8, 0.07, a=1, d=5.0, fi=0.2, fo=0.4, bed=True, lpf=2000)
S('sonar/fs653896_Submarine_sonar_ping.ogg', 12.9, 0.3, peak=(0, 3.7), pre=0.02, d=1.6)
# s09-s11 (16.9-25.8): the Bajau: waves on stilts, a dive, bubbles
S('water/fs517945_Ocean_gentle_waves_on_beach_fizzing_bubbles.wav.ogg', 16.9, 0.4, a=3, d=2.4, fi=0.3, fo=0.3, bed=True)
S('water/Bathtub_water_splashes.ogg', 19.2, 0.4, peak=(0, 6), d=1.0, lpf=UW * 2)
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', 19.3, 0.35, a=12, d=6.5, fi=0.3, fo=0.5, bed=True, lpf=UW)
# s12-s13 (25.8-30.9): lab: microscope zoom whir, lab hum
S('house/fs329714_Underground_Air_Conditioner_Unit.ogg', 25.8, 0.18, a=2, d=5.1, fi=0.2, fo=0.3, bed=True, lpf=3000)
S('drone/fs683806_SFX_Electric_ACtuator_Under_Load_1.mp3.ogg', 27.95, 0.2, peak=(0, 3), d=0.9, hpf=400)
# s14-s15 (30.9-37.4): under the ice: deep bed, a far whale-like groan
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', 30.9, 0.45, a=20, d=6.5, fi=0.3, fo=0.5, bed=True, lpf=UW)
S('whale/fs723878_Totally_Unique.ogg', 32.0, 0.25, peak=(0, 10), d=3.0, lpf=900, fi=0.3, fo=1.0)
# s16-s29 (37.4-75.8): boardroom: air-con hum, faint rain on the glass, paper, footsteps on the hard floor
S('house/fs329714_Underground_Air_Conditioner_Unit.ogg', 37.4, 0.2, a=8, d=38.4, fi=0.5, fo=0.6, bed=True, lpf=2500)
S('rain/fs344721_Rain01.wav.ogg', 37.4, 0.08, a=2, d=38.4, fi=0.8, fo=0.6, bed=True, lpf=1800)
S('house/fs272015_Crumpling_Paper.ogg', 40.35, 0.3, peak=(0, 2), d=0.6, fo=0.2)
S('house/fs272015_Crumpling_Paper.ogg', 44.2, 0.3, peak=(2, 4), d=0.5, fo=0.2)
for k in range(4): S('house/fs696595_footsteps_on_concrete_with_glass.ogg', 63.9 + k * 0.52, 0.35, peak=(k * 1.0, k * 1.0 + 1.0), d=0.35, fo=0.1)
# s30-s41 (75.8-102.4): rain; inside the kitchen the rain is muffled; keyboard, laptop fan, the lid shuts
S('rain/fs768870_heavy_rain_outside.ogg', 75.8, 0.55, a=10, d=1.9, fi=0.3, fo=0.2, bed=True)
S('rain/fs768870_heavy_rain_outside.ogg', 77.6, 0.3, a=12, d=24.8, fi=0.1, fo=0.3, bed=True, lpf=1200)
S('house/fs200979_Refridgerator_hum.wav.ogg', 77.6, 0.18, a=1, d=24.8, fi=0.2, fo=0.3, bed=True)
S('house/fs815793_typing_noises_mechanical_blue_switches.ogg', 77.7, 0.25, a=1, d=2.1, fi=0.05, fo=0.2, lpf=4000)
S('house/fs328725_PC_fans_and_hard_drive_closeup.ogg', 79.8, 0.12, a=1, d=5.1, fi=0.2, fo=0.3, bed=True)
S('ui/fs634325_Click_mouse_movements.ogg', 85.05, 0.45, peak=(0, 3), d=0.3, lpf=2500)
S('house/fs328725_PC_fans_and_hard_drive_closeup.ogg', 100.2, 0.12, a=8, d=2.2, fi=0.2, fo=0.2, bed=True)
# s42-s47 (102.4-114.8) SILENT SCENE: no music. Rain, a car engine that stops, the front door, a heartbeat, two muffled cracks, a glass breaks
S('rain/fs768870_heavy_rain_outside.ogg', 102.4, 0.45, a=40, d=12.4, fi=0.2, fo=0.2, bed=True, lpf=1500)
S('engine/fs438073_G14-04-Clattering_Engine.wav.ogg', 102.4, 0.35, a=2, d=1.9, fi=0.1, fo=0.9, lpf=600)
S('door/fs403898_uPVC_Door_Opening_And_Closing.wav.ogg', 104.6, 0.45, peak=(0, 3), d=1.4, lpf=1800)
S('rain/fs768870_heavy_rain_outside.ogg', 104.7, 0.35, a=60, d=1.4, fi=0.2, fo=0.6, bed=True)     # rain louder while the door is open
for k in range(3): S('heartbeat/fs232481_RWHeart.wav.ogg', 106.3 + k * 0.62, 0.7, peak=(0, 1.2), d=0.5, lpf=300)
for t in [107.8 + 26 / 30, 107.8 + 40 / 30]: S('gun/fs855655_An_automatic_rifle_being_shot_once_metallic_and_punchy_sound.ogg', t, 0.55, peak=(0, 2), pre=0.01, d=0.6, lpf=700, fo=0.25)
S('glass/fs502999_Wine_bottles_bouncing_and_breaking.wav.ogg', 107.8 + 60 / 30, 0.45, peak=(0, 4), pre=0.02, d=0.8, lpf=3000)
# s48 (114.8-120): the house in the rain, headlights; rain to the cut, then silence
S('rain/fs768870_heavy_rain_outside.ogg', 114.8, 0.55, a=80, d=4.2, fi=0.3, fo=0.4, bed=True)
# (the low 55 Hz sine pad that was here is now the score's drone, post/c2_music.py)
# ---------- duck SFX under the voice: -14 dB while speaking (30 ms attack, 350 ms release)
e = np.abs(VOX); w = int(0.03 * SR); e = np.convolve(e, np.ones(w) / w, 'same'); on = (e > 0.015).astype(np.float32)
g = np.empty_like(on); a_att = np.exp(-1 / (0.03 * SR)); a_rel = np.exp(-1 / (0.35 * SR)); acc = 0.0
g = lfilter([1 - a_rel], [1, -a_rel], on)                                         # smooth release
g = np.maximum(g, np.convolve(on, np.ones(int(0.03 * SR)) / (0.03 * SR), 'same'))  # fast attack
duck = 1 - (1 - 10 ** (-14 / 20)) * np.clip(g, 0, 1)
SFX *= (duck * 0.7)[:, None]
# ---------- MUSIC: the film score (post/c2_music.py on the shared kit), own stem: RMS 0.1, ducked 24 dB under the voice
import c2_music; from scipy.ndimage import maximum_filter1d
MUS = c2_music.score(None, None, L, SR); MUS *= 0.1 / (rms(MUS[np.abs(MUS).max(1) > 1e-4]) + 1e-6)
gm = maximum_filter1d(on, int(0.8 * SR)); gm = lfilter([1 - np.exp(-1 / (0.12 * SR))], [1, -np.exp(-1 / (0.12 * SR))], gm)[:, None]   # hold across word gaps
MUS = MUS * (1 - (1 - 10 ** (-24 / 20)) * np.clip(gm, 0, 1)) * MUS_G
mix = SFX + MUS + VOX[:, None]
# fade out + simple lookahead peak limiter at -1 dBFS (no saturation on the voice)
end = int(DUR * SR); fo = int(0.8 * SR); mix[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mix = mix[:end]
pk = np.abs(mix).max(1); lim = 10 ** (-1 / 20); need = np.minimum(1, lim / np.maximum(pk, 1e-6))
la = int(0.005 * SR); need = -np.convolve(-np.r_[need, np.ones(la)], np.ones(la), 'valid')[:len(need)] if False else need
from scipy.ndimage import minimum_filter1d
need = minimum_filter1d(need, la * 2); gr = lfilter([1 - np.exp(-1 / (0.08 * SR))], [1, -np.exp(-1 / (0.08 * SR))], 1 - need); gr = np.maximum(1 - need, gr)
mix *= (1 - gr)[:, None]

os.makedirs(OUT, exist_ok=True); mix.astype(np.float32).tofile(f'{OUT}/c2_full.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c2_full.f32', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), f'{OUT}/c2_full.wav'], check=True)
VOX[:end].astype(np.float32).tofile(f'{OUT}/c2_vox.f32'); MUS[:end].astype(np.float32).tofile(f'{OUT}/c2_mus.f32')
open(f'{OUT}/c2_concat.txt', 'w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in SHOTS))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/c2_concat.txt', '-i', f'{OUT}/c2_full.wav', '-vf', 'scale=1280:720', '-c:v', 'libx264', '-crf', '26', '-preset', 'slow',
                '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '../deliver/c2/c2_preview.mp4'], check=True)
print('shots', len(SHOTS), 'frames', TOTAL, 'dur %.1f s' % DUR); print('used:', len(set(USED)), 'files')
