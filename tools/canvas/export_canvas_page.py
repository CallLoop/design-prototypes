"""Export one page of the CL2 Design canvas to a GitHub Pages prototype.

The canvas artboards (.dc.html) are copied as they are and played by
dc-lite.js, so the published prototype is the same source as the canvas.

    python tools/canvas/export_canvas_page.py --src <canvas project dir> --page annual-bonus
        [--slug annual-bonus] [--subtitle "CWR-4846 · ..."]

--src is a folder holding the canvas files as the artifact serves them:
canvas.json, the *.dc.html artboards and ds/broadcast/... . The result goes
to <repo>/<slug>/ (index.html viewer, dc-lite.js, artboards, DS snapshot) and
is served at https://callloop.github.io/design-prototypes/<slug>/.
"""
import argparse
import json
import re
import shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent

IMPORT_RE = re.compile(r'<dc-import[^>]*\sname="([\w-]+)"')
ASSET_RE = re.compile(r'<(?:link|script)[^>]*\s(?:href|src)="((?!https?:|//|\./support\.js|support\.js)[^"]+)"')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', required=True, type=Path)
    ap.add_argument('--page', required=True, help='canvas page id, e.g. annual-bonus')
    ap.add_argument('--slug', help='folder / URL name (default: the page id)')
    ap.add_argument('--subtitle', default='')
    args = ap.parse_args()

    src: Path = args.src
    canvas = json.loads((src / 'canvas.json').read_text(encoding='utf-8'))
    page = next((p for p in canvas['pages'] if p['id'] == args.page), None)
    if not page:
        raise SystemExit(f"no page {args.page!r}; pages: {[p['id'] for p in canvas['pages']]}")
    slug = args.slug or args.page
    m = re.match(r'^(\d+)\s*·\s*(.+)$', page['name'])
    num, title = (m.group(1), m.group(2)) if m else ('', page['name'])

    boards = [(f, b) for f, b in canvas['boards'].items() if b.get('page') == args.page]
    boards.sort(key=lambda fb: (fb[1].get('y', 0), fb[1].get('x', 0)))
    if not boards:
        raise SystemExit(f'page {args.page} has no artboards')
    notes = [n['text'] for n in sorted(canvas.get('notes', {}).values(), key=lambda n: (n.get('y', 0), n.get('x', 0)))
             if n.get('page') == args.page and not str(n.get('kind', '')).startswith('title') and n.get('text')]

    out = REPO / slug
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)

    # artboards of the page plus everything they import, and the local assets they link
    todo = [f[:-len('.dc.html')] for f, _ in boards]
    seen, assets = set(), set()
    while todo:
        name = todo.pop()
        if name in seen:
            continue
        seen.add(name)
        path = src / f'{name}.dc.html'
        if not path.exists():
            raise SystemExit(f'missing {path} (download it from the canvas first)')
        html = path.read_text(encoding='utf-8')
        shutil.copyfile(path, out / path.name)
        todo += IMPORT_RE.findall(html)
        assets.update(ASSET_RE.findall(html))
    for a in sorted(assets):
        dst = out / a
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src / a, dst)
    shutil.copyfile(HERE / 'dc-lite.js', out / 'dc-lite.js')

    manifest = {
        'num': num, 'title': title, 'page': args.page, 'subtitle': args.subtitle, 'notes': notes,
        'boards': [{'name': f[:-len('.dc.html')], 'title': b.get('title') or f, 'w': b.get('w', 1280), 'h': b.get('h', 800),
                    'interactive': bool(b.get('is_interactive'))} for f, b in boards],
    }
    viewer = (HERE / 'viewer.html').read_text(encoding='utf-8')
    viewer = viewer.replace('__TITLE__', title.replace('&', '&amp;').replace('<', '&lt;'))
    viewer = viewer.replace('__MANIFEST__', json.dumps(manifest, ensure_ascii=False, indent=1).replace('</', '<\\/'))
    (out / 'index.html').write_text(viewer, encoding='utf-8', newline='\n')

    print(f'{out}: {len(boards)} artboards, {len(seen)} files, assets {sorted(assets)}')
    print(f'URL: https://callloop.github.io/design-prototypes/{slug}/')
    for f, b in boards:
        if b.get('is_interactive'):
            print(f"  #{f[:-len('.dc.html')]}  {b.get('title')}")


if __name__ == '__main__':
    main()
