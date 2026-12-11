#!/usr/bin/env python3
"""Sound mix of one chunk (or, from tools/mix_film.py, of the whole film) from the shot tables.

usage: python3 tools/mix_chunk.py film/<slug> NN [out.wav] [--stems DIR] [--quiet]
       default out: film/<slug>/sound/out/cNN.wav (renders stay out of git)

Layers, all on the frame-exact shot timeline of tools/animatic.py (shot starts are rounded to 24 fps frames):
- VOICE: every `audio` entry of every shot (`file`, `start`, `end`, `at` from the shot start), cut exactly with 8 ms fades;
  each clip file is levelled to the same loudness, then high-pass 85 Hz, +3 dB at 3.2 kHz, -2 dB at 250 Hz (docs/AUDIO.md).
- SFX: the shot's `sfx` names, made as film/<slug>/sound/map.yml says (library files and tools/sound_synth.py layers).
  Default times: beds cover the whole shot (and run on across consecutive shots that list them); `tick` runs are spaced
  like the touch count ("1 · 2 · 3" in the first half of the shot); other one-shots are spread over the shot in list order,
  the first on the cut. Exact times override this: film/<slug>/sound/cNN_cues.yml (written by the chunk sessions):
      c01_s002:
        lava_foot_crunch: 0.35        # seconds from the shot start
        tick: [0.10, 0.45, 0.80]      # a list for a name used several times
        steam_burst: {at: 1.2, g: -3} # g = extra dB
        +giant_footstep: 0.9          # '+' adds a cue that the shot table does not list
        -odometer_tick: null          # '-' drops a listed cue
        _music_gain: -3               # dB on the music during this shot
- MUSIC: the shot's `music` cue from tools/sound_synth.py; a cue plays on under the shots that list it (one continuous
  piece while the gaps are short), with crossfades between cues; `music: null` fades the music out.
- tools/voicecheck.py joins words across pauses under 0.6 s, so a hit placed in a short pause between two lines (an
  editing device of the reference) reads there as masking; the margins this script reports are measured on the words.
- Ducking: under the voice the music drops 9 dB, beds 12 dB, one-shots 6 dB (30 ms attack, 350 ms release); then an
  automatic guard pulls the whole background down wherever it comes within 14 dB of the voice (rule: >= 12 dB).
  `duck_world` (touch-count hum) and `mute_world` (silence, hard cut) in map.yml act on music and beds.
- Master: no saturation; loudness to -14 LUFS (pyloudnorm, BS.1770) with a look-ahead peak limiter on 4x oversampled
  peaks so the true peak stays <= -1.5 dBTP; checked again with ffmpeg ebur128.
"""
import sys, os, re, glob, json, math, hashlib, subprocess, inspect, argparse
import numpy as np, yaml
from scipy import signal
from scipy.ndimage import minimum_filter1d, maximum_filter1d
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sound_synth as SY

SR = SY.SR; FPS = 24
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = os.path.join(ROOT, 'sfx_library')
TARGET_LUFS, TP_CEIL = -14.0, -1.5
DUCK = {"music": 8.0, "bed": 11.0, "hit": 5.0}
MARGIN = 15.0            # the guard keeps the background this far under the voice; the check requires 12
MUSIC_LUFS = -23.0       # each music cue is set to this before ducking
MUSIC_TRIM = {'title_sting': 5, 'round_drums': 2, 'fight_drums_start': 2, 'tension_rise': 1, 'piano_note_low': -1,
              'music_box_warm': -1, 'comedy_pizzicato': -1, 'grief_low_drone': -1, 'drone_lava_low': 1}
VOICE_LUFS = -19.0
HARD_START = {'title_sting', 'fight_drums_start', 'round_drums', 'tension_rise', 'comedy_pizzicato'}

def db(x): return 10 ** (x / 20)
def log(*a):
    if not QUIET: print(*a, flush=True)
QUIET = False

# ------------------------------------------------------------------ io
_PCM = {}
def load(path):
    """any audio file -> stereo float64 at SR (cached)."""
    if path not in _PCM:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        x = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
        if not len(x): raise SystemExit(f'cannot read {path}')
        _PCM[path] = x
    return _PCM[path]
def resolve(f):
    if f.startswith('film/'): return os.path.join(ROOT, f)
    g = sorted(glob.glob(os.path.join(LIB, f + '*')))
    if len(g) != 1: raise SystemExit(f'map.yml: "{f}" matches {len(g)} files in sfx_library/')
    return g[0]
def write_wav(path, x):
    import soundfile as sf
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    sf.write(path, x.astype(np.float32), SR, subtype='PCM_24')

# ------------------------------------------------------------------ dsp
def rbj(kind, f0, gain_db=0.0, q=0.707):
    A = 10 ** (gain_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    if kind == 'peak':
        b = [1 + al * A, -2 * c, 1 - al * A]; a = [1 + al / A, -2 * c, 1 - al / A]
    return np.array(b) / a[0], np.array(a) / a[0]
def compress(x, thr_db, ratio=3.0, att=0.005, rel=0.08, knee=6.0):
    """feed-forward RMS compressor on 1 ms blocks (soft knee)."""
    n = len(x) // BLK * BLK; e = np.sqrt((x[:n] ** 2).mean(1).reshape(-1, BLK).mean(1)); e = np.concatenate([e, [e[-1] if len(e) else 0]])
    lv = 20 * np.log10(smooth_gain(e, 0.002, 0.03, 1000) + 1e-9); o = lv - thr_db
    gr = np.where(o <= -knee / 2, 0, np.where(o >= knee / 2, o * (1 - 1 / ratio), (o + knee / 2) ** 2 / (2 * knee) * (1 - 1 / ratio)))
    g = smooth_gain(db(-gr), att, rel, 1000)
    return x * to_samples(g, len(x))[:, None]
def eq_voice(x):
    x = SY.hp(x, 85, 2)
    for f0, g, q in ((3200, 3.0, 1.0), (250, -2.0, 1.0)):
        b, a = rbj('peak', f0, g, q); x = signal.lfilter(b, a, x, axis=0)
    return x
def lufs(x):
    import pyloudnorm as pyln
    if len(x) < SR * 0.5: x = np.concatenate([x, np.zeros((int(SR * 0.5), 2))])
    v = pyln.Meter(SR).integrated_loudness(x)
    return v if np.isfinite(v) else -70.0
def rms_db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
def fade(x, fi, fo):
    x = x.copy(); n = len(x)
    a = min(n, int(fi * SR)); b = min(n, int(fo * SR))
    if a > 0: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b > 0: x[n - b:] *= np.linspace(1, 0, b)[:, None]
    return x
def loop_to(x, n, xf=0.4):
    """loop x to n samples with crossfades."""
    if len(x) >= n: return x[:n]
    k = int(min(xf * SR, len(x) // 4)); out = x.copy()
    while len(out) < n:
        r = np.linspace(0, 1, k)[:, None]
        out = np.concatenate([out[:-k], out[-k:] * (1 - r) + x[:k] * r, x[k:]])
    return out[:n]
def resample_rate(x, rate):
    if abs(rate - 1) < 1e-3: return x
    from fractions import Fraction
    fr = Fraction(rate).limit_denominator(100)
    return signal.resample_poly(x, fr.denominator, fr.numerator, axis=0)
def smooth_gain(g, att, rel, rate):
    """one-pole smoothing of a gain curve sampled at `rate` Hz: falls with `att` s, rises with `rel` s."""
    a = math.exp(-1 / (att * rate)); r = math.exp(-1 / (rel * rate)); out = np.empty_like(g); y = g[0] if len(g) else 1
    for i, v in enumerate(g):
        c = a if v < y else r; y = c * y + (1 - c) * v; out[i] = y
    return out
BLK = 48                                   # 1 ms control blocks
def block_env(x):
    n = len(x) // BLK * BLK; m = np.abs(x[:n]).max(1).reshape(-1, BLK).max(1) if n else np.zeros(0)
    return m
def to_samples(gb, n):
    t = (np.arange(len(gb)) + 0.5) * BLK; return np.interp(np.arange(n), t, gb) if len(gb) else np.ones(n)

# ------------------------------------------------------------------ map -> cue audio
class SoundMap:
    def __init__(self, path):
        self.m = yaml.safe_load(open(path)); self.cache = {}; self.missing = set()
    def entry(self, name):
        if name not in self.m: return None
        e = dict(self.m[name]); seen = {name}
        while 'use' in e:
            u = e.pop('use')
            if u in seen or u not in self.m: break
            seen.add(u); base = dict(self.m[u]); base.update(e); e = base
        return e
    def layer(self, l, dur, bed, seed):
        if 'syn' in l:
            fn = SY.SFX[l['syn']]; p = dict(l.get('p') or {}); sig = inspect.signature(fn).parameters
            if bed and 'dur' in sig: p['dur'] = min(max(dur, 1.0), 60.0)
            if 'seed' in sig and 'seed' not in p: p['seed'] = seed
            x = SY.sfx(l['syn'], **p)
        else:
            path = resolve(l['f'])
            if not os.path.exists(path): raise FileNotFoundError(path)
            x = load(path)
            if 'pk' in l:
                lo, hi = (int(v * SR) for v in l['pk']); seg = np.abs(x[lo:hi]).max(1)
                ss = max(0, lo + int(np.argmax(seg)) - int(0.03 * SR)) if len(seg) else lo
            else:
                ss = int(l.get('ss', 0) * SR)
                if bed: ss = (ss + int(seed % 7 * 3.1 * SR)) % max(1, len(x) - int(2 * SR)) if len(x) > dur * SR + 4 * SR else ss
            x = x[ss:]
            if 'len' in l: x = fade(x[:int(l['len'] * SR)], 0.002, 0.03)
            if l.get('fi'): x = fade(x, l['fi'], 0)
        if 'rate' in l: x = resample_rate(x, l['rate'])
        if l.get('hp'): x = SY.hp(x, l['hp'], 2)
        if l.get('lp'): x = SY.lp(x, l['lp'], 2)
        if l.get('rev'): x = SY.reverb(x, 2.0, l['rev'])
        if bed:
            x = loop_to(x, int(dur * SR) + SR)
            x = x * db(-18 - rms_db(x))
        else:
            x = x / (np.abs(x).max() + 1e-9)
        x = x * db(l.get('g', 0))
        if 'rep' in l:
            n, every = l['rep']; r = np.random.default_rng(seed); out = np.zeros((len(x) + int(every * n * 1.1 * SR) + 1, 2))
            for k in range(int(n)):
                i = int((k * every * (1 + r.uniform(-0.08, 0.08)) if k else 0) * SR); out[i:i + len(x)] += x * db(r.uniform(-1.5, 1.5))
            x = out
        if l.get('at'):
            x = np.concatenate([np.zeros((int(l['at'] * SR), 2)), x])
        return x
    def render(self, name, dur=0.0, seed=0, bed=None):
        e = self.entry(name)
        if e is None:
            self.missing.add(name); return None, {}
        isbed = bool(e.get('bed')) if bed is None else bed
        key = (name, round(dur, 2) if isbed else 0, seed if isbed else 0)
        if key in self.cache: return self.cache[key], e
        layers = e.get('L') or []
        try:
            parts = [self.layer(l, dur, isbed, seed + k * 13) for k, l in enumerate(layers)]
        except FileNotFoundError:
            fb = e.get('fallback')
            if not fb: raise
            log(f'  note: {name}: file missing, using fallback'); e = {**e, **fb}; layers = fb['L']
            parts = [self.layer(l, dur, isbed, seed + k * 13) for k, l in enumerate(layers)]
        if not parts: self.cache[key] = None; return None, e
        n = max(len(p) for p in parts); x = np.zeros((n, 2))
        for p in parts: x[:len(p)] += p
        if isbed:
            x = x[:int(dur * SR) + SR]; x = x * db(-18 - rms_db(x[:max(1, int(dur * SR))]))
        else:
            x = x / (np.abs(x).max() + 1e-9)
        x = x * db(e.get('g', -12))
        self.cache[key] = x
        return x, e

# ------------------------------------------------------------------ timeline
def shot_times(shots, ext=None):
    """(start, length) of every shot on 24 fps frames; `ext` {shot id: s} lengthens shots (a scene's end card)."""
    t = 0.0; out = []
    for s in shots:
        nf = max(1, round(float(s['dur']) * FPS)); d = nf / FPS + (ext or {}).get(s['id'], 0.0); out.append((t, d)); t += d
    return out, t

TICKS = {'tick', 'tick_1', 'tick_2', 'tick_3'}
def default_times(names, dur, sm):
    """time inside the shot for each listed sfx (None for beds)."""
    slots = []; i = 0
    while i < len(names):
        e = sm.entry(names[i]) or {}
        if e.get('bed') or 'at' in e: slots.append(('fixed', [i])); i += 1; continue
        if names[i] in TICKS:
            j = i
            while j < len(names) and names[j] in TICKS: j += 1
            slots.append(('ticks', list(range(i, j)))); i = j; continue
        slots.append(('hit', [i])); i += 1
    moving = [s for s in slots if s[0] != 'fixed']; times = [None] * len(names)
    span = 0.75 * dur; k = 0
    for kind, idx in slots:
        if kind == 'fixed':
            e = sm.entry(names[idx[0]]) or {}
            a = e.get('at'); times[idx[0]] = 0.0 if e.get('bed') else (dur if a == 'end' else float(a))
            continue
        t0 = span * k / max(1, len(moving)); k += 1
        if kind == 'ticks':
            gap = min(0.34, max(0.12, 0.55 * dur / (len(idx) + 1)))
            t0 = max(t0, 0.06)
            for q, ii in enumerate(idx): times[ii] = t0 + q * gap
        else:
            times[idx[0]] = t0
    return times

def mix(fdir, shots, cues, quiet=False, stems_dir=None, label='mix'):
    global QUIET; QUIET = quiet
    sm = SoundMap(os.path.join(fdir, 'sound', 'map.yml'))
    times, total = shot_times(shots, (cues or {}).get('_ext'))
    N = int((total + 0.05) * SR)
    voice = np.zeros((N, 2)); hits = np.zeros((N, 2)); beds = np.zeros((N, 2)); mus = np.zeros((N, 2))
    world = np.ones(N)          # gain on music + beds (duck_world / mute_world)
    music_gain = np.zeros(N)    # dB per shot from cues `_music_gain`
    # ---- voice
    clipgain = {}; segs = []
    for s, (t0, d) in zip(shots, times):
        for au in s.get('audio') or []:
            path = os.path.join(fdir, 'lines', au['file'])
            if au['file'] not in clipgain:
                x = load(path); clipgain[au['file']] = VOICE_LUFS - lufs(eq_voice(x))
            x = load(path); seg = x[int(au['start'] * SR):int(au['end'] * SR)].copy()
            n = min(len(seg) // 2, int(0.008 * SR)); seg[:n] *= np.linspace(0, 1, n)[:, None]; seg[len(seg) - n:] *= np.linspace(1, 0, n)[:, None]
            i = int((t0 + au['at']) * SR)
            if i < 0: seg = seg[-i:]; i = 0
            m = min(len(seg), N - i)
            if m > 0: voice[i:i + m] += seg[:m] * db(clipgain[au['file']]); segs.append((i / SR, (i + m) / SR, s['id']))
    voice = eq_voice(voice)
    # voice bus: 3:1 above its own speech level, then a true-peak limiter 11 dB over the voice loudness,
    # so the master limiter never has to touch the voice (its distortion reads as masking)
    vl = lufs(voice) if np.abs(voice).max() > 0 else VOICE_LUFS
    voice = compress(voice, vl + 2.0, 3.0)
    voice = voice * db(VOICE_LUFS - (lufs(voice) if np.abs(voice).max() > 0 else VOICE_LUFS))
    voice = limit(voice, VOICE_LUFS + 10.5)
    # ---- sfx events
    events = []; cuts = []        # (time, name, gain_db, shot index)
    for k, (s, (t0, d)) in enumerate(zip(shots, times)):
        names = list(s.get('sfx') or []); ov = (cues or {}).get(s['id']) or {}
        drop = {n[1:] for n in ov if n.startswith('-')}
        tt = default_times(names, d, sm); used = {}
        for n, t in zip(names, tt):
            if n in drop: continue
            g = 0.0; o = ov.get(n)
            if o is not None:
                q = used.get(n, 0); used[n] = q + 1
                if isinstance(o, list): o = o[min(q, len(o) - 1)]
                if isinstance(o, dict): g = o.get('g', 0); o = o.get('at', t)
                t = float(o) if o is not None else t
            events.append((t0, d, t, n, g, k))
        for n, o in ov.items():
            if n.startswith('+'):
                for oo in (o if isinstance(o, list) else [o]):
                    g = 0
                    if isinstance(oo, dict): g = oo.get('g', 0); oo = oo.get('at', 0)
                    events.append((t0, d, float(oo or 0), n[1:], g, k))
        if '_music_gain' in ov: music_gain[int(t0 * SR):int((t0 + d) * SR)] = ov['_music_gain']
    # beds: merge consecutive shots
    bedspans = {}
    for t0, d, t, n, g, k in events:
        e = sm.entry(n) or {}
        if e.get('bed'):
            sp = bedspans.setdefault(n, [])
            if sp and sp[-1][2] >= k - 1 and sp[-1][2] != k: sp[-1][1] = t0 + d; sp[-1][2] = k
            elif not sp or sp[-1][2] != k: sp.append([t0, t0 + d, k, g])
    for n, sps in bedspans.items():
        for j, (a, b, _, g) in enumerate(sps):
            x, e = sm.render(n, b - a + 0.6, seed=int(hashlib.md5(f'{n}{j}{a:.1f}'.encode()).hexdigest()[:6], 16) % 997, bed=True)
            if x is None: continue
            x = fade(x[:int((b - a + 0.6) * SR)], 0.0 if a < 0.01 else 0.25, 0.6) * db(g)
            i = int(a * SR); m = min(len(x), N - i); beds[i:i + m] += x[:m]
    # one-shots, world ducks and mutes; a hard cut kills the tails of everything already sounding
    for t0, d, t, n, g, k in events:
        if n == 'hard_cut_silence': cuts.append(t0 + t)
    cuts.sort()
    for t0, d, t, n, g, k in sorted(events, key=lambda e: e[0] + e[2]):
        e = sm.entry(n)
        if e is None: sm.missing.add(n); continue
        if e.get('bed'): continue
        at = t0 + t
        if e.get('duck_world'):
            a, b = int(t0 * SR), int((t0 + d) * SR); world[a:b] = np.minimum(world[a:b], db(-e['duck_world']))
        if e.get('mute_world'):
            if n == 'hard_cut_silence':
                nxt = times[k + 1] if k + 1 < len(times) else (t0 + d, 0)
                a, b = int(at * SR), int((nxt[0] + nxt[1]) * SR)
            else: a, b = int(t0 * SR), int((t0 + d) * SR)
            r = int(0.03 * SR); world[a:b] = 0.0
            if n != 'hard_cut_silence': world[max(0, a - r):a] = np.minimum(world[max(0, a - r):a], np.linspace(1, 0, a - max(0, a - r)))
            world[b:b + r] = np.minimum(world[b:b + r], np.linspace(0, 1, len(world[b:b + r])))
        x, _ = sm.render(n)
        if x is None: continue
        nc = [c for c in cuts if c > at + 1e-3]
        if nc:
            L = int((nc[0] - at) * SR)
            if L < len(x): x = fade(x[:L], 0, 0.012)
        i = int(at * SR); m = min(len(x), N - i)
        if m > 0: hits[i:i + m] += x[:m] * db(g)
    for c in cuts:
        i = int(c * SR); r = int(0.012 * SR); beds[i:i + r] *= np.linspace(1, 0, len(beds[i:i + r]))[:, None]
    # ---- music: clusters of each cue, one continuous render per cluster, gated per shot
    occ = {}
    for k, (s, (t0, d)) in enumerate(zip(shots, times)):
        if s.get('music'): occ.setdefault(s['music'], []).append((t0, t0 + d))
    for name, spans in occ.items():
        if name not in SY.MUSIC: sm.missing.add('music:' + name); continue
        groups = [[spans[0]]]
        for sp in spans[1:]:
            (groups[-1].append(sp) if sp[0] - groups[-1][-1][1] < 8.0 else groups.append([sp]))
        for gi, grp in enumerate(groups):
            a, b = grp[0][0], grp[-1][1]
            seed = int(hashlib.md5(f'{name}{gi}'.encode()).hexdigest()[:6], 16) % 997
            x = SY.music(name, b - a + 1.0, seed)
            x = x * db(MUSIC_LUFS + MUSIC_TRIM.get(name, 0) - lufs(x[:int((b - a + 1) * SR)]))
            gate = np.zeros(len(x))
            for (p, q) in grp:
                i, j = int((p - a) * SR), int((q - a) * SR); gate[i:j] = 1
            # ramps: fade in 0.6 s (a hard start on the cut for stings and drums), fade out 0.8 s after the last shot
            fo = int(0.8 * SR); edges_on = np.where(np.diff(np.concatenate([[0], gate])) > 0)[0]
            edges_off = np.where(np.diff(np.concatenate([gate, [0]])) < 0)[0] + 1
            g2 = gate.copy()
            for o in edges_off: w = len(g2[o:o + fo]); g2[o:o + fo] = np.maximum(g2[o:o + fo], np.linspace(1, 0, w))
            for o in edges_on:
                fi = int((0.03 if (o == 0 and name in HARD_START) or (o == 0 and a < 0.01) else 0.6) * SR)
                w = len(g2[o:o + fi]); g2[o:o + fi] = np.minimum(g2[o:o + fi], np.linspace(0, 1, w))
            if name == 'title_sting': g2 = np.maximum(g2, np.r_[np.ones(min(len(g2), int(3.5 * SR))), np.zeros(max(0, len(g2) - int(3.5 * SR)))])
            x = x * g2[:, None]
            i = int(a * SR); m = min(len(x), N - i); mus[i:i + m] += x[:m]
    mus *= db(music_gain)[:, None]
    # ---- ducking under the voice
    ve = block_env(voice); act = (ve > db(-38)).astype(float)
    act = maximum_filter1d(act, 60)                                # bridge gaps under 60 ms between words
    act = np.maximum(act, np.r_[act[40:], np.zeros(min(40, len(act)))])   # look-ahead: the background is down 40 ms before a word
    duck = lambda dd: to_samples(smooth_gain(1 - act * (1 - db(-dd)), 0.03, 0.35, 1000), N)[:, None]
    wg = world[:, None]
    mus = mus * duck(DUCK['music']) * wg; beds = beds * duck(DUCK['bed']) * wg; hits = hits * duck(DUCK['hit'])
    # guard: background >= MARGIN dB under the voice in every 200 ms window where the voice speaks
    bg = mus + beds + hits; W = int(0.1 * SR); H = int(0.025 * SR); nb = max(1, (N - W) // H)
    gb = np.ones(N // BLK + 1)
    vf, bf = voice, bg              # full band, like tools/voicecheck.py
    for j in range(nb):
        a = j * H; v = rms_db(vf[a:a + W])
        if v < -42: continue
        over = rms_db(bf[a:a + W]) - (v - MARGIN)
        if over > 0:
            p, q = a // BLK, (a + W) // BLK; gb[p:q] = np.minimum(gb[p:q], db(-over))
    gb = smooth_gain(minimum_filter1d(gb, 30), 0.02, 0.3, 1000)
    bgain = to_samples(gb, N)[:, None]
    mus, beds, hits = mus * bgain, beds * bgain, hits * bgain
    out = voice + mus + beds + hits
    # ---- master
    out, info = master(out)
    gm = db(info['gain_db'])
    info['voice_margin'] = margins(voice * gm, (mus + beds + hits) * gm, segs, shots)
    info['missing'] = sorted(sm.missing); info['dur'] = total
    if stems_dir:
        for nm, x in (('voice', voice), ('music', mus), ('beds', beds), ('hits', hits)): write_wav(os.path.join(stems_dir, f'{label}_{nm}.wav'), x * gm)
    return out, info

def true_peak_env(x):
    """max |x| per 1 ms block on 4x oversampled audio, computed in 10 s pieces (memory)."""
    n = len(x); nb = n // BLK + 1; e = np.zeros(nb); P = 480 * BLK; pad = 64
    for a in range(0, n, P):
        lo = max(0, a - pad); seg = x[lo:min(n, a + P + pad)]
        up = np.abs(signal.resample_poly(seg, 4, 1, axis=0)).max(1)[(a - lo) * 4:]
        k = min(P, n - a) * 4; up = up[:k]; m = len(up) // (BLK * 4)
        b0 = a // BLK
        if m: e[b0:b0 + m] = up[:m * BLK * 4].reshape(-1, BLK * 4).max(1)
        if len(up) > m * BLK * 4: e[b0 + m] = max(e[b0 + m], up[m * BLK * 4:].max())
    return e
def limit(x, ceil_db):
    """look-ahead brickwall on 4x-oversampled peaks: 5 ms look-ahead, 80 ms release."""
    e = true_peak_env(x); c = db(ceil_db)
    need = np.minimum(1, c / np.maximum(e, 1e-9))
    need = minimum_filter1d(need, 11, origin=0)                 # look-ahead / hold 5 ms each side
    g = smooth_gain(need, 0.0005, 0.08, 1000); g = np.minimum(g, need)
    return x * to_samples(g, len(x))[:, None]
def master(x):
    g_total = 0.0
    for it in range(4):
        L = lufs(x); g = TARGET_LUFS - L; x = x * db(g); g_total += g
        x = limit(x, TP_CEIL - 0.2)
        if abs(lufs(x) - TARGET_LUFS) < 0.15: break
    tp = 20 * np.log10(true_peak_env(x).max() + 1e-12)
    return x, {'lufs': round(lufs(x), 2), 'true_peak_db': round(tp, 2), 'gain_db': g_total, 'clip_samples': int((np.abs(x) >= 1.0).sum())}

def margins(voice, bg, segs, shots):
    """voice minus background (dB, RMS over the speech of each line, 150 Hz high-pass)."""
    out = []; vf, bf = SY.hp(voice, 150), SY.hp(bg, 150)
    for a, b, sid in segs:
        i, j = int(a * SR), int(b * SR); v = vf[i:j]; w = bf[i:j]
        e = np.abs(v).max(1); m = e > db(-40)
        if m.sum() < SR * 0.05: continue
        out.append((sid, round(a, 2), round(rms_db(v[m]) - rms_db(w[m]), 1)))
    return out

def ffmpeg_check(path):
    r = subprocess.run(['ffmpeg', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); P = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r); LRA = re.findall(r'LRA:\s+(-?[\d.]+) LU', r)
    return {'ffmpeg_I': float(I[-1]) if I else None, 'ffmpeg_TP': float(P[-1]) if P else None, 'LRA': float(LRA[-1]) if LRA else None}

def report(info, out):
    m = info['voice_margin']; worst = sorted(m, key=lambda r: r[2])[:5]
    print(f"{out}: {int(info['dur'] // 60)}:{info['dur'] % 60:04.1f}  {info['lufs']} LUFS (ffmpeg {info.get('ffmpeg_I')}), true peak {info['true_peak_db']} dBTP (ffmpeg {info.get('ffmpeg_TP')}), LRA {info.get('LRA')}, clipped samples {info['clip_samples']}")
    if m: print(f"  voice over background: min {min(r[2] for r in m)} dB, median {np.median([r[2] for r in m]):.1f} dB over {len(m)} lines; lowest: {worst}")
    if info['missing']: print('  NOT IN map.yml:', ', '.join(info['missing']))

def load_cues(fdir, nums):
    """all cues of these chunks; a chunk's `_dur` (its picture is longer than its shot table) lengthens its last shot."""
    c = {'_ext': {}}
    for n in nums:
        p = os.path.join(fdir, 'sound', f'c{n:02d}_cues.yml')
        if not os.path.exists(p): continue
        d = yaml.safe_load(open(p)) or {}; dur = d.pop('_dur', None); c.update(d)
        if dur:
            shots = yaml.safe_load(open(os.path.join(fdir, 'shots', f'c{n:02d}.yml'))); tot = shot_times(shots)[1]
            if dur > tot: c['_ext'][shots[-1]['id']] = dur - tot
    return c

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('fdir'); ap.add_argument('chunk', type=int); ap.add_argument('out', nargs='?')
    ap.add_argument('--stems'); ap.add_argument('--quiet', action='store_true'); a = ap.parse_args()
    fdir = a.fdir.rstrip('/'); out = a.out or os.path.join(fdir, 'sound', 'out', f'c{a.chunk:02d}.wav')
    shots = yaml.safe_load(open(os.path.join(fdir, 'shots', f'c{a.chunk:02d}.yml')))
    x, info = mix(fdir, shots, load_cues(fdir, [a.chunk]), a.quiet, a.stems, f'c{a.chunk:02d}')
    write_wav(out, x); info.update(ffmpeg_check(out)); report(info, out)
    json.dump(info, open(out[:-4] + '.json', 'w'), indent=1)
