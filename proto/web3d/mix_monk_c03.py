"""Sound mix for monk_crush chunk c03 (the ramen shop plan, the café "study group", the three escapes, the tally of 47, the Tuesday crossing):
voices from shots/c03.yml, CC0 SFX from sfx_library/, small synthesised cues (brush squeak, odometer and chalk ticks, the sigh, a pigeon coo,
the sax "wah-wah", the crossing beeper) and the music cues of BIBLE §7: `comedy_pizzicato` (plucked strings) to "Tuesday", then `rain_city`
(a light rain piano); ducked under the voices, -14 LUFS. Event times match scenes/monk_c03.js.

usage: python3 mix_monk_c03.py silent.mp4 out.mp4
"""
import subprocess, sys
from pathlib import Path
import numpy as np
import yaml

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/monk_crush'
SR, DUR = 48000, 50.1
N = int(SR * DUR)
voice, sfx, bed, music = (np.zeros((N, 2), np.float32) for _ in range(4))
T_TAP, T_SPIN, T_DIVE, T_BONK, T_FA = 31.98, 32.06, 32.14, 36.75, 42.6
T_TUE = 46.42


def load(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', str(path)] + (['-af', af] if af else []) + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def onset(x):
    m = np.abs(x).max(axis=1)
    return int(np.argmax(m > .2 * m.max())) if m.max() > 0 else 0


def place(buf, x, at, gain=1.0, dur=None, fin=.004, fout=.08, align=True, pan=0.0):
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
    s = int(at * SR); a, b = max(0, s), min(N, s + n)
    if b > a:
        buf[a:b] += x[a - s:b - s]


def loop(buf, x, t0, t1, gain, fin=.3, fout=.5):
    need, out = int((t1 - t0) * SR), []
    while sum(len(o) for o in out) < need:
        out.append(x)
    place(buf, np.concatenate(out)[:need], t0, gain, fin=fin, fout=fout, align=False)


L = lambda p, af=None: load(LIB / p, af)
st = lambda m: np.stack([m, m], 1).astype(np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng(4173)
env = lambda t, a, d: np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)


def bandnoise(d, lo, hi):
    n = rng.standard_normal(int(d * SR)); f = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR); f[(fr < lo) | (fr > hi)] = 0
    x = np.fft.irfft(f, len(n)); return x / (np.abs(x).max() + 1e-9)


def tick(f=2600, d=.05):
    t = tt(d); return st((np.sin(2 * np.pi * f * t) * .6 + bandnoise(d, 1500, 6000) * .4) * env(t, .001, .012))


def ting(f=2093, d=1.2):
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / (d / k ** .7)) for k, a in [(1, 1), (2.76, .5), (5.4, .25)]); return st(x * env(t, .002, 9) / 1.6)


def swish(d=.18, lo=900, hi=6000):
    t = tt(d); return st(bandnoise(d, lo, hi) * np.sin(np.pi * t / d) ** 2 * .7)


def squeak(d=.25, f0=1500):
    t = tt(d); f = f0 + 500 * np.sin(2 * np.pi * 9 * t) + 300 * t / d; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (.5 + .5 * np.sin(2 * np.pi * 23 * t) ** 2)
    return st(x * np.sin(np.pi * t / d) * .35)


def sigh(d=.8):   # a breathy exhale: falling band noise
    t = tt(d); x = bandnoise(d, 300, 2600) * np.minimum(1, t / .12) * np.exp(-np.maximum(0, t - .12) / .3); return st(x * .5)


def coo(d=.7):   # pigeon "hoo-roo": a low throaty tone with a roll
    t = tt(d); f = 330 + 60 * np.sin(np.pi * t / d) - 40 * t; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (.6 + .4 * np.sin(2 * np.pi * 28 * t))
    return st(x * np.sin(np.pi * t / d) ** 1.5 * .4)


def sax(f, d, bend=0.0):   # a lounge sax tone (as in c02), with an optional downward bend for the "wah"
    t = tt(d); v = (1 + .008 * np.minimum(1, t / .3) * np.sin(2 * np.pi * 5.5 * t)) * (1 + bend * (t / d)); ph = np.cumsum(f * v) / SR
    saw = 2 * (ph % 1) - 1; spec = np.fft.rfft(saw); fr = np.fft.rfftfreq(len(saw), 1 / SR); spec *= np.exp(-((fr - 900) / 700) ** 2) + .4 * np.exp(-((fr - 2400) / 900) ** 2)
    x = np.fft.irfft(spec, len(saw)); x /= np.abs(x).max() + 1e-9; x += bandnoise(d, f, f * 6) * .08
    wah = .55 + .45 * np.sin(np.pi * np.minimum(1, t / (d * .5)))
    e = np.minimum(1, t / .05) * np.minimum(1, (d - t) / .1); return st(x * e * wah * .5)


def pluck(f, d=.4):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3)) * np.exp(-t / .12); return st(x * .4)


def piano(f, d=1.6):
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.2 + k * .8)) for k, a in [(1, 1), (2, .45), (3, .2), (4, .08)]); return st(x * np.minimum(1, t / .004) * .35)


def beep(f=1050, d=.11):
    t = tt(d); return st(np.sign(np.sin(2 * np.pi * f * t)) * .25 * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .01))


# ---------------------------------------------------------------- voices (the shot table audio blocks: narration prelaps its pictures)
for s in yaml.safe_load(open(FILM / 'shots/c03.yml')):
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file']); seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)

# ---------------------------------------------------------------- music: comedy_pizzicato to "Tuesday", then rain_city piano
NOTE = {'G3': 196.0, 'A3': 220.0, 'B3': 246.9, 'C4': 261.6, 'D4': 293.7, 'E4': 329.6, 'F4': 349.2, 'G4': 392.0, 'A4': 440.0, 'B4': 493.9, 'C5': 523.3, 'E5': 659.3}
pat = ['G3', 'D4', 'B3', 'D4', 'A3', 'E4', 'C4', 'E4']
i, t = 0, .1
while t < T_TUE - .2:
    if not (31.75 <= t < 32.9):   # the split panels ride on whooshes, the strings drop out
        place(music, pluck(NOTE[pat[i % 8]] * (2 if i % 16 >= 12 else 1), .45), t, .55, fin=0, fout=.02, align=False, pan=.15 * np.sin(i))
    i += 1; t += .36 if 19.16 <= t < 31.75 else .34
for at, n in ((18.7, 'G4'), (18.85, 'D4'), (45.02, 'G4'), (45.17, 'D4')): place(music, pluck(NOTE[n], .5), at, .7, fin=0, fout=.02, align=False)   # pizzicato buttons
for k, (at, ch) in enumerate([(T_TUE, ('A3', 'C4', 'E4')), (T_TUE + 1.2, ('F4', 'A4', 'C5')), (T_TUE + 2.4, ('C4', 'E4', 'G4')), (T_TUE + 3.2, ('G3', 'B3', 'D4'))]):
    for j, n in enumerate(ch): place(music, piano(NOTE[n], 2.2), at + j * .06, .5, fin=0, fout=.3, align=False)
for at, n in ((T_TUE + .6, 'E5'), (T_TUE + 1.8, 'C5'), (T_TUE + 2.9, 'B4')): place(music, piano(NOTE[n], 1.6), at, .35, fin=0, fout=.2, align=False)
vl = np.abs(voice).max(1); k = int(.02 * SR); vl = np.convolve(vl, np.ones(k) / k, 'same'); duck = 1 - .6 * np.clip(vl * 6, 0, 1)
music *= np.convolve(duck, np.ones(int(.25 * SR)) / int(.25 * SR), 'same').astype(np.float32)[:, None]

# ---------------------------------------------------------------- beds per set
loop(bed, L('water/fs493076_09_Stream_Dirty_Sewer_Dark_Trickling_Burbling_Flowing_Underw.ogg', 'lowpass=f=2500'), 0, 19.16, .28, fin=.05, fout=.1)   # pots bubbling, the tap
loop(bed, L('generated/t04_hall_murmur.mp3', 'lowpass=f=3500'), 19.16, 31.75, .35, fin=.05, fout=.1)                                  # café chatter
rain = L('rain/fs344721_Rain01.wav.ogg', 'lowpass=f=6000')
loop(bed, rain, 31.75, 34.03, .4, fin=.05, fout=.05); loop(bed, rain, 37.73, 45.15, .4, fin=.05, fout=.1)                              # the bus stop in the rain
loop(bed, L('room/fs205173_QUIET_CLASSROOM_ROOMTONE_02.wav.ogg'), 34.03, 35.69, .6, fin=.03, fout=.05)                                 # the school corridor
loop(bed, L('nature/fs546794_city_morning_with_birds_and_traffic.ogg'), 35.69, 37.73, .45, fin=.03, fout=.05)                          # the street corner
loop(bed, L('rain/fs768870_heavy_rain_outside.ogg', 'lowpass=f=7000'), 45.15, DUR, .55, fin=1.2, fout=.2)                              # rain rising
loop(bed, L('water/fs787950_RAINClth-EXT_RAIN-Heavy_Rain_Hitting_Umbrella_While_Moving_C.ogg'), 47.15, DUR, .35, fin=.4, fout=.2)     # umbrellas

# ---------------------------------------------------------------- events: the ramen shop
place(sfx, L('room/fs728717_Door_Creaking.ogg'), .0, .5, dur=.6); place(sfx, L('impact/Dull_thud.ogg'), .14, .45, dur=.3)             # the back door flung open
place(sfx, L('ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg'), .32, .45, dur=.6)                                           # phone ping
for at in np.arange(.0, .5, .07): place(sfx, swish(.06, 2500, 7000), at, .15, align=False)                                              # scrubbing
place(sfx, squeak(.22), 3.95, .5, align=False)                                                                                         # the brush squeak
place(sfx, L('glass/fs501236_Drop_Small_Object_Onto_Tile.wav.ogg', 'asetrate=48000*0.8,aresample=48000'), 5.74, .35, dur=.25)            # the bowl pushed down
place(sfx, L('ui/fs879801_Celesta_Chime_Descending.ogg'), 6.3, .35, dur=1.4)                                                            # jingle-bell twinkle
for at in np.arange(7.92, 11.0, .075): place(sfx, swish(.06, 2500, 7000), at, .12, align=False)
for at in (9.5, 9.74): place(sfx, L('metal/fs608742_METLTonl_SABA_W48-Old_Telephone_Bell_Impact_Clink_ladako.wav.ogg'), at, .5, dur=.25)  # ladle taps
place(sfx, swish(.3, 300, 1500), 10.32, .3, align=False)                                                                               # the shrug
for i in range(24): place(sfx, tick(2400 + 40 * (i % 5), .04), 11.1 + 1.45 * (1 - (1 - i / 24) ** 2.2), .3, align=False)              # odometer ticks
place(sfx, L('glass/fs123008_glassbowl.wav.ogg'), 13.15, .4, dur=.8)                                                                    # one bowl clinks at the top
place(sfx, L('water/fs792927_Fine_Water_Drop.ogg'), 14.62, .7, dur=.5)                                                                  # the drip
place(sfx, sigh(), 16.8, .55, align=False)                                                                                             # Haru's sigh
place(sfx, L('glass/fs501236_Drop_Small_Object_Onto_Tile.wav.ogg'), 18.7, .55, dur=.2)                                                  # the precise click
# ---------------------------------------------------------------- the café
place(sfx, ting(2793, 1.2), 19.22, .35, align=False); place(sfx, ting(3320, 1.0), 19.28, .25, align=False)                              # door bell on its spring
place(sfx, swish(.25, 400, 2500), 19.2, .35, align=False)                                                                              # the shove
place(sfx, L('generated/t02_phone_buzz.mp3'), 20.66, .45, dur=.5); place(sfx, ting(2637, .6), 20.78, .3, align=False)                   # phone chime + text pop
for at in (22.75, 23.3, 24.0): place(sfx, L('impact/Dull_thud.ogg'), at, .6, dur=.35)                                                   # three book thuds
place(sfx, L('generated/t02_tick_speed_stop.mp3'), 24.58, .4, dur=2.1)                                                                 # clock whirr (time-lapse)
for i in range(9): place(sfx, swish(.09, 2000, 6000), 26.8 + i * .17 * (1 if i < 4 else 1.15), .15, align=False)                      # finger whisper on paper
place(sfx, L('glass/fs730951_Wine_Glass_Clinking.ogg'), 28.58, .35, dur=.35)                                                            # ice clink
# ---------------------------------------------------------------- the three escapes
for k2, at in enumerate((31.75, 31.89, 32.03)): place(sfx, L('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'), at, .35 - .05 * k2, dur=.4)
place(sfx, L('generated/t02_shoes_dash.mp3'), T_SPIN + .02, .5, dur=.6); place(sfx, swish(.35, 600, 4000), T_SPIN, .5, align=False)      # the sprint
place(sfx, L('metal/Metal_cabinet_door_jarring.ogg'), T_DIVE + .2, .3, dur=.3)                                                          # the dive behind the machine
place(sfx, L('generated/t01_whip_pan.mp3'), 32.9, .4, dur=.3)                                                                           # snap zoom
place(sfx, swish(.4, 200, 1200), 33.2, .3, align=False)                                                                                # the ghost blows apart (wind)
place(sfx, L('door/fs512470_Hiss.wav.ogg'), 33.5, .35, dur=.8)                                                                          # a bus hiss
for at in (33.12, 33.32): place(sfx, tick(1800, .03), at, .3, align=False)                                                              # taps on the wrist
for at in (34.0, 35.66, 37.7): place(sfx, L('generated/t01_whip_pan.mp3'), at, .35, dur=.3)                                             # whip pans
place(sfx, L('impact/Dull_thud.ogg'), 35.3, .6, dur=.3); place(sfx, L('metal/fs726486_Impact_on_metal.ogg'), 35.31, .25, dur=.3)        # the can thunk
for i in range(5): place(sfx, L('generated/t02_shoes_dash.mp3', 'volume=0.4'), 35.69 + i * .21, .25, dur=.15)                          # blind steps
place(sfx, L('impact/Cartoon_Punch_Slowed.ogg'), T_BONK, .6, dur=.4)                                                                   # the bonk
place(sfx, L('impact/fs578543_Church_Bell_1.ogg', 'asetrate=48000*1.25,aresample=48000'), T_BONK + .005, .6, dur=1.0, fout=.2)          # the lamp post rings like a gong
place(sfx, ting(3136, .8), T_BONK + .25, .2, align=False); place(sfx, ting(3520, .8), T_BONK + .45, .15, align=False)                   # tiny stars
# ---------------------------------------------------------------- the tally, the glass, the record
for i in range(14): place(sfx, tick(2200 + 30 * (i % 4), .035), 37.76 + .38 * (1 - (1 - i / 14) ** 3), .3, align=False)                # a tick per mark
place(sfx, L('room/fs447925_Write_Draw_with_chalk_on_board.ogg'), 38.17, .5, dur=.2)                                                    # his chalk adds the last mark
place(sfx, ting(2637, .5), 38.34, .3, align=False)                                                                                     # the odometer locks
place(sfx, coo(), 39.85, .5, align=False); place(sfx, coo(.55), 40.55, .4, align=False)                                                 # the pigeon
place(sfx, sax(392, .45, -.08), T_FA - .05, .4, align=False); place(sfx, sax(330, .7, -.12), T_FA + .42, .4, align=False)               # sax "wah-wah"
place(sfx, ting(4186, .6), T_FA, .15, align=False)                                                                                     # glass shimmer
place(sfx, L('room/fs232418_blackboard3.wav.ogg'), 44.3, .45, dur=.32)                                                                  # the underline
for at in (44.66, 44.72, 44.78, 44.84): place(sfx, L('impact/fs395357_Hand_1.ogg'), at, .18, dur=.08)                                  # dusting the hands
# ---------------------------------------------------------------- the Tuesday crossing
for i in range(14): place(sfx, beep(1050 if i % 2 else 880), 47.3 + i * .2, .18 * min(1, i / 4 + .3), align=False)                     # the crossing beeper fades in

mix = voice * 1.25 + sfx * 0.2 + bed * 0.35 + music * .15   # user 2026-12-17: music barely audible; sound effects 12 dB under the first mixes; voices louder
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_monk_c03.py silent.mp4 out.mp4')
    raw = Path(sys.argv[2]).with_suffix('.f32')
    def lufs(x):
        raw.write_bytes(x.astype(np.float32).tobytes())
        m = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw), '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
        return float(m[m.rindex('I:'):].split()[1])
    out = mix.copy()
    for _ in range(3):
        out = mix * 10 ** ((-14 - lufs(mix)) / 20) if _ == 0 else out * 10 ** ((-14 - lufs(out)) / 20)
        t_, c = .55, .8; a_ = np.abs(out); k = a_ > t_
        out[k] = np.sign(out[k]) * (t_ + (c - t_) * np.tanh((a_[k] - t_) / (c - t_)))
    print('LUFS', round(lufs(out), 2))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink(); print('ok', sys.argv[2])
