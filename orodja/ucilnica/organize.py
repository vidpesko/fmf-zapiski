#!/usr/bin/env python3
"""Razvrsti zip iz crawler.js v Matematika/<Predmet>/<Kategorija>/.

Uporaba:  python3 organize.py <ucilnica-YYYY-MM-DD.zip> <pot/do/Matematika> [--dry]

Pravila:
- Vsak predmet ima isto strukturo map (KATEGORIJE). Datoteka gre v kategorijo po
  imenu gradiva in naslovu razdelka na učilnici (KLJUCI).
- Gradivo iz mape (Folder) na učilnici dobi podmapo z imenom te mape.
- Če ista vsebina (isti SHA-1) že obstaja kjerkoli v predmetu, se ne podvoji.
- Če datoteka z istim imenom obstaja, a se vsebina razlikuje: nova verzija jo
  zamenja, stara gre v <Predmet>/.stare verzije/<datum>/ (nič se ne izbriše).
- <Predmet>/Učilnica.md: pregled razdelkov, povezav, obvestil in besedil s strani.
"""
import hashlib, io, json, os, re, shutil, sys, zipfile, unicodedata
from datetime import date

PREDMETI = {  # ime predmeta na učilnici -> mapa v Matematika/
    "Algebra 1": "Algebra",
    "Analiza 1": "Analiza",
    "Logika in množice": "LIM",
    "Proseminar A": "Proseminar A",
    "Računalniški praktikum": "Računalniški praktikum",
}
KATEGORIJE = ["Predavanja", "Vaje", "Domače naloge", "Kolokviji in izpiti", "Literatura", "Moji zapiski", "Ostalo"]
KLJUCI = [  # (regex, kategorija); prvi zadetek zmaga; najprej ime gradiva, nato razdelek
    (r"kolokvij|izpit|\btest|rešitve kolok|k\d_|_k\d|_i\d", "Kolokviji in izpiti"),
    (r"domač|\bdn\s?\d|homework", "Domače naloge"),
    (r"vaj|nalog|sklop|zbirk|exercise|vaja", "Vaje"),
    (r"predavan|skript|zapisk|prosojnic|lecture|snov", "Predavanja"),
    (r"literatur|knjig|basic analysis|lebl|učbenik|dodatn", "Literatura"),
]

def nfc(s): return unicodedata.normalize("NFC", s)
def safe(s): return re.sub(r'[\\/:*?"<>|]+', "-", nfc(s)).strip().strip(".") or "brez imena"
def sha1(b): return hashlib.sha1(b).hexdigest()

def kategorija(ime, razdelek):
    for text in (ime, razdelek):
        t = nfc(text or "").lower()
        for rx, k in KLJUCI:
            if re.search(rx, t): return k
    return "Ostalo"

def expand(z, files, it, croot):
    """Yield (file, bytes). Arhive .zip pri gradivih razpakira v mapo z imenom arhiva;
    .rar preskoči, če mapa s tem imenom že obstaja (sicer jo shrani kot je)."""
    for f in files:
        data = z.read(f["path"])
        low = f["name"].lower()
        if it.get("type") == "resource" and low.endswith((".zip", ".rar")):
            stem = re.sub(r"\s*\(\d+\)$", "", os.path.splitext(os.path.basename(f["name"]))[0])
            if low.endswith(".zip"):
                try:
                    inner = zipfile.ZipFile(io.BytesIO(data))
                    for zi in inner.infolist():
                        if zi.is_dir() or "__MACOSX" in zi.filename or os.path.basename(zi.filename).startswith("."): continue
                        parts = [p for p in nfc(zi.filename).split("/") if p]
                        if parts and parts[0] == stem: parts = parts[1:]
                        yield {"name": "/".join([stem] + parts)}, inner.read(zi)
                    continue
                except zipfile.BadZipFile:
                    pass
            else:
                found = any(stem in dn for _, dn, _ in os.walk(croot))
                if found: continue
        yield f, data

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    dry = "--dry" in sys.argv
    zpath, root = args[0], args[1]
    z = zipfile.ZipFile(zpath)
    man = json.loads(z.read("manifest.json"))
    today = date.today().isoformat()
    stats = {"novo": 0, "posodobljeno": 0, "nespremenjeno": 0, "že obstaja drugje": 0}
    changes = []
    for c in man["courses"]:
        folder = PREDMETI.get(c["fullname"], safe(c["fullname"]))
        croot = os.path.join(root, folder)
        # hash index of everything already in the course
        index = {}
        for dp, dn, fn in os.walk(croot):
            dn[:] = [d for d in dn if not d.startswith(".")]
            for f in fn:
                p = os.path.join(dp, f)
                if f.startswith(".") or os.path.getsize(p) > 300e6: continue
                try: index.setdefault(sha1(open(p, "rb").read()), p)
                except OSError: pass
        claimed = {}
        md = [f"# {c['fullname']} — učilnica", "", f"Preneseno: {man['fetched'][:16].replace('T', ' ')} UTC · vir: {man['site']}/course/view.php?id={c['id']}", ""]
        for s in c["sections"]:
            title = s["title"] or f"Razdelek {s['number']}"
            md += [f"## {title}", ""]
            if s.get("summary"): md += [s["summary"], ""]
            for it in s["items"]:
                name = it.get("name") or ""
                kat = kategorija(name, title)
                files = list({f["path"]: f for f in it.get("files", [])}.values())  # dedupe
                multi = it.get("type") in ("folder", "assign", "forum", "page") or len(files) > 1
                links = []
                for f, data in expand(z, files, it, croot):
                    h = sha1(data)
                    if it.get("type") == "forum":
                        kat = kategorija(f["name"], "")
                    rel = os.path.join(kat, safe(name) if multi else "", *[safe(p) for p in f["name"].split("/")])
                    dest = os.path.join(croot, rel)
                    if dest in claimed and claimed[dest] != h:  # name clash within this run
                        rel = os.path.join(kat, safe(name), *[safe(p) for p in f["name"].split("/")]); dest = os.path.join(croot, rel)
                    claimed[dest] = h
                    if h in index:
                        stats["nespremenjeno" if os.path.normpath(index[h]) == os.path.normpath(dest) else "že obstaja drugje"] += 1
                        links.append(os.path.relpath(index[h], croot)); continue
                    if os.path.exists(dest):
                        stats["posodobljeno"] += 1; changes.append(f"posodobljeno: {folder}/{rel}")
                        if not dry:
                            old = os.path.join(croot, ".stare verzije", today, rel)
                            os.makedirs(os.path.dirname(old), exist_ok=True); shutil.move(dest, old)
                    else:
                        stats["novo"] += 1; changes.append(f"novo: {folder}/{rel}")
                    if not dry:
                        os.makedirs(os.path.dirname(dest), exist_ok=True)
                        with open(dest, "wb") as fh: fh.write(data)
                    index[h] = dest; links.append(rel)
                kind = it.get("modname") or it.get("type")
                line = f"- **{name}** ({kind})"
                if it.get("url"): line += f": {it['url']}"
                md.append(line)
                for l in links: md.append(f"  - [{os.path.basename(l)}](<{l}>)")
                if it.get("text") and it.get("type") != "forum": md += ["", "  " + it["text"].replace("\n", "\n  "), ""]
                seenp = set()
                for p in it.get("posts", []):
                    key = (p.get("time"), p.get("subject"), p.get("text"))
                    if key in seenp: continue
                    seenp.add(key)
                    md += [f"  - _{p.get('time','')[:10]}_ **{p.get('subject','')}**", "", "    " + (p.get("text") or "").replace("\n", "\n    "), ""]
            md.append("")
        if not dry and not man.get("partial"):  # delni prenosi (OneDrive) ne prepišejo Učilnica.md
            os.makedirs(croot, exist_ok=True)
            with open(os.path.join(croot, "Učilnica.md"), "w") as fh: fh.write("\n".join(md))
    print(json.dumps(stats, ensure_ascii=False))
    print("\n".join(changes))

if __name__ == "__main__":
    main()
