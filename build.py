#!/usr/bin/env python3
"""Build the Verse Tiles app.  python3 build.py

Inputs:  src/template.html, src/install.js (keeping the app on a phone), src/i18n.js, src/i18n-more.js, src/i18n-life.js (the verses for each moment), src/i18n-groups.js (giving, and the groups after it), src/whole.js (a book's name and a verse's address never break across lines), src/lines.js (Chinese lines in a window break between words), src/figures.woff2 (the ten figures of the titles), src/meanings.js, src/avb.js (Malay verses), src/church.js (the number tiles, and the tools every tile is drawn with), src/pattern.js (how a pattern is woven), src/parts.js (its small pieces), src/weave-words.js, src/weave-books.js, src/weave-values.js and src/weave-new.js (every other tile), src/local.js (the Peranakan flowers), src/glaze.js (how a sign is glazed), src/ornament.js, src/books.js (book signs and clothing), src/values.js, src/words.js and src/wordlist.js (word tiles, and which words they stand for), src/promises.js, src/creed.js (the Apostles' Creed), src/news.js (the good news in seven tiles), src/themes.js (the Ten Commandments), src/bless.js (the blessings), src/tiles.js (the code, and laying a set), src/door.js (a finished verse framed like a Peranakan door), src/pdf.js (a page to print), src/match.js (which value fits a verse), src/unfit.js (verses that a tile stays off), src/quiet.js (the colours of mourning), src/keypic.js, src/app.js, src/counts.json
Outputs: index.html (the app), preview/index.html (same app for a private preview page: no offline worker, says where the real app is)
The verse text stays in text/*.txt so an app update never downloads it again.
"""
import base64, json, re, subprocess, sys, tempfile
from pathlib import Path

root = Path(__file__).parent
APP_URL = "https://stanleywoosweeleong.github.io/PeranakanBibleTiles/"
# the drawings from before the pattern tiles never run in the app, so they stay out of it (tools/slim.js proves that no tile changes)
slim = json.loads(subprocess.run(["node", "tools/slim.js"], cwd=root, capture_output=True, text=True, check=True).stdout)
src = lambda n: slim.get(n) or (root / "src" / n).read_text(encoding="utf-8")
DESC = "Turn any Bible verse into a set of nine Peranakan-style tiles, and read the tiles back. Chinese, English and Malay. Works offline. By Woo Brothers."



# the program without its comments, which are for the source (tools/bare.js)
def bare(js):
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "app.js").write_text(js, encoding="utf-8")
        with open(Path(d) / "bare.js", "w+", encoding="utf-8") as f:
            subprocess.run(["node", "tools/bare.js", str(Path(d) / "app.js")], cwd=root, stdout=f, check=True)
            f.seek(0)
            return f.read()


def page(preview):
    links = "" if preview else f"""<meta name="theme-color" content="#5E0F1D">
<meta property="og:type" content="website">
<meta property="og:url" content="{APP_URL}">
<meta property="og:site_name" content="Verse Tiles">
<meta property="og:title" content="Verse Tiles · 经文花砖 · Jubin Ayat">
<meta property="og:description" content="Every Bible verse as nine Peranakan-style tiles. Free, and works offline.">
<meta property="og:image" content="{APP_URL}icons/verse-tiles-preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icons/verse-tiles-favicon-64.png">
<link rel="apple-touch-icon" href="icons/verse-tiles-apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Verse Tiles">
"""
    search = '<meta name="claude:search" content="A tool that turns any Bible verse into a set of nine Peranakan-style tiles, like a picture code, and reads the tiles back to the verse. Pick a book, chapter and verse, choose a value tile and a layout, and save the picture. Also a tile code maker, scripture mosaic, verse cipher.">\n' if preview else ""
    js = "\n".join([f'var APP_URL={json.dumps(APP_URL)},PREVIEW={"true" if preview else "false"},COUNTS={src("counts.json").strip()};function GONE(){{throw new Error("this drawing is not in the app")}}', src("install.js"), src("i18n.js"), src("i18n-more.js"), src("i18n-life.js"), src("i18n-groups.js"), src("whole.js"), src("lines.js"), src("meanings.js"), src("avb.js"), src("glaze.js"), src("ornament.js"), src("words.js"), src("wordlist.js"), src("zhwords.js"), src("books.js"), src("values.js"), src("promises.js"), src("local.js"), src("parts.js"), src("weave-words.js"), src("weave-books.js"), src("weave-values.js"), src("weave-new.js"), src("pattern.js"), src("church.js"), src("creed.js"), src("pages.js"), src("news.js"), src("themes.js"), src("bless.js"), src("tiles.js"), src("door.js"), src("pdf.js"), src("match.js"), src("unfit.js"), src("seek.js"), src("quiet.js"), src("keypic.js"), src("app.js")])
    assert "</script" not in js
    js = bare(js)
    return f"""<!DOCTYPE html>
<html lang="zh-Hans">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no{'' if preview else ', viewport-fit=cover'}">
<title>Verse Tiles</title>
{search}<meta name="description" content="{DESC}">
{links}</head>
<body>
{src("template.html").rstrip().replace("@@FIGURES@@", base64.b64encode((root / "src" / "figures.woff2").read_bytes()).decode())}
<script>
{js}
</script>
</body>
</html>
"""


# the Malay Bible's own limits: 1,000 verses and half of a book
def from_node(what):     # through a file: a pipe can cut an answer of more than 64 KB
    with tempfile.TemporaryFile("w+", encoding="utf-8") as f:
        subprocess.run(["node", "-p", what], cwd=root, stdout=f, check=True)
        f.seek(0)
        return f.read()
avb = json.loads(from_node("JSON.stringify(require('./src/avb.js'))"))
counts, per = json.loads(src("counts.json")), {}
for k, words in avb.items():
    b, c, v = map(int, k.split("-"))
    if not (1 <= b <= 66 and c <= len(counts[b - 1]) and 1 <= v <= counts[b - 1][c - 1]): sys.exit(f"AVB: there is no verse {k}")
    if not words.strip() or words != words.strip() or "..." in words: sys.exit(f"AVB: the words of {k} are not whole")
    per[b] = per.get(b, 0) + 1
if len(avb) > 1000: sys.exit(f"AVB: {len(avb)} verses, and its owner allows 1,000 without written permission")
for b, n in per.items():
    if n * 2 > sum(counts[b - 1]): sys.exit(f"AVB: {n} verses of book {b} is more than half of it")
print("AVB", len(avb), "verses, within its owner's limits")

# every id the script asks for must be in the page, and every word key in all three languages
tpl, app = src("template.html"), src("app.js")
for i in set(re.findall(r'\$\("#([\w-]+)"\)', app)):
    if f'id="{i}"' not in tpl: sys.exit(f"#{i} is used in app.js but is not in the page")
check = subprocess.run(["node", "-e", """
const {T,BOOKS}=require('./src/i18n.js');const {REFS,MEAN}=require('./src/meanings.js'),CN=require('./src/counts.json');if(REFS.length!==66)throw 'refs';REFS.forEach((r,i)=>{const [b,c,v]=r.length===3?r:[i+1,...r];if(!(v<=CN[b-1][c-1]))throw 'no such verse '+(i+1)});for(const l in MEAN)if(MEAN[l].length!==66||MEAN[l].some(x=>!x))throw 'meanings '+l;const k=o=>Object.keys(o).sort().join();
for(const l of ['zh','ms']){if(k(T[l])!==k(T.en)||k(T[l].v)!==k(T.en.v)||k(T[l].vd)!==k(T.en.vd)||T[l].g.length!==T.en.g.length||k(T[l].w)!==k(T.en.w)||k(T[l].wd)!==k(T.en.wd)||['d','ds','q','qw'].some(x=>k(T[l][x])!==k(T.en[x])||Object.values(T[l][x]).some(y=>!y))||T[l].dg.length!==T.en.dg.length||['mm','mg','wd2'].some(x=>k(T[l][x])!==k(T.en[x]))||T[l].qg.length!==4)throw 'keys differ '+l;
for(const q in T.en){const f=s=>(String(s).match(/\\{\\w+\\}/g)||[]).sort().join();if(f(T[l][q])!==f(T.en[q]))throw l+' placeholder '+q}}
for(const l in BOOKS)if(BOOKS[l].length!==66||new Set(BOOKS[l]).size!==66)throw 'books '+l;console.log(k(T.en))"""], cwd=root, capture_output=True, text=True)
if check.returncode: sys.exit(check.stderr[-600:])
have = set(check.stdout.strip().split(","))
for k in set(re.findall(r'data-(?:t|label)="(\w+)"', tpl)) | set(re.findall(r"\bt\.(\w+)", app + src("keypic.js"))):
    if k not in have: sys.exit(f"the word '{k}' is missing from i18n.js")

(root / "preview").mkdir(exist_ok=True)
for out, prev in (("index.html", False), ("preview/index.html", True)):
    (root / out).write_text(page(prev), encoding="utf-8")
    subprocess.run([sys.executable, str(root / "tools" / "make_qr.py"), APP_URL, str(root / out), str(root / "qr.svg")], check=True, stdout=subprocess.DEVNULL)
    print(out, (root / out).stat().st_size // 1024, "KB")
