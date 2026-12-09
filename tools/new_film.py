#!/usr/bin/env python3
"""Start a new film the same way every time.

usage: python3 tools/new_film.py <folder_slug> "<Title>" <genre>            start a film and make it current
       python3 tools/new_film.py --next <folder_slug> "<Title>" <genre>     pre-production while another film is in production:
                                                                           the folder is created and listed under "Next films",
                                                                           the current film does NOT change
       python3 tools/new_film.py --promote <folder_slug>                    make a "Next films" entry the current film
  genre: action_saga | science_power | social_comedy

What it does:
1. Creates film/<slug>/ with script.md (header template), shots/ and lines/.
2. Rewrites film/CURRENT.md: the new film becomes current, and the old one moves to "Past films".
3. Checks CLAUDE.md and docs/HANDOFF.md for the old film's title, and fails if it finds it.
   They must stay film-agnostic, because agents read them first.
"""
import re, sys, os, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GENRES = ('action_saga', 'science_power', 'social_comedy')

def main():
    args = sys.argv[1:]; mode = 'new'
    if args and args[0] in ('--next', '--promote'): mode = args.pop(0)[2:]
    cur_p = os.path.join(ROOT, 'film', 'CURRENT.md'); cur = open(cur_p, encoding='utf-8').read()
    if mode == 'promote':
        if len(args) != 1: print(__doc__); sys.exit(2)
        slug = args[0]; m = re.search(r'^\| (.+?) \| `film/' + re.escape(slug) + r'/` \| (\w+) \|.*$', cur, re.M)
        if not m: sys.exit(f'{slug} is not listed under "Next films" in film/CURRENT.md')
        title, genre = m[1], m[2]; cur = cur.replace(m[0] + '\n', '').replace(m[0], '')
        open(cur_p, 'w', encoding='utf-8').write(cur)
    else:
        if len(args) != 3 or args[2] not in GENRES: print(__doc__); sys.exit(2)
        slug, title, genre = args
    if not re.fullmatch(r'[a-z0-9_]+', slug): sys.exit('slug: lowercase letters, digits and _ only')
    fdir = os.path.join(ROOT, 'film', slug)
    if mode != 'promote':
        if os.path.exists(fdir): sys.exit(f'{fdir} already exists')
        os.makedirs(os.path.join(fdir, 'shots')); os.makedirs(os.path.join(fdir, 'lines'))
        open(os.path.join(fdir, 'script.md'), 'w', encoding='utf-8').write(
            f'# {title}\nGENRE: {genre}\nRULE: \nCOST: \nMOTIFS: \n\nStory (premise card, awaiting approval):\n\n')
    if mode == 'next':
        row = f'| {title} | `film/{slug}/` | {genre} | pre-production: script and voices (started {datetime.date.today().isoformat()}) |'
        if '## Next films' not in cur:
            cur = cur.replace('## Past films', '## Next films (pre-production; production sessions ignore these)\n| Title | Folder | Genre | State |\n|---|---|---|---|\n' + row + '\n\n## Past films', 1)
        else:
            i = cur.index('## Next films'); j = cur.index('## Past films'); cur = cur[:j].rstrip('\n') + '\n' + row + '\n\n' + cur[j:]
        open(cur_p, 'w', encoding='utf-8').write(cur)
        print(f'created film/{slug}/ as a next film; the current film is unchanged'); return
    cur = open(cur_p, encoding='utf-8').read()
    old_title = re.search(r'\*\*Title\*\* \| (.+?) \|', cur)[1]
    old_dir = re.search(r'\*\*Folder\*\* \| `(.+?)` \|', cur)[1]
    nxt = cur.split('## Next films', 1)[1].split('## Past films')[0] if '## Next films' in cur else ''
    # 2. CURRENT.md
    past = cur.split('## Past films', 1)[1].strip().split('\n')
    head, rows = past[:2], past[2:]
    rows.insert(0, f'| {old_title} | `{old_dir}` | paused |')
    today = datetime.date.today().isoformat()
    new = f"""# Current film

This file is the only place that names the film being made now. `CLAUDE.md` and the docs never name a film. When a new film starts, run `python3 tools/new_film.py` (see `CLAUDE.md`), which rewrites this file.

| | |
|---|---|
| **Title** | {title} |
| **Folder** | `film/{slug}/` |
| **Genre** | {genre} (`skills/possiblo-script-style/genres/{genre}.md`) |
| **Started** | {today} |
| **Hero** | Kirito (approved 2D hoodie design) |

## Files
| Path | What | Status |
|---|---|---|
| `film/{slug}/script.md` | the script | premise card next (skill possiblo-script-style, step 1) |
| `film/{slug}/tts.md` | TTS sheets | not started |
| `film/{slug}/shots/` | shot tables and BIBLE.md | not started |

## Next steps
1. Follow the possiblo-script-style skill: premise card → beat outline → facts → script → lint → critic → TTS → shot tables.

""" + (('## Next films' + nxt).rstrip() + '\n\n' if any(l.startswith('| ') and not l.startswith('| Title |') for l in nxt.splitlines()) else '') + '## Past films\n' + '\n'.join(head + rows) + '\n'
    open(cur_p, 'w', encoding='utf-8').write(new)
    # 3. film-agnostic check
    bad = []
    for doc in ('CLAUDE.md', 'docs/HANDOFF.md'):
        p = os.path.join(ROOT, doc)
        if os.path.exists(p) and old_title.lower() in open(p, encoding='utf-8').read().lower(): bad.append(doc)
    print(f'created film/{slug}/; film/CURRENT.md now points to "{title}"; "{old_title}" moved to Past films')
    if bad:
        print('FIX: these docs still name the old film and must not name any film: ' + ', '.join(bad)); sys.exit(1)

if __name__ == '__main__': main()
