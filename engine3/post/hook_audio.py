# Hook audio mix with stems: VOICE (narration + dialogue, levelled, presence EQ) and SFX (library samples from ../sfx_library with synth
# fallback), SFX ducked under the voice, gentle peak limit, loudness normalised. Muxes onto out/seq (built by hook_full.py).
# usage (from engine3/): python3 post/hook_audio.py
import os, glob, subprocess, numpy as np
from scipy.signal import lfilter, butter, sosfilt
OUT = 'out'; FPS = 30; SR = 44100; TTS = '../film/Trench_TTS'; LIB = '../sfx_library'; NAR = f'{TTS}/n1_hook.mp3'
EDIT = ['s01', 's02', 's03', 's04', 's05p', 's06p', 's07', 's08p', 's09', 's10', 's10b', 's11p', 's12', 's13', 's14', 's15', 's16p', 's17', 's18', 's19p',
        's21', 's22', 's23', 's24', 's25', 's26p', 's27', 's28', 's29', 's30p']
START = {}; n = 0
for s in EDIT: START[s] = n; n += len(glob.glob(f'{OUT}/{s}/f_*.png'))
TOTAL = n; DUR = TOTAL / FPS; L = int((DUR + 0.5) * SR); rng = np.random.default_rng(7)
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); USED = []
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
voice(NAR, 0.0, 4.3, 4.0); voice(NAR, 4.75, 8.85, 8.7); voice(NAR, 9.2, 11.4, 13.55)          # A B C (shots 3-8)
voice(NAR, 11.95, 13.35, T('s12', 4)); voice(NAR, 13.75, 14.9, T('s17', 4)); voice(NAR, 15.45, 17.9, T('s27', 6))
voice(NAR, 18.25, 22.5, T('s28', 40)); voice(NAR, 22.98, 28.29, T('s30p', 12))
voice(f'{TTS}/operator.mp3', 0, 0.5, T('s14', 6)); voice(f'{TTS}/operator.mp3', 0.85, 3.1, T('s14', 30))
voice(f'{TTS}/commander.mp3', 0, 1.0, T('s15', 16)); voice(f'{TTS}/operator.mp3', 5.05, 6.69, T('s16p', 6))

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
# shots 1-8 (0-17 s): storm, foghorn, wave + steel groan, splash -> under, the deep, creak/tick, ping, crunch
S('rain/fs768870_heavy_rain_outside.ogg', 0, 0.55, a=2, d=7.8, fi=0.3, fo=0.3, bed=True)
S('wind/fs518090_Strong_Wind_03.wav.ogg', 0, 0.45, a=5, d=7.8, fi=0.5, fo=0.3, bed=True)
S('ship/fs507471_Long_Distant_Foghorn.aiff.ogg', 0.3, 0.45, a=0, d=4.5, fi=0.2, fo=1.0)
S('water/fs789510_WATRSurf-EXT_WATER-Aggressive_Ocean_Waves_Crashing_Onto_Cora.ogg', 2.1, 0.75, peak=(0, 20), pre=0.4, d=3.0, fo=1.2)
S('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', 2.6, 0.45, peak=(0, 18), pre=0.2, d=2.5, fo=0.8, lpf=1500)
S('water/fs666549_Ice_Splash_5.ogg', 7.6, 0.85, peak=(0, 2), pre=0.05)
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', 7.7, 0.5, a=3, d=T('s09') - 7.7, fi=0.2, fo=0.4, bed=True, lpf=900)
S('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', 11.1, 0.4, peak=(10, 40), pre=0.3, d=2.0, lpf=UW * 2)
S('water/fs792927_Fine_Water_Drop.ogg', 12.78, 0.35, hpf=1500)
S('sonar/fs653896_Submarine_sonar_ping.ogg', 13.25, 0.4, peak=(0, 3.7), pre=0.02)
S('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', 15.45, 0.8, peak=(0, 7.8), pre=0.1, d=2.2, lpf=2500)
S('metal/fs726486_Impact_on_metal.ogg', 15.52, 0.6, peak=(0, 2.2), lpf=1500)
# 9-10: real heartbeat (stops when the eyes open); silt press
S('heartbeat/fs232481_RWHeart.wav.ogg', T('s09') - 0.1, 1.0, a=0, d=T('s10', 12) - T('s09') + 0.1, fo=0.15, lpf=400)
put(mono(lp(noise(0.6), 200) * env(int(0.6 * SR), 0.02, 0.2)), T('s09', 14), 0.5)
# 10b veins: low pressure creak
S('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', T('s10b'), 0.3, peak=(40, 70), pre=0.2, d=0.7, lpf=UW)
# 11: impact boom under water + rushing water
S('impact/fs749465_Sound_Design_Elements_Impact_SFX_PS_001.ogg', T('s11p', 3), 1.0, peak=(0, 5), pre=0.01, lpf=1200)
put(mono(sine(38, 2.5) * env(int(2.5 * SR), 0.003, 0.6)), T('s11p', 3), 0.6)
S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T('s11p', 4), 0.55, a=2, d=1.0 + T('s12') - T('s11p', 4), fi=0.05, fo=0.4, bed=True, lpf=1800)
# 12-16: control room tone, sonar pings (faster on 13), thunder, alarm
S('ship/fs883848_Spaceship_Engine_Room_Loop.ogg', T('s12'), 0.22, a=0, d=T('s17') - T('s12'), fi=0.2, fo=0.3, bed=True, lpf=600)
for t in [T('s12', 10), T('s12', 38)] + [T('s13') + q * 0.45 for q in range(3)]: S('sonar/fs653896_Submarine_sonar_ping.ogg', t, 0.35, peak=(0, 3.7), pre=0.02, d=1.6)
S('thunder/fs840628_Closeup_Thunder_Strike_01.ogg', T('s15', 3), 0.6, peak=(0, 6), pre=0.05, d=5, lpf=1800, fo=1.5)   # through the window glass
S('alarm/fs584287_Alarm.ogg', T('s16p', 20), 0.35, a=0, d=(62 - 20) / FPS + 1.6, fo=0.6)
# 17: whoosh past the lens; 18: sound drops out (pressure tone)
S('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', T('s17', 0), 0.45, peak=(0, 2.4), pre=0.6, lpf=UW * 3)
S('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', T('s17'), 0.22, a=20, d=T('s19p') - T('s17'), fi=0.2, fo=0.2, bed=True, lpf=UW)
put(mono(sine(34, 1.0) * np.sin(np.linspace(0, np.pi, SR)) * 0.3), T('s18'), 0.5)
# 19-20: silence, one heartbeat, then the water explosion
S('heartbeat/fs232481_RWHeart.wav.ogg', T('s19p', 10), 1.0, a=0, d=0.75, lpf=400)
S('debris/fs132929_Explosion_and_Rubble_Debris.ogg', T('s19p', 45), 1.0, peak=(0, 7.5), pre=0.02, d=4.0, fo=1.5)
S('water/fs789510_WATRSurf-EXT_WATER-Aggressive_Ocean_Waves_Crashing_Onto_Cora.ogg', T('s19p', 46), 0.9, peak=(20, 38), pre=0.15, d=3.0, fo=1.0)
put(mono(sine(36, 3.5) * env(int(3.5 * SR), 0.003, 0.5)), T('s19p', 45), 0.6)
S('rain/fs344721_Rain01.wav.ogg', T('s19p', 50), 0.4, a=0, d=T('s21') - T('s19p', 50), fi=0.6, fo=0.2, bed=True)
# 21-25: rushing air, rotor roar, squeal, rotor scream, fall
S('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', T('s21'), 0.7, peak=(0, 8), pre=0.5, d=1.8, fo=0.4)
S('helicopter/fs546806_Vehicle_Helicopter_Flyby_Close_Stereo.wav.ogg', T('s22'), 0.75, peak=(5, 40), pre=1.0, d=T('s25', 24) - T('s22'), fi=0.15, fo=0.1, bed=True)
put(mono(hp(lp(noise(0.5, 'white'), 3000), 400) * env(int(0.5 * SR), 0.03, 0.15)), T('s22', 13), 0.35)   # pilot gasp (placeholder until crowd/ is in)
S('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', T('s23', 12), 0.75, a=0, d=1.6)
S('metal/fs399449_cemeterygate16.aif.ogg', T('s24', 6), 0.6, peak=(0, 3.2), pre=0.1)
S('wind/fs575243_wind_howl_window_slow_08.mp3.ogg', T('s25'), 0.55, a=10, d=45 / FPS + 0.3, fi=0.1, fo=0.1, bed=True)
S('helicopter/fs546806_Vehicle_Helicopter_Flyby_Close_Stereo.wav.ogg', T('s25', 24), 0.8, peak=(5, 40), pre=0.2, d=21 / FPS, fi=0.02, fo=0.05, bed=True)
# 26: crash + metal crunch + debris, then only rain
S('debris/fs132929_Explosion_and_Rubble_Debris.ogg', T('s26p', 5), 1.0, peak=(0, 7.5), pre=0.01, d=5.0, fo=2.0)
S('metal/fs726486_Impact_on_metal.ogg', T('s26p', 5), 0.8, peak=(0, 2.2), pre=0.0)
S('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', T('s26p', 6), 0.5, a=3, d=2.5, fo=1.0)
put(mono(sine(42, 3.0) * env(int(3.0 * SR), 0.003, 0.4)), T('s26p', 5), 0.7)
# 27-30: fire crackle + rain bed until the freeze
S('rain/fs768870_heavy_rain_outside.ogg', T('s21'), 0.42, a=10, d=T('s30p', 75) - T('s21'), fi=0.4, fo=0.25, bed=True)
S('fire/fs483323_R30-09-Fires_Burns_Wood_and_Metal_Crackling.wav.ogg', T('s26p', 12), 0.55, a=5, d=T('s30p', 75) - T('s26p', 12), fi=1.0, fo=0.25, bed=True)
# freeze hit, low drone under the card, dawn: gentle waves + pad
S('impact/fs755054_Sound_Design_Elements_Impact_SFX_PS_017.ogg', T('s30p', 75), 0.9, peak=(0, 1.7), pre=0.0)
dl = DUR - T('s30p', 75); put(mono(sine(55, dl) * 0.2), T('s30p', 75), 0.4, 1.0, 1.0)
pad_t0 = T('s30p', 155); pl = DUR - pad_t0; put(mono(sum(sine(f, pl) for f in [220, 277.2, 329.6, 440]) * 0.1), pad_t0, 0.5, 1.5, 0.8)
S('water/fs517945_Ocean_gentle_waves_on_beach_fizzing_bubbles.wav.ogg', pad_t0, 0.4, a=3, d=pl, fi=1.2, fo=0.8, bed=True)

# ---------- duck SFX under the voice: -14 dB while speaking (30 ms attack, 350 ms release)
e = np.abs(VOX); w = int(0.03 * SR); e = np.convolve(e, np.ones(w) / w, 'same'); on = (e > 0.015).astype(np.float32)
g = np.empty_like(on); a_att = np.exp(-1 / (0.03 * SR)); a_rel = np.exp(-1 / (0.35 * SR)); acc = 0.0
g = lfilter([1 - a_rel], [1, -a_rel], on)                                         # smooth release
g = np.maximum(g, np.convolve(on, np.ones(int(0.03 * SR)) / (0.03 * SR), 'same'))  # fast attack
duck = 1 - (1 - 10 ** (-14 / 20)) * np.clip(g, 0, 1)
SFX *= (duck * 0.7)[:, None]
mix = SFX + VOX[:, None]
# fade out + simple lookahead peak limiter at -1 dBFS (no saturation on the voice)
end = int(DUR * SR); fo = int(0.8 * SR); mix[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mix = mix[:end]
pk = np.abs(mix).max(1); lim = 10 ** (-1 / 20); need = np.minimum(1, lim / np.maximum(pk, 1e-6))
la = int(0.005 * SR); need = -np.convolve(-np.r_[need, np.ones(la)], np.ones(la), 'valid')[:len(need)] if False else need
from scipy.ndimage import minimum_filter1d
need = minimum_filter1d(need, la * 2); gr = lfilter([1 - np.exp(-1 / (0.08 * SR))], [1, -np.exp(-1 / (0.08 * SR))], 1 - need); gr = np.maximum(1 - need, gr)
mix *= (1 - gr)[:, None]
mix.astype(np.float32).tofile(f'{OUT}/hook_full.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/hook_full.f32', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), f'{OUT}/hook_full.wav'], check=True)
VOX[:end].astype(np.float32).tofile(f'{OUT}/hook_vox.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', str(FPS), '-i', f'{OUT}/seq/%05d.png', '-i', f'{OUT}/hook_full.wav', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', '../film/renders/hook_full.mp4'], check=True)
print('library samples used:', sorted(set(USED)))
