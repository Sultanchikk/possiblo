# c8 (Ending) audio mix + chunk preview. Based on post/hook_audio.py: stems VOICE (narration n10_ending + dialogue clips, levelled,
# presence EQ) and SFX/MUSIC (hand-picked library samples + synth pad/choir), SFX ducked -14 dB under the voice, peak limit, loudnorm -16 LUFS.
# Picture = deliver/c8/shots/c8_s01..s43.mp4 in order. Output: deliver/c8/c8_preview.mp4 (720p, crf 26), deliver/c8/c8_1080.mp4 (1080p, crf 20) + out/c8_vox.wav (for voicecheck).
# usage (from engine3/): python3 post/c8_audio.py
import os, glob, json, subprocess, numpy as np
from scipy.signal import lfilter, butter, sosfilt
from scipy.ndimage import minimum_filter1d
ROOT = '..'; OUT = 'out'; FPS = 30; SR = 44100; LIB = f'{ROOT}/sfx_library'; LINES = f'{ROOT}/film/lines'; NAR = f'{ROOT}/film/Trench_TTS/n10_ending.mp3'
SHOTS = [f'{ROOT}/deliver/c8/shots/c8_s{i:02d}.mp4' for i in range(1, 44)]
def nframes(p): return int(subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip())
START = {}; n = 0
for i, p in enumerate(SHOTS): START[f's{i + 1:02d}'] = n; n += nframes(p)
TOTAL = n; DUR = TOTAL / FPS; L = int((DUR + 0.5) * SR); rng = np.random.default_rng(8)
print('chunk', TOTAL, 'frames', round(DUR, 2), 's')
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); MUS = np.zeros((L, 2), np.float32); USED = []
def T(shot, f=0): return (START[shot] + f) / FPS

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
def mono(x): return np.stack([x, x], 1).astype(np.float32)
def env(n, a, d): t = np.arange(n) / SR; return (np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)).astype(np.float32)
def noise(sec):
    x = np.cumsum(rng.standard_normal(int(sec * SR)).astype(np.float32)); x -= np.convolve(x, np.ones(2000) / 2000, 'same'); return x / (np.abs(x).max() + 1e-6)
def put(x, t, g=1.0, fi=0.005, fo=0.05, bus=None):
    if x is None: return
    bus = SFX if bus is None else bus; x = x.copy(); k = min(int(fi * SR), len(x))
    if k: x[:k] *= np.linspace(0, 1, k)[:, None]
    k = min(int(fo * SR), len(x))
    if k: x[-k:] *= np.linspace(1, 0, k)[:, None]
    s = int(t * SR); e = min(L, s + len(x))
    if e > s: bus[s:e] += x[:e - s] * g

# ---------- VOICE: narration (n10_ending, c8 part from 12.00 s, see docs/AUDIO.md) + dialogue clips, same speech RMS
def voice(path, a, b, t, g=1.0, under=False):
    x = load(path, a, b, 1); x = hp(x, 85); x = peq(x, 3200, 3.0, 0.8); x = peq(x, 250, -2.0, 1.0)
    if under: x = lp(x, 2400) * 0.9 + 0.1 * x                     # a touch of water on lines spoken under water
    act = x[np.abs(x) > 0.02]; x = x * (0.12 / max(rms(act if len(act) > SR * 0.2 else x), 1e-4)) * g
    f = np.ones(len(x), np.float32); k = int(0.01 * SR); f[:k] = np.linspace(0, 1, k); f[-k:] = np.linspace(1, 0, k)
    s = int(t * SR); e = min(L, s + len(x)); VOX[s:e] += (x * f)[:e - s]
NARR = [(12.00, 16.25, 10.0), (16.76, 18.16, 14.8), (18.58, 20.60, 19.6), (20.91, 23.29, 22.0), (23.63, 27.09, 24.8), (27.51, 33.03, 28.7),
        (33.55, 37.85, 54.4), (38.34, 40.25, 59.2), (40.71, 43.93, 61.5), (44.39, 48.47, 68.8), (48.86, 51.81, 73.3), (52.26, 54.28, 87.5)]
for a, b, t in NARR: voice(NAR, a, b, t)
for c, t, uw in [('ceo_05', 3.2, 0), ('kirito_07', 8.3, 0), ('kai_05', 41.6, 0), ('kirito_08', 45.4, 0), ('kai_06', 47.2, 0),
                 ('pipi_03', 76.8, 1), ('kirito_09', 78.6, 1), ('pipi_04', 80.5, 1), ('kirito_10', 82.5, 1)]:
    voice(f'{LINES}/{c}.mp3', None, None, t, under=bool(uw))

# ---------- SFX: curated cue sheet
def S(f, t, g=1.0, a=0.0, d=None, peak=None, pre=0.03, fi=0.005, fo=0.08, lpf=None, hpf=None, bed=False, bus=None):
    p = f'{LIB}/{f}'
    if not os.path.exists(p): print('MISSING', f); return
    if peak:
        x = load(p, peak[0], peak[1]); e = np.convolve(np.abs(x).mean(1), np.ones(441) / 441, 'same'); a = peak[0] + max(0, np.argmax(e) / SR - pre)
    x = load(p, a, None if d is None else a + d)
    if len(x) == 0: print('EMPTY', f); return
    if lpf: x = lp(x, lpf)
    if hpf: x = hp(x, hpf)
    x = x / (rms(x) / 0.1 + 1e-6) if bed else x / (np.abs(x).max() + 1e-6)
    USED.append(f); put(x.astype(np.float32), t, g, fi, fo, bus)
UW = 700
# bridge (s01-s20): room tone bed, then the beats
S('ship/fs883848_Spaceship_Engine_Room_Loop.ogg', 0, 0.16, a=4, d=T('s21'), fi=0.1, fo=1.0, bed=True, lpf=500)
# s01 door: groan under the dent, 8-frame drop to a heartbeat, the slam (clang + 40 Hz thump), dust hiss
S('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', T('s01', 8), 0.55, peak=(0, 18), pre=0.2, d=1.0, fo=0.3, lpf=1200)
S('heartbeat/fs232481_RWHeart.wav.ogg', T('s01'), 0.8, a=0, d=0.5, fo=0.1, lpf=400)
SLAM = T('s01', 30)
S('metal/fs726486_Impact_on_metal.ogg', SLAM, 1.0, peak=(0, 2.2), pre=0.0)
S('impact/fs749465_Sound_Design_Elements_Impact_SFX_PS_001.ogg', SLAM, 0.6, peak=(0, 5), pre=0.01, lpf=900)
put(mono(sine(40, 1.6) * env(int(1.6 * SR), 0.003, 0.35)), SLAM, 0.8)
S('door/fs512470_Hiss.wav.ogg', SLAM + 0.1, 0.25, a=0, d=1.6, fi=0.05, fo=0.8, lpf=3000)
# s02 one heavy bare step; s05 room tone holds; s07 lid creak + fan; s11 click; s12 ding at 100
S('impact/fs422754_Landing_Stone_2.wav.ogg', T('s02', 10), 0.55, peak=(0, 2), lpf=900)
S('metal/Door_handle_creaking.ogg', T('s07', 4), 0.35, peak=(0, 3), pre=0.05, d=1.0, lpf=4000)
S('house/fs328725_PC_fans_and_hard_drive_closeup.ogg', T('s07', 12), 0.18, a=2, d=T('s14') - T('s07', 12), fi=0.6, fo=0.4, bed=True)
S('ui/fs634325_Click_mouse_movements.ogg', T('s11', 8), 0.7, peak=(0, 2), pre=0.01, d=0.3)
S('ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg', T('s12', 46), 0.55, peak=(0, 2), pre=0.01, d=2.0, fo=0.8)
# s14-s17 news: TV loop under the newsroom, notification pings, low tick on the stock drop
S('news/fs671048_DL_-_120_BPM_TV_waiting_loop.ogg', T('s14'), 0.3, a=0, d=T('s18') - T('s14'), fi=0.1, fo=0.4, bed=True, lpf=3500)
for i in range(5): S('ui/fs879801_Celesta_Chime_Descending.ogg', T('s15', 4 + i * 8), 0.22, peak=(0, 1.5), pre=0.01, d=0.5, hpf=600)
for i in range(6): put(mono(hp(sine(1800, 0.03) * env(int(0.03 * SR), 0.001, 0.008), 800)), T('s16', 6 + i * 8), 0.3)
# s18-s20: distant siren, cuffs click, steps
S('alarm/fs532683_police_in_Paris.wav.ogg', T('s18'), 0.2, a=2, d=T('s21') - T('s18'), fi=1.0, fo=1.0, bed=True, lpf=1800)
S('metal/Rusty_metal_door_clasp_02.ogg', T('s19', 20), 0.6, peak=(0, 2), pre=0.01, d=0.5, hpf=500)
for i in range(6): S('impact/fs435837_Footstep_Small-Shells-Stones-Steps-Impacts-Scrapes_02_Mono_9.ogg', T('s20', 4 + i * 10), 0.25, peak=(0, 1), lpf=2000, d=0.4)
# dawn above water (s21-s35): calm sea, lapping, wind on the rail
S('water/fs517945_Ocean_gentle_waves_on_beach_fizzing_bubbles.wav.ogg', T('s21'), 0.3, a=1, d=T('s36') - T('s21'), fi=1.2, fo=0.2, bed=True)
S('water/fs574546_Waves_ocean_med_good_distinction_between_cu_Saint_John_19092.ogg', T('s22'), 0.16, a=5, d=T('s27') - T('s22'), fi=0.6, fo=0.8, bed=True, lpf=2500)
S('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', T('s23', 6), 0.3, peak=(10, 40), pre=0.3, d=1.4, lpf=1500)
S('wind/fs518090_Strong_Wind_03.wav.ogg', T('s29'), 0.11, a=12, d=T('s36') - T('s29'), fi=1.5, fo=0.1, bed=True, lpf=1800)
S('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', T('s35', 6), 0.6, peak=(0, 3), pre=0.4, d=1.2)
# s36 splash -> under; under-water bed to the surface break in s43
S('water/fs666549_Ice_Splash_5.ogg', T('s36', 3), 0.9, peak=(0, 2), pre=0.03)
SURF = T('s43', 70)
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', T('s36', 4), 0.35, a=3, d=SURF - T('s36', 4), fi=0.15, fo=0.15, bed=True, lpf=UW)
S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T('s36', 3), 0.5, a=1, d=1.2, fo=0.8, lpf=1600)
S('water/fs631943_Underwater_Drum_Hit_A0.ogg', T('s39', 30), 0.55, peak=(0, 2), pre=0.01, d=1.0, lpf=900)       # Pipi's punch: tiny low thud
S('water/fs196717_Sea_Cave_2.ogg', T('s37'), 0.12, a=0, d=SURF - T('s37'), fi=1.0, fo=0.2, bed=True, lpf=1200)
S('water/Bathtub_water_splashes.ogg', SURF, 0.4, peak=(0, 3), pre=0.05, d=1.0)                               # breaking the surface
S('water/fs517945_Ocean_gentle_waves_on_beach_fizzing_bubbles.wav.ogg', SURF, 0.25, a=20, d=DUR - SURF, fi=0.3, fo=1.5, bed=True)

# ---------- MUSIC: a soft synth choir/pad from s27 (detuned saw-ish stacks through a low-pass, slow swells), swell into s43
def pad(t0, t1, chord, g=0.1, att=2.0, rel=2.0, cut=1400):
    sec = t1 - t0; n = int(sec * SR); tt = np.arange(n) / SR; x = np.zeros(n, np.float32)
    for f in chord:
        for d in (-0.35, 0.0, 0.4):                                                     # three detuned voices per note
            ph = 2 * np.pi * (f * (1 + d / 100)) * tt + rng.uniform(0, 6.28)
            x += (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * (1 + 0.15 * np.sin(2 * np.pi * 0.23 * tt + f))
    x = lp(x, cut); e = np.minimum(1, tt / att) * np.minimum(1, (sec - tt) / rel); x *= e / (np.abs(x).max() + 1e-6)
    put(np.stack([x, np.roll(x, 300)], 1), t0, g, 0.01, 0.01, MUS)
NOTE = lambda s: 440 * 2 ** ((s - 69) / 12)
Am, F, C, G = [57, 64, 69, 72], [53, 60, 65, 69], [48, 55, 64, 67], [55, 62, 67, 71]
t = T('s27'); seq = [Am, F, C, G, Am, F, C, G, F, C, G, C]
lens = [4.4, 4.4, 4.4, 4.4, 3.8, 3.8, 3.8, 3.8]
for ch, ln in zip(seq[:8], lens): pad(t, t + ln + 1.5, [NOTE(m) for m in ch], 0.11, 1.8, 1.6); t += ln
# s43 swell: big C major with an octave on top, opening up the filter as the camera breaks the surface
pad(T('s43'), DUR, [NOTE(m) for m in [48, 55, 60, 64, 67, 72, 76]], 0.12, 3.5, 3.0, cut=2600)
pad(T('s43', 30), DUR, [NOTE(m) for m in [36, 43]], 0.12, 3.0, 3.0, cut=500)
# soft "keys" arpeggio over the same chords from s38 (the lesson) to the end: additive piano-ish tone (decaying, slightly inharmonic partials)
from scipy.signal import fftconvolve
def keys(f, sec=2.2):
    tt = np.arange(int(sec * SR)) / SR; x = np.zeros_like(tt)
    for h in range(1, 9): x += h ** -1.3 * np.sin(2 * np.pi * f * h * np.sqrt(1 + 0.0004 * h * h) * tt) * np.exp(-tt * (0.9 + 0.8 * h))
    return (x * np.minimum(1, tt / 0.004)).astype(np.float32)
CH_T = []; t = T('s27')
for ch, ln in zip(seq[:8], lens): CH_T.append((t, ch)); t += ln
KEYS = np.zeros_like(MUS); step = 0.36; pat = [0, 1, 2, 3, 2, 1]; t = T('s38'); i = 0
while t < DUR - 1.5:
    ch = [c for (t0, c) in CH_T if t0 <= t][-1] if t < T('s43') else [48, 55, 60, 64]
    m = sorted(ch)[pat[i % 6]] + 12; x = keys(NOTE(m)) * (0.8 + 0.2 * (i % 2 == 0))
    a = int(t * SR); b = min(len(KEYS), a + len(x)); KEYS[a:b] += np.stack([x[:b - a] * 0.9, x[:b - a]], 1); t += step; i += 1
# small room: exponential-noise IR, a different one per side
ir = [(rng.standard_normal(int(1.6 * SR)) * np.exp(-np.arange(int(1.6 * SR)) / SR / 0.45)).astype(np.float32) for _ in range(2)]
for c in range(2): KEYS[:, c] += 0.35 * fftconvolve(KEYS[:, c], ir[c])[:len(KEYS)] / np.abs(ir[c]).sum() * 40
MUS += KEYS / (np.abs(KEYS).max() + 1e-6) * 0.09
MUS[int(T('s36') * SR):int(SURF * SR)] = lp(MUS[int(T('s36') * SR):int(SURF * SR)], 900)                         # muffled under water

# ---------- ducking, mix, limit, loudnorm
e = np.abs(VOX); w = int(0.03 * SR); e = np.convolve(e, np.ones(w) / w, 'same'); on = (e > 0.015).astype(np.float32)
a_rel = np.exp(-1 / (0.35 * SR)); gdk = lfilter([1 - a_rel], [1, -a_rel], on); gdk = np.maximum(gdk, np.convolve(on, np.ones(w) / w, 'same'))
duck = 1 - (1 - 10 ** (-14 / 20)) * np.clip(gdk, 0, 1)
BG = (SFX * 0.7 + MUS * 0.8) * duck[:, None]
end = int(DUR * SR); fo = int(1.2 * SR); BG = BG[:end]; BG[end - fo:] *= np.linspace(1, 0, fo)[:, None]   # fade the bed, never the voice
mix = BG + VOX[:end, None]
pk = np.abs(mix).max(1); lim = 10 ** (-1 / 20); need = minimum_filter1d(np.minimum(1, lim / np.maximum(pk, 1e-6)), int(0.01 * SR))
a8 = np.exp(-1 / (0.08 * SR)); gr = np.maximum(1 - need, lfilter([1 - a8], [1, -a8], 1 - need)); mix *= (1 - gr)[:, None]
mix.astype(np.float32).tofile(f'{OUT}/c8_mix.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c8_mix.f32', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), f'{OUT}/c8_mix.wav'], check=True)
VOX[:end].astype(np.float32).tofile(f'{OUT}/c8_vox.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', f'{OUT}/c8_vox.f32', f'{OUT}/c8_vox.wav'], check=True)
BG.astype(np.float32).tofile(f'{OUT}/c8_bg.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c8_bg.f32', f'{OUT}/c8_bg.wav'], check=True)
# picture: concat the shot mp4s, 720p crf 26, with the mix
open(f'{OUT}/c8_concat.txt', 'w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in SHOTS))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/c8_concat.txt', '-i', f'{OUT}/c8_mix.wav', '-vf', 'scale=1280:720',
                '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', f'{ROOT}/deliver/c8/c8_preview.mp4'], check=True)
print('library samples used:', sorted(set(USED)))
print('preview MB', round(os.path.getsize(f'{ROOT}/deliver/c8/c8_preview.mp4') / 1e6, 1))
# full-quality chunk master: 1080p, the shots' own frames, crf 20, aac 192k
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/c8_concat.txt', '-i', f'{OUT}/c8_mix.wav',
                '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'{ROOT}/deliver/c8/c8_1080.mp4'], check=True)
print('1080 MB', round(os.path.getsize(f'{ROOT}/deliver/c8/c8_1080.mp4') / 1e6, 1))
