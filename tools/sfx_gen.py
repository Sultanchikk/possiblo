#!/usr/bin/env python3
"""Generate sound effects on ai33 (ElevenLabs text-to-sound v3 behind ai33.pro): allowed for SFX (user 2026-12-19).
usage: python3 tools/sfx_gen.py list.txt      lines: name|prompt|seconds   (# comments)
Writes sfx_library/generated/ai33_<name>.mp3 and a line in sfx_library/LICENSES.tsv. Skips names that already exist.
Cost: 60 credits per second (ai33 API doc). Key: the cloud proxy injects it for api.ai33.pro (header xi-api-key);
on the Mac set AI33_KEY. Never put the key in the repo."""
import sys, os, json, time, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'sfx_library', 'generated'); os.makedirs(OUT, exist_ok=True)
KEY = os.environ.get('AI33_KEY', 'proxy-injected'); API = 'https://api.ai33.pro'
def call(method, path, body=None):
    req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body else None,
                                 headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(req, timeout=60))
jobs = []
for line in open(sys.argv[1]):
    if not line.strip() or line.startswith('#'): continue
    name, prompt, sec = [x.strip() for x in line.split('|')]
    dst = os.path.join(OUT, f'ai33_{name}.mp3')
    if os.path.exists(dst): print('exists', name); continue
    r = call('POST', '/v1/task/sound-effect', {'text': prompt, 'duration_seconds': float(sec), 'prompt_influence': 0.5, 'model_id': 'eleven_text_to_sound_v3'})
    jobs.append((name, prompt, dst, r['task_id'])); print('queued', name, r.get('ec_remain_credits'))
for name, prompt, dst, tid in jobs:
    for _ in range(60):
        t = call('GET', f'/v1/task/{tid}')
        if t['status'] == 'done': break
        if t['status'] in ('failed', 'error'): raise SystemExit(f'{name}: {t.get("error_message")}')
        time.sleep(3)
    data = urllib.request.urlopen(urllib.request.Request(t['metadata']['audio_url'], headers={'User-Agent': 'curl/8'}), timeout=120).read()   # the CDN refuses urllib's default agent; open(dst, 'wb').write(data)
    open(os.path.join(ROOT, 'sfx_library', 'LICENSES.tsv'), 'a').write(f'generated\t{os.path.basename(dst)}\tai33 / ElevenLabs text-to-sound v3 (generated for this channel)\t{API}\t{prompt}\n')
    print('done', name, t.get('credit_cost'), 'credits')
