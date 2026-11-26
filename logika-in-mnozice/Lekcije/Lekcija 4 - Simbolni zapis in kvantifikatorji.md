---
predmet: Logika in množice
tags: [lmn, lekcija]
dan: 4
tip: E
učbenik: pogl. 3.4–3.7
---
# Lekcija 4: Simbolni zapis in kvantifikatorji

**Cilj:** dva tipa nalog (tip E, 20–25 točk, 2020–2022 vsakič 2. naloga):
1. **Iz besed v formulo:** »Z logično formulo zapišite naslednje izjave« (2020, 2021).
2. **Resničnost formul:** »Ali je izjava resnična? DA / NE« (2014, 2015, 2022). Napačni odgovori se lahko štejejo **negativno**.

Čas: ~2,5 h (45 min branje, 1 h 45 min naloge). Vir: `lmn.pdf`, pogl. 3.4–3.7. Rešitve: [[Lekcija 4 - rešitve]].
Predznanje: vezniki in prioriteta iz [[Lekcija 1 - Izjavni račun in resničnostne tabele]].

**Ponovitev (15 min, na začetku):** iz [[Lekcija 3 - Izomorfizmi množic]] še enkrat 4. naloga (h), brez gledanja. Iz lekcije 1 še enkrat 5. naloga (tabela, **A po 3 dneh**).

---

## 1. Gradniki formul

- **konstanti** $\top$, $\bot$
- **vezniki** $\neg$, $\wedge$, $\vee$, $\Rightarrow$, $\Leftrightarrow$ in $\veebar$ (ekskluzivni »ali«: eno ali drugo, **ne oba**)
- **kvantifikatorja** $\forall x\in S.\ \phi$ (»za vse $x$ iz $S$ velja $\phi$«) in $\exists x\in S.\ \phi$ (»obstaja $x$ iz $S$, da $\phi$«)

$\vee$ je v matematiki vedno **inkluzivni** ali (lahko tudi oba). $\exists$ pomeni **vsaj en** (lahko jih je več).

**Branje implikacije $\phi\Rightarrow\psi$** (vse pomeni isto):
- »če $\phi$, potem $\psi$«
- »$\psi$, če $\phi$«
- »$\phi$, samo če $\psi$«
- »$\phi$ je **zadosten** pogoj za $\psi$«
- »$\psi$ je **potreben** pogoj za $\phi$«

»Potreben in zadosten«, »natanko tedaj, ko«, »če in samo če« → $\Leftrightarrow$.

**Okrajšave:**
- $\exists x,y\in S.\ \phi$ pomeni $\exists x\in S.\ \exists y\in S.\ \phi$
- $\forall x\in S,\ y\in T.\ \phi$ pomeni $\forall x\in S.\ \forall y\in T.\ \phi$
- $\forall x>0.\ \phi$ pomeni $\forall x.\ x>0\Rightarrow\phi$
- $\mathbb R_{>0}$ = pozitivna realna števila, $\mathbb N_{\ge n}$ = naravna števila $\ge n$
- $a\mid b$ (»$a$ deli $b$«) pomeni $\exists k\in\mathbb N.\ b=k\cdot a$

---

## 2. Oklepaji: kako formulo pravilno prebrati

**Prioriteta** (od najmočnejšega): $\neg$, nato $\wedge$, nato $\vee$, nato $\Rightarrow$, nato $\Leftrightarrow$, nato kvantifikatorja.

| zapis | pomeni |
|---|---|
| $\neg\phi\vee\psi$ | $(\neg\phi)\vee\psi$ |
| $\phi\vee\psi\wedge\rho$ | $\phi\vee(\psi\wedge\rho)$ |
| $\phi\wedge\psi\Rightarrow\phi\vee\psi$ | $(\phi\wedge\psi)\Rightarrow(\phi\vee\psi)$ |
| $\phi\Rightarrow\psi\Rightarrow\rho$ | $\phi\Rightarrow(\psi\Rightarrow\rho)$ (**desno**) |

**Kvantifikator zajame čim daljšo izjavo** (do konca formule ali do zaklepaja, ki ga zapre):

| zapis | pomeni | **ne** pomeni |
|---|---|---|
| $\forall x\in S.\ \phi\Rightarrow\psi$ | $\forall x\in S.\ (\phi\Rightarrow\psi)$ | $(\forall x\in S.\ \phi)\Rightarrow\psi$ |
| $\exists x\in S.\ \phi\wedge\psi$ | $\exists x\in S.\ (\phi\wedge\psi)$ | $(\exists x\in S.\ \phi)\wedge\psi$ |
| $\forall x.\ \phi\wedge\exists y.\ \psi$ | $\forall x.\ \bigl(\phi\wedge(\exists y.\ \psi)\bigr)$ | $(\forall x.\ \phi)\wedge(\exists y.\ \psi)$ |

Navada: **preden** karkoli rešuješ, formuli dodaj vse oklepaje.

---

## 3. Iz besed v formulo

### Recept
1. **Kontekst:** kaj je dano (proste spremenljivke, npr. »premica $p$«, »funkcija $f$«)? Teh ne kvantificiraš.
2. **Preoblikuj stavek** v obliko »za vsak $x$ iz $S$ velja …« ali »obstaja $x$ iz $S$, da …«.
3. **Dodatni pogoj:** pri $\forall$ ga dodaš z $\Rightarrow$, pri $\exists$ z $\wedge$.
4. **Preveri** z enim konkretnim primerom, ali formula pove, kar mora.

### Ključno pravilo (najpogostejša napaka)
| stavek | formula |
|---|---|
| »Vsak $x\in A$, ki zadošča $\phi$, zadošča $\psi$.« | $\forall x\in A.\ \phi(x)\Rightarrow\psi(x)$ |
| »Obstaja $x\in A$, ki zadošča $\phi$ in $\psi$.« | $\exists x\in A.\ \phi(x)\wedge\psi(x)$ |

Zakaj ne obratno? $\exists x.\ \phi(x)\Rightarrow\psi(x)$ je skoraj vedno resnično: vzameš $x$, za katerega $\phi$ **ne** velja, in implikacija je resnična. $\forall x.\ \phi(x)\wedge\psi(x)$ pa zahteva $\phi$ za **vse** $x$, kar je preveč.

**Zgled 1.** »Vsako sodo naravno število je deljivo s 3.«
→ »Za vsak $x\in\mathbb N$: če je $x$ sod, je deljiv s 3.«
$$\forall x\in\mathbb N.\ (\exists y\in\mathbb N.\ x=2y)\Rightarrow(\exists z\in\mathbb N.\ x=3z)$$

**Zgled 2.** »Obstaja liho naravno število, ki ni deljivo s 7.«
$$\exists x\in\mathbb N.\ (\exists y\in\mathbb N.\ x=2y+1)\wedge\neg(\exists z\in\mathbb N.\ x=7z)$$

### Standardne fraze
| fraza | formula |
|---|---|
| $n$ je popoln kvadrat | $\exists k\in\mathbb N.\ n=k^2$ |
| $a$ deli $b$ ($a\mid b$) | $\exists k\in\mathbb N.\ b=k\cdot a$ |
| enačba $f(x)=g(x)$ nima rešitve | $\neg\exists x\in\mathbb R.\ f(x)=g(x)$ |
| noben $x$ z lastnostjo $\phi$ nima $\psi$ | $\neg\exists x.\ \phi(x)\wedge\psi(x)$ (ali $\forall x.\ \phi(x)\Rightarrow\neg\psi(x)$) |
| ni vsak $x$ z lastnostjo $\phi$ tudi $\psi$ | $\neg\forall x.\ \phi(x)\Rightarrow\psi(x)$ |
| **vsaj dva** $x$ z lastnostjo $\phi$ | $\exists x,y.\ x\ne y\wedge\phi(x)\wedge\phi(y)$ |
| **največ en** $x$ z lastnostjo $\phi$ | $\forall x,y.\ \phi(x)\wedge\phi(y)\Rightarrow x=y$ |
| **natanko en** $x$ z lastnostjo $\phi$ ($\exists!$) | $\exists x.\ \phi(x)\wedge\forall y.\ \phi(y)\Rightarrow y=x$ |
| **tri različne** točke | $\exists x,y,z.\ x\ne y\wedge x\ne z\wedge y\ne z\wedge\dots$ |
| od nekega člena naprej velja $\phi(a_n)$ | $\exists m\in\mathbb N.\ \forall n\ge m.\ \phi(a_n)$ |
| neskončno mnogo členov zadošča $\phi$ | $\forall m\in\mathbb N.\ \exists n\ge m.\ \phi(a_n)$ |
| za vse dovolj velike $x$ velja $\phi(x)$ | $\exists a\in\mathbb R.\ \forall x\ge a.\ \phi(x)$ |
| $f$ je navzgor omejena | $\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ f(x)\le M$ |

Pazi pri »vsaj dva«: brez $x\ne y$ formula dovoli $x=y$ in pove le »vsaj en«.

**Zgled 3 (v slogu kolokvija).** Naj bo $T$ množica točk, $P$ množica premic, $x\in p$ »točka $x$ leži na premici $p$«. »Skozi vsaki dve različni točki poteka premica.«
→ »Za vse točke $x,y$: če $x\ne y$, obstaja premica $p$, na kateri ležita obe.«
$$\forall x,y\in T.\ x\ne y\Rightarrow\exists p\in P.\ x\in p\wedge y\in p$$
Opazi: $\forall$ + pogoj → $\Rightarrow$; $\exists$ + lastnosti → $\wedge$.

---

## 4. Iz formule v besede

Formule ne beri dobesedno (»obstaja $x$, da za vsak $y$ …«), ampak povej **pomen** in izpusti imena vezanih spremenljivk. Primer z $a\heartsuit b$ = »$a$ ima rad $b$«:

| formula | pomen |
|---|---|
| $\exists x.\ \forall y.\ x\heartsuit y$ | Nekdo ima rad vse. |
| $\forall x.\ \exists y.\ x\heartsuit y$ | Vsak ima nekoga rad. |
| $\forall y.\ \exists x.\ x\heartsuit y$ | Vsakogar ima nekdo rad. |
| $\exists y.\ \forall x.\ x\heartsuit y$ | Nekoga imajo vsi radi. |

**Vrstni red kvantifikatorjev je pomemben:**
- $\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ x<y$: »vsako število ima večje število« (res; $y$ je lahko odvisen od $x$, npr. $y=x+1$).
- $\exists y\in\mathbb R.\ \forall x\in\mathbb R.\ x<y$: »obstaja število, večje od vseh« (ni res; en $y$ za vse $x$).

Enaka kvantifikatorja lahko zamenjaš: $\forall x.\forall y$ = $\forall y.\forall x$ in $\exists x.\exists y$ = $\exists y.\exists x$. Različnih **ne smeš**.

Velja: $\exists y.\forall x.\ \phi \Rightarrow \forall x.\exists y.\ \phi$ (če en $y$ dela za vse, potem za vsak $x$ obstaja $y$). Obratno v splošnem ne.

---

## 5. Je formula resnična? (naloge DA/NE)

### Recept
1. **Dodaj oklepaje** (razdelek 2).
2. Beri **od zunaj navznoter** in igraj igro:
   - $\forall x$: nasprotnik izbere $x$ (najslabšega zate). Za **NE** zadošča **en protiprimer**.
   - $\exists x$: ti izbereš $x$ (**priča**). Za **DA** zadošča **en** dober $x$.
   - Kasnejši kvantifikator lahko izbiro prilagodi **prejšnjim** spremenljivkam, ne pa poznejšim.
3. Implikacija $\phi\Rightarrow\psi$ je resnična, če je $\phi$ **neresnična**.

**Past (2022):** $\exists x\in\mathbb R.\ x\ne0\Rightarrow\dots$ je **vedno** resnična: vzemi $x=0$, premisa je neresnična, implikacija je resnična.

**Past:** $\forall x\in\mathbb R.\ x\ne0\wedge\dots$ je **vedno** neresnična: vzemi $x=0$.

### Zgled 4 (kolokvij 2014)
$\exists x\in\mathbb R.\ \forall y\in\mathbb R.\ \exists z\in\mathbb R.\ x=y\cdot z$.
- Izberem $x$. Nasprotnik bo izbral tudi $y=0$, potem je $y\cdot z=0$, zato mora biti $x=0$.
- Poskusim $x=0$: za vsak $y$ izberem $z=0$, in res $0=y\cdot0$. **DA.**

### Zgled 5
$\forall x\in\mathbb R.\ \forall y\in\mathbb R.\ \exists z\in\mathbb R.\ x=y\cdot z$.
- Protiprimer: $x=1$, $y=0$. Potem $y\cdot z=0\ne1$ za vsak $z$. **NE.**

### Negacija (porivanje $\neg$ navznoter)
- $\neg\forall x.\ \phi \iff \exists x.\ \neg\phi$
- $\neg\exists x.\ \phi \iff \forall x.\ \neg\phi$
- $\neg(\phi\wedge\psi) \iff \neg\phi\vee\neg\psi$
- $\neg(\phi\vee\psi) \iff \neg\phi\wedge\neg\psi$
- $\neg(\phi\Rightarrow\psi) \iff \phi\wedge\neg\psi$

Primer: $\neg(\forall x\in A.\ \phi(x)\Rightarrow\psi(x)) \iff \exists x\in A.\ \phi(x)\wedge\neg\psi(x)$: »ni vsak $\phi$ tudi $\psi$« = »obstaja $\phi$, ki ni $\psi$«.

**Strategija pri negativnem točkovanju:** odgovori samo, ko imaš pričo ali protiprimer. Če ga ne najdeš v ~1 min, pusti prazno.

---

## Pogoste napake
- $\forall$ s pogojem zapisan z $\wedge$ ali $\exists$ s pogojem zapisan z $\Rightarrow$.
- »Vsaj dva« ali »tri različne« brez $x\ne y$.
- Kvantificirana prosta spremenljivka (npr. »premica $p$« iz naloge je dana, ne pišeš $\forall p$).
- Zamenjan vrstni red $\forall\exists$.
- Spregledana prazna premisa ($x=0$ pri $x\ne0\Rightarrow\dots$).
- Isto ime za dve različni vezani spremenljivki v isti formuli.

---

## Naloge (1 h 45 min)

Najprej poskusi brez pomoči, nato preveri v [[Lekcija 4 - rešitve]]. Napake zapiši v [[Dnevnik napak]].

**Iz vaj 2:**

1. *(vaje 2.1)* Zapiši v simbolni obliki z uporabo $+$, $\cdot$, $=$ in potenciranja:
   - a) Naravno število $n$ je popoln kvadrat.
   - b) Naravno število $a$ deli naravno število $b$.
   - c) Naravno število $n$ je praštevilo.
   - d) Naravno število $n$ ni potenca naravnega števila.
   - e) Naravno število $c$ je največji skupni delitelj naravnih števil $a$ in $b$.
2. *(vaje 2.2)* Naj bo $O$ množica oseb in $a\heartsuit b$ »oseba $a$ ima rada osebo $b$«. Razloži pomen izjav (z besedami, brez imen vezanih spremenljivk):
   - a) $\exists x\in O.\ \forall y\in O.\ x\heartsuit y$
   - b) $\forall x\in O.\ \exists y\in O.\ x\heartsuit y$
   - c) $\neg\forall a\in O.\ \exists b\in O.\ a\heartsuit b$
   - d) $\exists a\in O.\ \exists b\in O.\ \neg(a\heartsuit b)$
   - e) $\exists a\in O.\ \forall b\in O.\ \neg(a\heartsuit b)$
   - f) $\neg\forall y\in O.\ a\heartsuit y$
   - g) $\exists y\in O.\ \neg(a\heartsuit y)$
   - h) $\neg\exists a\in O.\ \exists b\in O.\ a\heartsuit b$
   - i) $\neg\forall a\in O.\ \forall b\in O.\ a\heartsuit b$
   - j) $\forall b\in O.\ \neg(a\heartsuit b)$
   - k) $\exists a\in O.\ \neg\forall b\in O.\ a\heartsuit b$
   - l) $\neg\exists a\in O.\ \forall b\in O.\ a\heartsuit b$
   - m) $\neg\exists b\in O.\ a\heartsuit b$
   - n) $\forall a\in O.\ \forall b\in O.\ \neg(a\heartsuit b)$

   Nato poišči pare, ki pomenijo isto.
3. *(vaje 2.3)* Naj bo $f:\mathbb R\to\mathbb R$. Razloži pomen:
   - a) $\exists y\in\mathbb R.\ \forall x\in\mathbb R.\ f(x)\le y$
   - b) $\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ f(x)\le y$
4. *(vaje 2.4)* Zapiši v simbolni obliki:
   - a) »Naj bo $a:\mathbb N\to\mathbb R$. Za vsako še tako majhno pozitivno realno število $\varepsilon$ obstaja dovolj veliko naravno število $n$, tako da za vse $k\ge n$ in $m\ge n$ velja $|a_k-a_m|<\varepsilon$.«
   - b) »Naj bo $a:\mathbb N\to\mathbb R$ in $\varepsilon$ pozitivno realno število. Obstaja dovolj veliko naravno število $n$, tako da za vse $k\ge n$ in $m\ge n$ velja $|a_k-a_m|<\varepsilon$.«
   - c) »Noben večkratnik števila 6 ni deljiv s 4.«
   - d) »Ni vsak večkratnik števila 6 deljiv s 4.«
   - e) »Naj bo $f:\mathbb R\to\mathbb R$. Za vse dovolj velike $x\in\mathbb R$ velja $f(x)>0$.«
   - f) »Naj bo $f:\mathbb R\to\mathbb R$. Za vsak dovolj velik $x\in\mathbb R$ velja $f(x)>0$.«

**Iz učbenika:**

5. *(Vaja 3.8)* Postavi oklepaje in povej pomen. Katere so resnične?
   - a) $\forall x\in\mathbb R.\ x\le0\Rightarrow\exists y\in\mathbb R.\ y^2=x$
   - b) $\forall x\in\mathbb R.\ x\le0\wedge\exists y\in\mathbb R.\ y^2=x$
   - c) $\exists x\in\mathbb R.\ x\le0\wedge x^2=-1$
   - d) $\exists x\in\mathbb R.\ x\le0\Rightarrow x^2=-1$
6. *(Vaja 3.12)* Katere formule povedo, da ima $f:\mathbb R\to\mathbb R$ **vsaj dve različni** ničli?
   - a) $\exists x\in\mathbb R.\ \exists y\in\mathbb R.\ f(x)=0\wedge f(y)=0$
   - b) $(\exists x\in\mathbb R.\ f(x)=0)\wedge(\exists y\in\mathbb R.\ f(y)=0)$
   - c) $\exists x\in\mathbb R.\ \exists y\in\mathbb R.\ x\ne y\Rightarrow f(x)=0\wedge f(y)=0$
   - d) $\exists x\in\mathbb R.\ \exists y\in\mathbb R.\ x\ne y\wedge f(x)=0\wedge f(y)=0$

**Stari kolokviji** (na čas: 20 min na nalogo):

7. *(2021, n2)* Naj bo $T$ množica točk v ravnini, $P$ množica premic v ravnini. Za $x\in T$, $p\in P$ naj $x\in p$ pomeni, da $x$ leži na $p$. Za $p,q\in P$ naj $p\parallel q$ pomeni, da sta vzporedni, $p\perp q$ pa, da sta pravokotni. Z logično formulo zapiši:
   - a) Vsaka premica je vzporedna sama sebi.
   - b) Če premici nista vzporedni, sta pravokotni.
   - c) Vsaki pravokotni premici se sekata v natanko eni točki.
   - d) Premici $p$ in $q$ imata skupno vzporednico.
   - e) Skozi vsako točko na premici $p$ poteka pravokotnica na premico $p$.
8. *(2020, n2)* Naj bo $\mathcal T$ množica točk v ravnini, $\mathcal K$ množica krožnic v ravnini. $T\in K$ pomeni »točka $T$ leži na krožnici $K$«, $K\circ\!\circ\,L$ pa »krožnici $K$ in $L$ se dotikata«. S formulo zapiši:
   - a) Na vsaki krožnici ležita vsaj dve različni točki.
   - b) Skozi vsaki točki poteka krožnica.
   - c) Če se krožnici dotikata, se sekata.
   - d) Skozi vsako točko krožnice $A$ poteka krožnica, ki se dotika krožnice $A$.
   - e) Če imata krožnici $B$ in $C$ tri različne skupne točke, sta enaki.
9. *(2022, n2)* Ali je izjava resnična? DA / NE (napačni odgovori se štejejo negativno).
   - a) $\forall x\in\mathbb R.\ x\ne0\Rightarrow\forall y\in\mathbb R.\ x\cdot y=1$
   - b) $\forall x\in\mathbb R.\ x\ne0\Rightarrow\exists y\in\mathbb R.\ x\cdot y=1$
   - c) $\exists x\in\mathbb R.\ x\ne0\Rightarrow\forall y\in\mathbb R.\ x\cdot y=1$
   - d) $\exists x\in\mathbb R.\ x\ne0\Rightarrow\exists y\in\mathbb R.\ x\cdot y=1$
   - e) $\forall x\in\mathbb R.\ x\ne0\wedge\forall y\in\mathbb R.\ x\cdot y=1$
   - f) $\forall x\in\mathbb R.\ x\ne0\wedge\exists y\in\mathbb R.\ x\cdot y=1$
   - g) $\exists x\in\mathbb R.\ x\ne0\wedge\forall y\in\mathbb R.\ x\cdot y=1$
   - h) $\exists x\in\mathbb R.\ x\ne0\wedge\exists y\in\mathbb R.\ x\cdot y=1$
   - i) $\exists x\in\mathbb R.\ x\ne0\wedge\forall y\in\mathbb R.\ x\cdot y=0$
   - j) $\forall x\in\mathbb R.\ x\ne0\Rightarrow\exists y\in\mathbb R.\ x\cdot y=0$
10. *(2014, n1)* DA / NE:
    - a) $\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ \exists z\in\mathbb R.\ x=y\cdot z$
    - b) $\exists x\in\mathbb R.\ \forall y\in\mathbb R.\ \exists z\in\mathbb R.\ x=y\cdot z$ *(zgled 4)*
    - c) $\exists y\in\mathbb R.\ \forall x\in\mathbb R.\ \exists z\in\mathbb R.\ x=y\cdot z$
    - d) $\forall x\in\mathbb R.\ \forall y\in\mathbb R.\ \exists z\in\mathbb R.\ x=y\cdot z$ *(zgled 5)*
    - e) $\exists x\in\mathbb R.\ \exists z\in\mathbb R.\ \forall y\in\mathbb R.\ x=y\cdot z$
11. *(2015, n1)* Katere izjave so resnične v $\mathbb R$?
    - a) $\forall x.\ \forall y.\ (x\le y\wedge y\le x)$
    - b) $\forall x.\ \forall y.\ (x\le y\vee y\le x)$
    - c) $\forall x.\ \exists y.\ (x\le y\wedge y\le x)$
    - d) $\exists x.\ \forall y.\ (x\le y\wedge y\le x)$
    - e) $\exists x.\ \exists y.\ (x\le y\wedge y\le x)$
    - f) $\forall x.\ \exists y.\ (x\le y\vee y\le x)$
