# Sound for a proto/ chapter page: voice from lines/, SFX cues from the page's shots.js, music beds from the shot table,
# ducking under the voice, -14 LUFS master, muxed onto the rendered picture.
# usage: python3 proto/lib/mix.py <chapter dir> --picture pic.mp4 [--out out.mp4]
#   chapter dir holds build.json ({film, chapter, files}) and shots.js with one line `const SFX = {"<shot id>": [[t, "cue", dB], ...]};`
#   A hard-cut cue silences only the sounds that started earlier in the same shot; later cues in that shot still play.
import sys, os, re, json, glob, subprocess, hashlib, numpy as np, yaml
SR, FPS = 48000, 30
A = sys.argv[1:]; CDIR = os.path.abspath(A[0]); opt = lambda k, d=None: A[A.index('--' + k) + 1] if '--' + k in A else d
BJ = json.load(open(f'{CDIR}/build.json')); CH, SLUG = BJ['chapter'], BJ['film']; ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PIC = opt('picture')
FILM, LIB, ENG = f'{ROOT}/film/{SLUG}', f'{ROOT}/sfx_library', f'{ROOT}/engine3'
OUT = os.path.abspath(opt('out', f'{CDIR}/out/{CH}.mp4'))
CACHE = os.path.expanduser('~/.cache/possiblo_audio'); os.makedirs(CACHE, exist_ok=True)
shots = yaml.safe_load(open(f'{FILM}/shots/{CH}.yml'))
t = 0.0
for s in shots: s['n'] = int(round(s['dur'] * FPS)); s['T0'] = t; t += s['n'] / FPS
TOTAL = t; NS = int(TOTAL * SR) + SR
db = lambda v: 10 ** (v / 20)

def load(p, filt=None):
    key = hashlib.md5((p + str(filt)).encode()).hexdigest()[:16]; c = f'{CACHE}/{key}.f32'
    if not os.path.exists(c):
        cmd = ['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR)] + (['-af', filt] if filt else []) + ['-f', 'f32le', c]; subprocess.run(cmd, check=True)
    return np.fromfile(c, np.float32)
def norm(x): return x / (np.abs(x).max() + 1e-9)
def env(x, w=0.01): k = max(1, int(w * SR)); return np.sqrt(np.convolve(x * x, np.ones(k) / k, 'same'))
def peak_at(x, lo=0, hi=None):
    e = env(x, 0.005); a, b = int(lo * SR), int((hi or len(x) / SR) * SR); return a + int(np.argmax(e[a:b]))
def fade(x, fi=0.01, fo=0.05):
    x = x.copy(); n = len(x); a, b = min(n, int(fi * SR)), min(n, int(fo * SR))
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b)
    return x
def put(bus, x, t0, gain=1.0):
    i = int(t0 * SR)
    if i < 0: x = x[-i:]; i = 0
    j = min(len(bus), i + len(x));
    if j > i: bus[i:j] += x[:j - i] * gain

# ---------------------------------------------------------------- synth helpers (bell, ticks, drones, music)
def tone(f, d, partials=((1, 1),), decay=1.5, att=0.003):
    n = int(d * SR); tt = np.arange(n) / SR; y = sum(a * np.sin(2 * np.pi * f * k * tt) for k, a in partials)
    return (y * np.exp(-tt * decay) * np.minimum(1, tt / att)).astype(np.float32)
def noise(d, seed=1): return np.random.default_rng(seed).standard_normal(int(d * SR)).astype(np.float32)
def lp(x, fc):  # one-pole low-pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    from scipy.signal import lfilter; return lfilter([1 - a], [1, -a], x).astype(np.float32)
def bell(): return norm(tone(1180, 2.5, ((1, 1), (2.76, 0.5), (5.4, 0.25), (8.9, 0.1)), decay=2.2))
def tick(): return norm(lp(noise(0.03, 7), 4000) * np.exp(-np.arange(int(0.03 * SR)) / SR * 180).astype(np.float32))
def thump(f=42, d=0.5): return norm(tone(f, d, ((1, 1), (2, 0.3)), decay=7, att=0.002))
def coin_ring(): return norm(tone(3400, 1.2, ((1, 1), (2.32, 0.6), (4.1, 0.3)), decay=3.5, att=0.0005))
def heartbeat():
    hb = load(f'{LIB}/heartbeat/fs232481_RWHeart.wav.ogg'); p = peak_at(hb); return norm(hb[max(0, p - int(0.12 * SR)):p + int(0.45 * SR)])
def drone(d, f=55, seed=3, bright=0.0):
    n = int(d * SR); tt = np.arange(n) / SR; y = np.zeros(n, np.float32)
    for k, (m, a) in enumerate(((1, 1), (1.5, 0.35), (2.0, 0.4), (3.0, 0.12 + bright))):
        y += a * np.sin(2 * np.pi * f * m * (1 + 0.002 * k) * tt + k) * (0.75 + 0.25 * np.sin(2 * np.pi * (0.07 + 0.03 * k) * tt + k))
    y += 0.25 * lp(noise(d, seed), 180) ; return norm(y)
def pulse(d, bpm=60, f=44):
    y = np.zeros(int(d * SR), np.float32); th = thump(f, 0.6)
    for k in range(int(d * bpm / 60) + 1): put(y, th, k * 60 / bpm, 1.0)
    return norm(y)
def piano(d, notes, every=1.6, seed=5, warm=False):
    y = np.zeros(int(d * SR) + SR * 4, np.float32); r = np.random.default_rng(seed)
    for k in range(int(d / every) + 1):
        f = notes[r.integers(len(notes))]; put(y, tone(f, 4.0, ((1, 1), (2, 0.45), (3, 0.2), (4, 0.08)), decay=1.1 if not warm else 0.8, att=0.004), k * every, 0.8)
        if warm and k % 2 == 0: put(y, tone(f / 2, 4.0, ((1, 1), (2, 0.3)), decay=0.7), k * every, 0.5)
    return norm(y[:int(d * SR)])
def strings(d, chord, rise=False):
    n = int(d * SR); tt = np.arange(n) / SR; y = np.zeros(n, np.float32)
    for f in chord:
        for det in (-0.004, 0, 0.0045): y += np.sin(2 * np.pi * f * (1 + det) * tt + 0.7 * np.sin(2 * np.pi * 5.2 * tt)) * 0.33
    envl = np.minimum(1, tt / 1.5) * (np.minimum(1, (tt / d) ** 2 * 2 + 0.3) if rise else 1); return norm(lp(y * envl, 1800))
def drums(d, bpm=96, build=False):
    y = np.zeros(int(d * SR), np.float32); kick = thump(55, 0.4); sn = norm(lp(noise(0.25, 9), 2500) * np.exp(-np.arange(int(0.25 * SR)) / SR * 18))
    b = 60 / bpm
    for k in range(int(d / b) + 1):
        g = (0.5 + 0.5 * k * b / d) if build else 1.0; put(y, kick, k * b, g)
        if k % 2: put(y, sn, k * b, 0.5 * g)
    return norm(y)
A_MIN = [220.0, 261.6, 293.7, 329.6, 392.0, 440.0]; WARM = [196.0, 246.9, 293.7, 329.6, 392.0, 493.9]
def music(name, d):
    n = name.lower()
    if 'title_hit' in n or 'drum_hit' in n or 'tension_hit' in n: y = np.zeros(int(d * SR), np.float32); put(y, thump(38, 2.5), 0.05); put(y, drone(min(d, 3.5), 41), 0.05, 0.4); return norm(y), -10
    if 'silence' in n: return np.zeros(int(d * SR), np.float32), -60
    if 'drum' in n or 'rhythm' in n or 'beat' in n: return drums(d, 112 if 'city' in n else 92, build='build' in n), -16
    if 'pulse' in n or 'heartbeat' in n or 'tick' in n: return pulse(d, 64 if 'heart' in n else 76), -15
    if 'string' in n or 'swell' in n or 'victory' in n: return strings(d, [220, 277.2, 329.6] if 'victory' in n else [146.8, 220, 261.6], rise='rise' in n or 'swell' in n or 'victory' in n), -20
    if 'piano' in n or 'nana' in n or 'warm' in n or 'morning' in n or 'flashback' in n or 'motif' in n:
        return piano(d, WARM if ('warm' in n or 'nana' in n or 'morning' in n or 'flashback' in n or 'motif' in n) else A_MIN, every=2.2 if 'slow' in n or 'single' in n else 1.5, warm='warm' in n or 'nana' in n), -19
    if 'underwater' in n: return norm(lp(drone(d, 40), 300)), -18
    if 'rain' in n: return drone(d, 49), -22
    if 'hospital' in n or 'quiet' in n: return drone(d, 73, bright=0.1), -26
    return drone(d, 49 if 'cold' in n else 55), -20      # drone_cold_open, tension_low, low_drone, explainer_low, ...

# ---------------------------------------------------------------- SFX cue resolver: (sample, kind 'bed'|'hit', gain dB)
F = lambda p: f'{LIB}/{p}'
def S(p, a=0, b=None, peak=False):
    x = load(F(p)); x = x[int(a * SR):int(b * SR) if b else None]
    if peak: p0 = peak_at(x); x = x[max(0, p0 - int(0.03 * SR)):]
    return norm(x)

import glob as _glob, zlib as _zlib
def OS(prefix, n=12):   # one-shot variants cut by tools/slice_oneshots.py: a list; each cue picks one by (shot, time)
    fs = sorted(_glob.glob(f'{LIB}/oneshots/{prefix}_*.ogg'))[:n]; return [fade(load(f), 0.001, 0.03) for f in fs]
RULES = [
    # cartoon foley (user 2026-12-10: every hit and every movement has a sound)
    (r'^step_run|run_steps', lambda: OS('step_wood_run'), 'hit', -14),
    (r'^step_toon|^hop', lambda: OS('step_cartoon'), 'hit', -14),
    (r'^step', lambda: OS('step_wood'), 'hit', -16),
    (r'^swish_big|^swing', lambda: OS('swish'), 'hit', -10),
    (r'^swish|^arm_swish|^move_swish', lambda: OS('swish_vocal'), 'hit', -14),
    (r'^punch_toon|^bop', lambda: OS('punch_cartoon'), 'hit', -8),
    (r'^punch_light|^jab_hit', lambda: OS('punch_woop'), 'hit', -10),
    (r'^cloth|^rustle|^grab', lambda: OS('cloth'), 'hit', -16),
    (r'^leather|^glove_up', lambda: OS('cloth_leather'), 'hit', -16),
    (r'^pat\b|^pat_', lambda: OS('pat'), 'hit', -14),
    (r'^bonk', lambda: S('cartoon/fs882289_Cartoon_Bonk_Head_Hit.ogg', peak=True), 'hit', -10),
    (r'^boing', lambda: S('cartoon/fs882272_Cartoon_Boing.ogg', peak=True), 'hit', -12),
    (r'^zip|^snap_move', lambda: [S('cartoon/fs541506_Cartoon_Quick_Zip.ogg', peak=True), S('cartoon/fs541507_Cartoon_Quick_Zip_02.ogg', peak=True)], 'hit', -6),
    (r'^pop_in|^pop\b', lambda: S('cartoon/fs824189_Pop_in_sfx.ogg', peak=True), 'hit', -14),
    (r'^fist_hit|^nose_pop', lambda: S('cartoon/fs817287_FistHit.ogg', peak=True), 'hit', -8),
    (r'^slip', lambda: S('cartoon/fs495646_Retro_Slipping.ogg', peak=True), 'hit', -14),
   # first match wins: (regex, maker, kind, gain dB)
    (r'silence|hard_cut|tape_stop|gym_falls_silent|gym_silent', lambda: None, 'cut', 0),
    (r'heartbeat|heart_?beat', heartbeat, 'beat', -6),
    (r'sonar_ping|sonar', lambda: lp(S('sonar/fs653896_Submarine_sonar_ping.ogg', peak=True), 4000), 'hit', -14),
    (r'heart_monitor|beep|buzzer', lambda: S('room/fs148897_Heart_Monitor_Beep.ogg', 0, 3), 'bed', -22),
    (r'crowd_roar_huge|crowd_explode|crowd_roar_wall|crowd_cheer', lambda: S('arena/fs829453_CRWDReac-SOCCER_Millerntor_Stadium_Crowd_Reaction_Excited_01.ogg', 2, 14), 'bed', -8),
    (r'crowd_gasp', lambda: S('arena/fs763993_CRWDReac_Crowd_Gasping_In_Surprise_Voiced_02_ShaneVincent_GS.ogg', peak=True), 'hit', -8),
    (r'through_water|crowd_.*muffled|crowd_muffled|crowd_far|crowd_rumble|crowd_low|crowd_distant|crowd_fade', lambda: lp(S('arena/fs706497_Rogers_Arena_-_NHL_game_atmosphere.ogg', 5, 35), 500), 'bed', -16),
    (r'crowd', lambda: S('arena/fs130568_RoaringCrowd.wav.ogg'), 'bed', -10),
    (r'ring_bell|round_bell|radio_bell|^bell', bell, 'hit', -6),
    (r'flash_pop|camera_flash|shutter|flash_pops', lambda: S('arena/fs337229_pentax_me_-_shutter_04.wav.ogg', peak=True), 'hit', -12),
    (r'slowmo_whoosh|whoosh_slow|whoosh_low|soft_whoosh|bag_whoosh|screen_whoosh', lambda: S('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg'), 'hit', -8),
    (r'whoosh|swish|glove_swish', lambda: S('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'), 'hit', -8),
    (r'heavy_impact|impact|replay_impact|jaw_crack|hit_low|glove_hit|deep_body_thud', lambda: S('boxing/fs348243_PUNCH-BOXING-02.wav.ogg', peak=True), 'hit', -4),
    (r'body_on|canvas_thump|body_fall|slide_down', lambda: S('boxing/fs438306_G24-07-Body_Fall_on_Wooden_Floor_with_Grunt.wav.ogg', peak=True), 'hit', -6),
    (r'bag_thud', lambda: S('boxing/fs497916_11.2_Punching_bag.WAV.ogg', peak=True), 'hit', -8),
    (r'pad_smack|glove_on_glove|glove_pop', lambda: S('boxing/fs755836_PRO_Boxing_Pads.ogg', peak=True), 'hit', -8),
    (r'velcro', lambda: S('boxing/fs447378_velcro_fastener_sound.ogg', 0, 1.5), 'hit', -12),
    (r'glove_creak|leather|grip_creak|knuckles_creak|rope_creak|chain_creak', lambda: S('gym/fs734598_Leather_-_Creak_soft.ogg', 0, 2.5), 'hit', -16),
    (r'chain_rattle', lambda: S('gym/fs453383_metal_shop_hoist_chains_thick_rattle_pull_on_track1.flac.ogg', 2, 5), 'hit', -18),
    (r'rope_tap|skip', lambda: S('boxing/fs210160_20131202_Springseil_H2nXY.wav.ogg'), 'bed', -14),
    (r'coin_roll|coin_spin|coin_scrape', lambda: S('coin/fs447462_flipping_a_small_coin.ogg'), 'hit', -10),
    (r'coins?_in_pocket|coin_clink|coins_in|pocket', lambda: S('coin/fs336576_coins_-_in_cloth_08.wav.ogg', peak=True), 'hit', -12),
    (r'coin_ring|coin_on_steel', coin_ring, 'hit', -12),
    (r'coin_hits_fast|coin_hits_cascade|coin_drops_seq', lambda: S('coin/fs235480_coin_drop_wood_floor_multiple_coins.wav.ogg', peak=True), 'hit', -8),
    (r'coin', lambda: S('coin/fs235483_coin_drop_wood_floor_1.wav.ogg', peak=True), 'hit', -6),
    (r'clock|tick', tick, 'tick', -18),
    (r'chalk', lambda: S('room/fs232418_blackboard3.wav.ogg', 0, 1.2), 'hit', -14),
    (r'radio', lambda: lp(S('gym/fs667576_AM_Radio_Scrubbing_Fast_Indeterminate_with_Interference.ogg', 3, 30), 2500), 'bed', -24),
    (r'tv_behind|tv_wall|muffled_tv', lambda: lp(S('gym/fs667576_AM_Radio_Scrubbing_Fast_Indeterminate_with_Interference.ogg', 3, 30), 900), 'bed', -30),
    (r'class_murmur|murmur|walla', lambda: lp(S('body/fs627214_walla_ext_russian_boys_laughing_joking_chatting.wav.ogg', 10, 40), 2500), 'bed', -24),
    (r'chair.*scrap|chair_drag|scrap.*chair', lambda: S('room/fs832998_Chair_Scrape.ogg', 0.7, 2.2), 'hit', -16),
    (r'desk_scrape|desk_drag|scrape', lambda: S('room/fs639280_Moving_dragging_a_desk.WAV.ogg', 1.0, 2.6), 'hit', -16),
    (r'plate|dish|bowl', lambda: S('house/fs420440_Plates_Set_Down.wav.ogg', 0.3, 1.3, peak=True), 'hit', -12),
    (r'room_tone|corridor|quiet',lambda: S('room/fs637805_room_tone_quiet_cellar_with_distant_noises.flac.ogg', 5, 60), 'bed', -24),
    (r'busy_gym', lambda: S('gym/fs370967_gym_ambience.ogg'), 'bed', -18),
    (r'rain|awning|drip', lambda: lp(noise(30, 11), 3500) * 0.5, 'bed', -26),
    (r'crickets', lambda: S('outdoor/fs268962_Cicada_Insects_8_26_13_8_06_PM.wav.ogg'), 'bed', -24),
    (r'traffic|street|car_pass|city', lambda: S('outdoor/fs413949_street_corner_side_street_quiet_night_distant_traffic_and_pe.ogg', 5, 60), 'bed', -22),
    (r'siren|ambulance', lambda: S('outdoor/fs574394_Siren_distant_comes_to_a_stop_city_Saint_John_191003.flac.ogg'), 'bed', -24),
    (r'dryer', lambda: S('outdoor/fs613182_Evil_clothes_dryer_close_.ogg'), 'bed', -26),
    (r'hum|scanner|fluor', lambda: S('room/fs776265_SFX-Room_Light_Fluroscent_Hum.ogg'), 'bed', -28),
    (r'laugh', lambda: S('body/fs627214_walla_ext_russian_boys_laughing_joking_chatting.wav.ogg', 10, 30), 'bed', -16),
    (r'tongue_click|click_tongue', lambda: S('body/fs573148_tongue_click.ogg', peak=True), 'hit', -6),
    (r'whisper', lambda: lp(S('body/fs542078_huff_and_puff.ogg', 0, 1.2), 2200), 'hit', -14),
    (r'hearing_aid|aid_hiss', lambda: (lambda n: (n - lp(n, 5000)) * 0.6)(noise(4, 13)), 'bed', -30),
    (r'wind_dust|dust|wind_gust|^wind$', lambda: lp(noise(6, 5), 700) * 0.8, 'bed', -22),
    (r'title_hit', lambda: S('boxing/fs348243_PUNCH-BOXING-02.wav.ogg', peak=True), 'hit', -4),
    (r'breath|exhale|huff|nose', lambda: S('body/fs542078_huff_and_puff.ogg', 0, 1.2), 'hit', -10),
    (r'footstep|shoe|slipper|shuffle|floor_creak|knee_creak', lambda: S('body/fs565716_Footsteps_Walking_On_Wooden_Floor_Medium_Pace.wav.ogg', 2, 4), 'hit', -18),
    (r'squeak', lambda: S('gym/fs68247_sneaker_skid.wav.ogg', 1, 2), 'hit', -18),
    (r'broom|sweep', lambda: S('gym/fs792417_Sweeping.ogg'), 'bed', -18),
    (r'paper|envelope|calendar|cardigan|blanket|cloth|bandage|knot|tighten|winding|unroll|rustle', lambda: S('room/fs272015_Crumpling_Paper.ogg', 0, 1.5), 'hit', -18),
    (r'door', lambda: S('room/fs728717_Door_Creaking.ogg', 1, 3), 'hit', -16),
    (r'switch|knob|button|click|lock|ui_|pen_|lamp_click|gavel|stamp', lambda: S('room/fs144269_lightSwitch.wav.ogg', peak=True), 'hit', -14),
    (r'cane', lambda: S('drum/fs742278_Ashboy34_-_Temple_block_-_Dirty_verb.ogg', peak=True), 'hit', -16),
    (r'drone|low_hiss|hiss|ringing|tone|whistle', lambda: drone(10, 61, bright=0.3), 'bed', -24),
    (r'pop|chime|ding', lambda: S('ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg', peak=True), 'hit', -18),
]
_cache = {}
def resolve(cue):
    for rx, mk, kind, g in RULES:
        if re.search(rx, cue):
            if rx not in _cache: _cache[rx] = mk()
            return _cache[rx], kind, g
    return None, 'none', 0

# ---------------------------------------------------------------- buses
VOX, FX, MUS = (np.zeros(NS, np.float32) for _ in range(3))
PAGE_SFX = {}
for _f in BJ['files']:   # every chapter file may hold one line `const SFX... = {...};` (merged)
    for _m in re.finditer(r'^const SFX\w* = (\{.*\});\s*$', open(f'{CDIR}/{_f}').read(), re.M): PAGE_SFX.update(json.loads(_m.group(1)))
VFILT = 'highpass=f=85,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=3'
unknown, cuts = set(), []
for s in shots:
    T0, D = s['T0'], s['n'] / FPS
    for a in s.get('audio') or []:
        x = load(f'{FILM}/lines/{a["file"]}', VFILT)[int(a['start'] * SR):int(a['end'] * SR)]
        r = np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2) + 1e-12) if np.any(np.abs(x) > 0.01) else 1
        put(VOX, fade(x, 0.005, 0.02), T0 + a['at'], 0.1 / r)
    ev = PAGE_SFX.get(s['id'])
    if ev is None: ev = [[0.0, c, 0] for c in (s.get('sfx') or [])]
    evs, scuts = [], []   # (start, samples, gain) for this shot; cut times
    for e in ev:
        tt, cue, g = e[0], e[1], (e[2] if len(e) > 2 else 0); x, kind, g0 = resolve(cue)
        if kind == 'none': unknown.add(cue); continue
        if kind == 'cut': scuts.append(tt); continue
        if kind == 'bed':
            L = int((D - tt + 0.3) * SR); y = np.tile(x, L // len(x) + 1)[:L]; evs.append((tt - 0.05, fade(y, 0.15, 0.25), db(g0 + g)))
        elif kind == 'beat':
            for k in range(max(1, int((D - tt) / 1.15))): evs.append((tt + 0.15 + k * 1.15, x, db(g0 + g)))
        elif kind == 'tick':
            for k in range(int((D - tt) / 0.5) + 1): evs.append((tt + k * 0.5, x, db(g0 + g)))
        else:
            if isinstance(x, list): x = x[_zlib.crc32(f"{s['id']}{tt:.3f}{cue}".encode()) % len(x)]
            evs.append((tt, fade(x[:int(4 * SR)], 0.002, 0.2), db(g0 + g)))
    for st0, y, gg in evs:   # a hard cut ends (12 ms ramp) every sound of this shot that started before it
        c = min([c for c in scuts if c > st0] or [None]) if scuts else None
        if c is not None:
            n = max(0, int((c - st0) * SR)); y = y[:n + int(0.012 * SR)].copy(); rr = min(len(y), int(0.012 * SR))
            if rr: y[-rr:] *= np.linspace(1, 0, rr)
        put(FX, y, T0 + st0, gg)
# music: consecutive shots with the same cue form one bed
runs = []
for s in shots:
    m = s.get('music');
    if not m: continue
    base = re.sub(r'_(in|out|end|hold|return|cut|button|stop)$', '', m)
    if runs and runs[-1][0] == base and abs(runs[-1][2] - s['T0']) < 1e-6: runs[-1][2] = s['T0'] + s['n'] / FPS
    else: runs.append([base, s['T0'], s['T0'] + s['n'] / FPS])
for name, a, b in runs:
    y, g = music(name, b - a + 0.6); put(MUS, fade(y, 0.4, 0.6), a, db(g))
# ducking: FX and music drop under the voice (30 ms attack, 350 ms release)
ve = env(VOX, 0.02); speak = (ve > 0.01).astype(np.float32)
from scipy.ndimage import maximum_filter1d
speak = maximum_filter1d(speak, int(0.3 * SR))   # hold the duck through the short gaps between words (no pumping mid-phrase)
from scipy.signal import lfilter
att, rel = np.exp(-1 / (0.03 * SR)), np.exp(-1 / (0.35 * SR))
d = np.zeros_like(speak); st = 0.0
step = 64
for i in range(0, len(speak), step):
    v = speak[i:i + step].max(); co = att if v > st else rel; st = co ** step * st + (1 - co ** step) * v; d[i:i + step] = st
DUCK = db(-20)
mix = VOX + (FX + MUS) * (1 - d * (1 - DUCK))
mix = mix[:int(TOTAL * SR)]
# voice-over-background check (every spoken second must be >= 12 dB above the bed)
bg = env((FX + MUS)[:len(mix)] * (1 - d[:len(mix)] * (1 - DUCK)), 0.4); vv = env(VOX[:len(mix)], 0.4); m = (vv > 0.02) & (ve[:len(mix)] > 0.03)   # only where a word is actually sounding (not the decay into a pause)
if m.any(): print(f'voice over bed: median {20 * np.log10(np.median(vv[m]) / (np.median(bg[m]) + 1e-9)):.1f} dB, worst 5% {20 * np.log10(np.percentile(vv[m] / (bg[m] + 1e-9), 5)):.1f} dB')
if m.any():
    r = 20 * np.log10(vv / (bg + 1e-9)); bad = m & (r < 12); secs = sorted(set((np.nonzero(bad)[0] // SR).tolist()))
    if secs: print('voice < 12 dB over bed at seconds:', secs[:40], f'({bad.sum() / m.sum() * 100:.1f}% of speech)')
if unknown: print('cues with no sound yet:', ', '.join(sorted(unknown)))
raw = np.clip(mix, -4, 4).astype(np.float32).tobytes()
me = subprocess.run(['ffmpeg', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=raw, capture_output=True).stderr.decode()
I = float([l for l in me.splitlines() if l.strip().startswith('I:')][-1].split()[1])
wav = OUT + '.wav'; os.makedirs(os.path.dirname(OUT), exist_ok=True)
gain = -14 - I
for it in range(4):   # the limiter eats loudness on peaky mixes: re-measure and nudge until within 0.3 LU of -14
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.89:attack=2:release=60:level=false', '-ar', '48000', wav], input=raw, check=True)
    chk = subprocess.run(['ffmpeg', '-i', wav, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True).stderr.decode()
    got = float([l for l in chk.splitlines() if l.strip().startswith('I:')][-1].split()[1])
    if abs(got + 14) < 0.3: break
    gain += -14 - got
print(f'master {got:.1f} LUFS')
# ---------------------------------------------------------------- mux onto the picture
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', PIC, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT], check=True)
print('wrote', OUT, f'{TOTAL:.2f} s')
