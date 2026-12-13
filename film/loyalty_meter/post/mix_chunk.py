# Generic sound for a loyalty_meter chunk (lm02..lm11): voice from post/timeline.json, cues/beds/music from post/sfx_lmNN.json,
# ducking under speech, alimiter + loudnorm -14 LUFS (measured in two passes, so the file lands on -14).
# usage: python3 mix_chunk.py NN video.mp4 out.mp4
# sfx_lmNN.json: {"cues": [[t, name, dB], ...], "beds": [[t0, t1, name, dB], ...], "music": [[t0, t1, mood, dB], ...]}
#   names: files (key in LIB below) or synth: tick, tickLow, alarm, buzz, whoosh, stamp, thump, send, ring, warble, heart, pop
#   moods: warm, sad, tense, festival, drone
import sys, json, subprocess, numpy as np
SR = 48000; ROOT = '/home/user/possiblo'; F = f'{ROOT}/film/loyalty_meter'; S = f'{ROOT}/sfx_library'
NN = int(sys.argv[1]); VID, OUT = sys.argv[2], sys.argv[3]
TL = json.load(open(f'{F}/post/timeline.json'))[str(NN)]; DUR = TL['dur']; N = int(DUR * SR) + SR
try: SX = json.load(open(f'{F}/post/sfx_lm{NN:02d}.json'))
except FileNotFoundError: SX = {}
LIB = {
  'rain': (f'{S}/rain/fs768870_heavy_rain_outside.ogg', 0), 'rainLight': (f'{S}/rain/fs344721_Rain01.wav.ogg', 0), 'city': (f'{S}/nature/fs546794_city_morning_with_birds_and_traffic.ogg', 0),
  'night': (f'{S}/outdoor/fs413949_street_corner_side_street_quiet_night_distant_traffic_and_pe.ogg', 0), 'room': (f'{S}/room/fs205173_QUIET_CLASSROOM_ROOMTONE_02.wav.ogg', 0),
  'fridge': (f'{S}/house/fs200979_Refridgerator_hum.wav.ogg', 0), 'chatter': (f'{S}/body/fs627214_walla_ext_russian_boys_laughing_joking_chatting.wav.ogg', 0),
  'crowd': (f'{S}/arena/fs706497_Rogers_Arena_-_NHL_game_atmosphere.ogg', 5), 'gasp': (f'{S}/arena/fs763993_CRWDReac_Crowd_Gasping_In_Surprise_Voiced_02_ShaneVincent_GS.ogg', 0),
  'cheer': (f'{S}/arena/fs829453_CRWDReac-SOCCER_Millerntor_Stadium_Crowd_Reaction_Excited_01.ogg', 0), 'shutter': (f'{S}/ui/fs249750_Camera_shutter_in_Sony_A55.ogg', 0),
  'door': (f'{S}/door/fs403898_uPVC_Door_Opening_And_Closing.wav.ogg', 0), 'steps': (f'{S}/body/fs565716_Footsteps_Walking_On_Wooden_Floor_Medium_Pace.wav.ogg', 0),
  'stepsWet': (f'{S}/house/fs696595_footsteps_on_concrete_with_glass.ogg', 0), 'typing': (f'{S}/house/fs815793_typing_noises_mechanical_blue_switches.ogg', 0),
  'paper': (f'{S}/house/fs272015_Crumpling_Paper.ogg', 0), 'keys': (f'{S}/gym/fs777881_Keys_Rattle_Strong.ogg', 0), 'clock': (f'{S}/gym/fs790019_Foley_Object_Clock_Old_Tick_Sequence_Stereo.ogg', 0),
  'leather': (f'{S}/house/fs734549_Leather_-_Creak_heavy_jacket.ogg', 0), 'ding': (f'{S}/ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg', 0),
  'chime': (f'{S}/ui/fs879801_Celesta_Chime_Descending.ogg', 0), 'fluo': (f'{S}/room/fs776265_SFX-Room_Light_Fluroscent_Hum.ogg', 0), 'bird': (f'{S}/nature/fs434024_Bird_Robin_Isolated.ogg', 0),
}
db = lambda v: 10 ** (v / 20); rng = np.random.default_rng(NN)
def load(p, ss=0, to=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(ss)] + (['-to', str(to)] if to is not None else []) + ['-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()
def put(buf, x, at, g=0.0, fi=0.005, fo=0.02):
    if at < 0: x = x[int(-at * SR):]; at = 0
    x = x.copy(); a, b = min(len(x), int(fi * SR)), min(len(x), int(fo * SR))
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b)
    i = int(at * SR); j = min(N, i + len(x));
    if j > i: buf[i:j] += x[:j - i] * db(g)
t_ = lambda d: np.arange(int(d * SR)) / SR
def synth(name):
    if name in ('tick', 'tickLow'): f = 2200 if name == 'tick' else 900; x = t_(0.06); return (np.sin(2 * np.pi * f * x) * np.exp(-x * 90) + 0.4 * np.sin(3 * np.pi * f * x) * np.exp(-x * 140))
    if name == 'alarm': a = t_(1.2); return (np.sign(np.sin(2 * np.pi * 220 * a)) * 0.5 + np.sin(2 * np.pi * 110 * a)) * (np.sin(2 * np.pi * 2.5 * a) > 0) * np.exp(-a * 1.2)
    if name == 'buzz': a = t_(0.5); return np.sin(2 * np.pi * 150 * a) * (np.sin(2 * np.pi * 9 * a) > -0.3) * np.minimum(1, (0.5 - a) / 0.05) * 0.7
    if name == 'whoosh': a = t_(0.5); n = rng.standard_normal(len(a)); return n * np.sin(np.pi * a / 0.5) ** 2 * 0.5
    if name in ('stamp', 'thump'): a = t_(1.4); return np.sin(2 * np.pi * (45 + 60 * np.exp(-a * 20)) * a) * np.exp(-a * 6) + 0.3 * rng.standard_normal(len(a)) * np.exp(-a * 30)
    if name == 'send': a = t_(0.25); return np.sin(2 * np.pi * (600 + 1400 * a) * a) * np.exp(-a * 12) * 0.6
    if name == 'pop': a = t_(0.12); return np.sin(2 * np.pi * (900 - 2000 * a) * a) * np.exp(-a * 30)
    if name == 'ring': a = t_(2.0); return (np.sin(2 * np.pi * 880 * a) * 0.3 + np.sin(2 * np.pi * 1320 * a) * 0.15) * np.exp(-a * 1.8)
    if name == 'warble': a = t_(1.0); return np.sin(2 * np.pi * np.cumsum(900 + 700 * np.sin(2 * np.pi * 7 * a)) / SR) * 0.4 + 0.25 * rng.standard_normal(len(a)) * (0.5 + 0.5 * np.sin(2 * np.pi * 13 * a))
    if name == 'heart': a = t_(0.3); hb = np.sin(2 * np.pi * 48 * a) * np.exp(-a * 18); out = np.zeros(int(0.6 * SR)); out[:len(hb)] += hb; out[int(0.22 * SR):int(0.22 * SR) + len(hb)] += hb * 0.6; return out
    if name == 'purr': a = t_(3.0); return rng.standard_normal(len(a)) * (0.5 + 0.5 * np.sin(2 * np.pi * 25 * a)) * np.convolve(np.ones(len(a)), np.ones(1), 'same') * 0.15 * np.minimum(1, a / 0.3)
    raise KeyError(name)
def sound(name, dur=None):
    if name in LIB: p, ss = LIB[name]; return load(p, ss, None if dur is None else ss + dur)
    return synth(name).astype(np.float32)
voice = np.zeros(N, np.float32); fx = np.zeros(N, np.float32); mus = np.zeros(N, np.float32)
for t0, f, s0, s1, line, spk, text in TL['segs']: put(voice, load(f'{F}/lines/{f}', s0, s1), t0, 0, 0.008, 0.01)
for t0, t1, name, g in SX.get('beds', []):
    x = sound(name, t1 - t0 + 0.5)
    if len(x) < (t1 - t0) * SR: x = np.tile(x, int((t1 - t0) * SR / max(1, len(x))) + 1)
    put(fx, x[:int((t1 - t0) * SR)], t0, g, 0.3, 0.5)
for t0, name, g in SX.get('cues', []): put(fx, sound(name), t0, g)
def pad(chord, d, decay=0.25): x = t_(d); return sum(np.sin(2 * np.pi * f * x) + 0.3 * np.sin(4 * np.pi * f * x) for f in chord) / len(chord) * np.minimum(1, x / 0.4) * np.minimum(1, (d - x) / 0.6)
MOODS = {'warm': [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]],
         'sad': [[220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 233.1, 293.7], [164.8, 207.7, 246.9]],
         'tense': [[110.0, 130.8, 155.6], [103.8, 123.5, 155.6]], 'drone': [[55.0, 82.4, 110.0]], 'festival': [[261.6, 329.6, 392.0], [293.7, 349.2, 440.0]]}
for t0, t1, mood, g in SX.get('music', []):
    chords = MOODS[mood]; bar = 2.0 if mood in ('warm', 'sad', 'festival') else 4.0; k = 0; t = t0
    while t < t1 - 0.2: d = min(bar, t1 - t); put(mus, pad(chords[k % len(chords)], d + 0.3).astype(np.float32), t, g, 0.2, 0.3); t += bar; k += 1
    if mood == 'tense':
        for bt in np.arange(t0 + 0.5, t1, 0.95): put(mus, synth('heart').astype(np.float32), bt, g + 4)
    if mood == 'festival':
        for bt in np.arange(t0, t1, 0.5): x = t_(0.25); put(mus, (np.sin(2 * np.pi * (55 + 90 * np.exp(-x * 30)) * x) * np.exp(-x * 14)).astype(np.float32), bt, g + 6)
ve = np.sqrt(np.convolve(voice ** 2, np.ones(int(0.05 * SR)) / int(0.05 * SR), 'same')); duck = 1 - 0.55 * np.clip(ve / (ve.max() * 0.25 + 1e-9), 0, 1)
mix = (voice + fx * duck + mus * duck)[:int(DUR * SR)]
tmp = f'/tmp/claude-0/s/674724914878/scratchpad/mix_{NN:02d}.f32'; mix.astype(np.float32).tofile(tmp)
# two-pass loudnorm so the chunk lands on -14 LUFS
m = subprocess.run(['ffmpeg', '-v', 'info', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-af', 'alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
js = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
lf = f"alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true,aresample=48000"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VID, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-filter_complex', f'[1:a]{lf}[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT], check=True)
print('mixed ->', OUT)
