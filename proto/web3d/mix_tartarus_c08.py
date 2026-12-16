"""Sound mix for Tartarus chunk c08: voices from shots/c08.yml, SFX from sfx_library/ (generated t01_/t02_/t04_ + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c08.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 93.97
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

# ---------------------------------------------------------------- voices (shot table audio blocks)
import yaml
shots = yaml.safe_load(open(FILM / 'shots/c08.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)
_sy = open(Path(__file__).parent / 'scenes/data/sync_tartarus_c08.js').read(); SY = json.loads(_sy[_sy.index('{'):_sy.rindex('}') + 1])
def wt(word, after=0):   # the same word clock as the scene's wt()
    for q in SY['words']:
        if ''.join(ch for ch in q['word'] if ch.isalnum() or ch == "'").lower() == word and q['start'] >= after - 1e-6: return q['start']
    return after

# ---------------------------------------------------------------- sound design, no score (user 2026-12-16). Event times from scenes/tartarus_c08_*.js.
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align=False, pan=pan)
lib = lambda p, at, gain=1.0, dur=None, fout=.08, af=None, align=True: place(sfx, L(p, af), at, gain, dur=dur, fout=fout, align=align)
hit = lambda at, g=.6: cue('t01_hit_sweet', at, g, dur=.5, fout=.1)
whip = lambda at, g=.55: cue('t01_whip_pan', at, g)
W1, W2, W3 = 'whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', 'whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', 'whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'
CLICK, PING, CHIME = 'ui/fs634325_Click_mouse_movements.ogg', 'sonar/fs653896_Submarine_sonar_ping.ogg', 'ui/fs879801_Celesta_Chime_Descending.ogg'
DING = 'ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg'
# beds: cell night / workshop room tone (rings haze, low) / hologram hum / space / rain in Elena's flat
room = G('t04_rings_ambience', 'lowpass=f=700')
loop(bed, G('t04_cell_night'), 0, 6.49, 1.0, fin=.05, fout=.1)
loop(bed, L('room/fs776265_SFX-Room_Light_Fluroscent_Hum.ogg'), 6.49, 11.22, .9, fin=.1, fout=.1)
for a, b in ((11.22, 14.36), (15.88, 17.38), (23.93, 31.7), (37.9, 42.54), (44.04, 50.48), (57.72, 68.22), (70.49, 71.99), (82.85, 89.35), (90.85, 92.57)): loop(bed, room, a, b, 1.1, fin=.05, fout=.08)
holo = L('electric/fs222679_AC-buzz_02.ogg', 'highpass=f=200,lowpass=f=2500')
for a, b in ((11.9, 14.36), (14.36, 15.88), (15.88, 17.38), (17.38, 23.93), (28.86, 31.7), (31.7, 37.9), (37.9, 42.54), (42.54, 46.0), (45.92, 57.72), (57.72, 61.8), (70.49, 71.99)): loop(bed, holo, a, b, .35, fin=.08, fout=.08)
loop(bed, G('t01_space_tone'), 61.8, 66.72, .9, fin=.3, fout=.3)
loop(bed, G('t01_space_tone', 'lowpass=f=1200'), 68.22, 70.49, 1.0, fin=.1, fout=.1)
rain = G('t02_rain_window')
for a, b in ((71.99, 79.49), (79.49, 82.85), (89.35, 90.85), (92.57, 93.97)): loop(bed, rain, a, b, 1.2, fin=.1, fout=.1)
# -- A: cell 417, year 99
for k, t_ in enumerate((.06, .3, .54, .78, .98)): cue('t04_table_crack', t_ + .1, .35 + .08 * k, dur=.35); lib('impact/Dull_thud.ogg', t_ + .1, .35, dur=.25)
lib('impact/fs422754_Landing_Stone_2.wav.ogg', 1.3, .7, dur=.5); cue('t02_chalk_scratch', wt('ninetynine', .2), .5, dur=.6)
whip(1.38, .5)
cue('t02_clock_tick', wt('five', 1.5) + .1, .6, dur=.5)
for k in range(16): lib('room/fs272015_Crumpling_Paper.ogg', 1.62 + k * .12, .12, dur=.08, af='highpass=f=1500')
cue('t01_wrist_catch', 3.03, .5, dur=.4); lib(W1, 3.6, .45, dur=.5)
lib('room/fs272015_Crumpling_Paper.ogg', 4.62, .9, dur=.6, fout=.2); lib('mech/fs479295_R19-37-Steam_Hiss.wav.ogg', 4.95, .25, dur=.9, af='lowpass=f=3000')
whip(6.32, .45)
lib(CHIME, wt('exactly', 6.49) + .1, .25, dur=.5, af='atempo=1.4')
lib('heartbeat/fs232481_RWHeart.wav.ogg', wt('else', 8.93), .9, dur=.8, af='lowpass=f=300,volume=2'); lib(W3, wt('else', 8.93) + .05, .4, dur=.4)
# -- B: the workshop plan
cue('t02_holo_on', 11.92, .6, dur=1.0); lib(W1, 14.0, .6, dur=.6)
lib(W2, 14.4, .55, dur=1.4, fout=.2)
loop(sfx, G('t02_chalk_scratch', 'highpass=f=1200'), 15.95, 16.85, .25, fin=.05, fout=.05); cue('t04_finger_flick', 15.88 + 1.15, .7, dur=.4); lib(PING, 15.88 + 1.2, .2, dur=.4)
whip(17.22, .5)
for t_ in (19.38, 20.28, 20.78, 21.68): lib('metal/Rusty_metal_door_clasp_02.ogg', t_, .45, dur=.3); cue('t02_holo_key', t_, .35, dur=.4)
lib(CHIME, 22.8, .3, dur=.8); cue('t02_chalk_scratch', wt('twenty', 17.38), .45, dur=.6)
whip(23.63, .6)
lib('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', 24.2, .4, dur=.6); lib(W3, 24.25, .5, dur=.6)
for k in range(9): lib(CLICK, 25.5 + k * .1, .45, dur=.08)
for k in range(6): lib(CLICK, 26.2 + k * .1, .45, dur=.08)
_slam = 25.43 + min(1.6, wt('station', 25.43) - 25.43 + .05); cue('t04_wall_slam', _slam, .8, dur=.6); hit(_slam, .5)
whip(27.2, .5)
lib('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', 27.62, .45, dur=.8)
whip(28.66, .5)
for k in range(7): cue('t04_heavy_step', 28.86 + (k + 1) * .36, .35, dur=.4)
for t_ in (.55, 1.15, 1.75, 2.3): cue('t02_holo_key', 28.86 + t_, .5, dur=.3); lib(PING, 28.86 + t_ + .18, .25, dur=.35)
cue('t02_chalk_scratch', wt('hangar', 28.86), .4, dur=.5); cue('t02_holo_swish', 31.42, .4, dur=.5)
# -- C: the patrol ring, the singularity, the wave, the porthole
_tf = wt('forty', 31.7) - 31.7
for i in range(40):
    _t = 31.7 + .6 + (_tf - .8) * (1 - (1 - i / 39) ** 1.6)
    cue('t02_holo_key', _t, .28 if i % 3 else .4, dur=.18, af='atempo=1.3')
lib(W3, 37.6, .4, dur=.4)
cue('t04_finger_flick', wt('not', 39.1), .7, dur=.4); cue('t02_magnet_clack', wt('not', 39.1) + .35, .5, dur=.5)
lib(W1, 40.65, .4, dur=.4)
for k in range(3): lib('electric/fs222679_AC-buzz_02.ogg', 41.1 + k * .3, .35, dur=.2)
whip(42.3, .5)
lib('heartbeat/fs382025_Heartbeat_Drone.wav.ogg', 42.54, .6, dur=3.3, fout=.4, align=False)
lib(W2, 45.7, .5, dur=.4)
_cr = wt('werent', 45.92); lib('metal/fs332058_Collision.ogg', _cr, .7, dur=.5); cue('t04_tray_drop', _cr, .35, dur=.4, af='highpass=f=800')
whip(50.2, .55)
_sp = wt('spikes', 50.48) - .1; lib('impact/fs757146_Riser_Hit_sfx_102.ogg', _sp, .9, dur=1.6, fout=.5); cue('t01_fist_shockwave', _sp + .3, .5, dur=1.0)
cue('t02_chalk_scratch', wt('ten', 50.48), .35, dur=.5)
for k in range(6): lib('glass/fs730951_Wine_Glass_Clinking.ogg', _sp + .5 + k * .3, .18, dur=.25)
lib(W1, 57.3, .6, dur=.6)
hit(57.72, .4); cue('t04_band_clamp', 57.72, .5, dur=.4)
lib(W2, 61.5, .4, dur=.5)
lib('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', 65.4, .5, dur=1.0, af='highpass=f=400')
lib(W3, 66.4, .45, dur=.4)
# -- D: the drone, the signal, Elena
lib('ui/fs221085_4000_Hz_beeps.ogg', 67.05, .25, dur=.4); cue('t04_laser_burn', 67.42, .6, dur=.4); lib('electric/fs87976_electric.wav.ogg', 67.42, .4, dur=.25)
loop(sfx, L('mech/fs479295_R19-37-Steam_Hiss.wav.ogg', 'highpass=f=2000'), 66.72, 67.95, .22, fin=.05, fout=.1)
whip(67.97, .5)
lib('sonar/fs448743_Underwater_Signal.ogg', 68.3, .55, dur=1.6, fout=.3); lib(W1, 69.8, .6, dur=.7)
for k in range(9): cue('t02_holo_swish', 70.5 + k * .1, .15, dur=.12)
cue('t04_file_slap', 70.49 + min(1.0, wt('finds', 70.49) - 70.49 + .35), .8, dur=.5)
_pin = 71.99 + min(6.4, wt('publish', 71.99) - 71.99 + .1); lib('impact/fs395357_Hand_1.ogg', _pin, .7, dur=.4); cue('t04_table_crack', _pin + .02, .25, dur=.3)
lib(DING, 79.25, .35, dur=.8)
loop(sfx, G('t04_keyboard_fast'), 79.6, 82.6, .4, fin=.05, fout=.1)
cue('t02_tick_speed_stop', 80.0, .3, dur=2.5)
lib(CLICK, 83.15, .7, dur=.1); lib(CLICK, 83.8, .7, dur=.1); lib(W3, 84.17, .45, dur=.4)
loop(sfx, G('t02_clock_tick', 'atempo=2.0'), 84.35, 89.3, .3, fin=.05, fout=.1)
loop(sfx, G('t02_finger_drum'), 84.6, 89.0, .4, fin=.1, fout=.1)
lib('body/fs542078_huff_and_puff.ogg', 85.0, .25, dur=3.5, fout=.4, af='lowpass=f=900')
cue('t02_body_slam_floor', 88.4, .4, dur=.5)
whip(89.15, .5)
cue('t04_gulp_chew', 89.75, .35, dur=.4); lib(CLICK, 90.3, .5, dur=.1); lib(DING, 90.45, .3, dur=.6)
lib('body/fs573148_tongue_click.ogg', 90.95, .4, dur=.3); lib(CHIME, 92.25, .25, dur=.6, af='atempo=1.3')
lib(W2, 92.35, .4, dur=.3)
cue('t02_chalk_scratch', 93.4, .35, dur=.5, af='highpass=f=2500')
cue('t01_space_tone', 93.66, .5, dur=.3)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]

mute(bed, wt('stuck', 50.48) + .1, wt('stuck', 50.48) + 1.0, .05)   # s020: silence on the frozen ships

env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .45 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.4 + sfx * .55 + bed * .22   # user 2026-12-16 (via c05): quieter SFX and bed
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c07.py silent.mp4 out.mp4')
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
        t, c = .45, .62; a_ = np.abs(out); k = a_ > t
        out[k] = np.sign(out[k]) * (t + (c - t) * np.tanh((a_[k] - t) / (c - t)))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink()
    print('ok', sys.argv[2])
