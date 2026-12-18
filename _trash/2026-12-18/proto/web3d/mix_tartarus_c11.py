"""Sound mix for Tartarus chunk c11: voices from shots/c11.yml, SFX from sfx_library/ (generated t01_/t02_/t04_ + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c11.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 62.47
N = int(SR * DUR)
voice, sfx, bed = (np.zeros((N, 2), np.float32) for _ in range(3))


def load(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', str(path)] + (['-af', af] if af else []) + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def onset(x):
    m = np.abs(x).max(axis=1)
    return int(np.argmax(m > .2 * m.max())) if m.max() > 0 else 0


def place(buf, x, at, gain=1.0, dur=None, fin=.004, fout=.08, align=True, pan=0.0):
    if align == 'peak':   # the loudest sample lands on `at` (generated hits with a built-in lead-in: inhale, falling slab)
        at -= int(np.argmax(np.abs(x).max(axis=1))) / SR; align = False
    if align:
        x = x[max(0, onset(x) - int(.004 * SR)):]
    if dur:
        x = x[:int(dur * SR)]
    x = x * gain
    n = len(x)
    if n == 0:
        return
    fi, fo = min(n, int(fin * SR)), min(n, int(fout * SR))
    if fi: x[:fi] *= np.linspace(0, 1, fi)[:, None]
    if fo: x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if pan: x = x * np.array([1 - max(0, pan), 1 + min(0, pan)], np.float32)
    s = int(at * SR)
    a, b = max(0, s), min(N, s + n)
    if b > a:
        buf[a:b] += x[a - s:b - s]


def loop(buf, x, t0, t1, gain, fin=.3, fout=.5):
    out, t = [], 0
    need = int((t1 - t0) * SR)
    while sum(len(o) for o in out) < need:
        out.append(x)
    place(buf, np.concatenate(out)[:need], t0, gain, fin=fin, fout=fout, align=False)


L = lambda p, af=None: load(LIB / p, af)

# ---------------------------------------------------------------- voices (shot table audio blocks at each shot's t0)
import yaml
shots = yaml.safe_load(open(FILM / 'shots/c11.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)

import re
SYNC = json.loads(re.search(r'=\s*(\{.*\})\s*;?\s*$', (ROOT / 'proto/web3d/scenes/data/sync_tartarus_c11.js').read_text(), re.S).group(1))
def wt(word, after=0):
    for q in SYNC['words']:
        if re.sub(r"[^A-Za-z0-9']", '', q['word']).lower() == word and q['start'] >= after - 1e-6: return q['start']
    return after

# ---------------------------------------------------------------- sound design, no score. Event times from scenes/tartarus_c11_*.js
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
lib = lambda p, at, gain=1.0, dur=None, fout=.08, af=None, align=True: place(sfx, L(p, af), at, gain, dur=dur, fout=fout, align=align)
whip = lambda at, g=.5: cue('t01_whip_pan', at, g)
PARK = L('nature/fs546794_city_morning_with_birds_and_traffic.ogg')
# beds: the park (birds, far traffic), the café, the cockpit over a city, the home world hall, the sunset skyline
for a, b in [(0, 13.53), (21.58, 51.78), (53.28, 58.45), (59.95, 62.47)]: loop(bed, PARK, a, b, 1.1, fin=.05, fout=.1)
for a, b in [(13.53, 15.03), (51.78, 53.28)]: loop(bed, L('room/fs205173_QUIET_CLASSROOM_ROOMTONE_02.wav.ogg'), a, b, 1.0, fin=.05, fout=.05)
loop(bed, L('ship/fs883848_Spaceship_Engine_Room_Loop.ogg', 'lowpass=f=1200'), 18.4, 21.58, .9, fin=.05, fout=.05)
loop(bed, G('t01_space_tone', 'lowpass=f=700'), 15.03, 18.4, .6, fin=.1, fout=.1)
loop(bed, L('nature/fs546794_city_morning_with_birds_and_traffic.ogg', 'lowpass=f=1500'), 58.45, 59.95, .9, fin=.1, fout=.1)
# -- s001-s005 the bench
for k in range(6): cue('t04_wing_swat', 1.3 + k * .09, .25, dur=.2, af='highpass=f=600')   # the flock lifts as the kid runs in
lib('crowd/fs675105_S13-03_Children_laughing.wav.ogg', 3.6, .35, dur=1.6, fout=.4, align=False)
cue('t04_wing_swat', 4.75, .5, dur=.4)                                      # the pigeon flaps off his knee
whip(5.25, .45)
lib('heartbeat/fs232481_RWHeart.wav.ogg', 8.5, .6, dur=3.5, af='lowpass=f=300,volume=2')
cue('t02_cereal_slide', 10.9, .25, dur=.2)                                  # the dent pops back out
cue('t02_phone_buzz', 11.9, .5, dur=.6)
# -- s006 the café TV, s007 the memorial, the phone buzz and whip down
lib('ui/fs819689_Weather_Radio_NOAA_August_15_2025.ogg', 13.55, .12, dur=1.4, fout=.2, af='highpass=f=500,lowpass=f=3000')
lib('ui/fs879801_Celesta_Chime_Descending.ogg', 16.9, .25, dur=1.4, fout=.5)
cue('t02_phone_buzz', 18.15, .5, dur=.5); whip(18.25, .45)
# -- s008-s009 Lyra's message
cue('t02_holo_key', 18.95, .35, dur=.3); lib('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', 19.3, .5, dur=.6)
lib('outdoor/fs574394_Siren_distant_comes_to_a_stop_city_Saint_John_191003.flac.ogg', 19.95, .35, dur=1.6, fout=.6, align=False)
# -- s010-s014 the wallet, the hands
lib('room/fs272015_Crumpling_Paper.ogg', 21.6, .15, dur=1.0, fout=.4, align=False)   # leaves blow past
cue('t02_finger_drum', 22.55, .25, dur=.2)                                  # the cup set down
lib('room/fs272015_Crumpling_Paper.ogg', 23.3, .2, dur=.3)                  # the wallet opens
cue('t02_finger_drum', wt('coming', 27.5), .3, dur=.25)                     # the pat over his heart
# -- s015-s017 Elena
for k in range(6): place(sfx, L('body/fs798870_Work_boots_on_wood_floor.ogg', 'lowpass=f=3000')[int(.3 * SR):], 31.2 + k * .4, .3, dur=.25, align=False)
lib('body/fs542078_huff_and_puff.ogg', 33.3, .35, dur=.8, align=False)
lib('metal/fs862995_26.07.04-_Creaky_Playground_Swing_-_Rope_Friction_1.ogg', 36.8, .4, dur=.6)   # the bench creaks under HIM
# -- s019-s027 the walk
for k in range(9): place(sfx, L('body/fs565716_Footsteps_Walking_On_Wooden_Floor_Medium_Pace.wav.ogg', 'lowpass=f=2500')[int(.5 * SR):], 37.7 + k * .42, .2, dur=.25, align=False)
lib('outdoor/fs574394_Siren_distant_comes_to_a_stop_city_Saint_John_191003.flac.ogg', wt('morning', 38.5), .15, dur=1.0, fout=.5, align=False)
lib('room/fs272015_Crumpling_Paper.ogg', 42.6, .35, dur=.3)                 # the pretzel breaks
lib('crowd/fs675105_S13-03_Children_laughing.wav.ogg', 44.8, .3, dur=2.4, fout=.6, align=False)
cue('t01_counter_ding', 48.9, .15, dur=.4)                                  # the crossing tick
for k in range(6): place(sfx, L('body/fs565716_Footsteps_Walking_On_Wooden_Floor_Medium_Pace.wav.ogg', 'lowpass=f=2500')[int(.5 * SR):], 50.3 + k * .2, .25, dur=.18, align=False)
lib('room/fs447925_Write_Draw_with_chalk_on_board.ogg', 50.6, .2, dur=1.0, fout=.4)   # chalk scuffed under soles
cue('t02_holo_key', 51.75, .4, dur=.3)                                      # the knock on glass
for k in range(8): cue('t04_wing_swat', wt('have', 57.5) + k * .07, .3, dur=.2, af='highpass=f=600')
cue('t02_phone_buzz', 58.4, .45, dur=.5)
# -- s028 skyline, s029 the banner
lib('nature/fs434024_Bird_Robin_Isolated.ogg', 58.6, .4, dur=1.2, fout=.4)
cue('t02_phone_buzz', 60.0, .6, dur=.6)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]


env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .25 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.25 + sfx * .7 + bed * .3
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c11.py silent.mp4 out.mp4')
    raw = Path(sys.argv[2]).with_suffix('.f32')
    raw.write_bytes(mix.astype(np.float32).tobytes())
    # loudness in numpy (ffmpeg loudnorm/alimiter overshot the true peak after AAC): measure, gain to -14 LUFS, soft-knee ceiling
    def lufs(x):
        raw.write_bytes(x.astype(np.float32).tobytes())
        m = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw), '-af', 'ebur128=framelog=quiet',
                            '-f', 'null', '-'], capture_output=True, text=True).stderr
        return float(m[m.rindex('I:'):].split()[1])
    out = mix.copy()
    for _ in range(3):   # the soft clip lowers loudness a little: iterate the gain
        out = mix * 10 ** ((-14 - lufs(mix)) / 20) if _ == 0 else out * 10 ** ((-14 - lufs(out)) / 20)
        t, c = .55, .8; a_ = np.abs(out); k = a_ > t
        out[k] = np.sign(out[k]) * (t + (c - t) * np.tanh((a_[k] - t) / (c - t)))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink()
    print('ok', sys.argv[2])
