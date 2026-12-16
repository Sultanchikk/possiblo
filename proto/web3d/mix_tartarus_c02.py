"""Sound mix for Tartarus chunk c02 (Earth): voices from shots/c02.yml, SFX from sfx_library/, ducked bed, -14 LUFS.

usage: python3 mix_tartarus_c02.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 108.41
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

# ---------------------------------------------------------------- voices (shot table audio blocks: the narrator and the Earth cast)
import yaml
shots, t = yaml.safe_load(open(FILM / 'shots/c02.yml')), 0.0
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        place(voice, x[int(a['start'] * SR):int(a['end'] * SR)], t + a['at'], 1.0, fin=.01, fout=.03, align=False)
    s['t0'] = t
    t += s['dur']
T0 = {s['id']: s['t0'] for s in shots}
at = lambda sid, u: T0['c02_' + sid] + u          # shot-local time -> chunk time (event times from scenes/tartarus_c02.js)

# ---------------------------------------------------------------- sound design, no score (user 2026-12-16): every action on screen gets its
# own crisp sound (sfx_library/generated/t02_*, tools/ai33_gen.py, ElevenLabs SFX v3); quiet room tones under the scenes ('bed').
def G(n, af=None):   # generated cues come at very different levels: peak-normalise to 0.7 so the gains below are relative
    x = L('generated/t02_' + n + '.mp3', af); return x * (.7 / max(1e-6, np.abs(x).max()))
cue = lambda n, t_, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), t_, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, t_, gain=1.0, dur=None, fout=.08, af=None: place(sfx, G(n, af), t_, gain, dur=dur, fout=fout, align=False)
bedl = lambda n, t0, t1, gain, af=None: loop(bed, G(n, af), t0, t1, gain)
# s001 dawn: rewind in, the alarm clock beeps, the slap at u 1.2 knocks it off (clip: slap at 0.9 s), snooze at u 3.0
rw = L('ui/fs574865_VHS_tape_clicks_rewind_play_mechanical_05.flac.ogg'); place(sfx, rw, 0.0, .5, dur=.55, fin=.01, fout=.05)
raw_('alarm_clock_slap', at('s001', 1.2) - .9, .9, dur=2.5)
cue('snooze_click', at('s001', 3.0), .7)
# s002 bathroom
raw_('toothbrush_faucet', at('s002', 0), .7, dur=1.5, fout=.15)
# s003 badge, the run for the bus, door shuts, bus pulls away (dash at u .62)
raw_('street_run_bus', at('s003', .62), .9, dur=2.54, fout=.2)
# s004 fridge: payslip slapped on (u .42), chalk +0%
cue('magnet_clack', at('s004', .42), 1.0); raw_('chalk_scratch', at('s004', .9), .6)
# s005 price tag flips, chalk
cue('price_flip', at('s005', .55), .8); raw_('chalk_scratch', at('s005', .9), .5)
# s006 cereal box, muffled TV under it
cue('cereal_slide', at('s006', 2.7), .7)
# s007 three stamps, one per word
for k in range(3): cue('stamp_slam', at('s007', .05 + k * .68), 1.0)
# s008-s009 street queue ambience, the limo and the puddle
bedl('street_queue', at('s008', 0), at('s011', 0), 1.0)
raw_('limo_splash', at('s009', 0), 1.0, dur=3.0, fout=.3)
# s011-s012 pharmacy
bedl('street_queue', at('s011', 0), at('s013', 0), .25, 'lowpass=f=900')
cue('coins_counter', at('s011', .2), .9); cue('register_shut', at('s012', 3.4), .8)
# s013-s014 clock tick, light switch
cue('clock_tick', at('s013', 1.0), 1.0); cue('light_click', at('s014', .05), .8); raw_('chalk_scratch', at('s014', .9), .5)
# s015-s016 office at night
raw_('office_folder_keys', at('s015', 2.45), .9, dur=3.0, fout=.3); cue('chair_bump', at('s016', .1), .6)
# s018 top floor
raw_('elevator_marble', at('s018', .4), .8, dur=3.0, fout=.4)
# s019-s021 the Director's office: hand slaps the desk, hologram scatters, chart rises
cue('stamp_slam', at('s020', .7), .6); cue('holo_scatter', at('s020', .7), .9); raw_('holo_on', at('s019', .1), .5)
raw_('chart_rise', at('s021', .9), .8)
# s022-s028 the Broker: clicks and translator, finger drum, swipes, keys, tie pin, phone record
raw_('alien_clicks', at('s022', .3), .35, dur=3.0, fout=.4); raw_('alien_clicks', at('s023', .1), .5, dur=3.0, fout=.4)
raw_('finger_drum', at('s023', .3), .7); cue('holo_swish', at('s024', .4), .8)
raw_('holo_on', at('s025', .1), .5)
for k in range(3): cue('holo_key', at('s026', .6 + k * .45), .8)
raw_('phone_record', at('s027', .05), .8); cue('tie_pin_tap', at('s028', .7), .9); raw_('alien_clicks', at('s028', .2), .3, dur=1.2)
cue('phone_buzz', at('s029', .1), .8)
# s031 the dash, the palm on the alarm (u .78, exact contact), the building alarm from there on
raw_('shoes_dash', at('s031', 0), .8, dur=1.0, fout=.2); cue('alarm_glass', at('s031', .78), 1.2)
loop(bed, G('building_alarm', 'lowpass=f=4000'), at('s031', .82), at('s035', 0), .55)
# s033 CCTV stamp, shoulder into the exit bar (u 1.25), rain
cue('stamp_slam', at('s033', .25), .8); cue('exit_bang', at('s033', 1.25), 1.2)
# s035-s036 apartment at night: rain, email whoosh, the clock speeds up and stops
bedl('rain_window', at('s033', 1.3), at('s037', 0), .7)
cue('email_send', at('s035', 3.85), .7); raw_('tick_speed_stop', at('s036', .2), .8)
# s037-s038 the raid: door breach, boots, rifles; flashlights and breathing
cue('door_breach', at('s037', .5), 1.2); raw_('flashlight_hum', at('s038', 0), .6, dur=3.4, fout=.4)
# s039 slammed to the floor (u .12 exact contact; the clip's peak is the body thud), the clock bounces
cue('body_slam_floor', at('s039', .12), 1.3)
# s040 the cuffs close: left at u .38, right at u .83
cue('handcuff', at('s040', .38), 1.0); cue('handcuff', at('s040', .83), 1.0, pan=.2)

# ---------------------------------------------------------------- ducking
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
        sys.exit('python3 mix_tartarus_c02.py silent.mp4 out.mp4')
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
