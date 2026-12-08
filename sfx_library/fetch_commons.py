# Search Wikimedia Commons for audio by keyword; keep only CC0 / public-domain files; download + log licence. usage: fetch_commons.py category "query" [max]
import sys, json, os, re, ssl, time, urllib.request, urllib.parse, certifi
CTX = ssl.create_default_context(cafile=certifi.where())
UA = {'User-Agent': 'PossibloSFXFetcher/1.0 (sound library builder)'}
def get(req, t):
    for k in range(6):
        try: time.sleep(6); return urllib.request.urlopen(req, timeout=t, context=CTX)
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(60 * (k + 1))
    raise SystemExit('rate limited')
def api(**p):
    p.update(format='json'); u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(p)
    return json.load(get(urllib.request.Request(u, headers=UA), 30))
cat, q, mx = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 4
r = api(action='query', generator='search', gsrsearch=f'{q} filetype:audio', gsrnamespace=6, gsrlimit=30, prop='imageinfo', iiprop='url|extmetadata|size')
pages = sorted(r.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 0)); got = 0
os.makedirs(cat, exist_ok=True); log = open('LICENSES.tsv', 'a')
for p in pages:
    ii = p['imageinfo'][0]; md = ii.get('extmetadata', {}); lic = md.get('LicenseShortName', {}).get('value', '')
    if not re.search(r'CC0|Public domain|PD', lic, re.I) or ii['size'] > 40e6: continue
    if re.search(r'ATC|accident|disaster|victim|killed|attack|news|speech|interview|Kobe|Bryant|LL-Q|pronunciation|Spoken|^File:En-|^File:[A-Z][a-z]-|Rokita|Act|cymbal|beat|\.mid', p['title'], re.I): continue   # no real tragedies / people
    name = re.sub(r'[^A-Za-z0-9._-]+', '_', p['title'][5:]); dst = f'{cat}/{name}'
    if not os.path.exists(dst): open(dst, 'wb').write(get(urllib.request.Request(ii['url'], headers=UA), 60).read())
    log.write(f'{cat}\t{name}\t{lic}\t{ii["descriptionurl"]}\n'); got += 1; print(cat, name, lic)
    if got >= mx: break
