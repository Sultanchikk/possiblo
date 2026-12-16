#!/usr/bin/env python3
"""Possiblo script lint: the checks that can be counted. A script with ERRORs is not finished.

usage:  python3 script_lint.py script.md [--genre action_saga|science_power|social_comedy]
        python3 script_lint.py --tts tts.md
        --partial: a draft with only some chunks; film-level totals become INFO
Format: references/format.md. Thresholds come from the two references measured Dec 9 2026
(median sentence 7 words, about 21 sentences/min, spoken numbers every 6–10 s).
"""
import re, sys, statistics

WPM = 145
GENRES = {  # words (min, max), silent scenes (min, max), facts min
    'action_saga':   dict(words=(1700, 2600), silent=(0, 11), facts=6),
    'science_power': dict(words=(1700, 2500), silent=(0, 11), facts=8),
    'social_comedy': dict(words=(1400, 1900), silent=(0, 11), facts=2),
}
BANNED = [r'\bimagine\b', r'have you ever wondered', r'\bwow\b', r'\bsuddenly\b', r'\bin a world where\b',
          r'\blittle did\b', r'\bfelt (sad|happy|angry|scared)\b', r'\bvery\b', r'\breally really\b']
NUMWORDS = r'\b(\d[\d,.]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|twenty|thirty|forty|fifty|sixty|hundred|thousand|million|billion|half|third|quarter|twice)\b'

out = {'ERROR': [], 'WARN': [], 'INFO': []}
def rep(level, where, msg): out[level].append(f'{level:5} {where}: {msg}')

def sentences(t): return [s for s in re.split(r'(?<=[.?!:;…])\s+(?=[A-Z"“])', t.strip()) if s.strip()]
def wc(t): return len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'’,.-]*", t))

def lint_tts(path):
    inbox = '```' in open(path, encoding='utf-8').read()
    box = False
    for i, line in enumerate(open(path, encoding='utf-8'), 1):
        if line.strip().startswith('```'): box = not box; continue
        if inbox and not box: continue          # only the copyable boxes are spoken
        if '!' in line: rep('ERROR', f'line {i}', 'exclamation mark (ai33 rule)')
        if re.search(r'(?<![A-Za-z_])\d', line) and not line.lstrip().startswith(('#', '```')): rep('ERROR', f'line {i}', f'digits; write numbers as lowercase words: {line.strip()[:60]}')
    tags = len(re.findall(r'\[(laughter|sigh|whispering|sniff|gasp)\]', open(path, encoding='utf-8').read()))
    if tags > 6: rep('WARN', 'tts', f'{tags} TTS tags; use 3–6 per film')

def lint_script(path, genre_arg, partial=False):
    FL = 'INFO' if partial else 'ERROR'; FW = 'INFO' if partial else 'WARN'
    text = open(path, encoding='utf-8').read(); lines = text.split('\n')
    head = text.split('\n## Chunk', 1)[0]
    g = (re.search(r'^GENRE:\s*(\w+)', head, re.M) or [None, None])[1] or genre_arg
    if not g or g not in GENRES:
        rep('ERROR', 'header', f'GENRE missing or unknown ({g}); one of {list(GENRES)}'); g = 'science_power'
    G = GENRES[g]
    if not re.search(r'^RULE:\s*\S', head, re.M): rep('ERROR', 'header', 'RULE: missing (one sentence with a number)')
    elif not re.search(NUMWORDS, re.search(r'^RULE:(.*)$', head, re.M)[1], re.I): rep('WARN', 'header', 'RULE has no number')
    if not re.search(r'^COST:\s*\S', head, re.M): rep('ERROR', 'header', 'COST: missing (what the power takes)')
    oks = set(m.strip() for m in re.findall(r'^LINT-OK:\s*([\w-]+)', head, re.M))
    motifs = [m.strip() for m in (re.search(r'^MOTIFS:(.*)$', head, re.M) or [None, ''])[1].split(';') if m.strip()]
    if len(motifs) < 2: rep('ERROR', 'header', 'MOTIFS: list 2–3 motifs separated by ";"')

    chunks = re.split(r'\n(?=## Chunk)', text)[1:]
    if not chunks: rep('ERROR', 'file', 'no "## Chunk" sections'); return g, oks
    spoken_all, sent_lens, n_silent, n_facts, n_hold_s, n_silent_s, n_dialog = [], [], 0, 0, 0.0, 0.0, 0
    first_spoken_t = None
    for ci, ch in enumerate(chunks, 1):
        title = ch.split('\n', 1)[0].strip('# ').strip()
        where = f'chunk {ci}'
        body = ch.split('\n')[1:]
        if not any(l.startswith('QUESTION:') for l in body): rep('ERROR', where, 'no QUESTION: line (what this chunk opens)')
        beats = [l for l in body if re.match(r'^(NARRATOR|DIALOGUE|ACTION|SILENT SCENE|HOLD|CARD|FACT)\b', l)]
        if not beats: rep('ERROR', where, 'no beats'); continue
        last_narr = None; no_dur = no_sfx = 0
        for bi, l in enumerate(beats):
            m = re.match(r'^(NARRATOR|DIALOGUE \(([^)]*)\)|ACTION(?: \(([\d.–-]+) ?s\))?|SILENT SCENE(?: \(([\d.–-]+) ?s\))?|HOLD(?: \(([\d.–-]+) ?s\))?|CARD|FACT)[^:]*:\s*(.*)$', l)
            if not m: continue
            kind, body_t = m[1].split(' (')[0], m[6]
            loc = f'{where} "{body_t[:50]}"'
            if kind in ('NARRATOR', 'DIALOGUE'):
                spoken_all.append(body_t)
                if '!' in body_t: rep('ERROR', loc, 'exclamation mark')
                for b in BANNED:
                    if re.search(b, body_t, re.I): rep('WARN', loc, f'banned/weak phrase {b}')
                for s in sentences(body_t):
                    n = wc(s); sent_lens.append(n)
                    if n > 20: rep('ERROR' if n > 25 else 'WARN', loc, f'{n}-word sentence; split it (max about 20)')
                if kind == 'DIALOGUE':
                    n_dialog += 1
                    if wc(body_t) > 12: rep('WARN', loc, f'dialogue line {wc(body_t)} words (max 12)')
                if kind == 'NARRATOR': last_narr = bi
                if first_spoken_t is None: first_spoken_t = ci
            elif kind == 'ACTION':
                no_dur += not m[3]; no_sfx += 'SFX' not in body_t
                if m[3] and float(re.split(r'[–-]', m[3])[-1]) > 2: rep('WARN', loc, 'wordless ACTION over 2 s; play it under the voice (user 2026-12-16)')
            elif kind == 'SILENT SCENE':
                n_silent += 1
                if m[4] and float(re.split(r'[–-]', m[4])[-1]) > 2: rep('WARN', loc, 'silent scene over 2 s; play the action under the voice (user 2026-12-16)')
                if m[4]: n_silent_s += float(re.split(r'[–-]', m[4])[-1])
                else: rep('ERROR', loc, 'SILENT SCENE without a duration')
                nxt = [b for b in beats[bi + 1:] if not b.startswith(('CARD', 'HOLD', 'ACTION'))][:1]
                if not nxt or not nxt[0].startswith('NARRATOR'): rep('WARN', loc, 'SILENT SCENE not followed by a NARRATOR line that explains it')
            elif kind == 'HOLD':
                if m[5]: n_hold_s += float(re.split(r'[–-]', m[5])[-1])

            elif kind == 'FACT':
                n_facts += 1
                if not re.search(r'https?://\S+', body_t): rep('ERROR', loc, 'FACT without a source URL')
                if last_narr is None: rep('WARN', loc, 'FACT not after a NARRATOR line')
        if no_dur: rep('WARN', where, f'{no_dur} ACTION beats without a duration "(N s)"')
        if no_sfx: rep('WARN', where, f'{no_sfx} ACTION beats without SFX:')
    # film-level numbers
    words = sum(wc(t) for t in spoken_all)
    nsent = len(sent_lens)
    est = words / WPM * 60 + nsent * 0.4 + n_silent_s + n_hold_s
    rep('INFO', 'film', f'genre {g}; {words} spoken words, {nsent} sentences, median {statistics.median(sent_lens) if sent_lens else 0:.0f} words; '
        f'{n_silent} silent scenes ({n_silent_s:.0f} s), holds {n_hold_s:.0f} s, {n_dialog} dialogue lines, {n_facts} facts; estimate {int(est // 60)}:{int(est % 60):02d}')
    lo, hi = G['words']
    if not lo <= words <= hi: rep('WARN' if 'length' in oks else FL, 'film', f'{words} spoken words; {g} wants {lo}–{hi} (at {WPM} wpm)')
    if sent_lens and statistics.median(sent_lens) > 9: rep('ERROR', 'film', f'median sentence {statistics.median(sent_lens):.0f} words; references are 7')
    slo, shi = G['silent']
    if not slo <= n_silent <= shi: rep('WARN' if 'silent' in oks else FL, 'film', f'{n_silent} SILENT SCENEs; {g} wants {slo}–{shi}')
    if n_facts < G['facts']: rep('WARN' if 'facts' in oks else FL, 'film', f'{n_facts} FACT lines; {g} wants at least {G["facts"]}, each with a source')
    allspoken = ' '.join(spoken_all)
    nums = len(re.findall(NUMWORDS, allspoken, re.I)); mins = max(est / 60, 1)
    if nums / mins < 4: rep(FW if mins < 3 else 'WARN', 'film', f'{nums / mins:.1f} spoken numbers per minute; references have 6–10. Use numbers instead of adjectives')
    q = sum(s.rstrip().endswith('?') for s in sentences(allspoken))
    if q < 3: rep(FW, 'film', f'only {q} questions in narration and dialogue; references have 4–9')
    low = text.lower()
    for mo in motifs:
        k = low.count(mo.lower())
        if k < 3: rep(FL, 'motif', f'"{mo}" appears {k}× (needs plant, middle, payoff: at least 3)')
        else:
            pos = [i for i, c in enumerate(chunks) if mo.lower() in c.lower()]
            if pos[-1] - pos[0] < len(chunks) // 2: rep(FW, 'motif', f'"{mo}" lives only in chunks {pos[0] + 1}–{pos[-1] + 1}; pay it off later in the film')
    if not re.search(r'subscribe', allspoken, re.I): rep(FW, 'film', 'no premise-tied subscribe line')
    last = ' '.join(sentences(' '.join(spoken_all[-12:])))
    if '?' not in last and g != 'action_saga': rep(FW, 'ending', 'no question to the viewer near the end')
    return g, oks

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(2)
    if a[0] == '--tts': lint_tts(a[1])
    else:
        genre = a[a.index('--genre') + 1] if '--genre' in a else None
        lint_script(a[0], genre, '--partial' in a)
    for k in ('ERROR', 'WARN', 'INFO'):
        for m in out[k]: print(m)
    print(f'\n{len(out["ERROR"])} errors, {len(out["WARN"])} warnings')
    sys.exit(1 if out['ERROR'] else 0)
