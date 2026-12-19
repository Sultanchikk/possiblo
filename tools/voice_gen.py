#!/usr/bin/env python3
"""Voice a film with the ElevenLabs API, with exact timing for every sentence.

usage (from the repo root):
  python3 tools/voice_gen.py film/<slug> --dry-run      # what would be voiced, and how many characters (credits)
  python3 tools/voice_gen.py film/<slug>                # voice everything that changed since the last run
  python3 tools/voice_gen.py film/<slug> --only n03,dex # only these units

Needs:
- film/<slug>/voices.yml: speaker → voice_id (and optional model and settings). See the template written on first run.
- An API key in the env var ELEVENLABS_API_KEY, or in ~/.config/possiblo/elevenlabs_key. Never put it in the repo.

What it makes, in film/<slug>/lines/:
- nNN.mp3: the narrator, one file per chunk, voiced in one call so the delivery flows.
- <speaker>_NN.mp3: every dialogue line, one call each. The neighbouring narration is sent as previous_text/next_text for context.
- timing.json: for every spoken sentence in script order: chunk, speaker, text, file, start, end (seconds in that file).
  The narrator's sentences are cut from the chunk file using the character alignment the API returns.
Units whose text and voice settings have not changed are skipped (cache.json), so a re-run after a script edit costs only the edited lines.
"""
import sys, os, re, json, hashlib, base64, urllib.request, urllib.error
import ssl
if os.environ.get('SSL_CERT_FILE'):   # cloud sessions: the proxy CA bundle
    CTX = ssl.create_default_context(cafile=os.environ['SSL_CERT_FILE'])
else:
    try:
        import certifi; CTX = ssl.create_default_context(cafile=certifi.where())   # python.org builds ship without CA certs
    except ImportError:
        CTX = ssl.create_default_context()
import yaml
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'skills', 'possiblo-script-style', 'scripts'))
import script_lint as L

API = 'https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128'
TEMPLATE = """# ElevenLabs voices for this film. voice_id: copy it from the ElevenLabs voice library ("ID" button).
defaults:
  model_id: eleven_multilingual_v2      # or eleven_v3 for audio tags like [sigh]
  voice_settings: {stability: 0.45, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true}
  speed: 0.95                           # the user wants a calm narrator (about 145 words per minute)
speakers:
%s"""

def key():
    k = os.environ.get('ELEVENLABS_API_KEY')
    p = os.path.expanduser('~/.config/possiblo/elevenlabs_key')
    if not k and os.path.exists(p): k = open(p).read().strip()
    if not k: sys.exit('No API key: set ELEVENLABS_API_KEY or write it to ~/.config/possiblo/elevenlabs_key')
    return k

def units(script):
    """Narrator chunk units and dialogue line units, in script order."""
    text = open(script, encoding='utf-8').read(); out = []
    for ch in re.split(r'(?m)^## Chunk ', text)[1:]:
        num = int(re.match(r'\d+', ch)[0]); narr = []; counts = {}
        lines = ch.split('\n')
        for i, l in enumerate(lines):
            m = re.match(r'^NARRATOR:\s*(.*)$', l)
            if m: narr.append((i, m[1].strip())); continue
            m = re.match(r'^DIALOGUE \(([^,)]+)(?:,\s*([^)]*))?\):\s*(.*)$', l)
            if m:
                spk = re.sub(r'[^a-z0-9]+', '_', m[1].lower().replace("'s ", ' ')).strip('_')
                prev = next((re.sub(r'^\w+[^:]*:\s*', '', x) for x in reversed(lines[:i]) if re.match(r'^(NARRATOR|DIALOGUE)', x)), '')
                nxt = next((re.sub(r'^\w+[^:]*:\s*', '', x) for x in lines[i + 1:] if re.match(r'^(NARRATOR|DIALOGUE)', x)), '')
                out.append(dict(kind='dialogue', chunk=num, speaker=spk, text=m[3].strip(), note=m[2], prev=prev, next=nxt, pos=[i]))
        pos = [i for i, t in narr for _ in L.sentences(t)]           # script line of every narrator sentence
        out.append(dict(kind='narrator', chunk=num, speaker='narrator', text=' '.join(t for _, t in narr), pos=pos))
    # name dialogue files per speaker in story order
    n = {}
    for u in out:
        if u['kind'] == 'dialogue':
            n[u['speaker']] = n.get(u['speaker'], 0) + 1; u['id'] = f"{u['speaker']}_{n[u['speaker']]:02d}"
        else: u['id'] = f"n{u['chunk']:02d}"
    return out

def call(vid, body, k):
    req = urllib.request.Request(API.format(vid=vid), data=json.dumps(body).encode(), method='POST',
                                 headers={'xi-api-key': k, 'Content-Type': 'application/json', 'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=300, context=CTX) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e: sys.exit(f'ElevenLabs error {e.code}: {e.read().decode()[:400]}')

def sentence_times(text, al):
    """Start and end, in seconds, of every sentence in text, from the character alignment."""
    chars, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    joined = ''.join(chars); res = []; pos = 0
    for s in L.sentences(text):
        i = joined.find(s[:12], pos)
        if i < 0: i = pos
        j = min(len(chars) - 1, i + len(s) - 1)
        res.append((s, round(st[i], 3), round(en[j], 3))); pos = j + 1
    return res

def main():
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(2)
    fdir = a[0].rstrip('/'); script = f'{fdir}/script.md'; ldir = f'{fdir}/lines'; os.makedirs(ldir, exist_ok=True)
    dry = '--dry-run' in a; only = set(a[a.index('--only') + 1].split(',')) if '--only' in a else None
    us = units(script)
    vpath = f'{fdir}/voices.yml'
    if not os.path.exists(vpath):
        spk = sorted(set(u['speaker'] for u in us), key=lambda s: (s != 'narrator', s))
        open(vpath, 'w').write(TEMPLATE % ''.join(f'  {s}: {{voice_id: ""}}\n' for s in spk))
        print(f'wrote {vpath}: fill in a voice_id for each speaker, then run again');
        if not dry: sys.exit(1)
    V = yaml.safe_load(open(vpath)); D = V.get('defaults', {}); S = V.get('speakers', {})
    TAGS = V.get('tags') or {}; NTAGS = V.get('narrator_tags') or {}
    cpath = f'{ldir}/cache.json'; cache = json.load(open(cpath)) if os.path.exists(cpath) else {}
    todo, chars = [], 0
    for u in us:
        cfg = {**D, **(S.get(u['speaker']) or {})}
        txt = u['text']
        if u['id'] in TAGS: txt = f"{TAGS[u['id']]} {txt}"          # audio tag per dialogue line (voices.yml `tags`)
        if u['kind'] == 'narrator':
            for sent, tag in NTAGS.items():                              # audio tag before a narrator sentence (`narrator_tags`)
                if sent in txt: txt = txt.replace(sent, f'{tag} {sent}', 1)
        body = {'text': txt, 'model_id': cfg.get('model_id', 'eleven_multilingual_v2'),
                'voice_settings': {**cfg.get('voice_settings', {}), **({'speed': cfg['speed']} if 'speed' in cfg else {})}}
        if u['kind'] == 'dialogue' and cfg.get('model_id', '').startswith(('eleven_multilingual', 'eleven_turbo', 'eleven_flash')):   # context stitching: older models only
            body['previous_text'], body['next_text'] = u['prev'], u['next']
        h = hashlib.sha1(json.dumps([cfg.get('voice_id'), body], sort_keys=True).encode()).hexdigest()
        u['hash'], u['body'], u['vid'] = h, body, cfg.get('voice_id')
        if only:                                   # --only re-voices the named units even if cached (a bad take)
            if u['id'] not in only and u['speaker'] not in only: continue
        elif cache.get(u['id']) == h and os.path.exists(f"{ldir}/{u['id']}.mp3"): continue
        todo.append(u); chars += len(body['text'])
    missing = sorted(set(u['speaker'] for u in todo if not u['vid']))
    print(f"{len(us)} units; {len(todo)} to voice; {chars} characters" + (f"; no voice_id yet for: {', '.join(missing)}" if missing else ''))
    if dry:
        for u in todo: print(f"  {u['id']:16} {len(u['text']):5} ch  {u['text'][:70]}")
        return
    if missing: sys.exit('fill voices.yml first')
    k = key()
    for u in todo:
        r = call(u['vid'], u['body'], k)
        open(f"{ldir}/{u['id']}.mp3", 'wb').write(base64.b64decode(r['audio_base64']))
        json.dump(r.get('alignment') or r.get('normalized_alignment'), open(f"{ldir}/{u['id']}.align.json", 'w'))
        cache[u['id']] = u['hash']; json.dump(cache, open(cpath, 'w'), indent=1)
        print('voiced', u['id'])
    # timing.json in script order
    T = []
    for u in us:
        ap = f"{ldir}/{u['id']}.align.json"
        if not os.path.exists(ap): continue
        al = json.load(open(ap))
        for k, (s, t0, t1) in enumerate(sentence_times(u['text'], al)):
            line = u['pos'][min(k, len(u['pos']) - 1)]
            T.append(dict(chunk=u['chunk'], line=line, speaker=u['speaker'], text=s, file=f"{u['id']}.mp3", start=t0, end=t1))
    T.sort(key=lambda t: (t['chunk'], t['line'], t['start']))
    json.dump(T, open(f'{ldir}/timing.json', 'w'), indent=1)
    print(f"timing.json: {len(T)} sentences, {sum(t['end'] - t['start'] for t in T) / 60:.1f} min of speech")
    import subprocess; subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'refine_cuts.py'), os.path.dirname(ldir)], check=True)

if __name__ == '__main__': main()
