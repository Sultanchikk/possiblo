"""Sound mix for Tartarus chunk c05: voices from shots/c05.yml, SFX from sfx_library/ (generated t01/t02/t04 + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c05.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 167.58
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

# ---------------------------------------------------------------- voices (shot table audio blocks; everyone live, no comm filter in this chunk)
import yaml
shots, t = yaml.safe_load(open(FILM / 'shots/c05.yml')), 0.0
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, t + a['at'], 1.0, fin=.01, fout=.03, align=False)
    t += s['dur']

CRATE_HIT = 3.06   # s001: the crate hits the ledge (set from the scene: tSnap + fall time)
# ---------------------------------------------------------------- sound design, no score (user 2026-12-16). Event times from scenes/tartarus_c05_*.js.
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align=False, pan=pan)
lib = lambda p, at, gain=1.0, dur=None, fout=.08, af=None, align=True, skip=0.0: place(sfx, L(p, af)[int(skip * SR):], at, gain, dur=dur, fout=fout, align=align)
hit = lambda at, g=.6: cue('t01_hit_sweet', at, g, dur=.5, fout=.1)   # tight punch layer on every contact
whip = lambda at, g=.6: cue('t01_whip_pan', at, g)
woosh = lambda at, g=.5, k=0: lib(['whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', 'whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', 'whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'][k % 3], at, g, dur=.5)
thud = lambda at, g=.8: cue('t04_face_plant', at, g, dur=.45, fout=.05)
slam = lambda at, g=1.0: cue('t02_body_slam_floor', at, g, dur=1.0)
bass = lambda at, g=.8: lib('impact/fs706089_SYNDRM-PSY-BASS-D_-20230918_145819.wav.ogg', at, g, dur=1.0, fout=.3)
chalk = lambda at, g=.35: cue('t01_chalk_write', at, g, dur=.6)
scratch = lambda t0, t1, g=.45, dt=.16: [cue('t04_spoon_scratch', t, g, dur=.25) for t in np.arange(t0, t1, dt)]
lever = lambda at, g=.9: lib('metal/fs726486_Impact_on_metal.ogg', at, g, dur=.8)
def steps(ts, g=.5, heavy=False):
    for t in ts: cue('t04_heavy_step', t, g, dur=.5) if heavy else lib('house/fs696595_footsteps_on_concrete_with_glass.ogg', t, g * .6, dur=.25)
# ---- beds (room tone per place)
RINGS, CHAMB, CELL, PODS, JUNK, MESS = G('t04_rings_ambience'), L('room/fs637805_room_tone_quiet_cellar_with_distant_noises.flac.ogg'), G('t04_cell_night'), L('room/fs383485_Fluorescent_lamps_in_hospital_02.wav.ogg'), L('electric/fs222679_AC-buzz_02.ogg'), G('t04_mess_ambience')
HUM = G('t02_flashlight_hum')
for buf, a, b, gn in [(RINGS, 0, 5.9, 1.2), (CHAMB, 5.9, 7.28, 1.4), (RINGS, 7.28, 18.68, .9), (CHAMB, 18.68, 44.1, 1.6), (CELL, 44.1, 46.4, 1.1), (CHAMB, 46.4, 48.77, 1.6), (PODS, 48.77, 58.95, .6),
                       (CHAMB, 58.95, 62.14, 1.6), (CELL, 62.14, 62.62, 1.1), (CHAMB, 62.62, 66.06, 1.6), (CELL, 66.06, 67.56, 1.1), (CHAMB, 67.56, 76.56, 1.6), (RINGS, 76.56, 82.57, 1.1),
                       (L('gym/fs553211_Drone_Dark_Ambient_Horror.ogg'), 82.57, 84.79, .5), (RINGS, 84.79, 87.43, 1.1), (JUNK, 87.43, 93.97, .35), (JUNK, 97.11, 108.66, .35), (MESS, 108.66, 110.16, 1.0),
                       (L('wind/fs518090_Strong_Wind_03.wav.ogg'), 110.16, 117.39, .5), (MESS, 117.39, 131.32, 1.0), (JUNK, 131.32, 135.25, .35), (CHAMB, 135.25, 140.66, 1.6), (CELL, 140.66, 141.12, 1.1),
                       (CHAMB, 141.12, 142.16, 1.6), (CELL, 142.16, 143.66, 1.1), (CHAMB, 143.66, 167.58, 1.6)]:
    loop(bed, buf, a, b, gn, fin=.06, fout=.1)
loop(bed, HUM, 18.68, 44.1, .5, fin=.1, fout=.1)   # the flashlight
loop(bed, G('t04_chain_haul'), 0, 1.96, .5, fin=.1, fout=.05)
loop(bed, L('gym/fs553211_Drone_Dark_Ambient_Horror.ogg', 'lowpass=f=200,volume=3'), 145.18, 155.33, .6, fin=.3, fout=.05)   # 10G pressure
loop(bed, L('room/fs148897_Heart_Monitor_Beep.ogg'), 48.77, 55.8, .35)
# ---- A: the rings and the elevator
lib('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', 1.96, .9, dur=.6); hit(1.96, .4); woosh(2.05, .5, 1)
cue('t01_wall_break_b', CRATE_HIT, 1.1, dur=1.6, fout=.4); cue('t01_ember_sparks', CRATE_HIT + .05, .6, dur=1.2); whip(3.75, .6)
chalk(4.3); cue('t01_body_wall', 4.52, 1.1, dur=1.0); hit(4.52, .8); lib('metal/fs406489_hit_-_metallic_-_basketball_hoop_pipe_02.wav.ogg', 4.52, .6, dur=.8)
chalk(5.12); woosh(5.15, .7, 2); lib('metal/fs492473_Metal_Chain.wav.ogg', 5.2, .7, dur=.5); hit(5.36, .7); slam(5.7, .8)
chalk(5.95); cue('t04_hydraulic_hiss', 5.92, .8, dur=1.0); bass(6.3, .7); thud(6.36, .8)
cue('t01_blast_door', 7.15, 1.0, dur=1.0)
lever(7.6, 1.0); lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 7.7, .5, dur=2.0, fout=.6)
for k, t in enumerate((10.0, 10.84)): lib('room/fs832259_beeps02.ogg', t, .3, dur=.3)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 10.9, .9, dur=2.6, fout=.8, skip=1.0); bass(10.84, .6); thud(11.4, .7)
lib('metal/fs399449_cemeterygate16.aif.ogg', 12.35, .7, dur=1.0); loop(sfx, L('electric/fs677736_Transformer_buzz.ogg'), 12.4, 16.95, .25)
hit(12.95, .45); slam(13.38, 1.0); lib('creature/fs500555_vocal_groaning_male.wav.ogg', 13.6, .35, dur=1.0, fout=.4)
lib('room/fs272015_Crumpling_Paper.ogg', 16.0, .4, dur=.5)
cue('t01_wrist_catch', 17.62, .9, dur=.6); steps([17.95, 18.25, 18.55], .6)
# ---- B: the chamber
lib('gym/fs241351_Brush_01.wav.ogg', 19.0, .8, dur=.9, fout=.2)
lib('metal/Door_handle_creaking.ogg', 24.55, .5, dur=.8)
lever(30.05, 1.0); bass(30.07, 1.0); slam(30.17, 1.0); hit(30.17, .5)
lib('metal/fs351366_KnifeScrape01.mp3.ogg', 34.0, .25, dur=.8, af='lowpass=f=2500'); thud(35.23, .4)
lib('rock/fs545562_kettlebell_concrete_drag_metal_rock_stone_earth.wav.ogg', 36.05, .7, dur=1.1, fout=.2); thud(37.6, .5); lib('room/fs272015_Crumpling_Paper.ogg', 38.15, .45, dur=.6)
for t0 in (39.27, 40.02, 40.77): woosh(t0, .3, 0); thud(t0 + .615, .6)
lib('crowd/fs844843_Rhythmic_Workout_Breathing_Male_Push_Up_Effort_192_kHz_Jeckl.ogg', 39.3, .35, dur=4.6, fout=.5)
chalk(42.0); thud(43.47, .6)
# ---- C: the montage
scratch(44.15, 46.35)
for t in np.arange(44.5, 46.4, .37): lib('room/fs272015_Crumpling_Paper.ogg', t, .2, dur=.15)
thud(47.67, .8); hit(47.67, .3)
for t in np.arange(50.45, 52.9, .21): lib('electric/fs87976_electric.wav.ogg', t, .2, dur=.12)
lib('ui/fs879801_Celesta_Chime_Descending.ogg', 54.2, .5, dur=1.2, fout=.4); lib('room/fs832259_beeps02.ogg', 55.1, .4, dur=.4)
cue('t04_hydraulic_hiss', 55.85, .8, dur=1.0); thud(56.9, .5); steps([57.95 + .27 * k for k in range(4)], .7); cue('t04_memory_shimmer', 57.9, .5, dur=1.0)
steps([59.25, 59.55], .7); lever(60.12, 1.0); bass(60.14, .8)
for t in (60.66, 61.03, 61.4, 61.77): whip(t, .3); lib('room/fs832259_beeps02.ogg', t + .02, .25, dur=.2)
thud(61.5, .6); scratch(62.14, 62.6, .4, .1); steps([62.62 + .25 * k for k in range(4)], .9, heavy=True)
steps([63.67 + .2 * k for k in range(15)], .6); cue('t04_bread_bonk', 65.02, .9, dur=.6)
scratch(66.06, 67.5, .45, .08)
lever(67.6, 1.0); bass(67.62, 1.0); slam(67.82, 1.1); hit(67.82, .7); lib('rock/fs677717_Breaking_icicles_3.ogg', 67.84, .8, dur=1.0)
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 73.3, .7, dur=1.4, fout=.4, skip=2.0); lib('crowd/fs844843_Rhythmic_Workout_Breathing_Male_Push_Up_Effort_192_kHz_Jeckl.ogg', 73.2, .35, dur=3.3, fout=.4)
# ---- D: the prisoners, Nox, Lyra
lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 77.05, .8, dur=1.0, fout=.2, skip=.5); cue('t01_ember_sparks', 77.1, .5, dur=.9); woosh(78.35, .5, 1)
lib('metal/fs726486_Impact_on_metal.ogg', 78.98, .6, dur=.5); cue('t04_stomp_feet', 80.05, .9, dur=.5); hit(80.05, .5); lib('metal/fs332058_Collision.ogg', 80.06, .5, dur=.5)
for k in range(8): lib('impact/fs395357_Hand_1.ogg', 80.98 + k * .225, .3, dur=.2)
steps([82.57 + .36 * (k + 1) for k in range(6)], .35)
cue('t04_memory_shimmer', 85.25, .45, dur=1.2)
cue('t04_laser_burn', 87.4, .7, dur=.35)
for t in (87.6, 87.85, 88.1, 88.35): lib('impact/Dull_thud.ogg', t, .35, dur=.2)
lib('room/fs832259_beeps02.ogg', 87.0, .3, dur=.3)
for t in (91.62, 91.87): lib('metal/fs406489_hit_-_metallic_-_basketball_hoop_pipe_02.wav.ogg', t, .3, dur=.25)
cue('t02_magnet_clack', 92.72, .7, dur=.4); cue('t02_holo_on', 93.05, .4, dur=.6)
cue('t02_holo_swish', 94.0, .5, dur=1.2); lib('fire/fs483323_R30-09-Fires_Burns_Wood_and_Metal_Crackling.wav.ogg', 95.2, .6, dur=1.9, fout=.6)
lib('boxing/fs210160_20131202_Springseil_H2nXY.wav.ogg', 97.3, .5, dur=.3); cue('t01_pod_launch', 97.75, .7, dur=.6); cue('t01_wall_break_a', 97.9, .6, dur=1.0)
lib('mech/fs479424_Blender_Mixer.ogg', 99.05, .45, dur=2.7, fout=.3); cue('t01_guard_sprint', 99.05, .5, dur=2.6); lib('crowd/fs480802_R15-70-Males_Shouting.wav.ogg', 99.4, .25, dur=1.0, fout=.4)
for t in np.arange(101.8, 108.5, .9): lib('metal/fs406489_hit_-_metallic_-_basketball_hoop_pipe_02.wav.ogg', t, .1, dur=.2)
for t in np.arange(106.9, 108.6, .55): lib('impact/fs395357_Hand_1.ogg', t + .27, .2, dur=.2)
lib('glass/fs501236_Drop_Small_Object_Onto_Tile.wav.ogg', 108.8, .3, dur=.3); woosh(108.8, .3, 2); lib('impact/fs395357_Hand_1.ogg', 109.25, .5, dur=.3); cue('t04_gulp_chew', 109.6, .5, dur=.5)
for t in (110.6, 112.4, 113.9, 116.2): lib('thunder/fs840628_Closeup_Thunder_Strike_01.ogg', t, .45, dur=1.4, fout=.5)
for t in (110.5, 112.9, 115.2, 116.0): lib('whoosh/fs623151_airplane_flyby_09.wav.ogg', t, .35, dur=1.5, fout=.5)
for t in (117.5, 118.1, 118.7): cue('t01_target_lock', t, .45, dur=.6); woosh(t + .45, .3, 1)
woosh(120.32, .5, 0)
lib('metal/fs608742_METLTonl_SABA_W48-Old_Telephone_Bell_Impact_Clink_ladako.wav.ogg', 121.46, .8, dur=.6); hit(121.46, .3); woosh(121.78, .4, 2)
steps([123.36 + .42 * (k + 1) for k in range(7)], .25)
steps([126.32 + .23 * (k + 1) for k in range(8)], .45)
woosh(130.25, .45, 1); cue('t01_wrist_catch', 130.6, .8, dur=.5); lib('impact/fs757146_Riser_Hit_sfx_102.ogg', 130.6, .4, dur=.8, fout=.3)
# ---- E: training, year 20, the throw, the team
for t in np.arange(131.32, 133.0, .55): woosh(t + .25, .3, int(t * 10))
lib('mech/fs479424_Blender_Mixer.ogg', 133.0, .35, dur=1.8, fout=.1); woosh(133.45, .6, 0); lib('engine/fs438073_G14-04-Clattering_Engine.wav.ogg', 133.5, .4, dur=1.4, fout=.3)
woosh(134.0, .4, 1); lib('boxing/fs755836_PRO_Boxing_Pads.ogg', 134.8, .6, dur=.3); lib('ui/fs626663_VHS_Rewind_Tape_Stop_Power_Off.wav.ogg', 134.82, .4, dur=.5)
steps([135.25 + .16 * k for k in range(6)], .7, heavy=True); cue('t04_kick_hit', 136.17, 1.0, dur=.5); hit(136.17, .6); slam(136.55, .9)
for t in (138.78, 139.5): cue('t02_price_flip', t, .5, dur=.4)
scratch(140.66, 141.0, .4, .08); whip(141.0, .5); woosh(141.25, .5, 1); cue('t01_palm_hit', 141.45, 1.1, dur=.6); hit(141.45, .8); lib('metal/fs589621_Droid_falls_over_messy_.mp3.ogg', 141.55, .6, dur=.8, fout=.3)
woosh(141.62, .4, 2); lib('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', 141.98, .7, dur=.4); lib('electric/fs87976_electric.wav.ogg', 141.98, .5, dur=.4)
lib('boxing/fs210160_20131202_Springseil_H2nXY.wav.ogg', 142.05, .5, dur=.2); scratch(142.16, 143.6, .4, .1)
for s0 in (143.66, 144.16, 144.66): lib('ui/fs221085_4000_Hz_beeps.ogg', s0 - .1, .15, dur=.12); woosh(s0, .5, int(s0)); cue('t04_kick_hit', s0 + .45, .9, dur=.5); lib('metal/fs726486_Impact_on_metal.ogg', s0 + .5, .5, dur=.4)
for t in np.arange(145.2, 146.6, .286): lib('ui/fs221085_4000_Hz_beeps.ogg', t, .15, dur=.12)
cue('t04_heavy_step', 147.25, 1.0, dur=.8); lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 147.3, .5, dur=.9, fout=.3, skip=3.0)
lib('room/fs272015_Crumpling_Paper.ogg', 149.3, .6, dur=.8)
steps([151.35 + .32 * (k + 1) for k in range(3)], 1.0, heavy=True)
for t in (152.92, 153.34, 153.8): woosh(t - .1, .5, int(t * 7)); lib('boxing/fs348241_PUNCH-BOXING-04.wav.ogg', t, .9 if t < 153.7 else 1.2, dur=.4); hit(t, .6 if t < 153.7 else .9)
cue('t01_slowmo_flight', 154.5, .7, dur=.8, fout=.2)
TIMP = 154.49 + 1.05 / 1.45
cue('t01_fist_shockwave', TIMP, 1.1, dur=.5); slam(TIMP, 1.2); bass(TIMP, 1.0); lib('rock/fs677718_Breaking_icicles_4.ogg', TIMP + .02, .8, dur=.4)
lib('body/fs542078_huff_and_puff.ogg', 156.0, .35, dur=1.2, fout=.4)
cue('t04_memory_shimmer', 160.6, .6, dur=1.0); whip(161.45, .5)
lib('impact/fs753425_Hits_Fight_-_Hand_fight_slapping.ogg', 162.95, .7, dur=.3); cue('t04_rail_laughter', 163.0, .35, dur=2.2, fout=.5)
lib('ui/fs249750_Camera_shutter_in_Sony_A55.ogg', 165.0, .7, dur=.4)
lib('metal/fs689251_Coffee_Can_Horror_1.ogg', 165.62, .5, dur=.3); lib('ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg', 166.55, .8, dur=1.0)
lib('metal/fs726486_Impact_on_metal.ogg', 167.07, 1.0, dur=.5); thud(167.07, .5)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]

mute(bed, 155.33, 155.89, .03); mute(sfx, 155.4, 155.89, .05)   # s064: total silence on the reaction insert
mute(bed, 93.97, 97.11, .05); mute(bed, 160.59, 161.45, .05)   # blueprint and memory: no room tone

env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .85 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .45 * np.clip(env * 2, 0, 1))[:, None]   # user 2026-12-16: effects duck under the narrator so no word is covered; they stay audible as background

mix = voice * 1.4 + sfx * .55 + bed * .22   # user 2026-12-16: narrator clearly above effects and room tone
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c05.py silent.mp4 out.mp4')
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
