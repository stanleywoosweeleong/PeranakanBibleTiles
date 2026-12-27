#!/usr/bin/env python3
"""Builds src/counts.json (verses per chapter) and text/kjv-1.txt, text/cuv-1.txt (one verse per line, Genesis 1:1 first).

Usage: python3 make_text.py <KJV.json> <chi-cuv-simp.usfx.xml> <second KJV json> <second Chinese json>
Stops unless the King James text is exactly 66 books, 1,189 chapters, 31,102 verses.
The second files are only used to compare wording; nothing is taken from them.
"""
import json, re, sys
from pathlib import Path

out = Path(__file__).resolve().parent.parent / "src"
kjv = json.load(open(sys.argv[1], encoding="utf-8-sig"))["books"]
xml = re.sub(r"\s*\n\s*", "", open(sys.argv[2], encoding="utf-8").read())

counts = [[len(c["verses"]) for c in b["chapters"]] for b in kjv]
assert (len(counts), sum(map(len, counts)), sum(map(sum, counts))) == (66, 1189, 31102), "KJV is not complete"
for b in kjv:
    for i, c in enumerate(b["chapters"], 1):
        assert c["chapter"] == i and [v["verse"] for v in c["verses"]] == list(range(1, len(c["verses"]) + 1)), (b["name"], i)
en = [v["text"].strip().replace("\u2013", "-") for b in kjv for c in b["chapters"] for v in c["verses"]]

zh = []
for b in re.split(r'<book id="', xml)[1:]:
    p = re.split(r'<c id="(\d+)"/>', b)[1:]
    zh.append({int(p[i]): {int(n): t for n, t in re.findall(r'<v id="(\d+)"/>(.*?)<ve/>', p[i + 1])} for i in range(0, len(p), 2)})
assert len(zh) == 66
# The Chinese Union Version numbers a few verses differently from the King James.
C1 = 12
old = zh[C1][22]
zh[C1][22] = {1: zh[C1][21].pop(31), **{n + 1: t for n, t in old.items()}}        # 1 Chr 21:31 is KJV 22:1
zh[63][1][14] += zh[63][1].pop(15)                                                 # 3 John 15 is part of KJV 14
zh[4][13][18] = zh[18][116][19] = "并于上节"                                         # text sits in the verse before
zh[42][7][53] = ">"                                                                # text sits in the verse after (written ">")
MERGED, lines = 0, []
for bi, b in enumerate(counts):
    for ci, n in enumerate(b, 1):
        assert sorted(zh[bi][ci]) == list(range(1, n + 1)), (bi + 1, ci, n, len(zh[bi][ci]))
        for v in range(1, n + 1):
            t = zh[bi][ci][v]
            if "并于上节" in t:
                t = "<"; MERGED += 1; assert v > 1
            t = re.sub(r"〔[^〕]*〕", "", t)                                           # translators' notes, not the verse
            t = t.translate(str.maketrans("「」『』［］", "“”‘’（）")).strip()
            assert t and "\n" not in t and not re.search(r"[<>]", t.replace("<", "", 1) if t == "<" else (t if t != ">" else ""))
            lines.append(t)
assert len(lines) == 31102 == len(en)

han = lambda t: "".join(c for c in t if "\u3400" <= c <= "\u9fff" or ord(c) > 0x20000)
if len(sys.argv) > 4:
    import difflib, opencc
    k2 = json.load(open(sys.argv[3], encoding="utf-8-sig"))["books"]
    w = lambda t: re.findall(r"[a-z]+", t.lower().replace("’", "").replace("'", ""))
    e2 = [v["text"] for b in k2 for c in b["chapters"] for v in c["verses"]]
    assert len(e2) == 31102
    diff = [i for i in range(31102) if "".join(w(en[i])) != "".join(w(e2[i]))]
    print("KJV verses worded differently in the second copy:", len(diff))
    for i in diff[:12]: print("  ", en[i][:110], "\n     ", e2[i][:110])
print("Chinese verses merged into the verse before:", MERGED)
(out / "counts.json").write_text(json.dumps(counts, separators=(",", ":")))
(out.parent / "text").mkdir(exist_ok=True)
(out.parent / "text" / "kjv-1.txt").write_text("\n".join(en) + "\n", encoding="utf-8")
(out.parent / "text" / "cuv-1.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("text written")
