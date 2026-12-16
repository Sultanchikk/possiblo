"""Sound mix for Tartarus chunk c07: voices from shots/c07.yml, SFX from sfx_library/ (generated t01_/t02_/t04_ + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c07.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 104.26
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
shots = yaml.safe_load(open(FILM / 'shots/c07.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)
_sy = open(Path(__file__).parent / 'scenes/data/sync_tartarus_c07.js').read(); SY = json.loads(_sy[_sy.index('{'):_sy.rindex('}') + 1])
def wt(word, after=0):   # the same word clock as the scene's wt()
    for q in SY['words']:
        if ''.join(ch for ch in q['word'] if ch.isalnum() or ch == "'").lower() == word and q['start'] >= after - 1e-6: return q['start']
    return after

# ---------------------------------------------------------------- sound design, no score (user 2026-12-16). Event times from scenes/tartarus_c07_*.js.
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align=False, pan=pan)
lib = lambda p, at, gain=1.0, dur=None, fout=.08, af=None, align=True: place(sfx, L(p, af), at, gain, dur=dur, fout=fout, align=align)
hit = lambda at, g=.6: cue('t01_hit_sweet', at, g, dur=.5, fout=.1)
whip = lambda at, g=.6: cue('t01_whip_pan', at, g)
W1, W2, W3 = 'whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', 'whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', 'whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'
# beds: tally cell / rings / mess / rings / control room hum / shaft wind / elevator landing / Level Nine roar / workshop room tone
beds = [('t04_cell_night', 0, .8, 1.0), ('t04_rings_ambience', .8, 2.85, 1.2), ('t04_mess_ambience', 2.85, 6.47, 1.1), ('t04_rings_ambience', 6.47, 14.49, 1.1), ('t04_rings_ambience', 23.0, 24.0, 0)]
for n, a, b, gn in beds:
    if gn: loop(bed, G(n), a, b, gn, fin=.08, fout=.15)
hum = L('electric/fs677736_Transformer_buzz.ogg'); loop(bed, hum, 14.49, 19.77, .6, fin=.05, fout=.05); loop(bed, hum, 27.09, 28.61, .6, fin=.05, fout=.05)
roar = L('wind/' + sorted((LIB / 'wind').iterdir())[0].name) if (LIB / 'wind').exists() else hum
loop(bed, roar, 19.77, 21.27, 1.0, fin=.05, fout=.05)
loop(bed, G('t04_rings_ambience', 'lowpass=f=900'), 28.61, 47.81, 1.0, fin=.08, fout=.15)
l9 = G('t04_rings_ambience', 'lowpass=f=600,volume=1.6'); loop(bed, l9, 21.27, 27.09, 1.2, fin=.05, fout=.1); loop(bed, l9, 47.81, 61.34, 1.2, fin=.05, fout=.1); loop(bed, l9, 63.99, 94.98, 1.2, fin=.05, fout=.1)
loop(bed, G('t04_cell_night'), 61.34, 64.19, 1.0, fin=.05, fout=.05)
loop(bed, L('room/fs637805_room_tone_quiet_cellar_with_distant_noises.flac.ogg'), 96.03, 104.26, 1.3, fin=.3, fout=.6)
alarm = L('alarm/fs859449_Alien_Ship_Alarm_-_Escape_Detected.ogg'); loop(sfx, alarm, 64.19, 84.6, .18, fin=.1, fout=.6)
# -- A: the carry, the mess hall, the feed, the guards
cue('t02_chalk_scratch', .15, .8, dur=.7); cue('t01_chalk_write', .4, .4, dur=.7)
whip(.8, .7)
for k in range(7): cue('t04_heavy_step', .62 + (k + 1) * .38, .9, dur=.6)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 1.0, .25, dur=1.6, fout=.4)
cue('t04_memory_shimmer', 1.75, .35, dur=1.0)
lib(W2, 2.6, .5, dur=.5)
for k in range(6): cue('t04_heavy_step', 2.75 + (k + 1) * .34, .45, dur=.5)
cue('t04_tray_drop', wt('leave', 3.6) - .08, .9, dur=1.0); lib('impact/Dull_thud.ogg', wt('leave', 3.6) + .24, .5, dur=.5)
raw_('t04_memory_shimmer', 3.1, .25, dur=.6, fout=.2)
whip(4.25, .55)
cue('t04_body_slide', wt('come', 4.6), .6, dur=.8); raw_('t02_alien_clicks', wt('come', 4.6) + .1, .5, dur=1.0)
lib(W1, wt('protection', 5.4), .5, dur=.5); cue('t04_tray_spin', 5.65, .5, dur=.6)
lib('mech/fs160718_Servo_2_Panera.wav.ogg', 6.1, .7, dur=.5)
lib('mech/fs160718_Servo_2_Panera.wav.ogg', 7.25, .5, dur=.3); lib('mech/fs160718_Servo_2_Panera.wav.ogg', 7.6, .5, dur=.3)
lib('ui/fs634325_Click_mouse_movements.ogg', 6.5, .3, dur=2.0)
cue('t04_wall_slam', 7.55, .7, dur=1.0); cue('t02_stamp_slam', wt('notice', 7.9) + .18, 1.0, dur=.8)
lib('ui/fs574865_VHS_tape_clicks_rewind_play_mechanical_05.flac.ogg', 8.45, .4, dur=.4)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 10.0, .6, dur=1.0, fout=.3)
cue('t01_baton_swing', wt('wrong', 9.1) - .1, .3, dur=.5)
whip(11.1, .6)
lib('heartbeat/fs232481_RWHeart.wav.ogg', wt('remembers', 12.6) + .3, .8, dur=.8, af='lowpass=f=300,volume=2')
whip(14.1, .4)
# -- B: the Warden
for t_ in (16.0, 16.2): cue('t01_mech_step', t_, .35, dur=.6)
cue('t04_table_crack', wt('nine', 16.2) - .05, 1.1, dur=1.2); hit(wt('nine', 16.2) - .05, .6); cue('t04_hydraulic_hiss', wt('nine', 16.2) + .2, .6, dur=1.2)
cue('t02_stamp_slam', 17.43, 1.3, dur=1.0); hit(17.43, .7)
lib('mech/fs479295_R19-37-Steam_Hiss.wav.ogg', wt('made', 18.9) - .05, .7, dur=.8); lib(W3, wt('made', 18.9) + .05, .6, dur=.5)
whip(19.5, .7)
lib(W1, 19.8, .7, dur=1.3, fout=.2); lib(W2, 20.3, .5, dur=.6)
lib('electric/fs87976_electric.wav.ogg', 21.08, 1.0, dur=.4); cue('t01_fist_shockwave', 21.1, .5, dur=.6)
for k, t_ in enumerate((27.18, 27.55, 27.92, 28.28)): lib('glass/fs554566_Glass_Shatter_4.wav.ogg', t_, .7, dur=.6); hit(t_, .5)
lib('glass/fs789213_Glass_break_-_Long.ogg', 28.33, .7, dur=.8)
# -- C: the shaft and Level Nine intro
cue('t01_floor_creak', 21.3, .4, dur=1.0)
cue('t01_wall_break_a', wt('twenty', 21.3), .8, dur=.8); lib(W3, wt('twenty', 21.3) - .25, .5, dur=.3)
lib('mech/fs479295_R19-37-Steam_Hiss.wav.ogg', 23.5, .5, dur=.6)
lib('room/fs232418_blackboard3.wav.ogg', 24.4, .5, dur=.5)
cue('t02_chalk_scratch', wt('weeks', 26.3) - .2, .6, dur=.6)
lib(W2, wt('trying', 28.9) - .5, .4, dur=.5); cue('t01_wrist_catch', wt('trying', 28.9) - .02, 1.0, dur=.8); hit(wt('trying', 28.9), .4)
cue('t04_tray_drop', wt('rid', 29.5) + .35, .8, dur=.9, af='lowpass=f=1500'); lib('impact/fs422754_Landing_Stone_2.wav.ogg', wt('rid', 29.5) + .35, .6, dur=.6)
for k in range(5): cue('t04_heavy_step', 29.95 + k * .42, .5, dur=.5)
whip(31.4, .6)
cue('t04_tray_drop', wt('doing', 32.4) + .12, 1.0, dur=1.0); lib('metal/fs492473_Metal_Chain.wav.ogg', wt('doing', 32.4) + .12, .4, dur=.6)
cue('t02_coins_counter', 33.9, .35, dur=1.6)
for t_ in (33.9, 34.4, 34.9, 35.3): lib('ui/fs634325_Click_mouse_movements.ogg', t_, .3, dur=.15)
for t_ in (36.4, 37.6): lib(W3, t_, .25, dur=.3)
lib(W1, 40.2, .6, dur=.5)
lib('room/fs272015_Crumpling_Paper.ogg', wt('terrible', 41.3), .7, dur=.8, fout=.2)
lib('room/fs272015_Crumpling_Paper.ogg', wt('ideas', 43.6) - .1, .2, dur=.3)
for k in range(7): lib('ui/fs634325_Click_mouse_movements.ogg', 43.0 + k * .45, .5, dur=.15)
cue('t02_elevator_marble', 45.8, .6, dur=1.2)
cue('t01_wrist_catch', wt('in', 46.5), .7, dur=.7); lib(W2, wt('in', 46.5) + .22, .6, dur=.5); cue('t02_body_slam_floor', wt('in', 46.5) + .6, .7, dur=.7)
cue('t01_blast_door', 47.58, 1.0, dur=1.0); hit(47.58, .6)
# -- D: Level Nine
cue('t01_blast_door', 47.85, .6, dur=1.6, af='atempo=0.8')
for k in range(6): cue('t04_heavy_step', 48.0 + k * .45, .7, dur=.6)
cue('t02_chart_rise', 51.25, .25, dur=.6)
whip(51.85, .6)
lib('impact/fs757146_Riser_Hit_sfx_102.ogg', wt('surges', 52.6), 1.0, dur=1.0); cue('t02_body_slam_floor', wt('surges', 52.6) + .05, .5, dur=.6)
cue('t01_wrist_catch', wt('without', 53.0) - .05, .8, dur=.6); lib(W3, wt('without', 53.0), .4, dur=.4)
lib('explosion/Explosion_10.ogg', wt('machines', 54.0) + .05, 1.0, dur=1.6, fout=.4); lib(W1, wt('explode', 54.9) - .2, .6, dur=.4)
cue('t04_kick_hit', wt('explode', 54.9), 1.2, dur=.8); hit(wt('explode', 54.9), .8); cue('t04_wall_slam', wt('explode', 54.9) + .14, .8, dur=1.0)
lib('mech/fs479295_R19-37-Steam_Hiss.wav.ogg', wt('burning', 57.3), .9, dur=1.4, fout=.4); lib('glass/fs730951_Wine_Glass_Clinking.ogg', wt('freezing', 56.6), .3, dur=.5)
lib(W2, 59.4, .6, dur=.4); lib('metal/fs611673_heavy_chain_211112-152243.WAV.ogg', 59.4, .6, dur=.7); cue('t02_body_slam_floor', 60.05, .8, dur=.7)
whip(60.25, .4); cue('t01_palm_hit', 60.6, .7, dur=.5); lib(W3, 60.3, .5, dur=.4); cue('t01_wall_break_b', 60.75, 1.0, dur=1.0); hit(60.75, .5)
whip(61.1, .5)
loop(sfx, G('t02_chalk_scratch'), 61.4, wt('kill', 63.5), .45, fin=.05, fout=.02)
cue('t01_wall_break_a', wt('kill', 63.5), .6, dur=.6)
lib('alarm/fs808538_16_bit_Klaxon_Alarm_Synth_Loop.ogg', 64.19, .35, dur=3.8, fout=.3)
for i, t0 in enumerate((65.0, 65.9, 66.8)): lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', t0, .5, dur=.45); cue('t04_wall_slam', t0 + .45, .8, dur=.9)
cue('t01_guard_sprint', 64.4, .4, dur=3.4)
whip(67.72, .5)
lib(W2, 68.0, .7, dur=.6); lib('impact/fs822419_Riser_Hit_sfx_119.ogg', 68.59, 1.2, dur=1.0); cue('t04_wall_slam', 68.59, 1.0, dur=1.0); hit(68.59, 1.0)
cue('t01_palm_hit', 69.55, .8, dur=.5); lib('ui/fs221085_4000_Hz_beeps.ogg', 69.7, .25, dur=1.2)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 71.9, .35, dur=2.4, fout=.5)
whip(73.4, .5)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 74.44, .6, dur=1.0)
whip(77.75, .5)
for k in range(2): lib('metal/fs406489_hit_-_metallic_-_basketball_hoop_pipe_02.wav.ogg', wt('twice', 80.4) + k * .22, .6, dur=.3)
cue('t01_slowmo_flight', 83.1, .5, dur=1.0); cue('t01_wrist_catch', 83.85, .6, dur=.5)
lib('hydraulic/fs468094_Hydraulic_press.wav.ogg', wt('ship', 85.6) - .3, .7, dur=1.2); cue('t01_fist_shockwave', wt('ship', 85.6), .6, dur=1.2)
whip(88.25, .5)
cue('t04_wall_slam', 88.95, .9, dur=1.0)
for k in range(6): cue('t04_heavy_step', 88.6 + k * .3, .4, dur=.4)
cue('t01_blast_door', 93.25, 1.1, dur=1.0); hit(93.25, .7)
for t_ in (93.7, 93.95): lib('metal/fs726486_Impact_on_metal.ogg', t_, .9, dur=.5); hit(t_, .5)
cue('t01_space_tone', 94.7, .5, dur=1.0)
# -- E: the junk corner
for k, t_ in enumerate((96.2, 96.55, 97.35)): lib('ui/fs879801_Celesta_Chime_Descending.ogg', t_, .15, dur=.4, af='atempo=1.5')
cue('t02_holo_on', 97.9, .5, dur=1.0); cue('t02_holo_swish', wt('out', 99.6) - .3, .3, dur=.8)
lib('room/fs832259_beeps02.ogg', 103.7, .4, dur=.6)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]

mute(bed, 94.98, 96.03, .05)   # s038: the white beat, everything cuts out
mute(sfx, 94.98, 96.03, .05)

env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .25 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.25 + sfx * .7 + bed * .3   # user 2026-12-16: lines louder, background quieter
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
        t, c = .5, .7; a_ = np.abs(out); k = a_ > t
        out[k] = np.sign(out[k]) * (t + (c - t) * np.tanh((a_[k] - t) / (c - t)))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink()
    print('ok', sys.argv[2])
