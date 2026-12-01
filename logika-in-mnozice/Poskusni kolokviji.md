---
predmet: Logika in množice
tags: [lmn, kolokvij, vaje]
---
# Poskusni kolokviji (nove naloge v slogu 2017–2025)

> Trije poskusni kolokviji z novimi nalogami (niso iz starih kolokvijev ali lekcij). Vsak pokrije **vse tipe nalog**.
> Naloge so urejene po **prioriteti** iz [[Analiza starih kolokvijev]]:
> - ★★★ se pojavi skoraj vsako leto
> - ★★ pogosto
> - ★ redko
>
> Rešitve: [[Poskusni kolokviji - rešitve]]. Pravi kolokvij ima 4 naloge (A, B, C in še D ali E) v 120 min.
> Če ti zmanjka časa, delaj po vrsti in preskoči ★.

| Tip | Kaj | Pojavi se (2017–2025) | Prioriteta | Čas |
|---|---|---|---|---|
| A | tabela → izraz z 2 veznikoma, tavtologija, polni nabori, KNO | 9/9 | ★★★ | 25 min |
| B | izomorfizem množic ($f$, $g$, obe kompoziciji) | 8/9 | ★★★ | 30 min |
| C | dokaz s pravili sklepanja | 8/9 | ★★★ | 25 min |
| D | družine, unije, preseki, potenčne množice | 6/9 | ★★ | 25 min |
| E | simbolni zapis, DA/NE | 4/9 | ★★ | 20 min |
| F/G | enačbe z množicami / slike, injektivnost | 1/9 | ★ | 15 min |

Vrstice v tabelah so vedno v vrstnem redu $(p,q,r)=$ ⊤⊤⊤, ⊤⊤⊥, ⊤⊥⊤, ⊤⊥⊥, ⊥⊤⊤, ⊥⊤⊥, ⊥⊥⊤, ⊥⊥⊥.

---

## Poskusni kolokvij 1

### 1. (A, ★★★) Tabela
- a) Izjava $V(p,q,r)$ ima resničnostno tabelo (stolpec $V$ po zgornjem vrstnem redu): ⊤ ⊤ ⊤ ⊥ ⊤ ⊤ ⊤ ⊤. Zapiši $V$ z izjavnimi spremenljivkami in **največ dvema** veznikoma.
- b) Ali je $\bigl((p\Rightarrow q)\wedge(q\Rightarrow r)\bigr)\Rightarrow(p\Rightarrow r)$ tavtologija? Utemelji z iskanjem protiprimera.

### 2. (B, ★★★) Izomorfizem
Naj bodo $A,B$ množice. Dokaži
$$A^{B\times 2}\cong A^B\times A^B.$$
Podaj $f$ in $g$ ter preveri obe kompoziciji.

### 3. (C, ★★★) Dokaz
Naj bo $A$ množica ter $p,q$ predikata na $A$. Po pravilih sklepanja dokaži
$$\bigl(\forall x\in A.\ p(x)\Rightarrow q(x)\bigr)\Rightarrow\bigl(\exists x\in A.\ p(x)\bigr)\Rightarrow\exists y\in A.\ q(y).$$

### 4. (D, ★★) Družine
- a) Izračunaj $\displaystyle\bigcup_{n\ge1}\Bigl[\tfrac1n,\ 2-\tfrac1n\Bigr]$ in $\displaystyle\bigcap_{n\ge1}\Bigl(-\tfrac1n,\ 1+\tfrac1n\Bigr)$. Utemelji obe inkluziji.
- b) Naj bo $I=\{0,1,2\}$, $A_0=\{a\}$, $A_1=\{b,c\}$, $A_2=\{d,e\}$. Koliko elementov imata $\sum_{i\in I}A_i$ in $\prod_{i\in I}A_i$? Zapiši dva elementa produkta.

### 5. (E, ★★) Simbolni zapis
Naj $P(n)$ pomeni »$n$ je praštevilo«.
- a) Zapiši s formulo: »Vsako sodo naravno število, večje od $2$, je vsota dveh praštevil.«
- b) Zapiši s formulo: »Obstaja največ eno sodo praštevilo.«
- c) DA ali NE (utemelji s pričo ali protiprimerom):
	- (i) $\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ x=y^2$
	- (ii) $\exists y\in\mathbb R.\ \forall x\in\mathbb R.\ x\cdot y=0$
	- (iii) $\forall x\in\mathbb Z.\ \exists y\in\mathbb Z.\ x<y\wedge y<x+2$
	- (iv) $\exists x\in\mathbb N.\ \forall y\in\mathbb N.\ x\le y$

### 6. (F, ★) Enačba z množicami
Naj bodo $A,B\subseteq U$. Poišči vse $X\subseteq U$, za katere velja $A\cup X=B$. Kdaj ima enačba rešitev?

---

## Poskusni kolokvij 2

### 1. (A, ★★★) Tabela in polni nabori
- a) Stolpec $V$: ⊤ ⊤ ⊤ ⊥ ⊤ ⊤ ⊥ ⊤. Zapiši $V$ z največ dvema veznikoma. (Namig: če ne gre po $p$, poskusi po drugi spremenljivki.)
- b) Ali je $\{\wedge,\Rightarrow\}$ poln nabor? Utemelji.
- c) Ali je $\{\Rightarrow,\bot\}$ poln nabor? Utemelji.

### 2. (B, ★★★) Izomorfizem
Naj bo $A$ množica. Dokaži
$$A^{\mathbb N}\cong A^{\mathbb N}\times A^{\mathbb N}.$$
(Namig: soda in liha mesta.)

### 3. (C, ★★★) Dokaz
Naj bosta $A,B$ množici. Po pravilih sklepanja dokaži
$$(\exists b\in B.\ \top)\Rightarrow\forall f\in B^A.\ \exists g\in B^{A+1}.\ \forall a\in A.\ g(\iota_1(a))=f(a).$$

### 4. (D, ★★) Potenčne množice
- a) Dokaži $\mathcal P(A\cap B)=\mathcal P(A)\cap\mathcal P(B)$.
- b) Ali velja $\mathcal P(A\cup B)=\mathcal P(A)\cup\mathcal P(B)$? Dokaži ali podaj protiprimer.
- c) Naj bo $A_n=\{k\in\mathbb N\mid k\ge n\}$ za $n\in\mathbb N$. Izračunaj $\bigcup_{n\in\mathbb N}A_n$ in $\bigcap_{n\in\mathbb N}A_n$.

### 5. (E, ★★) Simbolni zapis
Naj bo $T$ množica točk, $P$ množica premic in $x\in p$ »točka $x$ leži na premici $p$«.
- a) »Za vsako premico obstaja točka, ki ne leži na njej.«
- b) »Skozi vsako točko potekata vsaj dve različni premici.«
- c) »Obstajajo tri točke, ki ne ležijo na isti premici.«
- d) Negiraj formulo iz a) in negacijo zapiši brez $\neg$ pred kvantifikatorjem.

### 6. (F, ★) Sistem enačb
Naj bodo $A,B,C\subseteq U$. Poišči vse $X\subseteq U$, za katere velja $A\cap X=B$ in $X\setminus A=C$. Kdaj ima sistem rešitev?

---

## Poskusni kolokvij 3

### 1. (A, ★★★) Tavtologije in KNO
- a) Ali je $\bigl((p\Rightarrow q)\Rightarrow p\bigr)\Rightarrow p$ tavtologija?
- b) Ali je $\bigl(p\Rightarrow(q\Rightarrow r)\bigr)\Rightarrow\bigl((p\Rightarrow q)\Rightarrow r\bigr)$ tavtologija? Če ni, podaj vse protiprimere.
- c) Za izjavo $V$ iz poskusnega kolokvija 2, naloga 1a, zapiši KNO.

### 2. (B, ★★★) Izomorfizem
Naj bosta $A,B$ množici. Dokaži
$$(A+B)\times(A+B)\cong(A\times A+A\times B)+(B\times A+B\times B).$$

### 3. (C, ★★★) Dokaz
Naj bo $A$ množica in $R$ dvomestni predikat na $A$. Po pravilih sklepanja dokaži
$$\bigl(\forall x,y\in A.\ R(x,y)\Rightarrow R(y,x)\bigr)\Rightarrow\bigl(\forall x\in A.\ \exists y\in A.\ R(x,y)\bigr)\Rightarrow\forall x\in A.\ \exists y\in A.\ R(y,x).$$

**3\*. (C, težja, izključeno tretje)** Naj bo $A$ množica, $p$ predikat na $A$ in $q$ izjava. Dokaži
$$(\exists a\in A.\ \top)\Rightarrow\Bigl(\bigl((\forall x\in A.\ p(x))\Rightarrow q\bigr)\Rightarrow\exists x\in A.\ (p(x)\Rightarrow q)\Bigr).$$

### 4. (D, ★★) Družine
- a) Izračunaj $\displaystyle\bigcup_{t\in(0,1)}(t-1,\ t]$ in $\displaystyle\bigcap_{t\in(0,1)}(t-1,\ t]$.
- b) Dokaži $\displaystyle\bigcap_{i\in I}(A_i\cap B)=\Bigl(\bigcap_{i\in I}A_i\Bigr)\cap B$ za $I\ne\emptyset$. Kaj gre narobe pri $I=\emptyset$?

### 5. (E, ★★) Simbolni zapis
Naj bo $(a_n)_{n\in\mathbb N}$ realno zaporedje in $f:\mathbb R\to\mathbb R$.
- a) »Zaporedje je od nekega člena naprej pozitivno.«
- b) »Zaporedje ima neskončno mnogo ničel.«
- c) »$f$ je injektivna.«
- d) »$f$ ima natanko eno ničlo.«
- e) DA ali NE: $\forall\varepsilon\in\mathbb R.\ \varepsilon>0\Rightarrow\exists n\in\mathbb N.\ \tfrac1{n+1}<\varepsilon$.

### 6. (G, ★) Slike
Naj bo $f:A\to B$ in $f_*(S)=\{f(x)\mid x\in S\}$ za $S\subseteq A$.
- a) Dokaži $f_*(S\cup T)=f_*(S)\cup f_*(T)$.
- b) Dokaži $f_*(S\cap T)\subseteq f_*(S)\cap f_*(T)$ in s protiprimerom pokaži, da enakost v splošnem ne velja.
