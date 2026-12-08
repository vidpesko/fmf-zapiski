# Prenos gradiva z učilnice FMF

Pred vsakim testom: Claude prenese **vse** gradivo s spletne učilnice (tudi že preneseno, ker se posodablja) in ga razvrsti v iCloud mapo `Desktop/Šola/Faks/Matematika`.

## Potek
1. vid se v Brave prijavi na https://ucilnica.fmf.uni-lj.si/.
2. Claude (razširitev Claude v Brave) v tem zavihku zažene `crawler.js`. Skripta uporabi vidovo sejo, prebere vse predmete, razdelke in dejavnosti ter prenese vse datoteke (250 ms med zahtevki). Rezultat je en sam prenos: `ucilnica-<datum>.zip` (v Brave mapi za prenose).
   - Samo nekateri predmeti: pred zagonom `window.UCL_COURSES = [2]` (id-ji: Algebra 1 = 3, Analiza 1 = 2, LMN = 5, Proseminar A = 6, RP = 8).
3. `organize.py <zip> <Matematika>` razvrsti datoteke in za vsak predmet napiše `Učilnica.md` (razdelki, povezave, obvestila, besedila).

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
