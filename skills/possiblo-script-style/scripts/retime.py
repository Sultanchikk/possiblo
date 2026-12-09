#!/usr/bin/env python3
"""Rewrite the (m:ss–m:ss) times in '## Chunk' headers from the lint's estimate. usage: python3 retime.py script.md"""
import re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import script_lint as L
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
parts = re.split(r'(?m)^(## Chunk \d+ — .*?)(?: \(\d+:\d\d–\d+:\d\d\))?$', s); out = [parts[0]]; t = 0.0
f = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
for i in range(1, len(parts), 2):
    title, body = parts[i], parts[i + 1]; sp = []; extra = 0.0
    for l in body.split('\n'):
        m = re.match(r'^(NARRATOR|DIALOGUE[^:]*):\s*(.*)', l)
        if m: sp.append(m[2])
        m = re.match(r'^(SILENT SCENE|HOLD) \(([\d.]+) ?s\)', l)
        if m: extra += float(m[2])
    d = sum(L.wc(x) for x in sp) / L.WPM * 60 + len(L.sentences(' '.join(sp))) * 0.4 + extra
    out += [f'{title} ({f(t)}–{f(t + d)})', body]; t += d
open(p, 'w', encoding='utf-8').write(''.join(out)); print('total', f(t))
