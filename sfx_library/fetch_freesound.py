# Freesound: CC0-only search + download of the HQ preview (ogg). Token: env var FREESOUND_TOKEN, else ~/.config/possiblo/freesound.json (Mac), else the cloud proxy injects the network secret saved for freesound.org; never in the repo.
# usage (from sfx_library/): python3 fetch_freesound.py [list file]   (lines: category|query|max). Then commit the new files and LICENSES.tsv
import sys, json, os, re, ssl, time, urllib.request, urllib.parse, certifi
KF = os.path.expanduser('~/.config/possiblo/freesound.json')
K = os.environ.get('FREESOUND_TOKEN') or (json.load(open(KF))['token'] if os.path.exists(KF) else 'proxy-injected')
CTX = ssl.create_default_context(cafile=os.environ.get('SSL_CERT_FILE') or certifi.where())   # SSL_CERT_FILE: the cloud proxy's CA
H = {'Authorization': 'Token ' + K}
def get(url, auth=True):
    for k in range(5):
        try: time.sleep(2.5); return urllib.request.urlopen(urllib.request.Request(url, headers=H if auth else {}), context=CTX, timeout=60)
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(30 * (k + 1))
    raise SystemExit('rate limited')
BAD = re.compile(r'ATC|accident|disaster|victim|killed|news|speech|interview|music|song|loop beat', re.I)
for line in open(sys.argv[1] if len(sys.argv) > 1 else 'wanted_fs.txt'):
    if not line.strip() or line.startswith('#'): continue
    cat, q, mx = (line.strip().split('|') + ['3'])[:3]; mx = int(mx); os.makedirs(cat, exist_ok=True)
    p = urllib.parse.urlencode({'query': q, 'filter': 'license:"Creative Commons 0" duration:[0.2 TO 90]', 'sort': 'rating_desc',
                                'fields': 'id,name,username,license,duration,previews,url', 'page_size': 15})
    try: res = json.load(get('https://freesound.org/apiv2/search/text/?' + p))['results']
    except Exception as e: print('ERR', cat, q, e); continue
    got = 0
    for x in res:
        if BAD.search(x['name']): continue
        nm = re.sub(r'[^A-Za-z0-9._-]+', '_', x['name'])[:60]; dst = f'{cat}/fs{x["id"]}_{re.sub(r"_(wav|mp3|ogg|flac|aif+)$", "", nm, flags=re.I)}.ogg'
        if not os.path.exists(dst) or os.path.getsize(dst) == 0:   # download first, then write: a failed get must not leave an empty file
            data = get(x['previews']['preview-hq-ogg'], False).read(); open(dst, 'wb').write(data)
            open('LICENSES.tsv', 'a').write(f'{cat}\t{os.path.basename(dst)}\tCC0 (freesound, by {x["username"]})\t{x["url"]}\t{q}\n')
        print(cat, '|', q, '|', x['name'], round(x['duration'], 1)); got += 1
        if got >= mx: break
print('DONE')
