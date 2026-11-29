---
predmet: Logika in množice
tags: [lmn, plonk-listek]
---
# Plonk listek: Logika in množice (1. kolokvij)

> Gradimo sproti. Vsak dan dodamo, kar smo predelali. Napake gredo v [[Dnevnik napak]].
> Vir: učbenik Bauer–Lešnik (`lmn.pdf`), vaje 1–3, `pravila-sklepanja.pdf`, `pravila-boolove-algebre.pdf`.

---

## 1. Množice in preslikave

- **Ekstenzionalnost množic**: $A=B \iff \forall x.\ (x\in A\Leftrightarrow x\in B)$.
- **Ekstenzionalnost preslikav**: $f,g: A\to B$; $f=g \iff \forall x\in A.\ f(x)=g(x)$.
- Standardne množice: $\emptyset$, $1=\{()\}$, $2=\{\top,\bot\}$.
- **Zmnožek** $A\times B$: elementi $(a,b)$; projekciji $\mathrm{pr}_1,\mathrm{pr}_2$.
- **Vsota** $A+B$: elementi $\mathrm{in}_1(a)$ za $a\in A$ in $\mathrm{in}_2(b)$ za $b\in B$ (tudi $\iota_1,\iota_2$). Preslikavo iz vsote podamo **po primerih**:
  $h: A+B\to C,\quad h(\mathrm{in}_1(a)) = \dots,\ h(\mathrm{in}_2(b))=\dots$
- **Eksponent** $B^A$ = množica vseh preslikav $A\to B$. Element zapišemo kot $(x\mapsto \dots)$.
- **Kompozicija**: $(g\circ f)(x) = g(f(x))$.

### Izomorfizem
$f: A\to B$ je **izomorfizem**, če obstaja $g: B\to A$, da $g\circ f=\mathrm{id}_A$ in $f\circ g=\mathrm{id}_B$. Pišemo $A\cong B$.

### Standardni izomorfizmi (znaj na pamet + predpise!)
| Izomorfizem | Predpis $f$ |
|---|---|
| $A\times B\cong B\times A$ | $(a,b)\mapsto(b,a)$ |
| $A+B\cong B+A$ | $\mathrm{in}_1(a)\mapsto \mathrm{in}_2(a)$, $\mathrm{in}_2(b)\mapsto\mathrm{in}_1(b)$ |
| $A\times 1\cong A$ | $(a,())\mapsto a$ |
| $A+\emptyset\cong A$, $A\times\emptyset\cong\emptyset$ | |
| $A\times(B+C)\cong A\times B+A\times C$ | $(a,\mathrm{in}_1 b)\mapsto \mathrm{in}_1(a,b)$, $(a,\mathrm{in}_2 c)\mapsto\mathrm{in}_2(a,c)$ |
| $A\times 2\cong A+A$ | $(a,\top)\mapsto\mathrm{in}_1 a$, $(a,\bot)\mapsto\mathrm{in}_2 a$ |
| $A^1\cong A$ | $h\mapsto h(())$; inverz $a\mapsto (u\mapsto a)$ |
| $1^A\cong 1$, $A^\emptyset\cong 1$ | edina preslikava |
| $A^2\cong A\times A$ | $h\mapsto (h(\top),h(\bot))$ |
| $C^{A+B}\cong C^A\times C^B$ | $h\mapsto (a\mapsto h(\mathrm{in}_1 a),\ b\mapsto h(\mathrm{in}_2 b))$ |
| $(B\times C)^A\cong B^A\times C^A$ | $h\mapsto(\mathrm{pr}_1\circ h,\ \mathrm{pr}_2\circ h)$ |
| $C^{A\times B}\cong (C^B)^A$ (curry) | $h\mapsto (a\mapsto (b\mapsto h(a,b)))$ |
| $\mathcal P(A)\cong 2^A$ | $S\mapsto \chi_S$, $\chi_S(x)=\top \iff x\in S$ |

### Recept: naloga »dokaži $X\cong Y$« (tip B, 25 točk)
1. Napiši $f: X\to Y$ s **predpisom** (po primerih, če je na levi vsota ali $2$).
2. Napiši $g: Y\to X$.
3. Preveri $g\circ f=\mathrm{id}_X$: »Naj bo $x\in X$.« → obravnavaj **vse primere** oblike $x$ → izračunaj $g(f(x))=x$.
4. Preveri $f\circ g=\mathrm{id}_Y$ enako.
5. Če je v igri eksponent: enakost preslikav dokažeš z **ekstenzionalnostjo** (vstavi poljuben argument).

Pasti: pozabljen primer, $f$ ni dobro definiran (rezultat ni v $Y$), pri $X\setminus Y$ preveri, da element res ni v $Y$.

---

## 2. Simbolni zapis

- **Prioriteta**: $\neg$ > $\wedge$ > $\vee$ > $\Rightarrow$ > $\Leftrightarrow$ > kvantifikatorja.
- **Kvantifikator zajame čim daljšo izjavo**: $\forall x\in S.\ \phi\Rightarrow\psi$ pomeni $\forall x\in S.(\phi\Rightarrow\psi)$.
- $\wedge,\vee$ združujeta levo; **$\Rightarrow$ združuje desno**: $\phi\Rightarrow\psi\Rightarrow\rho = \phi\Rightarrow(\psi\Rightarrow\rho)$.
- »Vsak $A$ je $B$« → $\forall x.\ A(x)\Rightarrow B(x)$ (implikacija!). »Nek $A$ je $B$« → $\exists x.\ A(x)\wedge B(x)$ (konjunkcija!).
- **Enolični obstoj**: $\exists! x\in A.\ \phi(x) \iff \exists x\in A.\ \phi(x)\wedge\forall y\in A.\ (\phi(y)\Rightarrow y=x)$.
- **Negacija**: $\neg\forall x.\phi \iff \exists x.\neg\phi$; $\neg\exists x.\phi\iff\forall x.\neg\phi$; $\neg(p\Rightarrow q)\iff p\wedge\neg q$.
- Past (2022): $\exists x\in\mathbb R.\ x\ne0\Rightarrow\dots$ je **resnična** (vzemi $x=0$, implikacija z napačno premiso).
- Vrstni red kvantifikatorjev: $\forall x\exists y$ (y je odvisen od x) ≠ $\exists y\forall x$ (en y za vse).

---

## 3. Dokazi (pravila sklepanja)

| Veznik | Vpeljava (kako dokažem) | Uporaba (kako uporabim) |
|---|---|---|
| $\phi\wedge\psi$ | dokaži $\phi$, nato $\psi$ | velja $\phi$ in velja $\psi$ |
| $\phi\vee\psi$ | dokaži enega od disjunktov | **obravnava primerov**: iz $\phi$ dokaži $\rho$, iz $\psi$ dokaži $\rho$ |
| $\phi\Rightarrow\psi$ | »Predpostavimo $\phi$. Dokažimo $\psi$.« | iz $\phi\Rightarrow\psi$ in $\phi$ sledi $\psi$ |
| $\neg\phi$ | »Predpostavimo $\phi$. Dokažimo $\bot$.« | iz $\phi$ in $\neg\phi$ sledi $\bot$ |
| $\phi\Leftrightarrow\psi$ | dokaži $\phi\Rightarrow\psi$ in $\psi\Rightarrow\phi$ | dobiš obe implikaciji |
| $\top$ / $\bot$ | $\top$: očitno | iz $\bot$ sledi karkoli |
| $\forall x\in A.\phi(x)$ | »Naj bo $x\in A$« (**sveža**). Dokaži $\phi(x)$ | vstavi konkreten $t\in A$: velja $\phi(t)$ |
| $\exists x\in A.\phi(x)$ | **podaj** $x:=t$, dokaži $t\in A$ in $\phi(t)$ | »Naj bo $x\in A$ tak, da $\phi(x)$« (sveža) |
| izključeno tretje | $\phi\vee\neg\phi$ velja vedno | dokaz s protislovjem: predp. $\neg\phi$, dokaži $\bot$ |

**Recept (tip C):** od zunaj navznoter beri **cilj** in uporabi pravilo vpeljave za glavni veznik. Ko se zatakne, poglej **predpostavke** in uporabi pravilo uporabe. Vsako vrstico oštevilči.

Uporabno pri ciljih z $A+1$, $1^A$, $B^1$, $2^A$: element $A+1$ je $\mathrm{in}_1(a)$ ali $\mathrm{in}_2(())$; preslikava v $1$ je samo ena ($x\mapsto()$); preslikava $1\to B$ je določena z eno vrednostjo $b$; $2^A$ = podmnožice; »negacija« $g=\neg\circ f$.

---

## 4. Boolova algebra in resničnostne tabele

### Trik: razdeli po $p$
Tabela je urejena tako, da je zgornja polovica $p=\top$, spodnja $p=\bot$. Za vsako polovico prepoznaj funkcijo $q,r$ (4 vrstice):
- vse $\top$ → $\top$ · vse $\bot$ → $\bot$ · samo prva → $q\wedge r$ · vse razen zadnje → $q\vee r$
- $\top\bot\bot\top$ → $q\Leftrightarrow r$ · $\bot\top\top\bot$ → $\neg(q\Leftrightarrow r)$ · $\top\bot\top\bot$ → $r$ · $\top\top\bot\bot$ → $q$ · $\top\bot\top\top$ → $q\Rightarrow r$ · $\top\top\bot\top$ → $r\Rightarrow q$

Nato sestavi:
| zgornja ($p=\top$) | spodnja ($p=\bot$) | rezultat |
|---|---|---|
| $X$ | $\top$ | $p\Rightarrow X$ |
| $\top$ | $X$ | $p\vee X$ |
| $X$ | $\bot$ | $p\wedge X$ |
| $\bot$ | $X$ | $\neg p\wedge X$ |
| $X\wedge Y$ | $Y$ | $Y\wedge(p\Rightarrow X)$ |

Primera iz kolokvijev: 2021 $r\wedge(p\Rightarrow q)$ · 2020 $p\Rightarrow(q\Leftrightarrow r)$.
Če ne gre po $p$, poskusi razdeliti po $q$ ali $r$. **Na koncu preveri vseh 8 vrstic.**

### DNO / KNO
- **DNO**: za vsako vrstico z $\top$ konjunkcija literalov, vse povežemo z $\vee$.
- **KNO**: za vsako vrstico z $\bot$ disjunkcija **negiranih** literalov (vrstica $p{=}\top,q{=}\bot,r{=}\top$ → $\neg p\vee q\vee\neg r$), vse povežemo z $\wedge$.

### Tavtologija
Tri poti: (1) tabela; (2) poenostavljanje z [[#Pravila Boolove algebre]]; (3) **iskanje protiprimera**: predpostavi, da je izjava $\bot$; implikacija $\phi\Rightarrow\psi$ je $\bot$ samo pri $\phi=\top,\psi=\bot$ → sledi vrednostim nazaj. Če pride do protislovja, je tavtologija.

### Polni nabori
- Polni: $\{\neg,\wedge\}$, $\{\neg,\vee\}$, $\{\neg,\Rightarrow\}$, $\{\uparrow\}$, $\{\downarrow\}$.
- **Poln**: izrazi z naborom $\neg$ in $\wedge$ (ali drug znan poln nabor).
- **Ni poln**: najdi lastnost, ki jo ohranjajo vsi vezniki nabora: ohranja $\top$ ($V(\top,\dots,\top)=\top$), ohranja $\bot$, monotonost, … Potem $\neg$ ni izrazljiva.

### Pravila Boolove algebre
**Implikacija**
- $p\Rightarrow q = \neg p\vee q$
- $p\Rightarrow q = \neg q\Rightarrow\neg p$ (kontrapozicija)
- $\neg(p\Rightarrow q) = p\wedge\neg q$

**De Morgan**
- $\neg(p\wedge q)=\neg p\vee\neg q$
- $\neg(p\vee q)=\neg p\wedge\neg q$

**Absorpcija in distributivnost**
- $p\wedge(p\vee q)=p$
- $p\vee(p\wedge q)=p$
- $p\wedge(q\vee r)=(p\wedge q)\vee(p\wedge r)$
- $p\vee(q\wedge r)=(p\vee q)\wedge(p\vee r)$

**Implikacija z $\wedge$ in $\vee$**
- $(p\wedge q)\Rightarrow r = p\Rightarrow(q\Rightarrow r)$
- $(p\vee q)\Rightarrow r = (p\Rightarrow r)\wedge(q\Rightarrow r)$
- $p\Rightarrow q\wedge r = (p\Rightarrow q)\wedge(p\Rightarrow r)$

**Ekvivalenca**
- $p\Leftrightarrow q = (p\Rightarrow q)\wedge(q\Rightarrow p)$
- $(p\Leftrightarrow\top)=p$
- $(p\Leftrightarrow\bot)=\neg p$

**Konstante v implikaciji**
- $\top\Rightarrow q = q$
- $p\Rightarrow\bot=\neg p$
- $\bot\Rightarrow q=\top$
- $p\Rightarrow\top=\top$

**Kvantifikatorji**
- $\forall x.(\phi\wedge\psi) \iff (\forall x.\phi)\wedge(\forall x.\psi)$
- $\exists x.(\phi\vee\psi) \iff (\exists x.\phi)\vee(\exists x.\psi)$
- $(\exists x.\phi(x))\Rightarrow\psi \iff \forall x.(\phi(x)\Rightarrow\psi)$
- $\forall x\in\emptyset.\phi = \top$
- $\exists x\in\emptyset.\phi=\bot$

---

## 5. Podmnožice in potenčne množice
- $S\in\mathcal P(A)\iff S\subseteq A$
- $S\subseteq A\iff\forall x.\ (x\in S\Rightarrow x\in A)$
- $\mathcal P(\emptyset)=\{\emptyset\}$
- $|\mathcal P(A)|=2^{|A|}$
- $\mathcal P(A)\cong 2^A$ (karakteristična preslikava $\chi_S(x)=(x\in S)$)
- $\bigcup\mathcal P(A)=A$ ($\subseteq$: vsak $S\subseteq A$; $\supseteq$: $x\in A\in\mathcal P(A)$)
- Operacije = vezniki: $\cap\leftrightarrow\wedge$, $\cup\leftrightarrow\vee$, ${}^c\leftrightarrow\neg$, $\oplus\leftrightarrow\veebar$, $\subseteq\leftrightarrow\Rightarrow$
- Enakost množic: »naj bo $x$«, nato $x\in L\iff x\in D$ (ali dve inkluziji)

### Enačbe z množicami (recept po elementih)
1. Za element: $a=(x\in A)$, …, $\chi=(x\in X)$.
2. $\chi=\top$: kdaj velja? → $N$ (sme biti v $X$).
3. $\chi=\bot$: kjer ne velja → $M$ (mora biti v $X$).
4. Rešitve: $M\subseteq X\subseteq N$.
5. Rešljivo $\iff M\subseteq N$.

---

## 6. Družine množic
- Družina $A: I\to\mathsf{Set}$, $i\mapsto A_i$
- $x\in\bigcup_{i\in I}A_i\iff\exists i\in I.\ x\in A_i$ (v vsaj eni)
- $x\in\bigcap_{i\in I}A_i\iff\forall i\in I.\ x\in A_i$ (v vseh)
- $x\in\bigcup\mathcal A\iff\exists S\in\mathcal A.\ x\in S$
- $\bigcap\emptyset=X$ (znotraj univerzalne $X$)
- $\sum_{i\in I}A_i=\{(i,x)\mid i\in I,\ x\in A_i\}$
- $\prod_{i\in I}A_i$ = preslikave $c$ z $c(i)\in A_i$ = **funkcije izbire**
- $\sum_{i\in I}B=I\times B$
- $\prod_{i\in I}B=B^I$
- Izračun unij/presekov: ugani, nato obe smeri; za presek najdi indeks, ki $x$ izloči. Pazi na krajišča.
