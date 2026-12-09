#!/usr/bin/env python3
"""Build ai33 TTS sheets from a script in references/format.md format.

usage: python3 tts_sheets.py script.md out.md
Writes one narrator box per chunk (n1, n2, ...) and one box per character with all their lines in story order,
separated by "...". Delivery notes in the speaker tag, e.g. "DIALOGUE (Kirito, a whisper ...)", go to a notes line.
Then run: python3 script_lint.py --tts out.md
"""
import re, sys
from collections import OrderedDict

src, dst = sys.argv[1], sys.argv[2]
text = open(src, encoding='utf-8').read()
title = re.search(r'^# (.*)$', text, re.M)[1]
chunks = re.split(r'(?m)^## Chunk ', text)[1:]
narr, chars = [], OrderedDict()
for ch in chunks:
    num = int(re.match(r'\d+', ch)[0]); lines = []
    for l in ch.split('\n'):
        m = re.match(r'^NARRATOR:\s*(.*)$', l)
        if m: lines.append(m[1]); continue
        m = re.match(r'^DIALOGUE \(([^,)]+)(?:,\s*([^)]*))?\):\s*(.*)$', l)
        if m:
            name = m[1].strip(); chars.setdefault(name, []).append((num, m[3].strip(), m[2]))
    narr.append((num, ' '.join(lines)))

def slug(n): return re.sub(r'[^a-z0-9]+', '_', n.lower()).strip('_')
out = [f'# TTS sheets: {title}', '', 'ai33: expressive delivery, no exclamation marks, numbers as lowercase words.', '']
for num, t in narr:
    out += [f'## n{num}  (file: n{num}.wav)', '```', t, '```', '']
for name, ls in chars.items():
    nums = sorted(set(n for n, _, _ in ls))
    out += [f'## {name}  (file: {slug(name)}.wav; chunks {", ".join(map(str, nums))}; {len(ls)} lines)']
    notes = [f'line {i + 1}: {d}' for i, (_, _, d) in enumerate(ls) if d]
    if notes: out += ['Delivery: ' + '; '.join(notes)]
    out += ['```', ' ... '.join(t for _, t, _ in ls), '```', '']
open(dst, 'w', encoding='utf-8').write('\n'.join(out))
print(f'{dst}: {len(narr)} narrator boxes, {len(chars)} characters: ' + ', '.join(f'{k} ({len(v)})' for k, v in chars.items()))
