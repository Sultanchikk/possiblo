"""Generate sound effects (ElevenLabs SFX v3) and instrumental music (Suno) through the ai33.pro API.

Key: never in the repo. In the cloud the proxy injects the network secret saved for api.ai33.pro (header xi-api-key);
elsewhere set AI33_API_KEY.
usage:
  python3 tools/ai33_gen.py sfx   <out.mp3> <seconds> "<prompt>"          # 60 credits per second
  python3 tools/ai33_gen.py music <out_basename> "<description>"           # instrumental; Suno returns 2 takes: _a.mp3, _b.mp3
  python3 tools/ai33_gen.py batch <list.tsv>    # lines: sfx<TAB>out<TAB>seconds<TAB>prompt  |  music<TAB>out<TAB>-<TAB>description
Every file written is logged in sfx_library/LICENSES.tsv as generated (ai33.pro).
"""
import json, os, sys, time, urllib.error, urllib.request
from pathlib import Path

API = 'https://api.ai33.pro'
KEY = os.environ.get('AI33_API_KEY', 'proxy-injected')
LIB = Path(__file__).resolve().parents[1] / 'sfx_library'
UA = 'Mozilla/5.0 (compatible; possiblo-tools/1.0)'   # the default Python-urllib agent is refused (403) by the site's firewall


def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'xi-api-key': KEY, 'Content-Type': 'application/json', 'User-Agent': UA}, method='POST' if body is not None else 'GET')
    for k in range(6):   # the service answers 503 when busy: back off and retry
        try:
            return json.load(urllib.request.urlopen(req, timeout=120))
        except urllib.error.HTTPError as e:
            if e.code not in (502, 503, 504) or k == 5:
                raise
            time.sleep(10 * (k + 1))


def wait(task, limit=600):
    t0 = time.time()
    while time.time() - t0 < limit:
        r = call(f'/v1/task/{task}')
        if r.get('status') in ('done', 'error', 'failed'):
            return r
        time.sleep(4)
    raise SystemExit(f'timeout waiting for {task}')


def urls(meta):
    out = []
    def walk(x):
        if isinstance(x, dict):
            for k, v in x.items():
                if isinstance(v, str) and v.startswith('http') and ('audio' in k or v.split('?')[0].endswith('.mp3')):
                    out.append(v)
                else:
                    walk(v)
        elif isinstance(x, list):
            for v in x:
                walk(v)
    walk(meta)
    return list(dict.fromkeys(out))


def save(url, dst, kind, prompt):
    dst = Path(dst); dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_bytes(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=120).read())
    rel = dst.resolve().relative_to(LIB.resolve()) if LIB.resolve() in dst.resolve().parents else dst
    with open(LIB / 'LICENSES.tsv', 'a') as f:
        f.write(f'{Path(rel).parent}\t{dst.name}\tgenerated (ai33.pro, {kind})\t{API}\t{prompt[:200]}\n')
    print('saved', dst)


def sfx(out, sec, prompt):
    r = call('/v1/task/sound-effect', {'text': prompt, 'duration_seconds': float(sec), 'prompt_influence': .6, 'model_id': 'eleven_text_to_sound_v3'})
    d = wait(r['task_id'])
    if d['status'] != 'done':
        raise SystemExit(f'sfx failed: {d}')
    save(urls(d['metadata'])[0], out, 'ElevenLabs SFX v3', prompt)
    print('credits', d.get('credit_cost'), 'left', r.get('ec_remain_credits'))


def music(base, desc):
    r = call('/v1s/task/music-generation', {'create_mode': 'simple', 'gpt_description_prompt': desc, 'make_instrumental': True})
    d = wait(r['task_id'], 900)
    if d['status'] != 'done':
        raise SystemExit(f'music failed: {d}')
    us = urls(d.get('metadata', {}))
    for i, u in enumerate(us[:2]):
        save(u, f'{base}_{"ab"[i]}.mp3', 'Suno instrumental', desc)
    print('credits', d.get('credit_cost'), 'left', r.get('ec_remain_credits'))


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    if a[0] == 'sfx':
        sfx(a[1], a[2], a[3])
    elif a[0] == 'music':
        music(a[1], a[2])
    elif a[0] == 'batch':
        for line in open(a[1]):
            if not line.strip() or line.startswith('#'):
                continue
            kind, out, sec, prompt = line.rstrip('\n').split('\t')
            try:
                sfx(out, sec, prompt) if kind == 'sfx' else music(out, prompt)
            except Exception as e:
                print('ERR', out, e)
