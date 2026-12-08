# Prenos gradiva z učilnice FMF

Pred vsakim testom: Claude prenese **vse** gradivo s spletne učilnice (tudi že preneseno, ker se posodablja) in ga razvrsti v iCloud mapo `Desktop/Šola/Faks/Matematika`.

## Potek
1. vid se v Brave prijavi na https://ucilnica.fmf.uni-lj.si/.
2. Claude (razširitev Claude v Brave) v tem zavihku zažene `crawler.js`. Skripta uporabi vidovo sejo, prebere vse predmete, razdelke in dejavnosti ter prenese vse datoteke (250 ms med zahtevki). Rezultat je en sam prenos: `ucilnica-<datum>.zip` (v Brave mapi za prenose).
   - Samo nekateri predmeti: pred zagonom `window.UCL_COURSES = [2]` (id-ji: Algebra 1 = 3, Analiza 1 = 2, LMN = 5, Proseminar A = 6, RP = 8).
3. **Zunanje povezave** (Claude jih pobere iz `Učilnica.md`, razdelek povezav):
   - OneDrive/SharePoint mape (npr. Algebra, vaje Cigler): odpri mapo v Brave, nastavi `window.OD = {...}` in zaženi `onedrive.js` → `onedrive-<datum>.zip`. Algebra: `{course:'Algebra 1', section:'Vaje', name:'Gradivo za ŠTUDENTE (ALG 1)', web:'/personal/gregor_cigler_fmf_uni-lj_si', root:'/personal/gregor_cigler_fmf_uni-lj_si/Documents/ALG 1 (MAT)/Gradivo za ŠTUDENTE (ALG 1)'}`. Videi se privzeto **ne** prenašajo (vid, 8. 12. 2026: samo PDF-ji; `videos: true` jih vključi).
   - Javne strani (skripta Globevnik, andrej.com zapiski LMN, RP prosojnice): `python3 javno.py javno-<datum>.zip` v oblaku; seznam je v `POVEZAVE`. Ko se na učilnici pojavi nova povezava, jo dodaj tja.
   - YouTube, Discord: le povezava v `Učilnica.md`, brez prenosa.
4. Claude (dostop do map Downloads in Matematika na vidovem Macu) zažene `python3 Matematika/.orodja/organize.py Downloads/ucilnica-<datum>.zip Matematika`. Kopija skript je v `Matematika/.orodja/`, povzetek zadnjega prenosa v `Matematika/.orodja/zadnji-prenos.txt`.
   `organize.py` (enako za vse tri zipe) razvrsti datoteke in za vsak predmet napiše `Učilnica.md` (razdelki, povezave, obvestila, besedila).

Gesla in piškotki se nikoli ne shranjujejo.

## Skupna struktura map (enaka za vse predmete)
```
Matematika/<Predmet>/
  Predavanja/            zapiski predavanj, skripta, prosojnice
  Vaje/                  naloge za vaje, zbirke, rešitve vaj
  Domače naloge/
  Kolokviji in izpiti/   stari kolokviji in izpiti (+ rešitve)
  Literatura/            knjige in dodatna literatura
  Moji zapiski/          vidovi zapiski (Goodnotes), plonk listki, priprave
  Ostalo/                vse, kar ne spada drugam
  Učilnica.md            pregled strani predmeta na učilnici
  .stare verzije/<datum>/  prejšnje verzije datotek, ki so se na učilnici spremenile
```
Mape predmetov: `Algebra`, `Analiza`, `LIM`, `Proseminar A`, `Računalniški praktikum`.

Pravila razvrščanja so v `organize.py` (`KLJUCI`). Ista vsebina se ne podvoji (primerjava SHA-1), posodobljena datoteka zamenja staro, stara gre v `.stare verzije/`.

Arhivi `.zip` pri gradivih se razpakirajo v mapo z imenom arhiva; `.rar` se preskoči, če razpakirana mapa že obstaja.

Prvi prenos (8. 12. 2026): 5 predmetov, 449 datotek (219 MB); 324 novih, 7 posodobljenih, ostalo že obstajalo.
