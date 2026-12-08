# c6 audio (copied from hook_audio.py): VOICE stem (narration n8 + Nalu's two lines from film/lines), SFX from ../sfx_library chosen by hand
# per shot (deliver/c6/shotlist.md sound column), a synth music bed (no music folder in the library: pad + underwater drum pulse),
# SFX ducked -14 dB under the voice, peak limit, loudnorm -16. Builds deliver/c6/c6_preview.mp4 (720p, crf 26) from deliver/c6/shots.
# usage (from engine3/): python3 post/c6_audio.py
import os, re, glob, subprocess, numpy as np
from scipy.signal import lfilter, butter, sosfilt
OUT = 'out'; FPS = 30; SR = 44100; TTS = '../film/Trench_TTS'; LINES = '../film/lines'; LIB = '../sfx_library'; NAR = f'{TTS}/n8.mp3'; DL = '../deliver/c6'
SHOTS = [f's{i:02d}' for i in range(1, 36)]; SHOTS.insert(SHOTS.index('s22') + 1, 's22b')   # s22b: Nalu's point of view (new)
def nframes(s): return int(re.search(r'frames:\s*(\d+)', open(f'scenes/c6_{s}.js').read()).group(1))
START = {}; n = 0
for s in SHOTS: START[s] = n; n += nframes(s)
TOTAL = n; DUR = TOTAL / FPS; L = int((DUR + 0.5) * SR); rng = np.random.default_rng(6)
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); MUS = np.zeros((L, 2), np.float32); USED = []
def T(shot, f=0): return (START[shot] + f) / FPS

def load(path, a=None, b=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(a)] if a is not None else []) + (['-to', str(b)] if b is not None else []) + ['-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).copy(); return x.reshape(-1, ch) if ch > 1 else x
def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
def peq(x, f0, g_db, q=1.0):                                   # RBJ peaking EQ
    A = 10 ** (g_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]; return lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0).astype(np.float32)
def rms(x): return float(np.sqrt(np.mean(np.square(x)) + 1e-12))


# ---------- VOICE: every line levelled to the same speech RMS, cleaned and given presence
def voice(path, a, b, t, g=1.0):
    x = load(path, a, b, 1); x = sosfilt(sos('highpass', 85, 4), x).astype(np.float32); x = peq(x, 3200, 3.0, 0.8); x = peq(x, 250, -2.0, 1.0)
    act = x[np.abs(x) > 0.02]; x = x * (0.12 / max(rms(act if len(act) > SR * 0.2 else x), 1e-4)) * g      # speech RMS -18 dBFS
    f = np.ones(len(x), np.float32); k = int(0.01 * SR); f[:k] = np.linspace(0, 1, k); f[-k:] = np.linspace(1, 0, k)
    s = int(t * SR); e = min(L, s + len(x)); VOX[s:e] += (x * f)[:e - s]

# narration n8 (cuts found with silencedetect, see deliver/c6/shotlist.md voice table) and Nalu's lines (already cut: film/lines/INDEX.md)
NCUT = {'N1': (0.00, 2.30), 'N2': (2.60, 5.25), 'N3': (5.50, 6.55), 'N4': (6.95, 8.03), 'N5': (8.22, 9.20), 'N6': (9.48, 11.88), 'N7': (12.26, 14.95),
        'N8': (15.28, 18.24), 'N9': (18.54, 20.70), 'N10': (20.94, 23.05), 'N11': (23.42, 24.68), 'N12': (25.05, 26.90)}
for k, (s, f) in {'N1': ('s01', 6), 'N2': ('s03', 4), 'N3': ('s06', 10), 'N4': ('s09', 6), 'N5': ('s09', 45), 'N6': ('s12', 8), 'N7': ('s13', 6),
                  'N8': ('s19', 6), 'N9': ('s20', 4), 'N10': ('s21', 2), 'N11': ('s22b', 4), 'N12': ('s29', 22)}.items():
    voice(NAR, *NCUT[k], T(s, f))
voice(f'{LINES}/nalu_18.mp3', None, None, T('s17', 12))          # D1 "Go. Go now."
voice(f'{LINES}/nalu_19.mp3', None, None, T('s23', 14), 0.9)     # D2 "Sorry." (quiet)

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
    s = int(t * SR); e = min(L, s + len(x)); SFX[s:e] += x[:e - s] * g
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

# ---------- curated cue sheet (files in ../sfx_library, chosen by hand per moment)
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
UW = 700   # underwater low-pass
def mput(x, t, g=1.0, fi=0.05, fo=0.3):                          # music bus (ducked less than SFX)
    global SFX; keep = SFX.copy(); SFX[:] = 0; put(x, t, g, fi, fo); MUS[:] += SFX; SFX[:] = keep
def pad(t0, sec, notes, g, rise=0.0):
    tt = np.arange(int(sec * SR)) / SR; x = np.zeros(len(tt), np.float32)
    for k, f0 in enumerate(notes): f = f0 * (1 + rise * tt / sec); x += np.sin(2 * np.pi * np.cumsum(f) / SR + k) * (0.6 + 0.4 * np.sin(2 * np.pi * (0.13 + 0.05 * k) * tt))
    x = lp(x / len(notes), 1800) * np.minimum(1, tt / 1.5); mput(mono(x), t0, g)
def pulse(t0, sec, bpm, g, grow=0.0):
    hit = load(f'{LIB}/water/fs631943_Underwater_Drum_Hit_A0.ogg'); hit = hit / (np.abs(hit).max() + 1e-6); USED.append('water/fs631943')
    k = 0
    while k * 60 / bpm < sec: tt = k * 60 / bpm; mput(hit[:int(0.6 * SR)], t0 + tt, g * (0.6 + grow * tt / sec) * (1.0 if k % 2 == 0 else 0.7), 0.002, 0.05); k += 1

# ---------- music (synth, no music library): chords + bass + kick for the ascent, a two-note ostinato for the deck
A1 = 55.0
def note(f, sec, harm=4, a=0.01, d=None):
    tt = np.arange(int(sec * SR)) / SR; x = sum(np.sin(2 * np.pi * f * h * tt) / h ** 1.3 for h in range(1, harm + 1))
    e = np.minimum(1, tt / a) * (np.exp(-tt / d) if d else np.minimum(1, (sec - tt) / 0.08)); return (x * e).astype(np.float32)
def score_ascent(t0, sec, bpm=120):
    beat = 60 / bpm; prog = [(0, 3, 7), (-4, 0, 3), (3, 7, 10), (-2, 2, 5)]          # Am  F  C  G  (semitones from A)
    hit = load(f'{LIB}/water/fs631943_Underwater_Drum_Hit_A0.ogg'); hit = hit / (np.abs(hit).max() + 1e-6); USED.append('water/fs631943')
    nb = int(sec / beat)
    for b in range(nb):
        t = t0 + b * beat; u = b / max(1, nb - 1); ch = prog[(b // 4) % 4]
        if b % 4 == 0:                                                                  # chord: 4 beats, low-passed, opening up as we rise
            x = sum(note(A1 * 4 * 2 ** (k / 12), beat * 4, 3, 0.2) for k in ch) / 3; mput(mono(lp(x, 500 + 2500 * u)), t, 0.10 + 0.10 * u, 0.1, 0.2)
        for e8 in range(2):                                                             # bass: eighths on the chord root
            mput(mono(lp(note(A1 * 2 ** (ch[0] / 12), beat / 2, 3, 0.005, 0.12), 300)), t + e8 * beat / 2, 0.22 + 0.12 * u, 0.002, 0.02)
        if b % 2 == 0 or u > 0.5: mput(hit[:int(0.5 * SR)], t, 0.10 + 0.14 * u, 0.002, 0.05)
def score_deck(t0, sec, bpm=80):
    beat = 60 / bpm
    for b in range(int(sec / beat)):
        f = A1 * (1 if b % 2 == 0 else 2 ** (1 / 12)); mput(mono(lp(note(f, beat * 0.9, 5, 0.02, 0.5), 400)), t0 + b * beat, 0.09, 0.005, 0.05)

# ---------- cue sheet, by shot
# s01-s04 the trench floor: deep bed under water, rock creak -> crack, torpedo, one heartbeat
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', 0, 0.5, a=3, d=T('s05', 10), fi=0.5, fo=0.2, bed=True, lpf=900)
S('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', T('s01', 10), 0.5, peak=(10, 40), pre=0.3, d=2.0, lpf=UW * 2)
S('rock/fs677716_Breaking_icicles_2.ogg', T('s01', 58), 0.55, peak=(0, 3), pre=0.02, lpf=1500)
S('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', T('s02', 20), 0.3, peak=(0, 18), pre=0.2, d=1.5, lpf=UW)
tw = T('s04') - T('s03'); x = np.arange(int(tw * SR)) / SR; whine = np.sin(2 * np.pi * np.cumsum(620 + 260 * x / tw) / SR) * np.minimum(1, x / 0.3) * np.minimum(1, (tw - x) / 0.4)
put(mono(lp(whine.astype(np.float32), 2500)), T('s03'), 0.07)                                                             # torpedo whine (synth)
S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T('s03'), 0.4, a=2, d=tw, fi=0.2, fo=0.3, bed=True, lpf=1800)
S('heartbeat/fs232481_RWHeart.wav.ogg', T('s04', 4), 1.0, a=0, d=0.75, lpf=400)
S('heartbeat/fs232481_RWHeart.wav.ogg', T('s05', 0), 0.9, a=0, d=0.33, lpf=400)
# s05 the launch: boom + 38 Hz thump + rock break, then a water roar through the ascent
S('impact/fs749465_Sound_Design_Elements_Impact_SFX_PS_001.ogg', T('s05', 10), 1.0, peak=(0, 5), pre=0.01, lpf=1400)
S('debris/fs132929_Explosion_and_Rubble_Debris.ogg', T('s05', 10), 0.7, peak=(0, 7.5), pre=0.01, d=3.0, fo=1.2, lpf=1200)
put(mono(sine(38, 2.5) * env(int(2.5 * SR), 0.003, 0.6)), T('s05', 10), 0.7)
S('water/fs675731_S35-12_Volcano_explosion_lava_runs_into_water.wav.ogg', T('s05', 14), 0.25, a=2, d=T('s10') - T('s05', 14), fi=0.3, fo=0.6, bed=True, lpf=2200)
S('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', T('s07', 6), 0.6, peak=(0, 2.4), pre=0.5, lpf=UW * 3)
S('heartbeat/fs701100_Heartbeat_Loop_73_146_BPM.wav.ogg', T('s08'), 0.5, a=0, d=36 / FPS, fi=0.1, fo=0.1, lpf=300)
# music: rises from the launch to the surface, drops out at s10
score_ascent(T('s05', 14), T('s10') - T('s05', 14))
# s10-s11 50 m below the surface: muffled rain hiss above, a thunk on a hull, bubbles
S('rain/fs768870_heavy_rain_outside.ogg', T('s10'), 0.3, a=2, d=T('s13') - T('s10'), fi=0.6, fo=0.3, bed=True, lpf=600)
S('impact/Dull_thud.ogg', T('s11', 6), 0.6, lpf=500)
S('water/fs464251_Synthetic_Cave_Drips.wav.ogg', T('s11', 8), 0.3, a=0, d=0.9, lpf=1500)
# s12 under the fleet: engines and propeller thrum
S('engine/fs507443_River_Motor_Boat_Jungle_Cruise.wav.ogg', T('s12'), 0.3, a=3, d=84 / FPS, fi=0.3, fo=0.3, bed=True, lpf=400)
put(mono(lp(sine(31, 84 / FPS) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * np.arange(int(84 / FPS * SR)) / SR)), 200)), T('s12'), 0.12)
# s13-s25 the deck: rain + wind beds, hydraulics, steps, the net's buzz
S('rain/fs768870_heavy_rain_outside.ogg', T('s13'), 0.4, a=10, d=T('s26', 50) - T('s13'), fi=0.3, fo=1.4, bed=True)
S('wind/fs518090_Strong_Wind_03.wav.ogg', T('s13'), 0.2, a=5, d=T('s26') - T('s13'), fi=0.4, fo=0.4, bed=True)
S('hydraulic/fs468094_Hydraulic_press.wav.ogg', T('s13', 30), 0.35, a=0, d=1.6, fo=0.4)
for k in range(3): S('mech/fs813053_Big_robot_footstep_002.ogg', T('s14', 4 + 14 * k), 0.6, peak=(0, 2), pre=0.01)
S('mech/fs479295_R19-37-Steam_Hiss.wav.ogg', T('s14', 30), 0.4, a=0, d=0.8)
S('rain/fs344721_Rain01.wav.ogg', T('s15'), 0.35, a=0, d=54 / FPS, fi=0.1, fo=0.2, bed=True, hpf=1500)                 # rain on steel
S('electric/fs677736_Transformer_buzz.ogg', T('s16'), 0.15, a=1, d=T('s21', 34) - T('s16'), fi=0.4, fo=0.02, bed=True)
S('electric/fs222679_AC-buzz_02.ogg', T('s17'), 0.15, a=0, d=60 / FPS, fi=1.2, fo=0.1, bed=True)                       # buzz swells
for k in range(4): S('water/fs666549_Ice_Splash_5.ogg', T('s18', 18 + 14 * k), 0.55, peak=(0, 2), pre=0.05)          # four splashes
S('electric/fs87976_electric.wav.ogg', T('s19', 12), 0.35, peak=(0, 3), pre=0.01, d=1.2)                                 # the current hits
S('thunder/fs534023_Thunderclap.ogg', T('s19', 12), 0.2, peak=(0, 4), pre=0.01, d=2, lpf=2000)
S('metal/fs492473_Metal_Chain.wav.ogg', T('s21', 34), 0.35, peak=(0, 3), pre=0.02, d=1.2)                               # net clang, buzz cuts
S('metal/fs726486_Impact_on_metal.ogg', T('s21', 34), 0.2, peak=(0, 2.2), lpf=1200)
# tension drone on the deck (quiet, under the beds)
score_deck(T('s13'), T('s22') - T('s13'))
# s22-s25 Nalu dies. The ostinato stops; a slow warm pad C -> Am -> F and a few soft plucked notes under 'Then he sees you' and
# 'Sorry'; three heartbeats, each weaker; the world goes muffled; the music cuts dead on the thud; one thin note rings into the rain.
TH = T('s24', 50)
pad(T('s22b'), T('s23') - T('s22b') + 0.6, [130.81, 196.0, 293.66, 329.63], 0.30)
pad(T('s23'), T('s23', 62) - T('s23') + 0.6, [110.0, 220.0, 261.63, 329.63], 0.32)
x = np.arange(int((TH - T('s23', 62)) * SR)) / SR; mput(mono(lp(sum(np.sin(2 * np.pi * f0 * x + k) for k, f0 in enumerate([87.31, 174.61, 261.63, 349.23, 440.0])) / 5 * np.minimum(1, x / 1.2), 1600).astype(np.float32)), T('s23', 62), 0.36, 0.4, 0.015)
for sh, fr, f0 in [('s22b', 20, 392.0), ('s23', 0, 659.25), ('s23', 40, 587.33), ('s23', 78, 523.25), ('s24', 22, 440.0)]:
    mput(mono(lp(note(f0, 2.6, 3, 0.006, 0.9), 2500)), T(sh, fr), 0.16, 0.003, 0.4)
for (sh, fr), gg in zip([('s23', 46), ('s23', 80), ('s24', 8), ('s24', 40)], [0.7, 0.5, 0.36, 0.22]):
    S('heartbeat/fs232481_RWHeart.wav.ogg', T(sh, fr), gg, a=0, d=0.75, lpf=380)
# s26-s29 Kirito in the water: waves at his chin, the rain fades, one heartbeat, a rising tone, then silence
S('water/fs574546_Waves_ocean_med_good_distinction_between_cu_Saint_John_19092.ogg', T('s26'), 0.45, a=4, d=T('s29', 30) - T('s26'), fi=0.4, fo=1.5, bed=True)
S('heartbeat/fs232481_RWHeart.wav.ogg', T('s27', 20), 1.0, a=0, d=0.75, lpf=400)
rl = T('s29') - T('s28'); x = np.arange(int(rl * SR)) / SR; tone = np.sin(2 * np.pi * np.cumsum(70 + 60 * (x / rl) ** 2) / SR) * (x / rl) ** 1.5
mput(mono(lp(tone.astype(np.float32), 600)), T('s28'), 0.25, 0.05, 0.01)                                                   # low rising tone, cut hard at s29
# s30-s35 the replay (as the hook): rain stops + rumble, hydraulic whine, burst, rotor, glass + cup, crash + fire
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', T('s30'), 0.5, a=10, d=T('s32', 11) - T('s30'), fi=0.6, fo=0.05, bed=True, lpf=300)
S('rain/fs592483_Heavy_Rain_to_Lesser.ogg', T('s30'), 0.35, a=0, d=60 / FPS, fi=0.1, fo=0.6, bed=True)
S('mech/fs160718_Servo_2_Panera.wav.ogg', T('s31', 6), 0.5, a=0, d=1.3, fo=0.3)
S('hydraulic/fs209217_Schnelll_uferpresse_03.WAV.ogg', T('s31', 10), 0.3, a=0, d=1.0, fo=0.3)
S('heartbeat/fs232481_RWHeart.wav.ogg', T('s32', 0), 0.8, a=0, d=0.33, lpf=400)
S('debris/fs132929_Explosion_and_Rubble_Debris.ogg', T('s32', 11), 1.0, peak=(0, 7.5), pre=0.02, d=3.0, fo=1.2)
S('water/fs789510_WATRSurf-EXT_WATER-Aggressive_Ocean_Waves_Crashing_Onto_Cora.ogg', T('s32', 12), 0.85, peak=(20, 38), pre=0.15, d=2.5, fo=0.8)
put(mono(sine(36, 3.0) * env(int(3.0 * SR), 0.003, 0.5)), T('s32', 11), 0.6)
S('helicopter/fs546806_Vehicle_Helicopter_Flyby_Close_Stereo.wav.ogg', T('s33'), 0.7, peak=(5, 40), pre=0.5, d=45 / FPS, fi=0.05, fo=0.1, bed=True)
S('metal/fs399449_cemeterygate16.aif.ogg', T('s33', 8), 0.5, peak=(0, 3.2), pre=0.1)
S('impact/fs749465_Sound_Design_Elements_Impact_SFX_PS_001.ogg', T('s34', 8), 0.6, peak=(0, 5), pre=0.01, lpf=900)   # the crash, through the bridge
S('glass/fs502999_Wine_bottles_bouncing_and_breaking.wav.ogg', T('s34', 8), 0.35, peak=(0, 2), pre=0.02, d=0.8, hpf=800)  # glass rattle
S('glass/fs730951_Wine_Glass_Clinking.ogg', T('s34', 10), 0.5, peak=(0, 2), pre=0.01, d=0.6)                            # cup clink
S('rain/fs768870_heavy_rain_outside.ogg', T('s33'), 0.4, a=20, d=DUR - T('s33'), fi=0.5, fo=1.0, bed=True)
S('fire/fs483323_R30-09-Fires_Burns_Wood_and_Metal_Crackling.wav.ogg', T('s34', 10), 0.55, a=5, d=DUR - T('s34', 10), fi=0.8, fo=1.0, bed=True)
S('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', T('s35', 2), 0.35, a=3, d=2.0, fo=1.0)

# ---------- the world goes muffled while Nalu dies (s23 -> s25), back to full on the cut to Kirito
tt = np.arange(L) / SR; m = np.interp(tt, [T('s23', 40), T('s24', 10), T('s25', 60), T('s26', 6)], [1, 0.35, 0.35, 1]).astype(np.float32)
SFX[:] = SFX * m[:, None] + lp(SFX, 650) * (0.85 * (1 - m))[:, None]
MUS[int(TH * SR):int(T('s26') * SR)] = 0                                                   # the music cuts dead on the thud
S('impact/fs346694_Body_fall_02.wav.ogg', TH, 1.0, peak=(0, 2), pre=0.01)                  # heavy thud on steel (not muffled)
S('metal/fs726486_Impact_on_metal.ogg', TH, 0.3, peak=(0, 2.2), lpf=800)
put(mono(lp(sine(41, 1.2) * env(int(1.2 * SR), 0.002, 0.25), 120)), TH, 0.5)
x = np.arange(int((T('s26') - TH + 0.5) * SR)) / SR; ring = (np.sin(2 * np.pi * 1318.5 * x) * 0.6 + np.sin(2 * np.pi * 659.25 * x)) * np.exp(-x / 1.6) * np.minimum(1, x / 0.3)
mput(mono(ring.astype(np.float32)), TH + 0.25, 0.05, 0.2, 0.4)                               # one thin note rings out into the rain
# ---------- music bus joins the SFX bus (ducked with it)
_e = np.convolve(np.abs(VOX), np.ones(1323) / 1323, 'same') > 0.015; _ar = np.exp(-1 / (0.8 * SR))
_g = np.clip(np.maximum(lfilter([1 - _ar], [1, -_ar], _e.astype(np.float32)), np.convolve(_e, np.ones(4410) / 4410, 'same')), 0, 1)
SFX += MUS * 0.45 * (1 - 0.6 * _g)[:, None]          # the music dips a further -8 dB under the narration (its peak in s09 sits under N4/N5)
# ---------- duck SFX under the voice: -14 dB while speaking (30 ms attack, 350 ms release)
e = np.abs(VOX); w = int(0.03 * SR); e = np.convolve(e, np.ones(w) / w, 'same'); on = (e > 0.015).astype(np.float32)
g = np.empty_like(on); a_att = np.exp(-1 / (0.03 * SR)); a_rel = np.exp(-1 / (0.6 * SR)); acc = 0.0
g = lfilter([1 - a_rel], [1, -a_rel], on)                                         # smooth release
g = np.maximum(g, np.convolve(on, np.ones(int(0.03 * SR)) / (0.03 * SR), 'same'))  # fast attack
duck = 1 - (1 - 10 ** (-14 / 20)) * np.clip(g, 0, 1)
SFX *= (duck * 0.42)[:, None]          # c6: quieter SFX bus than the hook (dense beds) and a 600 ms release so word gaps stay ducked
mix = SFX + VOX[:, None]
# fade out + simple lookahead peak limiter at -1 dBFS (no saturation on the voice)
end = int(DUR * SR); fo = int(0.8 * SR); mix[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mix = mix[:end]
pk = np.abs(mix).max(1); lim = 10 ** (-1 / 20); need = np.minimum(1, lim / np.maximum(pk, 1e-6))
la = int(0.005 * SR); need = -np.convolve(-np.r_[need, np.ones(la)], np.ones(la), 'valid')[:len(need)] if False else need
from scipy.ndimage import minimum_filter1d
need = minimum_filter1d(need, la * 2); gr = lfilter([1 - np.exp(-1 / (0.08 * SR))], [1, -np.exp(-1 / (0.08 * SR))], 1 - need); gr = np.maximum(1 - need, gr)
mix *= (1 - gr)[:, None]
os.makedirs(f'{OUT}/c6_audio', exist_ok=True)
mix.astype(np.float32).tofile(f'{OUT}/c6_audio/full.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c6_audio/full.f32', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), f'{OUT}/c6_audio/full.wav'], check=True)
# stems for tools/voicecheck.py
for nm, x in [('vox', np.stack([VOX[:end], VOX[:end]], 1)), ('bg', SFX[:end])]:
    x.astype(np.float32).tofile(f'{OUT}/c6_audio/{nm}.f32')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c6_audio/{nm}.f32', f'{OUT}/c6_audio/{nm}.wav'], check=True)
VOX[:end].astype(np.float32).tofile(f'{OUT}/c6_audio/vox_mono.f32')      # for ../tools/voicecheck.py
# ---------- preview: all shot mp4s in order, 720p crf 26, with the mix
miss = [s for s in SHOTS if not os.path.exists(f'{DL}/shots/c6_{s}.mp4')]
if miss: print('no preview yet, missing shots:', miss); raise SystemExit
lst = f'{OUT}/c6_audio/shots.txt'
with open(lst, 'w') as fh:
    for s in SHOTS: fh.write(f"file '{os.path.abspath(f'{DL}/shots/c6_{s}.mp4')}'\n")
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-i', f'{OUT}/c6_audio/full.wav', '-vf', 'scale=1280:720', '-c:v', 'libx264', '-crf', '26', '-preset', 'slow',
                '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', f'{DL}/c6_preview.mp4'], check=True)
# full quality: 1080p straight from the shot masters (crf 18 already), audio AAC 256k; stays out of git if over 95 MB
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-i', f'{OUT}/c6_audio/full.wav', '-c:v', 'libx264', '-crf', '19', '-preset', 'slow', '-tune', 'animation',
                '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-shortest', f'{DL}/c6_full_1080p.mp4'], check=True)
print('duration', round(DUR, 2), 's; library samples used:', len(set(USED)))
