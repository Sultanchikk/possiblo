"""Sound mix for monk_crush chunk c09 (the training montage, the waterfall and the bucket, the blindfold and the duck, the slap and the bell,
BROTHER SUSPICIOUS / SHAMELESS, the vow of silence, the thunder night, Tofu's record): voices from shots/c09.yml, CC0 SFX from sfx_library/ and
the c01 generated cues (no new ElevenLabs spend), small synthesised cues (clacks, fizzles, odometer ticks, the record scratch, squeaks, the
flap board, the kettle whistle, chimes, claps) and the BIBLE §7 music: `training_drums` (taiko, s001-s012), `comedy_pizzicato` (plucked
strings), `storm` (thunder + rain bed, no melody, s064-s067); ducked under the voices; docs/AUDIO.md levels (music * .15, sfx * .4), -14 LUFS.
Event times match scenes/monk_c09.js.

usage: python3 mix_monk_c09.py silent.mp4 out.mp4
"""
import subprocess, sys
from pathlib import Path
import numpy as np
import yaml

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/monk_crush'
SR, DUR = 48000, 103.73
N = int(SR * DUR)
voice, sfx, bed, music = (np.zeros((N, 2), np.float32) for _ in range(4))
# times shared with scenes/monk_c09.js
T_TILE, T_BLOW0, T_BLOW1 = 3.06, 4.30, 6.10
T_FLICK, T_CATCH = 7.28, 8.12
T_KNOCK13, T_LEAP13 = 17.2, 17.92
T_BONK, T_FLY0, T_SPLASH = 27.9, 28.0, 29.55
T_KNOT, T_NICK = 33.0, 33.32
T_SLIDE, T_DUCK, T_SLAP, T_HOLE, T_BONG = 40.32, 42.93, 48.36, 48.48, 48.96
T_PUSH = 53.55
T_SHUT0, T_STARE = 62.4, 63.18
T_SLIP = 66.52
T_DOOR46, T_SHUT46 = 67.35, 68.35
T_GUST, T_WRAP = 69.0, 69.5
T_SNEEZE, T_BLESS, T_COVER = 88.12, 88.2, 88.74
T_FLASH, T_BURST, T_CATCH64 = 93.78, 93.84, 94.12
T_TOFU_OPEN, T_TOFU_SHUT, T_TURN68 = 96.5, 97.85, 98.58
CUTS = [0, 2.77, 3.63, 6.69, 7.50, 9.42, 10.98, 12.55, 14.68, 16.70, 18.48, 20.0, 22.10, 24.10, 27.20, 29.78, 32.0, 36.11, 38.02, 40.20, 43.75, 45.65,
        46.90, 48.96, 49.56, 53.0, 55.5, 57.0, 59.08, 60.82, 62.02, 63.66, 64.83, 66.03, 67.17, 68.70, 71.95, 73.60, 76.59, 78.89, 79.74, 81.27, 82.38,
        84.36, 86.57, 87.90, 89.10, 91.28, 92.70, 95.0, 96.40, 98.10, 100.73, 101.72]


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
rng = np.random.default_rng(4179)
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


def wood(f=520, d=.18):
    t = tt(d); return st((np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.3 * t)) * env(t, .001, .03) * .6 + bandnoise(d, 300, 3000) * env(t, .001, .01) * .4)


def squeak(d=.25, f0=1500):
    t = tt(d); f = f0 + 500 * np.sin(2 * np.pi * 9 * t) + 300 * t / d; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (.5 + .5 * np.sin(2 * np.pi * 23 * t) ** 2)
    return st(x * np.sin(np.pi * t / d) * .35)


def breath(d=1.6, lo=250, hi=2200):   # one long smooth breath out
    t = tt(d); x = bandnoise(d, lo, hi) * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .5); return st(x * .45)


def fizz(d=.12):   # a candle flame dying: a tiny hiss with a soft pop
    t = tt(d); return st(bandnoise(d, 2500, 9000) * env(t, .002, .04) * .5 + np.sin(2 * np.pi * 180 * t) * env(t, .001, .01) * .3)


def scratch(d=.45):   # the record scratch: a noise band swept fast up and back down
    t = tt(d); f = 400 + 3500 * np.abs(np.sin(np.pi * t / d * 1.5)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .4 + bandnoise(d, 800, 6000) * .6
    return st(x * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .05) * .6)


def pop(d=.08, f=900):
    t = tt(d); return st(np.sin(2 * np.pi * f * (1 + 2 * t / d) * t) * env(t, .001, .02) * .7)


def kettle(d=1.3):
    t = tt(d); f = 2100 + 120 * np.sin(2 * np.pi * 6 * t) + 300 * np.minimum(1, t / .4); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bandnoise(d, 3000, 9000) * .25
    return st(x * np.minimum(1, t / .15) * np.minimum(1, (d - t) / .15) * .45)


def chimes(n=4, seed=0):
    r = np.random.default_rng(seed); out = np.zeros((int(2.6 * SR), 2), np.float32)
    for i in range(n):
        x = ting(r.choice([2349, 2637, 2960, 3136, 3520]), 1.8); s = int(r.uniform(0, .9) * SR); out[s:s + len(x)] += x[:len(out) - s] * r.uniform(.4, .8)
    return out


def meow(d=.55):
    t = tt(d); f = 520 + 260 * np.sin(np.pi * t / d) - 200 * t / d; ph = np.cumsum(f) / SR; saw = 2 * (ph % 1) - 1
    spec = np.fft.rfft(saw); fr = np.fft.rfftfreq(len(saw), 1 / SR); spec *= np.exp(-((fr - 1100) / 500) ** 2) + .5 * np.exp(-((fr - 2600) / 600) ** 2)
    x = np.fft.irfft(spec, len(saw)); x /= np.abs(x).max() + 1e-9; return st(x * np.sin(np.pi * t / d) ** 1.2 * .4)


def chirp(d=.12, f0=3800):   # a sparrow's chirp
    t = tt(d); f = f0 + 1600 * np.sin(np.pi * t / d); return st(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * .45)


def flutter(d):
    t = tt(d); return st(bandnoise(d, 900, 7000) * (.3 + .7 * np.abs(np.sin(2 * np.pi * 7 * t + np.sin(2 * np.pi * 1.3 * t)))) * .35)


def clap(d=.06):
    t = tt(d); return st(bandnoise(d, 800, 5000) * env(t, .001, .012) * .7)


def crunch(d=.12):
    t = tt(d); x = bandnoise(d, 1200, 8000) * (np.abs(np.sin(2 * np.pi * 60 * t)) > .3) * env(t, .002, .05); return st(x * .6)


def roll(d=1.4):   # a snare-ish drum roll building (hits closer and louder)
    out, k = np.zeros(int(d * SR)), 0
    while True:
        at = k * (.07 - .035 * min(1, k / 18)); k += 1
        if at >= d - .04: break
        s = int(at * SR); seg = bandnoise(.04, 200, 5000) * env(tt(.04), .001, .01) * (.3 + .7 * at / d); out[s:s + len(seg)] += seg[:len(out) - s]
    return st(out * .5)


def pluck(f, d=.4):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3)) * np.exp(-t / .12); return st(x * .4)


def taiko(d=.9, f=70):
    t = tt(d); x = np.sin(2 * np.pi * f * (1 + .6 * np.exp(-t * 30)) * t) * np.exp(-t / .25) + bandnoise(d, 80, 900) * env(t, .001, .03) * .4; return st(x * .8)


# ---------------------------------------------------------------- voices (the shot table audio blocks: the narration prelaps its pictures)
for s in yaml.safe_load(open(FILM / 'shots/c09.yml')):
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file']); seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)

# ---------------------------------------------------------------- music
# training_drums: the taiko loop (CC0), cut by the record scratch; extra hits on the beats of the montage
tk = L('music/fs625518_Taiko_Body_Vocal_Beat_120BPM_Loop_Action_Mood_Cinematic.wav.ogg')
place(music, tk, 0.0, .7, dur=T_KNOCK13 - .02, fin=.05, fout=.03, align=False)
for at in (0.02, T_TILE, 6.1, 6.72, 11.0, 15.73): place(music, taiko(), at, .55, align=False)
place(music, roll(1.4), 9.5, .6, align=False)
# comedy_pizzicato: plucked strings (a walking G-major figure), rests for the big hits and the silence beats; the storm has no melody
NOTE = {'G3': 196.0, 'A3': 220.0, 'B3': 246.9, 'C4': 261.6, 'D4': 293.7, 'E4': 329.6, 'F#4': 370.0, 'G4': 392.0, 'A4': 440.0, 'B4': 493.9}
pat = ['G3', 'D4', 'B3', 'D4', 'A3', 'E4', 'C4', 'E4', 'B3', 'G4', 'D4', 'G4', 'A3', 'F#4', 'D4', 'F#4']
RESTS = [(27.85, 28.4), (48.3, 49.6), (83.0, 83.5), (86.57, 87.9), (92.6, 98.1)]
i, t = 0, 17.45
while t < DUR - .3:
    if not any(a <= t < b for a, b in RESTS):
        place(music, pluck(NOTE[pat[i % 16]] * (2 if i % 32 >= 24 else 1), .45), t, .55, fin=0, fout=.02, align=False, pan=.15 * np.sin(i))
    i += 1; t += .34
for at in (T_BONK, T_SLAP, 66.86, T_WRAP): place(music, pluck(NOTE['G4'], .5), at + .4, .8, fin=0, fout=.02, align=False); place(music, pluck(NOTE['D4'], .5), at + .55, .8, fin=0, fout=.02, align=False)
def movavg(x, k):   # centred moving average via a cumulative sum (np.convolve is O(n k): minutes on 5 M samples)
    c = np.concatenate([[0.0], np.cumsum(x, dtype=np.float64)]); i = np.arange(len(x)); lo = np.clip(i - k // 2, 0, len(x)); hi = np.clip(i - k // 2 + k, 0, len(x))
    return ((c[hi] - c[lo]) / np.maximum(1, hi - lo)).astype(np.float32)
vl = movavg(np.abs(voice).max(1), int(.02 * SR)); duck = 1 - .6 * np.clip(vl * 6, 0, 1)
music *= movavg(duck, int(.25 * SR))[:, None]

# ---------------------------------------------------------------- beds (per place)
room = L('house/fs200979_Refridgerator_hum.wav.ogg', 'lowpass=f=400')
birds = L('nature/fs434024_Bird_Robin_Isolated.ogg', 'volume=0.5,highpass=f=1500')
fall = L('water/fs735355_Cascade_-_far_waterfall.ogg')
cic = L('nature/fs515055_Ambiance_Cicadas_Loop_01.wav.ogg', 'lowpass=f=5000')
rain = L('rain/fs768870_heavy_rain_outside.ogg')
for a, b in ((0, 6.69), (32.0, 36.11)): loop(bed, room, a, b, .12, fin=.05, fout=.1)                       # the hall: a low room tone
loop(bed, room, 6.69, 10.98, .1, fin=.05, fout=.05)                                                         # breakfast
loop(bed, fall, 10.98, 14.68, .9, fin=.05, fout=.05); loop(bed, fall, 14.68, 16.7, .4, fin=.1, fout=.05)  # the roar (softens for the calm lake)
loop(bed, fall, 16.7, 32.0, .75, fin=.1, fout=.15)
loop(bed, birds, 36.11, 48.9, .25, fin=.1, fout=.1); loop(bed, birds, 48.96, 53.0, .35, fin=.02, fout=.2)
loop(bed, cic, 53.0, 60.82, .2, fin=.05, fout=.1)                                                          # the dinner: crickets
for a, b in ((60.82, 63.66), (68.7, 78.89)): loop(bed, birds, a, b, .3, fin=.05, fout=.1)
for a, b in ((63.66, 68.7), (78.89, 92.7)): loop(bed, birds, a, b, .15, fin=.05, fout=.1)
loop(bed, rain, 92.7, 98.1, .7, fin=.05, fout=.2)
loop(bed, room, 98.1, DUR, .12, fin=.05, fout=.5)

# ---------------------------------------------------------------- events
SL = lambda p: L(p)
place(sfx, breath(1.0, 300, 1800), 1.0, .22, align=False)                                                     # a calm breath
place(sfx, L('drum/fs742278_Ashboy34_-_Temple_block_-_Dirty_verb.ogg'), T_TILE, .8, dur=.5)                # the tile clacks home
place(sfx, breath(1.9), 4.15, .4, align=False)                                                                # one long breath
for i in range(30): place(sfx, fizz(), T_BLOW0 + i * (T_BLOW1 - T_BLOW0) / 29, .2, align=False, pan=-.3 + .6 * i / 29)
for i in range(30): place(sfx, tick(2500 + 20 * i, .025), T_BLOW0 + i * (T_BLOW1 - T_BLOW0) / 29 + .01, .12, align=False)   # odometer ticks
place(sfx, tick(1900, .04), T_FLICK, .6, align=False); place(sfx, swish(.3, 2500, 8000), T_FLICK + .02, .25, align=False)   # the thumb flick
place(sfx, wood(1500, .08), T_CATCH, .8, align=False); place(sfx, ting(3136, .6), T_CATCH + .03, .25, align=False)            # the chopsticks clack
for k in range(6): place(sfx, tick(2200 + 40 * k, .03), 12.75 + k * .2, .15, align=False)                   # odometer to 6 hours
place(sfx, scratch(), T_KNOCK13 - .05, .65, align=False); place(sfx, pop(), T_KNOCK13 + .3, .6, align=False)   # the record scratch kills the drums; the tag pops
place(sfx, L('generated/monk_c01_tag_blip.mp3'), T_KNOCK13 + .35, .4, dur=.5)
place(sfx, swish(.3, 600, 4000), T_LEAP13 - .05, .5, align=False)                                            # the leap
place(sfx, L('generated/t01_poster_tear.mp3', 'lowpass=f=4000'), 18.4, .6, dur=.6)                        # the robe rips free
place(sfx, L('water/Bathtub_water_splashes.ogg'), 18.5, .45, dur=1.0, fout=.4)                             # the water takes it
place(sfx, L('water/fs718503_WATRImpt_Impact12_InMotionAudio_FREESampleSunday.ogg'), 19.65, .4, dur=.8)   # the fish
place(sfx, pop(.1, 600), 21.2, .7, align=False)                                                              # the vein pops
for at in (22.15, 22.6): place(sfx, pop(.07, 420), at, .4, align=False)                                      # ... throbs
for at in (24.5, 25.4, 26.3): place(sfx, L('water/fs792927_Fine_Water_Drop.ogg'), at, .35, dur=.4)          # drips
place(sfx, swish(.35, 400, 3000), T_BONK - .35, .5, align=False)                                             # the bucket swings
place(sfx, L('impact/Cartoon_Punch_Slowed.ogg'), T_BONK, .9, dur=.6); place(sfx, wood(300, .25), T_BONK, .8, align=False)   # BONK
place(sfx, L('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'), T_FLY0, .6, dur=1.0)            # the flight
place(sfx, ting(3520, .9), 29.2, .5, align=False)                                                            # the twinkle star
place(sfx, L('water/Monplaisir_-_16_-_Splash_of_crash_of_smash_of_dash.ogg'), T_SPLASH, .7, dur=1.4, fout=.6)   # the splash
for k, at in enumerate((30.7, 30.85, 31.05)): place(sfx, L('water/fs836009_Bloop_Delay.ogg'), at, .25, dur=.3)   # bubbles
place(sfx, L('generated/monk_c01_tag_blip.mp3'), 31.27, .3, dur=.5)                                          # the tag bobs up
place(sfx, swish(.4, 700, 3500), 32.45, .35, align=False); place(sfx, swish(.15, 900, 4000), T_KNOT, .5, align=False)   # the knot
for at in (T_NICK, T_NICK + .18, T_NICK + .32): place(sfx, chirp(.1, 4200), at, .35, align=False)          # tweet: the name plate pops
fs = L('body/fs565716_Footsteps_Walking_On_Wooden_Floor_Medium_Pace.wav.ogg')
place(sfx, fs, 36.15, .5, dur=1.3, fout=.2); place(sfx, wood(700, .1), 37.4, .4, align=False)              # footsteps, the hands meet the post
place(sfx, fs, 38.05, .4, dur=1.3, fout=.2); place(sfx, swish(.8, 2000, 7000), 38.1, .15, align=False)     # fingertips on paper
place(sfx, meow(), 39.5, .5, align=False)
place(sfx, swish(.3, 300, 2500), T_SLIDE, .6, align=False); place(sfx, wood(400, .1), T_SLIDE + .25, .4, align=False)   # the shoji slides
place(sfx, fs, 40.75, .4, dur=1.0, fout=.2)
place(sfx, squeak(.3, 1700), T_DUCK, .9, align=False)                                                        # the duck squeaks
place(sfx, swish(1.2, 600, 2500), 43.9, .2, align=False)                                                     # the blindfold slides
place(sfx, pop(.07, 420), 46.0, .4, align=False); place(sfx, pop(.07, 420), 46.45, .4, align=False)        # the vein
place(sfx, L('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'), T_SLAP - .12, .5, dur=.25)       # the strike
place(sfx, L('impact/fs753425_Hits_Fight_-_Hand_fight_slapping.ogg'), T_SLAP, 1.0, dur=.45)                # SLAP
place(sfx, L('generated/t01_poster_tear.mp3'), T_HOLE, .8, dur=.5)                                          # through the paper
place(sfx, L('generated/t01_whip_pan.mp3'), 48.56, .6, dur=.45)                                              # the whip-pan
place(sfx, ting(3520, .6), 48.66, .4, align=False)
place(sfx, L('generated/monk_c01_temple_bell.mp3'), T_BONG, 1.0, dur=4.0, fout=1.5)                          # BONG
for at in (49.0, 49.18, 49.33): place(sfx, chirp(.09, 4600), at, .3, align=False)                          # the three birds
for k in range(9): place(sfx, swish(.3, 1500, 6000), 48.96 + k * .45, .12, align=False, pan=.4)            # the broom
place(sfx, L('house/fs272015_Crumpling_Paper.ogg', 'highpass=f=1500'), 49.7, .15, dur=1.0, fout=.4)        # leaf rustle
for k in range(5): place(sfx, wood(2200, .03), 53.1 + k * .45, .25, align=False)                           # chopsticks
place(sfx, L('glass/fs501236_Drop_Small_Object_Onto_Tile.wav.ogg', 'lowpass=f=3000'), T_PUSH, .2, dur=.3)
place(sfx, swish(.3, 300, 1500), T_PUSH + .02, .4, align=False)                                              # the bowl scrapes away
place(sfx, L('house/fs734598_Leather_-_Creak_soft.ogg'), 57.4, .5, dur=1.4, fout=.3)                        # the eyebrow creaks up
for at in (59.3, 59.75, 60.2): place(sfx, swish(.22, 1200, 5000), at, .3, align=False)                     # brush strokes
for at in (61.0, 61.4, 62.1, 62.3): place(sfx, chirp(.1, 3900), at, .3, align=False)                      # birds; the sparrow
place(sfx, wood(350, .2), T_SHUT0, .6, align=False)                                                          # the shutter
place(sfx, ting(2637, .7), T_STARE, .35, align=False); place(sfx, L('generated/monk_c01_tag_blip.mp3'), T_STARE + .05, .4, dur=.4)
place(sfx, tick(1400, .05), 63.72, .4, align=False)                                                          # the strap snaps
place(sfx, fs, 64.9, .25, dur=1.0, fout=.2); place(sfx, swish(.25, 1200, 5000), 65.5, .3, align=False)     # sandals, the brush
place(sfx, squeak(.2, 2100), T_SLIP, .45, align=False); place(sfx, squeak(.18, 1800), 66.72, .4, align=False)   # squeak, squeak
place(sfx, L('water/fs666549_Ice_Splash_5.ogg'), 66.85, .4, dur=.6)                                         # the bucket splash
place(sfx, L('glass/fs730951_Wine_Glass_Clinking.ogg'), 66.95, .35, dur=.5)                                 # the tray clatters
for at in (T_DOOR46, T_SHUT46): place(sfx, swish(.25, 300, 2500), at, .5, align=False)
place(sfx, swish(.22, 1200, 5000), 67.8, .3, align=False)
place(sfx, L('wind/fs575243_wind_howl_window_slow_08.mp3.ogg', 'lowpass=f=2500'), T_GUST - .2, .8, dur=1.6, fin=.2, fout=.6)   # the gust
place(sfx, flutter(.6), T_GUST, .6, align=False); place(sfx, pop(.06, 300), T_WRAP, .5, align=False)
place(sfx, L('generated/t02_chalk_scratch.mp3'), 72.0, .45, dur=1.3, fout=.3)                               # chalk arrows, CATCH
place(sfx, L('generated/t01_slowmo_flight.mp3', 'lowpass=f=3000'), 72.6, .25, dur=.4)                       # the replay
for k in range(55): place(sfx, tick(1800 + (k % 5) * 90, .02), 74.6 + k * .038, .2, align=False)           # the flap board clatters
place(sfx, wood(900, .12), 76.75, .7, align=False)                                                           # ... and lands
place(sfx, chimes(3, 5), 79.0, .35, align=False)
place(sfx, wood(260, .3), 80.1, .1, align=False)                                                             # the sign's cord
place(sfx, tick(2200, .04), 81.45, .4, align=False)
place(sfx, swish(.5, 3000, 9000), 82.55, .3, align=False)                                                    # the feather
place(sfx, L('glass/fs554566_Glass_Shatter_4.wav.ogg', 'highpass=f=1500'), 83.0, .45, dur=.6, fout=.3)     # the black-and-white crack
place(sfx, L('house/fs272015_Crumpling_Paper.ogg', 'highpass=f=1000'), 84.7, .25, dur=.3)                  # page turn
place(sfx, L('glass/fs554566_Glass_Shatter_4.wav.ogg', 'highpass=f=2500'), 86.7, .3, dur=.4, fout=.2)
place(sfx, swish(.16, 2000, 6000), T_SNEEZE - .05, .7, align=False); place(sfx, pop(.05, 700), T_SNEEZE + .08, .4, align=False)   # "achoo" (tiny)
place(sfx, pop(.07, 260), T_COVER, .6, align=False)                                                          # his hand claps over his mouth
for at in (89.4, 89.9, 90.5): place(sfx, crunch(.06), at, .15, align=False)                                 # the ember crackles
for at in (91.6, 92.0, 92.35): place(sfx, swish(.22, 1200, 5000), at, .3, align=False)                     # the abbot writes
place(sfx, L('thunder/fs840628_Closeup_Thunder_Strike_01.ogg'), T_FLASH, .75, dur=3.0, fout=1.0)           # thunder
place(sfx, swish(.12, 300, 2500), T_BURST, .6, align=False)                                                  # the door bursts open
place(sfx, L('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg'), T_BURST + .05, .4, dur=.4)
place(sfx, L('impact/fs346694_Body_fall_02.wav.ogg', 'lowpass=f=1500'), T_CATCH64, .4, dur=.4)            # the catch
place(sfx, L('glass/fs501236_Drop_Small_Object_Onto_Tile.wav.ogg'), 94.75, .4, dur=.5)                     # the cup lands
place(sfx, L('thunder/fs534023_Thunderclap.ogg', 'lowpass=f=1500'), 96.0, .35, dur=2.5, fout=1.0)          # far thunder
place(sfx, kettle(1.25), 95.1, .6, align=False)                                                              # steam from his ears
for at in (T_TOFU_OPEN, T_TOFU_SHUT): place(sfx, swish(.25, 300, 2500), at, .3, align=False)
place(sfx, crunch(.12), 97.1, .5, align=False)                                                               # the rice cracker
place(sfx, L('body/fs627214_walla_ext_russian_boys_laughing_joking_chatting.wav.ogg', 'lowpass=f=900,volume=0.5'), 98.6, .12, dur=2.0, fin=.3, fout=.6)   # whispers
place(sfx, wood(2600, .04), T_TURN68 + .1, .5, align=False); place(sfx, wood(2400, .04), T_TURN68 + .22, .4, align=False)   # a chopstick drops
place(sfx, L('generated/t02_chalk_scratch.mp3'), 100.85, .5, dur=.8, fout=.2)                               # 4:00 -> 3:00
for k in range(14): place(sfx, clap(), 102.1 + k * .14 + (k % 2) * .05, .5, align=False, pan=.3 * (-1) ** k)   # a little applause
place(sfx, L('water/fs836009_Bloop_Delay.ogg'), 103.08, .45, dur=.4)                                          # plop: face in the rice

# the effects and the beds duck under the voice (docs/AUDIO.md: the voice is on top; ~-10 dB while anyone speaks, a fast attack and a slow release)
act = np.clip(movavg(np.abs(voice).max(1), int(.02 * SR)) * 6, 0, 1); act = np.maximum(act, movavg(act, int(.35 * SR)))
sfx *= (1 - .68 * act)[:, None]; bed *= (1 - .7 * act)[:, None]
mix = voice * 1.25 + sfx * 0.2 + bed * 0.35 + music * .15   # user 2026-12-17: music barely audible; sound effects 12 dB under the first mixes; voices louder
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_monk_c09.py silent.mp4 out.mp4')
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
