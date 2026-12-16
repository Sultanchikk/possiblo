"""Sound mix for Tartarus chunk c01 (the hook): voices from shots/c01.yml, SFX from sfx_library/, ducked bed, -14 LUFS.

usage: python3 mix_tartarus_c01.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 39.99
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
shots, t = yaml.safe_load(open(FILM / 'shots/c01.yml')), 0.0
COMM = 'highpass=f=380,lowpass=f=3200,acompressor=threshold=-20dB:ratio=6,volume=1.6'
for s in shots:
    for a in s.get('audio') or []:
        who = a['file'].split('_')[0]
        x = load(FILM / 'lines' / a['file'], COMM if who == 'kael' else None)
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, t + a['at'], 1.0 if who != 'kael' else .9, fin=.01, fout=.03, align=False)
        if who == 'kael':   # comm: click on, static under Kael
            place(sfx, L('ui/fs701327_Walkie_Talkie_power_on.ogg', 'highpass=f=600'), t + a['at'] - .12, .35, dur=.25)
            st = L('gym/fs667576_AM_Radio_Scrubbing_Fast_Indeterminate_with_Interference.ogg', 'highpass=f=900,lowpass=f=5000')
            place(sfx, st[int(3 * SR):], t + a['at'] - .06, .07, dur=a['end'] - a['start'] + .12, fin=.02, fout=.05, align=False)
    s['t0'] = t
    t += s['dur']

# ---------------------------------------------------------------- sound design, no score (user 2026-12-16: the reference has no running
# music, only crisp, worked effects: every action on screen gets its own sound). bed = room tones and the alarm; sfx = the events.
# Generated cues (sfx_library/generated/t01_*, tools/ai33_gen.py, ElevenLabs SFX v3) are aligned on their peak ('peak') so built-in
# lead-ins (an inhale, a falling slab) land before the frame of contact; event times come from scenes/tartarus_c01.js.
GEN = 'generated/'
G = lambda n, af=None: L(GEN + 't01_' + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)

# -- s001 space (0-2.03): station tone, pod launch, turret, explosion, debris wipe
place(bed, G('space_tone'), 0, 1.4, dur=2.4, fin=.05, fout=.4, align=False)
cue('pod_launch', 1.12, .8, dur=1.0)
cue('turret_shot', 1.40, .9, dur=.6)
cue('space_explosion', 1.44, 3.0, dur=2.0, fout=.4)
place(sfx, G('whip_pan'), 1.62, .5, align=False)
# -- s002 hull (2.03-2.87): door jerk and slam with sparks, whip into the porthole
cue('hangar_slam', 2.36, 1.0, dur=1.0)
cue('whip_pan', 2.78, .8)
# -- s003 corridor (2.87-4.54): alarm, locks running away, riot, counter to 14,000, tilt
alarm = L('alarm/fs808538_16_bit_Klaxon_Alarm_Synth_Loop.ogg', 'lowpass=f=3500')
place(bed, alarm[int(1 * SR):], 2.87, .16, dur=13.31 - 2.87, fin=.03, fout=.03, align=False)
place(bed, alarm[int(4 * SR):], 13.81, .09, dur=30.63 - 13.81, fin=.25, fout=.1, align=False)
place(sfx, G('cell_locks'), 2.89, .8, dur=1.9, align=False)
loop(bed, G('crowd_riot'), 2.87, 13.31, 1.5, fin=.05, fout=.03)
cue('counter_ding', 3.65, .7, dur=1.0)
cue('whip_pan', 4.32, .6)
# -- s004 floor (4.54-8.12): rock stamp cracks the plate, insect wings pass, poster torn, flies at the lens
cue('stamp_crack', 5.045, 1.2, dur=1.3)
place(sfx, G('insect_wings'), 5.9, .7, dur=1.6, align=False, pan=-.3)
cue('poster_tear', 7.42, 1.0, dur=.9)
# -- s005 the squad (8.12-13.31): synced march, target beeps, lock on "one human", whip
loop(sfx, G('squad_march'), 8.2, 13.25, .9, fin=.1, fout=.08)
cue('target_lock', 10.6, .5, dur=1.0)
cue('target_lock', 12.42, .6, dur=1.0)
cue('whip_pan', 13.22, .7)
# -- s006 (13.31-14.81): half a second of nothing but breath, the brackets snap onto 417
place(sfx, L('body/fs542078_huff_and_puff.ogg', 'lowpass=f=2500'), 13.36, .5, dur=.55, fout=.15)
cue('target_lock', 13.6, .7, dur=1.0)
# -- s007 the fight (14.81-19.05): baton over the head, wrist caught, throw, two guards into the wall, guard 4 sprints at the lens
cue('baton_swing', 15.33, 1.0, dur=1.0)
cue('wrist_catch', 16.31, 1.0, dur=.9)
cue('hit_sweet', 16.31, .45, dur=.5, fout=.1)                                 # every contact gets a tight punch layer (user 2026-12-16: fights crisp)
cue('whip_pan', 16.62, .6)
cue('body_wall', 17.06, 1.0, dur=1.6)                                        # the wall hit lands 0.1 s later: 3-frame hit-stop at the catch
cue('hit_sweet', 17.06, .7, dur=.6, fout=.1)
cue('guard_sprint', 18.98, 1.0, dur=1.5)
# -- s008 the palm (19.05-20.93): vacuum + hit, frozen ring, slow-motion flight, the door breaks
cue('palm_hit', 19.35, 1.2, dur=1.4)
cue('hit_sweet', 19.35, .8, dur=.6, fout=.1)
TB = 20.05 + (-5.65 + 6.62) / 9.5 / .25                                       # the guard's back meets the door
place(sfx, G('slowmo_flight'), 20.05, .7, dur=TB - 20.05 + .1, fin=.05, fout=.05, align=False)
cue('wall_break_b', TB, 1.2, dur=2.4, fout=.5)
cue('wall_break_a', TB, .5, dur=2.0, fout=.5)
# -- s009 bracelet (20.93-26.17): 02:00 beep, one tick per second, the blast slab drops at the end
cue('bracelet_beep', 20.93, .7, dur=.6)
tick = L('room/fs832259_beeps02.ogg', 'highpass=f=1500')
for k in range(1, 5):
    place(sfx, tick[int(5 * SR):], 20.93 + k, .18, dur=.05)
# -- s010 the warden (26.17-29.13): blast door, three mech steps with pistons, chains
cue('blast_door', 26.2, 1.1, dur=1.9)
for tt in (26.85, 27.55, 28.25):
    cue('mech_step', tt, 1.0, dur=1.3)
place(sfx, L('metal/fs611673_heavy_chain_211112-152243.WAV.ogg')[int(2 * SR):], 27.1, .3, dur=1.6, fout=.4)
# -- s011 (29.13-30.63): one heartbeat, the floor plate creaks under his step
place(sfx, L('heartbeat/fs232481_RWHeart.wav.ogg', 'lowpass=f=300,volume=2'), 29.15, 1.0, dur=.8)
cue('floor_creak', 29.95, 1.0, dur=1.0)
# -- s012 (30.63-32.66): dash, contact, freeze (silence), release: shockwave and the lamp chain, black = silence
cue('dash_charge', 31.08, .9, dur=.9)
cue('palm_hit', 31.13, .9, dur=.4, fout=.05)
cue('hit_sweet', 31.13, .9, dur=.4, fout=.05)
cue('fist_shockwave', 31.83, 1.3, dur=.75, fout=.08)
place(sfx, G('metal_skid'), 31.86, .85, dur=.7, fout=.15, align=False, pan=.35)    # the Warden skids back on his heels (screen right)
place(sfx, G('metal_skid'), 31.86, .3, dur=.5, fout=.15, align=False, pan=-.4)    # Kirito's shorter skid
# -- s013 cell 417 (32.66-35.33): dying sparks, chalk "100 YEARS" on 'hundred'
place(bed, G('ember_sparks'), 32.72, .9, dur=2.6, fin=.15, fout=.4, align=False)
place(sfx, G('chalk_write'), 33.3, .9, dur=1.6, fout=.2, align=False)
# -- s014 bracelet macro (35.33-39.99): ticks, the cuff ring clinks, VHS rewind
for k in range(4):
    place(sfx, tick[int(5 * SR):], 35.5 + k, .22, dur=.05)
cue('cuff_clink', 36.4, .7, dur=.9)
rw = L('ui/fs574865_VHS_tape_clicks_rewind_play_mechanical_05.flac.ogg')
place(sfx, rw, 38.9, .6, dur=1.09, fin=.02, fout=.05)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]

mute(bed, 13.31, 13.81)                               # s006: alarm and riot drop out for half a second
mute(sfx, 13.31, 13.33, .005)
mute(bed, 32.58, 32.7, .01); mute(sfx, 32.58, 32.7, .01)   # s012: total silence at the black

env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .25 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.0 + sfx * .8 + bed * .5
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c01.py silent.mp4 out.mp4')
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
