# Chunk 4 audio: VOICE stem (narration n5/n6 + pre-cut dialogue clips, levelled, presence EQ) and SFX stem (hand-picked library
# samples per shot + synth beds/thumps), SFX ducked -14 dB under the voice, peak limiter, loudnorm I=-16 TP=-1.5.
# Times come from c4_timeline.timeline() (the single source of truth). usage (from engine3/): python3 post/c4_audio.py
# writes out/c4_full.wav (mix), out/c4_vox.wav, out/c4_sfx.wav (stems)
import os, sys, subprocess, numpy as np
from scipy.signal import lfilter, butter, sosfilt
from scipy.ndimage import minimum_filter1d
sys.path.insert(0, os.path.dirname(__file__)); import c4_timeline as TL
OUT = 'out'; FPS = 30; SR = 44100; LIB = '../sfx_library'
SH, _, _ = TL.timeline(); BY = {s['id']: s for s in SH}
DUR = SH[-1]['t0'] + SH[-1]['frames'] / FPS; L = int((DUR + 1.0) * SR); rng = np.random.default_rng(4)
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); USED = []
def T(sid, f=0): return BY[sid]['t0'] + f / FPS
def D(sid): return BY[sid]['frames'] / FPS

def load(path, a=None, b=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(a)] if a is not None else []) + (['-to', str(b)] if b is not None else []) + ['-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).copy(); return x.reshape(-1, ch) if ch > 1 else x
def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
def peq(x, f0, g_db, q=1.0):
    A = 10 ** (g_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]; return lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0).astype(np.float32)
def rms(x): return float(np.sqrt(np.mean(np.square(x)) + 1e-12))
def lp(x, f): return sosfilt(sos('lowpass', f), x, axis=0).astype(np.float32)
def hp(x, f): return sosfilt(sos('highpass', f), x, axis=0).astype(np.float32)
def sine(f, sec): return np.sin(2 * np.pi * f * np.arange(int(sec * SR)) / SR).astype(np.float32)
def env(n, a, d): t = np.arange(n) / SR; return (np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)).astype(np.float32)
def mono(x): return np.stack([x, x], 1).astype(np.float32)
def noise(sec):
    x = np.cumsum(rng.standard_normal(int(sec * SR)).astype(np.float32)); x -= np.convolve(x, np.ones(2000) / 2000, 'same'); return x / (np.abs(x).max() + 1e-6)

# ---------- VOICE
def voice(key, t):
    f, a, b, _ = TL.VOICE[key]; p = TL.src(key)
    x = load(p, None, None, 1) if f.startswith('lines/') else load(p, max(0, a - TL.PAD), b + TL.PAD, 1)
    x = sosfilt(sos('highpass', 85, 4), x).astype(np.float32); x = peq(x, 3200, 3.0, 0.8); x = peq(x, 250, -2.0, 1.0)
    act = x[np.abs(x) > 0.02]; x = x * (0.12 / max(rms(act if len(act) > SR * 0.2 else x), 1e-4))
    pk = minimum_filter1d(np.minimum(1, 0.42 / np.maximum(np.abs(x), 1e-6)), int(0.004 * SR))        # per-line peak limiter (the voice stem keeps it)
    gr = lfilter([1 - np.exp(-1 / (0.05 * SR))], [1, -np.exp(-1 / (0.05 * SR))], 1 - pk); x = (x * (1 - np.maximum(1 - pk, gr))).astype(np.float32)
    fd = np.ones(len(x), np.float32); k = int(0.01 * SR); fd[:k] = np.linspace(0, 1, k); fd[-k:] = np.linspace(1, 0, k)
    s = int(t * SR); e = min(L, s + len(x)); VOX[s:e] += (x * fd)[:e - s]
for s in SH:
    for key, off in s['v']: voice(key, s['t0'] + off)

# ---------- SFX
def put(x, t, g=1.0, fi=0.005, fo=0.05):
    if x is None or len(x) == 0: return
    x = x.copy(); k = min(int(fi * SR), len(x))
    if k: x[:k] *= np.linspace(0, 1, k)[:, None]
    k = min(int(fo * SR), len(x))
    if k: x[-k:] *= np.linspace(1, 0, k)[:, None]
    s = int(max(0, t) * SR); e = min(L, s + len(x)); SFX[s:e] += x[:e - s] * g
def S(f, t, g=1.0, a=0.0, d=None, peak=None, pre=0.03, fi=0.005, fo=0.08, lpf=None, hpf=None, bed=False):
    """library file f at time t; peak=(lo,hi): start at the loudest point in that window (minus pre)"""
    p = f'{LIB}/{f}'
    if peak:
        x = load(p, peak[0], peak[1]); e = np.convolve(np.abs(x).mean(1), np.ones(441) / 441, 'same'); a = peak[0] + max(0, np.argmax(e) / SR - pre)
    x = load(p, a, None if d is None else a + d)
    if len(x) == 0: print('MISSING', f); return
    if bed and d and len(x) < d * SR * 0.95:          # loop short beds with crossfades
        n = int(d * SR); out = np.zeros((n, 2), np.float32); xf = int(0.4 * SR); q = 0
        while q < n:
            seg = x[:n - q]; w = np.ones(len(seg), np.float32); k = min(xf, len(seg) // 2); 
            if k > 0: w[:k] = np.linspace(0, 1, k); w[-k:] = np.linspace(1, 0, k)
            out[q:q + len(seg)] += seg * w[:, None]; q += max(len(seg) - xf, 1)
        x = out
    if lpf: x = lp(x, lpf)
    if hpf: x = hp(x, hpf)
    x = x / (rms(x) / 0.1 + 1e-6) if bed else x / (np.abs(x).max() + 1e-6)
    USED.append(f); put(x.astype(np.float32), t, g, fi, fo)
def thump(t, f=38, sec=2.5, g=0.6): put(mono(sine(f, sec) * env(int(sec * SR), 0.003, 0.5)), t, g)
def beat(t, g=0.9): S('heartbeat/fs232481_RWHeart.wav.ogg', t, g, a=0, d=0.75, lpf=400)
def pad(t, sec, notes, g=0.35, fi=1.0, fo=1.2):
    x = sum(sine(n, sec) + 0.3 * sine(n * 2.003, sec) for n in notes) / len(notes); put(mono(lp(x, 1800) * 0.25), t, g, fi, fo)

UW = 700                                       # underwater low-pass
DEEP = 'water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg'; CAVE = 'water/fs196717_Sea_Cave_2.ogg'; DRIP = 'water/fs464251_Synthetic_Cave_Drips.wav.ogg'
CHALK = 'metal/fs351366_KnifeScrape01.mp3.ogg'; DRUM = 'drum/fs99742_ADRUM10.wav.ogg'; THUD = 'impact/fs422754_Landing_Stone_2.wav.ogg'; DULL = 'impact/Dull_thud.ogg'
BOOM = 'impact/fs749465_Sound_Design_Elements_Impact_SFX_PS_001.ogg'; RUSH = 'whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'; WH = 'whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg'
BLOOP = 'water/fs836009_Bloop_Delay.ogg'; DROP = 'water/fs792927_Fine_Water_Drop.ogg'; GROAN = 'creature/fs650592_monstervocals.wav.ogg'; CREAK = 'ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg'
CAVE_SHOTS = {'01', '02', '49', '50', '51', '101', '102', '103', '136', '137', '138', '139', '140', '141', '142'}
SILENT = {'21', '44', '74', '107', '121', '122'}          # the bed drops out (anticipation beats)

# beds: one continuous underwater rumble, lower and darker every level; the cave in air; cut on the silent beats
def span(ids): return T(ids[0]), T(ids[-1]) + D(ids[-1])
ids = [s['id'] for s in SH]; run = []
def flush_run(run):
    if not run: return
    a, b = span(run); lv = BY[run[0]]['level']
    if run[0] in CAVE_SHOTS:
        S(CAVE, a, 0.5, a=5, d=b - a, fi=0.25, fo=0.25, bed=True, lpf=2500); S(DRIP, a, 0.22, a=2, d=b - a, fi=0.3, fo=0.3, bed=True)
    else:
        S(DEEP, a, [0.32, 0.3, 0.28, 0.26, 0.24][lv], a=3 + lv * 7, d=b - a, fi=0.2, fo=0.2, bed=True, lpf=[900, 700, 550, 420, 300][lv])
        put(mono(lp(noise(b - a), 90 - lv * 10) * 0.5), a, 0.05 + 0.015 * lv, 0.3, 0.3)
for sid in ids:
    key = 'cave' if sid in CAVE_SHOTS else 'silent' if sid in SILENT else 'water'
    if run and (key != run[-1][1]): flush_run([r[0] for r in run]) if run[-1][1] != 'silent' else None; run = []
    run.append((sid, key))
if run and run[-1][1] != 'silent': flush_run([r[0] for r in run])

# ---- level 1 (300 m)
S('water/fs196717_Sea_Cave_2.ogg', T('01'), 0.0)                                   # (cave bed handles s01-02)
S('metal/fs862995_26.07.04-_Creaky_Playground_Swing_-_Rope_Friction_1.ogg', T('02', 4), 0.45, peak=(0, 8), pre=0.1, d=1.0, fo=0.3)
S('water/fs666549_Ice_Splash_5.ogg', T('03', 6), 0.8, peak=(0, 2), pre=0.05); S('water/fs666549_Ice_Splash_5.ogg', T('03', 30), 0.7, peak=(0, 2), pre=0.05)
for sid in ['04', '30', '52', '79']: S(RUSH, T(sid), 0.4, peak=(0, 8), pre=0.6, d=D(sid) + 0.3, lpf=UW * 2, fo=0.4)
S(RUSH, T('120'), 0.6, peak=(0, 8), pre=0.6, d=D('120') * 0.7, lpf=UW * 2, fo=0.8)
for sid, g in [('05', 1.0), ('31', 0.9), ('53', 0.75), ('80', 0.6)]:              # each landing a little softer
    S(THUD, T(sid, 8), g, peak=(0, 2), pre=0.01, lpf=UW * 1.5); thump(T(sid, 8), 44, 1.2, 0.35 * g); S('rock/fs144161_Gravel_Pit.wav.ogg', T(sid, 9), 0.25 * g, a=2, d=1.2, lpf=1800, fo=0.6)
S(CREAK, T('07', 20), 0.45, peak=(10, 40), pre=0.3, d=3.0, lpf=UW, fo=1.0)
for sid, f0, n in [('07', 8, 8), ('26', 4, 3), ('33', 3, 3), ('36', 4, 4), ('55', 2, 3), ('72', 14, 4), ('73', 6, 3), ('78', 8, 4), ('82', 3, 3), ('84', 50, 3), ('112', 10, 4), ('116', 20, 3), ('124', 3, 3), ('126', 6, 5)]:
    for i in range(n): S(CHALK, T(sid, f0 + i * 10), 0.18, a=0.05 + 0.13 * i, d=0.32, hpf=1800, fi=0.02, fo=0.1)
S('crowd/fs844843_Rhythmic_Workout_Breathing_Male_Push_Up_Effort_192_kHz_Jeckl.ogg', T('08', 6), 0.3, a=1, d=1.8, lpf=UW * 1.4, fo=0.5)
S(BLOOP, T('08', 30), 0.35, lpf=1500)
for sid in ['12', '13', '14', '15', '40', '41', '42', '43', '62', '63', '64', '65', '66', '67', '86', '88', '104']: S(DRUM, T(sid, 1), 0.45, peak=(0, 1.5), pre=0.01, lpf=2500)
S(BLOOP, T('12', 8), 0.3, lpf=1200); S(DULL, T('14', 10), 0.35, lpf=UW)
S('crowd/fs675105_S13-03_Children_laughing.wav.ogg', T('16', 6), 0.4, a=2, d=D('16') + D('17') - 0.3, lpf=UW * 1.5, fi=0.3, fo=0.6)
S('impact/fs395357_Hand_1.ogg', T('17', 8), 0.4, peak=(0, 1), lpf=UW * 2)
S('heartbeat/fs232481_RWHeart.wav.ogg', T('18'), 0.45, a=0, d=D('18'), lpf=400, fo=0.3)
S('whale/fs723878_Totally_Unique.ogg', T('19', 10), 0.45, a=0, d=D('19') - 0.4, lpf=3000, fi=0.4, fo=1.0)
S(BLOOP, T('20', 20), 0.35, lpf=1500); beat(T('21', 2)); beat(T('22', 4), 0.7); beat(T('22', 30), 0.75)
S('crowd/fs844843_Rhythmic_Workout_Breathing_Male_Push_Up_Effort_192_kHz_Jeckl.ogg', T('22'), 0.35, a=4, d=D('22'), lpf=UW * 1.4, fo=0.3)
S('rock/fs144161_Gravel_Pit.wav.ogg', T('23', 8), 0.4, a=5, d=1.0, lpf=1500)
pad(T('24', 4), D('24') + 1.0, [392.0, 493.9, 587.3], 0.4, 0.05, 1.0)              # tiny triumphant sting
S(DROP, T('25', 18), 0.3, hpf=900); S(WH, T('29'), 0.5, peak=(0, 2.4), pre=0.5, lpf=UW * 2)
# ---- level 2 (1,000 m)
S('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', T('32', 20), 0.4, peak=(0, 18), pre=0.2, d=2.0, lpf=UW, fo=0.6)
S(CREAK, T('34', 6), 0.5, peak=(10, 40), pre=0.3, d=2.0, lpf=UW * 1.3, fo=0.6)
S('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', T('35', 10), 0.4, a=0, d=2.0, lpf=UW, fo=0.8)
S('rock/fs144161_Gravel_Pit.wav.ogg', T('36', 10), 0.25, a=8, d=2.0, lpf=1200, fo=0.6)
for sid, fs in [('37', [10, 34, 56]), ('38', [12, 32]), ('39', [10, 40])]:
    S(DRUM, T(sid, 1), 0.35, peak=(0, 1.5), pre=0.01, lpf=2500)
    for f in fs: S('metal/fs813053_Big_robot_footstep_002.ogg', T(sid, f), 0.18, peak=(0, 2), pre=0.01, lpf=500)
S('metal/fs406489_hit_-_metallic_-_basketball_hoop_pipe_02.wav.ogg', T('41', 6), 0.35, peak=(0, 2), lpf=1500)
S('house/fs432432_Cherry_MX_Brown_Mechanical_Keyboard_Sound.mp3.ogg', T('43', 8), 0.2, a=1, d=0.8, lpf=3000, hpf=600)
beat(T('44', 2))
for f in [8, 24, 40, 56]: S('metal/fs813053_Big_robot_footstep_002.ogg', T('45', f), 0.6, peak=(0, 2), pre=0.01, lpf=500)
S(BOOM, T('45', 66), 0.9, peak=(0, 5), pre=0.01, lpf=1200); thump(T('45', 66), 40, 2.0, 0.55)
S(WH, T('46'), 0.35, peak=(0, 2.4), pre=0.4, lpf=UW * 2.5); S('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', T('48', 10), 0.25, peak=(0, 2), pre=0.2, lpf=2000)
# ---- level 3 (3,000 m)
S('crowd/fs369801_Caleb_gurgle2.wav.ogg', T('49', 20), 0.4, a=0, d=1.6, fo=0.4); S('crowd/fs369801_Caleb_gurgle2.wav.ogg', T('50', 30), 0.35, a=0, d=1.2, fo=0.4)
S('crowd/fs660407_Toddler_laughing_2_Years_old_.ogg', T('51', 18), 0.25, a=0, d=0.7, fo=0.3)
S('crowd/fs613579_3_Year_Old_Girl_Screams_and_Laugh.ogg', T('56', 12), 0.25, a=0.5, d=1.2, lpf=UW * 2, fo=0.4)
S(DULL, T('60', 20), 0.4, lpf=UW * 1.5); thump(T('60', 20), 50, 0.6, 0.15)
S('crowd/fs844843_Rhythmic_Workout_Breathing_Male_Push_Up_Effort_192_kHz_Jeckl.ogg', T('68', 6), 0.22, a=3, d=2.0, lpf=UW * 2, fo=0.5)
S('house/fs432432_Cherry_MX_Brown_Mechanical_Keyboard_Sound.mp3.ogg', T('70', 4), 0.25, a=2, d=1.6, lpf=4000, hpf=800)
S('rock/fs677716_Breaking_icicles_2.ogg', T('71', 30), 0.6, peak=(0, 2), pre=0.01, lpf=4000)
S('rock/fs677717_Breaking_icicles_3.ogg', T('72', 6), 0.6, peak=(0, 2), pre=0.01, lpf=4000)
S('heartbeat/fs232481_RWHeart.wav.ogg', T('73', 20), 0.5, a=0, d=1.4, lpf=400)
S(BOOM, T('75', 29), 1.0, peak=(0, 5), pre=0.01, lpf=1500); thump(T('75', 29), 38, 2.5, 0.65)
S('debris/fs132929_Explosion_and_Rubble_Debris.ogg', T('76', 2), 0.7, peak=(0, 7.5), pre=0.01, d=3.0, lpf=600, fo=1.5)
S('crowd/fs660407_Toddler_laughing_2_Years_old_.ogg', T('77', 8), 0.35, a=0, d=1.6, lpf=UW * 2, fo=0.4)
# ---- level 4 (6,000 m)
S('rock/fs144161_Gravel_Pit.wav.ogg', T('81', 20), 0.25, a=4, d=0.5, lpf=1500)
S(GROAN, T('83', 10), 0.5, a=0, d=2.4, lpf=350, fi=0.3, fo=0.8); S(GROAN, T('84', 30), 0.55, a=2, d=3.2, lpf=300, fi=0.4, fo=1.0)
S(RUSH, T('86'), 0.5, peak=(0, 8), pre=0.3, d=1.0, lpf=UW * 2)
S(BOOM, T('87', 8), 0.7, peak=(0, 5), pre=0.01, lpf=600); S('rock/fs677718_Breaking_icicles_4.ogg', T('89', 6), 0.4, peak=(0, 2), lpf=2500)
beat(T('92', 4)); beat(T('92', 26), 0.7); S(BOOM, T('93', 24), 1.0, peak=(0, 5), pre=0.01, lpf=500); thump(T('93', 24), 36, 2.0, 0.6)
beat(T('94', 6), 0.6); S(CREAK, T('95', 4), 0.45, peak=(10, 40), pre=0.3, d=2.0, lpf=UW, fo=0.5); S(GROAN, T('95', 20), 0.2, a=0, d=1.0, lpf=UW)
S(CREAK, T('96', 2), 0.4, peak=(40, 70), pre=0.2, d=1.2, lpf=UW); S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T('97'), 0.45, a=4, d=D('97') + D('98'), lpf=1200, bed=True, fo=0.6)
S(DRUM, T('104', 1), 0.0)
beat(T('108', 6), 0.8); beat(T('108', 32), 0.9)
S('thunder/fs840628_Closeup_Thunder_Strike_01.ogg', T('109', 10), 0.8, peak=(0, 6), pre=0.01, d=3.0, lpf=900, fo=1.0); S(BOOM, T('109', 10), 1.0, peak=(0, 5), pre=0.01, lpf=1500); thump(T('109', 10), 38, 3.0, 0.7)
S('water/fs675731_S35-12_Volcano_explosion_lava_runs_into_water.wav.ogg', T('110'), 0.6, a=2, d=D('110'), lpf=900, fi=0.1, fo=0.8)
S(GROAN, T('111', 4), 0.55, a=4, d=D('111') - 0.2, lpf=260, fi=0.5, fo=0.8); S('whale/fs723878_Totally_Unique.ogg', T('111', 10), 0.25, a=6, d=1.4, lpf=900, fo=0.6)
pad(T('111', 40), D('111') - 40 / FPS + D('112') + D('113'), [196.0, 246.9, 293.7], 0.3, 1.2, 1.5)          # the music comes back
S('water/fs718503_WATRImpt_Impact12_InMotionAudio_FREESampleSunday.ogg', T('115', 50), 0.35, peak=(0, 2), lpf=700)
S('crowd/fs613579_3_Year_Old_Girl_Screams_and_Laugh.ogg', T('117', 4), 0.45, a=0, d=D('117') - 0.2, lpf=UW * 2.5, fo=0.5)
S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T('117'), 0.3, a=10, d=D('117') + D('118') + D('119'), lpf=1200, bed=True, fi=0.3, fo=0.6)
pad(T('116'), D('116') + D('117') + D('118') + D('119'), [261.6, 329.6, 392.0], 0.22, 0.8, 1.0)
# ---- level 5 (10,935 m)
beat(T('122', 2), 0.9)
S(BOOM, T('123', 6), 1.0, peak=(0, 5), pre=0.01, lpf=700); thump(T('123', 6), 34, 3.0, 0.75); S('rock/fs144161_Gravel_Pit.wav.ogg', T('123', 7), 0.3, a=2, d=1.6, lpf=900, fo=0.8)
S('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', T('128', 12), 0.45, a=1, d=1.4, lpf=500, fo=0.5)
S('metal/fs726486_Impact_on_metal.ogg', T('129', 4), 0.5, peak=(0, 2.2), lpf=700); S('impact/fs757146_Riser_Hit_sfx_102.ogg', T('129', 14), 0.5, peak=(0, 4), pre=0.8, lpf=4000)
pad(T('129', 22), D('129') - 22 / FPS + 0.5, [220.0, 277.2, 329.6, 440.0], 0.45, 0.05, 0.8)                  # choir-like chord
S(DULL, T('133', 26), 0.9, lpf=500); thump(T('133', 26), 40, 1.5, 0.5); S(RUSH, T('135'), 0.35, peak=(0, 8), pre=0.6, d=D('135'), lpf=UW * 2.5, fo=0.6)
pad(T('142', 20), D('142') - 20 / FPS + 0.5, [196.0, 246.9, 293.7, 392.0], 0.5, 1.6, 0.8)                     # warm swell

# ---------- duck, limit, normalise
e = np.convolve(np.abs(VOX), np.ones(int(0.03 * SR)) / (0.03 * SR), 'same'); on = (e > 0.015).astype(np.float32)
a_rel = np.exp(-1 / (0.35 * SR)); g = lfilter([1 - a_rel], [1, -a_rel], on); g = np.maximum(g, np.convolve(on, np.ones(int(0.03 * SR)) / (0.03 * SR), 'same'))
gg = np.clip(g, 0, 1)[:, None]; LOW = lp(lp(SFX, 160), 160); HI = SFX - LOW          # two-band duck: the rumble/thump band goes down a further 12 dB under speech
SFX = (HI * (1 - (1 - 10 ** (-25 / 20)) * gg) + LOW * (1 - (1 - 10 ** (-32 / 20)) * gg)) * 0.55
end = int(DUR * SR); mix = (SFX + VOX[:, None])[:end] * 0.6
pk = np.abs(mix).max(1); need = np.minimum(1, 10 ** (-1 / 20) / np.maximum(pk, 1e-6)); need = minimum_filter1d(need, int(0.01 * SR))
gr = lfilter([1 - np.exp(-1 / (0.08 * SR))], [1, -np.exp(-1 / (0.08 * SR))], 1 - need); gr = np.maximum(1 - need, gr); mix *= (1 - gr)[:, None]
import json
def wav(x, name, norm=True):
    x.astype(np.float32).tofile(f'{OUT}/_c4.f32'); inp = ['-f', 'f32le', '-ar', str(SR), '-ac', str(x.shape[1] if x.ndim > 1 else 1), '-i', f'{OUT}/_c4.f32']
    af = []
    if norm:   # two-pass loudnorm in linear mode: one static gain, so the voice/background balance is kept exactly
        r = subprocess.run(['ffmpeg', '-v', 'info', '-hide_banner'] + inp + ['-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
        m = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
        af = ['-af', f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"]
    subprocess.run(['ffmpeg', '-y', '-v', 'error'] + inp + af + ['-ar', str(SR), f'{OUT}/{name}'], check=True)
VOX[:end].astype(np.float32).tofile(f'{OUT}/c4_vox.f32'); wav(mix, 'c4_full.wav'); wav(VOX[:end], 'c4_vox.wav', False); wav(SFX[:end], 'c4_sfx.wav', False); os.remove(f'{OUT}/_c4.f32')
print('duration', round(DUR, 2), 's; library samples used:', len(set(USED)))
