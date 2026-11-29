---
predmet: Logika in množice
tags: [lmn, lekcija]
dan: 7
tip: C
učbenik: pogl. 4.2–4.5
---
# Lekcija 5: Dokazi s pravili sklepanja

**Cilj:** naloga »Napišite natančen dokaz po korakih za izjavo …« (tip C, 20–25 točk, 2017–2021 vsakič 3. naloga). Izjava je formula s kvantifikatorji; dokaz pišeš po vrsticah, vsako vrstico utemeljiš s pravilom. Po tej lekciji znaš to narediti mehanično, brez ideje »od zgoraj«.

Čas: ~3 h (1 h branje, 2 h naloge). Vir: `lmn.pdf`, pogl. 4.2–4.5, list `pravila-sklepanja.pdf`. Rešitve: [[Lekcija 5 - rešitve]].
Predznanje: oklepaji in kvantifikatorji iz [[Lekcija 4 - Simbolni zapis in kvantifikatorji]]; $A+1$ in $B^A$ iz [[Lekcija 2 - Množice in preslikave]].

**Ponovitev (15 min, na začetku):** iz lekcije 4 še enkrat 9. naloga (2022, DA/NE). Iz lekcije 3 en izomorfizem: 4. naloga (g) brez gledanja (**B po 1 dnevu**).

---

## 1. Kaj je dokaz po korakih

V vsakem trenutku dokaza poznaš dve stvari:
- **cilj**: kaj trenutno dokazuješ,
- **kontekst**: katere spremenljivke, predpostavke in že dokazana dejstva imaš.

Vsak korak spremeni cilj ali kontekst po enem od pravil. Dokaz je končan, ko je vsak cilj dokazan.

### Oblika zapisa
- Vrstice **oštevilčiš** $(1), (2), \dots$, da se nanje lahko skličeš.
- **Zamik** pove globino: pod »Dokažimo $\phi$« je dokaz $\phi$ zamaknjen.
- Uporabljaš stalne fraze:

| fraza | pomen |
|---|---|
| Dokažimo $\phi$. | nov cilj |
| Predpostavimo $\phi$. | nova predpostavka v kontekstu (velja do konca tega poddokaza) |
| Naj bo $x\in A$. | nova **sveža** spremenljivka (ime, ki se še ni pojavilo) |
| Zaradi $(k)$ velja $\phi$. | izpeljano dejstvo; v oklepaju vrstice, ki jih uporabiš |
| Zaradi $(k)$ obravnavamo primera. | uporaba disjunkcije |
| Podamo $x:=\dots$ | vpeljava eksistenčnega kvantifikatorja (priča) |
| Zaradi $(k)$ imamo $x\in A$ in $\phi(x)$. | uporaba eksistenčnega kvantifikatorja |

Ob vrstico lahko v oklepaju dopišeš ime pravila (npr. *uporaba $\wedge$*). Ni nujno, a pomaga, da ne narediš koraka, ki ni pravilo.

---

## 2. Pravila: vpeljava (kako **dokažem**) in uporaba (kako **uporabim**)

| | vpeljava: cilj je ta oblika | uporaba: ta oblika je v kontekstu |
|---|---|---|
| $\phi\wedge\psi$ | Dokažimo $\phi$. … Dokažimo $\psi$. … | Zaradi $(k)$ velja $\phi$. / velja $\psi$. |
| $\phi\vee\psi$ | Dokažimo **levi** disjunkt $\phi$. (ali desni $\psi$) | Zaradi $(k)$ obravnavamo primera: Predpostavimo $\phi$. Dokažimo cilj. Predpostavimo $\psi$. Dokažimo cilj. |
| $\phi\Rightarrow\psi$ | Predpostavimo $\phi$. Dokažimo $\psi$. | iz $(k)$ $\phi\Rightarrow\psi$ in $(m)$ $\phi$: Zaradi $(k)$ in $(m)$ velja $\psi$. |
| $\phi\Leftrightarrow\psi$ | Dokažimo $\phi\Rightarrow\psi$. … Dokažimo $\psi\Rightarrow\phi$. … | Zaradi $(k)$ velja $\phi\Rightarrow\psi$. (ali obratno) |
| $\neg\phi$ | Predpostavimo $\phi$. Dokažimo $\bot$. | iz $(k)$ $\phi$ in $(m)$ $\neg\phi$: Zaradi $(k)$ in $(m)$ velja $\bot$. |
| $\top$ | Očitno. | (ni pravila) |
| $\bot$ | (ni pravila; pride samo iz protislovja) | Zaradi $(k)$ velja karkoli. |
| $\forall x\in A.\ \phi(x)$ | Naj bo $x\in A$ (sveža). Dokažimo $\phi(x)$. | iz $(k)$ in $(m)$ $t\in A$: Zaradi $(k)$ in $(m)$ velja $\phi(t)$. |
| $\exists x\in A.\ \phi(x)$ | Podamo $x:=t$. Dokažimo $t\in A$. Dokažimo $\phi(t)$. | Zaradi $(k)$ imamo $x\in A$ (sveža) in $\phi(x)$. |

**Izključeno tretje** (dodatno pravilo): kadarkoli smeš zapisati »Velja $\phi\vee\neg\phi$« in obravnavati primera.
**Dokaz s protislovjem**: »Dokažimo $\phi$ s protislovjem. Predpostavimo $\neg\phi$. Dokažimo $\bot$.«

---

## 3. Recept

1. **Dodaj vse oklepaje** v izjavo (lekcija 4). Ugotovi **glavni veznik**.
2. **Razstavljaj cilj** s pravili vpeljave, od zunaj navznoter:
   - $\Rightarrow$ → Predpostavimo levo stran, Dokažimo desno.
   - $\forall$ → Naj bo $x$.
   - $\wedge$ → dva poddokaza.
   - $\neg$ → Predpostavimo, iščemo $\bot$.
   - $\Leftrightarrow$ → dve implikaciji.
   - **$\exists$ in $\vee$ pusti za konec**: pri njih se moraš odločiti (katera priča, kateri disjunkt), zato najprej zberi kontekst.
3. **Odpri predpostavke** s pravili uporabe:
   - $\exists$ v predpostavki → **takoj** »imamo $x\in A$ in $\phi(x)$«. Dobiš nov element, s katerim lahko delaš.
   - $\wedge$ v predpostavki → razdeli na dve dejstvi.
   - $\forall$ v predpostavki → vstavi element, ki ga **že imaš** in ki ga potrebuješ.
   - $\vee$ v predpostavki → primera; v vsakem primeru dokaži isti cilj.
   - $\Rightarrow$ v predpostavki → dokaži levo stran, dobiš desno.
4. **Zaključi cilj:**
   - cilj $\exists x\in A.\ \phi(x)$ → podaj pričo iz konteksta (element, ki si ga dobil v 3.);
   - cilj $\phi\vee\psi$ → izberi disjunkt, ki ga znaš dokazati; če ne gre nobeden, uporabi **izključeno tretje**;
   - cilj je že v kontekstu → »Zaradi $(k)$ velja …«;
   - imaš $\phi$ in $\neg\phi$ → $\bot$, iz $\bot$ karkoli.

**Elementi iz preslikav** (pride na kolokvijih 2019 in 2021): če imaš $f\in B^X$ in element $t\in X$, imaš element $f(t)\in B$. V $A+1$ je **vedno** element $\iota_2(())$ (tudi kadar je $A=\emptyset$). Torej: iz $f\in B^{A+1}$ dobiš $f(\iota_2(()))\in B$, in $B$ ni prazna.

**$\exists z\in A.\ \top$** pomeni »$A$ ni prazna« (ima vsaj en element).

---

## 4. Rešeni zgledi

### Zgled 1: $(\forall x\in A.\ p(x)\wedge q(x))\Rightarrow(\forall x\in A.\ p(x))$
- (1) Predpostavimo $\forall x\in A.\ p(x)\wedge q(x)$.
- Dokažimo $\forall y\in A.\ p(y)$. *(vezano spremenljivko preimenujemo, da se ne pomeša)*
  - (2) Naj bo $y\in A$.
  - Dokažimo $p(y)$.
  - (3) Zaradi (1) in (2) velja $p(y)\wedge q(y)$. *(uporaba $\forall$)*
  - (4) Zaradi (3) velja $p(y)$. *(uporaba $\wedge$)*

### Zgled 2: $(\exists x\in A.\ p(x)\wedge q(x))\Rightarrow(\exists x\in A.\ p(x))\wedge(\exists x\in A.\ q(x))$
- (1) Predpostavimo $\exists x\in A.\ p(x)\wedge q(x)$.
- Dokažimo $(\exists x\in A.\ p(x))\wedge(\exists x\in A.\ q(x))$.
  - (2) Zaradi (1) imamo $a\in A$ in velja $p(a)\wedge q(a)$. *(uporaba $\exists$ najprej!)*
  - (3) Zaradi (2) velja $p(a)$. (4) Zaradi (2) velja $q(a)$.
  - Dokažimo $\exists x\in A.\ p(x)$: podamo $x:=a$. Velja $a\in A$ zaradi (2) in $p(a)$ zaradi (3).
  - Dokažimo $\exists x\in A.\ q(x)$: podamo $x:=a$. Velja $a\in A$ zaradi (2) in $q(a)$ zaradi (4).

Obrat **ne velja**: iz »nekdo je $p$ in nekdo je $q$« ne sledi, da je isti element oboje.

### Zgled 3: $(\exists a\in A.\ \top)\Rightarrow\exists f\in A^{1}.\ \top$
- (1) Predpostavimo $\exists a\in A.\ \top$.
- Dokažimo $\exists f\in A^1.\ \top$.
  - (2) Zaradi (1) imamo $a\in A$.
  - Podamo $f := (u\mapsto a)$.
    - Dokažimo $f\in A^1$: za vhod $u\in1$ je $f(u)=a\in A$ zaradi (2), torej je $f$ preslikava $1\to A$.
    - Dokažimo $\top$: očitno.

### Zgled 4: kdaj potrebujem izključeno tretje
$\neg(p\wedge\neg q)\Rightarrow(p\Rightarrow q)$. Po receptu pridemo do cilja $q$, ki nima veznika, in iz konteksta ga ne moremo dobiti neposredno. Zato:
- (1) Predpostavimo $\neg(p\wedge\neg q)$. Dokažimo $p\Rightarrow q$.
  - (2) Predpostavimo $p$. Dokažimo $q$.
  - (3) Velja $q\vee\neg q$. *(izključeno tretje)* Zaradi (3) obravnavamo primera.
    - (4) Predpostavimo $q$. Dokažimo $q$: velja zaradi (4).
    - (5) Predpostavimo $\neg q$. Dokažimo $q$:
      - (6) Zaradi (2) in (5) velja $p\wedge\neg q$. *(vpeljava $\wedge$)*
      - (7) Zaradi (6) in (1) velja $\bot$.
      - (8) Zaradi (7) velja $q$. *(iz $\bot$ sledi karkoli)*

Znak, da rabiš izključeno tretje: cilj je **disjunkcija** ali **izjava brez veznika**, iz konteksta pa ne moreš dokazati nobenega disjunkta oziroma cilja neposredno. Izključeno tretje uporabi za izjavo, katere negacija ti da protislovje s kontekstom.

---

## Pogoste napake
- **Spremenljivka ni sveža:** dvakrat »Naj bo $x$« ali »imamo $x$« z istim imenom. Preimenuj vezano spremenljivko.
- **Priča pri $\exists$ ni v kontekstu:** podaš element, ki ga nimaš (npr. »podamo $x:=a$«, kjer $a$ ni bil vpeljan). Priča mora biti zgrajena iz tega, kar imaš.
- **$\forall$ v predpostavki uporabljen s spremenljivko, ki je še ni.** Najprej vpelji element (s »Naj bo« ali iz $\exists$), šele nato vstavi.
- **$\exists$ iz predpostavke odprt prepozno** ali pozabljen: odpri ga takoj.
- **Pri $\vee$ v predpostavki dokazan cilj le v enem primeru.**
- Napačni oklepaji v izjavi (kvantifikator seže čim dlje!).
- Korak »očitno« tam, kjer je potrebno pravilo.

---

## Naloge (2 h)

Najprej poskusi brez pomoči, nato preveri v [[Lekcija 5 - rešitve]]. Napake zapiši v [[Dnevnik napak]]. Vsak dokaz piši po vrsticah, z utemeljitvijo vsake vrstice.

**Iz vaj 2:**

1. *(vaje 2.5)* Dokaži:
   - a) $p\wedge q\Rightarrow p\vee q$
   - b) $p\Rightarrow(q\Rightarrow p)$
   - c) $p\wedge q\Rightarrow\neg(\neg p\vee\neg q)$
   - d) $(p\wedge q)\vee r\Leftrightarrow(p\vee r)\wedge(q\vee r)$
   - e) $\bigl((\forall x\in A.\ p(x))\vee(\forall y\in A.\ q(y))\bigr)\Rightarrow\forall z\in A.\ p(z)\vee q(z)$
   - f) $\bigl((\exists x\in A.\ p(x))\vee(\exists y\in A.\ q(y))\bigr)\Rightarrow\exists z\in A.\ p(z)\vee q(z)$
   - g) $\bigl(\exists x\in A.\ \forall y\in B.\ p(x,y)\bigr)\Rightarrow\forall b\in B.\ \exists a\in A.\ p(a,b)$
2. *(vaje 2.6)* Dokaži:
   - a) $(\exists n\in\mathbb N.\ 24\cdot n=a)\Rightarrow\exists k\in\mathbb N.\ 3\cdot k=a$
   - b) Brez dokaza smeš uporabiti $\forall n\in\mathbb N.\ \exists k\in\mathbb N.\ (n=2k\vee n=2k+1)$. Dokaži: $\forall m\in\mathbb N.\ \exists\ell\in\mathbb N.\ (m^2=4\ell\vee m^2=4\ell+1)$.
   - c) Za dano $f:\mathbb R\to\mathbb R$: $\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ f(x)\le y$.
   - d) Za dano $f:\mathbb R\to\mathbb R$: $\bigl(\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ f(x)\le M\bigr)\Rightarrow\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ f(x)\le y$.
   - e) Za dano $f:\mathbb R\to\mathbb R$: $\bigl(\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ f(x)\le M\bigr)\Rightarrow\exists N\in\mathbb R.\ \forall x\in\mathbb R.\ 2\cdot f(x)+7\le N$.
   - f) $\bigl(\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ x^2+7\le M\bigr)\Rightarrow\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ x^2+8\le M$.
3. *(vaje 2.7)*
   - a) Dokaži $\neg p\vee\neg q\Leftrightarrow\neg(p\wedge q)$ po korakih. Nato preveri še z resničnostno tabelo.
   - b) Z resničnostno tabelo in s poenostavljanjem preveri, da je $(p\Rightarrow q)\vee(q\Rightarrow p)$ tavtologija.

**Stari kolokviji** (na čas: 25 min na nalogo):

4. *(2017, n3)* Dokaži $\bigl((\exists x\in X.\ p(x))\Rightarrow(\forall x\in X.\ q(x))\bigr)\Rightarrow\bigl(\forall a,b\in X.\ p(a)\Rightarrow q(b)\bigr)$.
5. *(2020, n3)* Naj bo $A$ množica, $P$ dvomestni in $Q$ enomestni predikat. Dokaži
   $$\bigl(\forall x,y\in A.\ P(x,y)\vee Q(x)\bigr)\Rightarrow\forall a\in A.\ \bigl(\neg Q(a)\Rightarrow P(a,a)\bigr).$$
6. *(2021, n3)* Naj bosta $A,B$ množici, $P$ predikat na $B$ in $1$ standardni enojec. Dokaži
   $$\bigl(\exists f\in B^{A+1}.\ \top\bigr)\Rightarrow\Bigl(\bigl(\forall b\in B.\ P(b)\bigr)\Rightarrow\exists x\in B.\ P(x)\Bigr).$$
7. *(2019, n3)* Naj bo $A$ množica in $1=\{()\}$. Dokaži
   $$\bigl(\exists f\in A^{A+1}.\ \forall a\in A.\ f(\iota_1(a))=a\bigr)\Leftrightarrow(\exists z\in A.\ \top).$$
8. *(2018, n3, težja)* Naj bo $A$ množica ter $\varphi,\psi,\vartheta$ predikati na $A$. Dokaži
   $$\Bigl(\forall x\in A.\ \neg\bigl(\varphi(x)\Rightarrow\psi(x)\bigr)\Bigr)\Rightarrow\bigl(\exists y\in A.\ \varphi(y)\bigr)\vee\bigl(\forall z\in A.\ \vartheta(z)\bigr).$$
   Namig: cilj je disjunkcija in ne veš, kateri disjunkt velja. Uporabi izključeno tretje za $\exists y\in A.\ \varphi(y)$.
