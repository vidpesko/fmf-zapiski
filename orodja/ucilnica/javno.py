#!/usr/bin/env python3
"""Prenos javnih zunanjih povezav z učilnice (brez prijave) v zip v formatu crawler.js.

Uporaba: python3 javno.py <izhod.zip>
Teče kjerkoli z dostopom do interneta (Claude ga poganja v oblaku), rezultat razvrsti organize.py.
"""
import io, json, re, sys, time, urllib.request, zipfile
from datetime import datetime, timezone
from urllib.parse import urljoin, unquote

# (predmet, razdelek, ime, url, kaj): kaj = "file" | "dir" (rekurzivni seznam datotek) | "page" (PDF-ji, povezani s strani)
POVEZAVE = [
    ("Analiza 1", "Predavanja", "Skripta (Globevnik)", "http://www.fmf.uni-lj.si/~globevnik/skripta.pdf", "file"),
    ("Logika in množice", "Predavanja", "Skripta LMN (učbenik)", "https://www.andrej.com/zapiski/MAT-LMN-2026/lmn.pdf", "file"),
    ("Logika in množice", "Predavanja", "Zapiski s predavanj", "https://www.andrej.com/zapiski/MAT-LMN-2026/", "dir"),
    ("Računalniški praktikum", "Predavanja", "Gradiva s predavanj", "https://racunalniski-praktikum.github.io/predavanja/", "page"),
]
EXT = (".pdf", ".docx", ".xlsx", ".csv", ".tex", ".zip")

def get(url):
    time.sleep(0.3)
    req = urllib.request.Request(url, headers={"User-Agent": "fmf-zapiski-prenos"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read(), r.geturl()

def links(html, base):
    return [urljoin(base, h) for h in re.findall(r'href="([^"?#]+)"', html)]

def walk_dir(url, root, depth=0):
    html, _ = get(url)
    for u in links(html.decode("utf-8", "replace"), url):
        if not u.startswith(url) or u == url: continue
        if u.endswith("/") and depth < 3: yield from walk_dir(u, root, depth + 1)
        elif u.lower().endswith(EXT): yield u

def main(out):
    z = zipfile.ZipFile(out, "w", zipfile.ZIP_STORED)
    courses, n = {}, 0
    for course, sec, name, url, kind in POVEZAVE:
        if kind == "file": urls = [url]
        elif kind == "dir": urls = list(walk_dir(url, url))
        else:
            html, _ = get(url); urls = [u for u in links(html.decode("utf-8", "replace"), url) if u.startswith(url) and u.lower().endswith(".pdf")]
        item = {"type": "folder" if kind != "file" else "resource", "modname": "Zunanja povezava", "name": name, "url": url, "files": []}
        for u in sorted(set(urls)):
            try: data, final = get(u)
            except Exception as e: print("NAPAKA", u, e); continue
            n += 1; path = f"files/web/{n}__{unquote(final.rsplit('/', 1)[-1])}"
            z.writestr(path, data)
            rel = unquote(u[len(url):]) if kind != "file" else unquote(final.rsplit("/", 1)[-1])
            if kind == "dir": rel = rel.rsplit("/", 1)[-1]  # vse v eno mapo
            item["files"].append({"path": path, "name": rel})
        c = courses.setdefault(course, {"id": 0, "fullname": course, "sections": []})
        c["sections"].append({"number": 0, "title": sec, "items": [item]})
        print(course, name, len(item["files"]))
    man = {"site": "javne povezave", "fetched": datetime.now(timezone.utc).isoformat(), "partial": True, "courses": list(courses.values())}
    z.writestr("manifest.json", json.dumps(man, ensure_ascii=False, indent=1)); z.close()

if __name__ == "__main__":
    main(sys.argv[1])
