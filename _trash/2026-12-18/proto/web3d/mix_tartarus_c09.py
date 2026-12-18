"""Sound mix for Tartarus chunk c09: voices from shots/c09.yml, SFX from sfx_library/ (generated t01_/t02_/t04_ + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c09.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 96.62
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
shots = yaml.safe_load(open(FILM / 'shots/c09.yml'))
PA = 'highpass=f=420,lowpass=f=3000,acompressor=threshold=-20dB:ratio=6,volume=1.5'   # the Warden over the hangar PA (s034)
for s in shots:
    for a in s.get('audio') or []:
        pa = s['id'] == 'c09_s034' and a['file'].startswith('warden')
        x = load(FILM / 'lines' / a['file'], PA if pa else None)
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], .9 if pa else 1.0, fin=.01, fout=.03, align=False)
        if pa:
            st = load(LIB / 'gym/fs667576_AM_Radio_Scrubbing_Fast_Indeterminate_with_Interference.ogg', 'highpass=f=900,lowpass=f=5000')
            place(sfx, st[int(3 * SR):], s['t0'] + a['at'] - .06, .08, dur=a['end'] - a['start'] + .12, fin=.02, fout=.05, align=False)

# ---------------------------------------------------------------- sound design, no score (user 2026-12-16). Event times from scenes/tartarus_c09_*.js
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align=False, pan=pan)
lib = lambda p, at, gain=1.0, dur=None, fout=.08, af=None, align=True: place(sfx, L(p, af), at, gain, dur=dur, fout=fout, align=align)
hit = lambda at, g=.6: cue('t01_hit_sweet', at, g, dur=.5, fout=.1)
whip = lambda at, g=.55: cue('t01_whip_pan', at, g)
tick = L('room/fs832259_beeps02.ogg', 'highpass=f=1500')
# beds: the cell block alarm, Level Nine hum, the hangar engine room + alarm, the cockpit, space, the dead control room
KLAX = L('alarm/fs808538_16_bit_Klaxon_Alarm_Synth_Loop.ogg', 'lowpass=f=2400')
for a, b in [(1.43, 49.17), (53.92, 67.15)]: loop(bed, KLAX, a, b, .45, fin=.05, fout=.1)
loop(bed, G('t01_crowd_riot'), 1.9, 13.32, 1.2, fin=.4, fout=.3)
loop(bed, G('t04_cell_night'), 0, 1.5, 1.1, fin=.05, fout=.05)
loop(bed, G('t01_space_tone', 'lowpass=f=500'), 49.17, 53.92, 1.0, fin=.05, fout=.05)
ENG = L('ship/fs883848_Spaceship_Engine_Room_Loop.ogg')
loop(bed, ENG, 67.15, 72.67, 1.1, fin=.05, fout=.05); loop(bed, KLAX, 67.15, 72.67, .35, fin=.05, fout=.05)
for a, b in [(72.67, 78.07), (83.14, 84.94)]: loop(bed, L('ship/fs883848_Spaceship_Engine_Room_Loop.ogg', 'lowpass=f=900'), a, b, .9, fin=.03, fout=.05)
for a, b in [(78.07, 83.14), (84.94, 87.86)]: loop(bed, G('t01_space_tone'), a, b, 1.0, fin=.1, fout=.2)
loop(bed, G('t04_rings_ambience', 'lowpass=f=700'), 87.86, 92.4, .7, fin=.2, fout=.1); loop(bed, KLAX, 87.86, 92.4, .15, fin=.3, fout=.1)
loop(bed, L('alarm/fs859449_Alien_Ship_Alarm_-_Escape_Detected.ogg', 'lowpass=f=2000'), 92.4, 96.62, .45, fin=.1, fout=.3)
# -- s001 night (0-1.5): spoon scratch, chalk, the red flash and the klaxon
cue('t04_spoon_scratch', .5, .5, dur=.5)
raw_('t01_chalk_write', .4, .7, dur=1.0, fout=.2)
lib('alarm/fs808538_16_bit_Klaxon_Alarm_Synth_Loop.ogg', 1.43, .6, dur=.8, align=False)
# -- s002 the doors (1.5-6.17): locks running down the block, the counter rolls to 14,000
for k in range(7): cue('t01_cell_locks', 1.75 + k * .34, .55 - k * .03, dur=.5, pan=-.5 + k * .15)
cue('t01_counter_ding', 5.9, .6, dur=1.0)
for k in range(8): place(sfx, L('body/fs798870_Work_boots_on_wood_floor.ogg', 'lowpass=f=2500')[int(.3 * SR):], 3.75 + k * .45, .35, dur=.3, align=False)
# -- s003 three panels (6.17-8.28): the gate kicked off its rails, the tarp, his steps
cue('t04_kick_hit', 6.78, .8, dur=.6); hit(6.78, .5)
lib('metal/fs399449_cemeterygate16.aif.ogg', 6.82, .5, dur=1.0, fout=.3)
lib('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', 6.3, .35, dur=.6)
# -- s004 the walk (8.28-13.32): one swing past his head
cue('t01_baton_swing', 11.85, .9, dur=.8); lib('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', 11.9, .4, dur=.4)
# -- c01 replays on the c09 clock (c09 = c01 - offset): s005 = c01 s007 (-1.49), s006 = s008 (-1.41), s007/s009 = s009, s010-s012 (+.55)
cue('t01_baton_swing', 15.33 - 1.49, 1.0, dur=1.0)
cue('t01_wrist_catch', 16.31 - 1.49, 1.0, dur=.9); hit(16.31 - 1.49, .45)
whip(16.62 - 1.49, .6)
cue('t01_body_wall', 17.06 - 1.49, 1.0, dur=1.6); hit(17.06 - 1.49, .7)
cue('t01_guard_sprint', 18.98 - 1.49, 1.0, dur=1.5)
cue('t01_palm_hit', 19.35 - 1.41, 1.2, dur=1.4); hit(19.35 - 1.41, .8)
TB = 20.05 + (-5.65 + 6.62) / 9.5 / .25 - 1.41
cue('t01_wall_break_b', TB, 1.2, dur=2.4, fout=.5); cue('t01_wall_break_a', TB, .5, dur=2.0, fout=.5)
cue('t01_bracelet_beep', 19.44, .7, dur=.6)
for k in range(1, 3): place(sfx, tick[int(5 * SR):], 19.44 + k, .18, dur=.05)
for k in range(2): place(sfx, tick[int(5 * SR):], 25.0 + k, .18, dur=.05)
cue('t01_blast_door', 26.2 + .55, 1.1, dur=1.9)
for tt in (26.85, 27.55, 28.25): cue('t01_mech_step', tt + .55, 1.0, dur=1.3)
place(sfx, L('metal/fs611673_heavy_chain_211112-152243.WAV.ogg')[int(2 * SR):], 27.1 + .55, .3, dur=1.6, fout=.4)
place(sfx, L('heartbeat/fs232481_RWHeart.wav.ogg', 'lowpass=f=300,volume=2'), 29.15 + .55, 1.0, dur=.8)
cue('t01_floor_creak', 29.95 + .55, 1.0, dur=1.0)
cue('t01_dash_charge', 31.08 + .55, .9, dur=.9); cue('t01_palm_hit', 31.13 + .55, .9, dur=.4, fout=.05); hit(31.13 + .55, .9)
cue('t01_fist_shockwave', 31.83 + .55, 1.3, dur=.75, fout=.08)
# -- s008 the collar (22.0-24.84): legs kicking in the air, set down
for k in range(6): cue('t04_wing_swat', 22.2 + k * .32, .25, dur=.25, af='lowpass=f=1800')
lib('impact/fs346694_Body_fall_02.wav.ogg', 24.3, .7, dur=.8)
# -- s013 the piston punch (32.58-33.63): through the barrier, the skid on his back
cue('t01_palm_hit', 32.64, 1.3, dur=1.2); hit(32.64, 1.0); cue('t01_fist_shockwave', 32.66, .9, dur=.7)
lib('glass/fs789213_Glass_break_-_Long.ogg', 32.72, .7, dur=1.2, fout=.3)
cue('t01_metal_skid', 32.95, .8, dur=.7, fout=.2)
# -- s014 the throw (33.63-35.03): grab, hurl, through the tally wall
cue('t01_wrist_catch', 33.87, .8, dur=.7)
lib('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', 34.25, .6, dur=.5)
cue('t01_wall_break_a', 34.5, 1.2, dur=2.0, fout=.5); cue('t01_body_wall', 34.5, .9, dur=1.2); hit(34.5, .8)
# -- s015 the crates (35.03-36.08)
cue('t04_tray_drop', 35.04, .7, dur=.8); lib('debris/fs132929_Explosion_and_Rubble_Debris.ogg', 35.05, .45, dur=1.0, fout=.4, af='lowpass=f=3000')
# -- s016 three hits (36.08-39.58): hammer fist into the floor, the jumping elbow, the knee, the landing, the whip pan
cue('t01_stamp_crack', 36.58, 1.2, dur=1.3); hit(36.58, .7)
cue('t04_kick_hit', 37.3, .9, dur=.6); hit(37.3, .9); lib('impact/fs755054_Sound_Design_Elements_Impact_SFX_PS_017.ogg', 37.3, .5, dur=.6)
cue('t04_kick_hit', 38.08, 1.0, dur=.6); hit(38.08, .9); lib('metal/fs726486_Impact_on_metal.ogg', 38.12, .6, dur=.8)
cue('t04_heavy_step', 38.62, .8, dur=.6)
place(sfx, L('body/fs542078_huff_and_puff.ogg'), 38.8, .5, dur=.9, align=False)
whip(39.45, .55)
# -- s018 the gravity panel (39.58-42.42): the fist cracks it, the dial spins to max
hit(39.85, .9); lib('glass/fs554566_Glass_Shatter_4.wav.ogg', 39.87, .4, dur=.6)
cue('t04_hydraulic_hiss', 40.0, .6, dur=1.2); cue('t04_band_clamp', 40.45, .6, dur=.6)
# -- s019 20 G (42.42-45.57): the floor groans, he goes to a knee
loop(sfx, G('t01_space_tone', 'lowpass=f=160,volume=2'), 42.42, 49.17, .9, fin=.1, fout=.3)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 42.6, .6, dur=2.6, fout=.6)
cue('t04_table_crack', 42.9, .6, dur=.7)
lib('impact/fs422754_Landing_Stone_2.wav.ogg', 42.75, .6, dur=.6)
# -- s023 Level Nine flashes (49.17-53.92): the beam, push-ups, the bent plate; a shutter on each flash
for tf in (49.17, 50.75, 52.33): lib('ui/fs249750_Camera_shutter_in_Sony_A55.ogg', tf, .5, dur=.3); lib('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', tf - .05, .25, dur=.3)
lib('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', 49.3, .6, dur=1.4, fout=.3)
for k in range(4): place(sfx, L('body/fs542078_huff_and_puff.ogg'), 50.8 + k * .4, .25, dur=.3, align=False)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 52.4, .35, dur=1.4, fout=.4)
# -- s025 he stands, rolls his neck (53.92-58.16)
lib('body/fs573148_tongue_click.ogg', 55.6, .6, dur=.2, af='asetrate=30000,aresample=48000')
# -- s026 the catch (58.16-59.56), s028 the chest blow (59.56-60.61): the suit splits
cue('t01_wrist_catch', 59.12, 1.1, dur=.9); hit(59.12, .8)
cue('t01_palm_hit', 59.82, 1.3, dur=1.2); hit(59.82, 1.0); cue('t01_fist_shockwave', 59.84, 1.0, dur=.75)
cue('t04_hydraulic_hiss', 59.97, .8, dur=1.0); lib('metal/fs589621_Droid_falls_over_messy_.mp3.ogg', 60.0, .6, dur=1.0, fout=.3)
# -- s029-s031 the pilot (60.61-65.11): fast breath, the trembling fist, the hand opens
for k in range(8): place(sfx, L('body/fs542078_huff_and_puff.ogg', 'asetrate=60000,aresample=48000'), 60.7 + k * .5, .22, dur=.3, align=False)
lib('heartbeat/fs232481_RWHeart.wav.ogg', 62.2, .6, dur=1.4, af='lowpass=f=300,volume=2')
lib('ui/fs879801_Celesta_Chime_Descending.ogg', 64.1, .2, dur=1.0, fout=.4)
# -- s032 into 417 (65.11-67.15): steps, the palm on the broken marks, dust
for k in range(6): place(sfx, L('body/fs798870_Work_boots_on_wood_floor.ogg', 'lowpass=f=2500')[int(.3 * SR):], 65.5 + k * (.3 if k < 3 else .22) + (.6 if k >= 3 else 0), .3, dur=.3, align=False)
cue('t04_pebble_tick', 66.95, .4, dur=.6)
# -- s034 the sprint (67.15-70.15): pounding feet, two guards spun, the jump; bracelet 00:03, 00:02
for k in range(9): place(sfx, L('body/fs798870_Work_boots_on_wood_floor.ogg', 'lowpass=f=3000')[int(.3 * SR):], 67.15 + k * .21, .45, dur=.25, align=False)
hit(68.16, .55); hit(68.2, .45); lib('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', 68.15, .5, dur=.5)
lib('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', 69.15, .5, dur=.6)
cue('t01_bracelet_beep', 67.2, .45, dur=.4); cue('t01_bracelet_beep', 68.65, .5, dur=.4)
# -- s035 the catch (70.15-72.67): hand clasp, the final beep 00:00
cue('t01_wrist_catch', 70.15, 1.0, dur=.8); cue('t01_bracelet_beep', 70.2, .8, dur=.8)
# -- s036 the bracelet macro (72.67-76.43): ticks, a soft chime on the second line
for k in range(3): place(sfx, tick[int(5 * SR):], 72.9 + k, .2, dur=.05)
lib('ui/fs879801_Celesta_Chime_Descending.ogg', 74.48, .3, dur=1.4, fout=.5)
# -- s038 the cube (76.43-78.07): lock-on beeps, the click, a rising sub
cue('t01_target_lock', 76.5, .5, dur=.8); cue('t02_holo_key', 77.32, .8, dur=.4)
raw_('t01_dash_charge', 77.35, .6, dur=.75, fout=.3)
# -- s039 the gravity ring (78.07-80.11), s040 the patrol pilot (80.11-83.14)
lib('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', 78.2, .5, dur=1.0, af='asetrate=24000,aresample=48000', fout=.4)
lib('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', 80.6, .6, dur=1.3, fout=.3, af='asetrate=36000,aresample=48000')
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 81.8, .4, dur=1.2, fout=.3)
# -- s041 the throttle (83.14-84.94): slam, engines roar
cue('t04_band_clamp', 83.62, .9, dur=.5); hit(83.62, .5)
lib('engine/fs438073_G14-04-Clattering_Engine.wav.ogg', 83.65, .8, dur=1.3, fout=.2, af='lowpass=f=1500')
# -- s042 warp (84.94-87.86): the streak and the flash, the patrol ships crumple
lib('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', 85.6, 1.0, dur=.8, fout=.3)
lib('impact/fs822419_Riser_Hit_sfx_119.ogg', 85.75, .6, dur=1.0, fout=.5, align=False)
lib('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', 86.2, .4, dur=1.4, fout=.4)
# -- s043 the empty corridor (87.86-92.4): a chunk bounces somewhere, echo
for tt, gg in [(88.6, .5), (89.05, .3), (89.3, .18), (90.9, .25)]: cue('t04_pebble_tick', tt, gg, dur=.5, af='aecho=0.8:0.7:120:0.4')
# -- s044 the control room (92.4-96.62): ragged breath, the console grab
for k in range(6): place(sfx, L('body/fs542078_huff_and_puff.ogg', 'asetrate=56000,aresample=48000'), 92.6 + k * .6, .3, dur=.4, align=False)
lib('metal/Metal_cabinet_door_jarring.ogg', 94.3, .3, dur=.5)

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
        sys.exit('python3 mix_tartarus_c09.py silent.mp4 out.mp4')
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
