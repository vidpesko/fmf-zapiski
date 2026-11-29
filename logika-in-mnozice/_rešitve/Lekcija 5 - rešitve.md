---
tags: [lmn, rešitve]
---
# Lekcija 5: rešitve

Rešitve nalog 1–3 so povzete po uradnih rešitvah vaj (`LMN-vaje-2-rešitve.pdf`), rešitve 4–8 so naše. Dokazi so napisani zelo podrobno, da se vidi vsak korak. Na kolokviju smeš imena pravil izpustiti, vrstice in sklice pa ne.

Zamik pove, v katerem poddokazu smo. Pravilo je v oklepaju za vrstico.

---

**1.** *(vaje 2.5)*

**a)** $p\wedge q\Rightarrow p\vee q$
- (1) Predpostavimo $p\wedge q$. Dokažimo $p\vee q$.
  - (2) Velja $p$ zaradi (1). *(uporaba $\wedge$)*
  - (3) Velja $p\vee q$ zaradi (2). *(vpeljava $\vee$, levi disjunkt)*
- (4) Velja $p\wedge q\Rightarrow p\vee q$ zaradi (1) in (3). *(vpeljava $\Rightarrow$)*

**b)** $p\Rightarrow(q\Rightarrow p)$
- (1) Predpostavimo $p$. Dokažimo $q\Rightarrow p$.
  - (2) Predpostavimo $q$. Dokažimo $p$.
    - (3) Velja $p$ zaradi (1).
  - (4) Velja $q\Rightarrow p$ zaradi (2) in (3). *(vpeljava $\Rightarrow$)*
- (5) Velja $p\Rightarrow(q\Rightarrow p)$ zaradi (1) in (4). *(vpeljava $\Rightarrow$)*

Predpostavke $q$ nismo uporabili. To je dovoljeno.

**c)** $p\wedge q\Rightarrow\neg(\neg p\vee\neg q)$
- (1) Predpostavimo $p\wedge q$. Dokažimo $\neg(\neg p\vee\neg q)$.
  - (2) Predpostavimo $\neg p\vee\neg q$. Dokažimo $\bot$. *(vpeljava $\neg$)*
    - Zaradi (2) obravnavamo primera.
      - (3) Predpostavimo $\neg p$. Dokažimo $\bot$.
        - (4) Velja $p$ zaradi (1). *(uporaba $\wedge$)*
        - (5) Velja $\bot$ zaradi (4) in (3).
      - (6) Predpostavimo $\neg q$. Dokažimo $\bot$.
        - (7) Velja $q$ zaradi (1). *(uporaba $\wedge$)*
        - (8) Velja $\bot$ zaradi (7) in (6).
    - (9) Velja $\bot$ zaradi (5) in (8). *(uporaba $\vee$)*
  - (10) Velja $\neg(\neg p\vee\neg q)$ zaradi (2) in (9). *(vpeljava $\neg$)*
- (11) Velja $p\wedge q\Rightarrow\neg(\neg p\vee\neg q)$ zaradi (1) in (10).

**d)** $(p\wedge q)\vee r\Leftrightarrow(p\vee r)\wedge(q\vee r)$. Ekvivalenca = dve implikaciji.

Smer $\Rightarrow$:
- (1) Predpostavimo $(p\wedge q)\vee r$. Dokažimo $(p\vee r)\wedge(q\vee r)$.
  - Zaradi (1) obravnavamo primera.
    - (2) Predpostavimo $p\wedge q$.
      - Dokažimo $p\vee r$: (3) velja $p$ zaradi (2), (4) torej $p\vee r$.
      - Dokažimo $q\vee r$: (5) velja $q$ zaradi (2), (6) torej $q\vee r$.
      - (7) Velja $(p\vee r)\wedge(q\vee r)$ zaradi (4) in (6). *(vpeljava $\wedge$)*
    - (8) Predpostavimo $r$.
      - (9) Velja $p\vee r$ zaradi (8). (10) Velja $q\vee r$ zaradi (8). *(desni disjunkt)*
      - (11) Velja $(p\vee r)\wedge(q\vee r)$ zaradi (9) in (10).
  - (12) Velja $(p\vee r)\wedge(q\vee r)$ zaradi (7) in (11). *(uporaba $\vee$)*
- (13) Velja smer $\Rightarrow$ zaradi (1) in (12).

Smer $\Leftarrow$:
- (14) Predpostavimo $(p\vee r)\wedge(q\vee r)$. Dokažimo $(p\wedge q)\vee r$.
  - (15) Velja $p\vee r$ zaradi (14). Zaradi (15) obravnavamo primera.
    - (16) Predpostavimo $p$.
      - (17) Velja $q\vee r$ zaradi (14). Zaradi (17) obravnavamo primera.
        - (18) Predpostavimo $q$. (19) Velja $p\wedge q$ zaradi (16) in (18). (20) Velja $(p\wedge q)\vee r$ zaradi (19).
        - (21) Predpostavimo $r$. (22) Velja $(p\wedge q)\vee r$ zaradi (21).
      - (23) Velja $(p\wedge q)\vee r$ zaradi (20) in (22). *(uporaba $\vee$)*
    - (24) Predpostavimo $r$. (25) Velja $(p\wedge q)\vee r$ zaradi (24).
  - (26) Velja $(p\wedge q)\vee r$ zaradi (23) in (25). *(uporaba $\vee$)*
- (27) Velja smer $\Leftarrow$ zaradi (14) in (26).

(28) Velja $\Leftrightarrow$ zaradi (13) in (27). *(vpeljava $\Leftrightarrow$)*

**e)** $\bigl((\forall x\in A.\ p(x))\vee(\forall y\in A.\ q(y))\bigr)\Rightarrow\forall z\in A.\ p(z)\vee q(z)$
- (1) Predpostavimo $(\forall x\in A.\ p(x))\vee(\forall y\in A.\ q(y))$. Dokažimo $\forall z\in A.\ p(z)\vee q(z)$.
  - (2) Naj bo $z\in A$. Dokažimo $p(z)\vee q(z)$.
    - Zaradi (1) obravnavamo primera.
      - (3) Predpostavimo $\forall x\in A.\ p(x)$. (4) Velja $p(z)$ zaradi (3) in (2). *(uporaba $\forall$)* (5) Velja $p(z)\vee q(z)$ zaradi (4).
      - (6) Predpostavimo $\forall y\in A.\ q(y)$. (7) Velja $q(z)$ zaradi (6) in (2). (8) Velja $p(z)\vee q(z)$ zaradi (7).
    - (9) Velja $p(z)\vee q(z)$ zaradi (5) in (8). *(uporaba $\vee$)*
  - (10) Velja $\forall z\in A.\ p(z)\vee q(z)$ zaradi (2) in (9). *(vpeljava $\forall$)*
- (11) Velja cela implikacija zaradi (1) in (10).

Opazi vrstni red: najprej »Naj bo $z$« (vpeljava $\forall$ v cilju), šele nato primeri, ker potrebujemo $z$, da vstavimo v $\forall$.

**f)** $\bigl((\exists x\in A.\ p(x))\vee(\exists y\in A.\ q(y))\bigr)\Rightarrow\exists z\in A.\ p(z)\vee q(z)$
- (1) Predpostavimo $(\exists x\in A.\ p(x))\vee(\exists y\in A.\ q(y))$. Dokažimo $\exists z\in A.\ p(z)\vee q(z)$.
  - Zaradi (1) obravnavamo primera.
    - (2) Predpostavimo $\exists x\in A.\ p(x)$.
      - (3) Imamo $x\in A$ in velja $p(x)$ zaradi (2). *(uporaba $\exists$)*
      - (4) Velja $p(x)\vee q(x)$ zaradi (3).
      - (5) Velja $\exists z\in A.\ p(z)\vee q(z)$ zaradi (3) in (4). *(vpeljava $\exists$, priča $z:=x$)*
    - (6) Predpostavimo $\exists y\in A.\ q(y)$.
      - (7) Imamo $y\in A$ in velja $q(y)$ zaradi (6).
      - (8) Velja $p(y)\vee q(y)$ zaradi (7).
      - (9) Velja $\exists z\in A.\ p(z)\vee q(z)$ zaradi (7) in (8). *(priča $z:=y$)*
  - (10) Velja $\exists z\in A.\ p(z)\vee q(z)$ zaradi (5) in (9). *(uporaba $\vee$)*
- (11) Velja cela implikacija zaradi (1) in (10).

**g)** $\bigl(\exists x\in A.\ \forall y\in B.\ p(x,y)\bigr)\Rightarrow\forall b\in B.\ \exists a\in A.\ p(a,b)$
- (1) Predpostavimo $\exists x\in A.\ \forall y\in B.\ p(x,y)$. Dokažimo $\forall b\in B.\ \exists a\in A.\ p(a,b)$.
  - (2) Naj bo $b\in B$. Dokažimo $\exists a\in A.\ p(a,b)$.
    - (3) Imamo $x\in A$ in velja $\forall y\in B.\ p(x,y)$ zaradi (1). *(uporaba $\exists$)*
    - (4) Velja $p(x,b)$ zaradi (3) in (2). *(uporaba $\forall$, $y:=b$)*
    - (5) Velja $\exists a\in A.\ p(a,b)$ zaradi (3) in (4). *(vpeljava $\exists$, priča $a:=x$)*
  - (6) Velja $\forall b\in B.\ \exists a\in A.\ p(a,b)$ zaradi (2) in (5).
- (7) Velja cela implikacija zaradi (1) in (6).

Obrat ne velja: »vsak ima nekoga« ne pomeni »nekdo je za vse« (lekcija 4).

---

**2.** *(vaje 2.6)*

**a)** $(\exists n\in\mathbb N.\ 24\cdot n=a)\Rightarrow\exists k\in\mathbb N.\ 3\cdot k=a$
- (1) Predpostavimo $\exists n\in\mathbb N.\ 24\cdot n=a$. Dokažimo $\exists k\in\mathbb N.\ 3\cdot k=a$.
  - (2) Imamo $n\in\mathbb N$ in velja $24\cdot n=a$ zaradi (1). *(uporaba $\exists$)*
  - (3) Velja $3\cdot(8n)=a$ zaradi (2).
  - (4) Velja $8n\in\mathbb N$ zaradi (2), ker je $\mathbb N$ zaprta za množenje.
  - (5) Velja $\exists k\in\mathbb N.\ 3\cdot k=a$ zaradi (4) in (3). *(priča $k:=8n$)*
- (6) Velja cela implikacija zaradi (1) in (5).

**b)** Dano dejstvo: (1) $\forall n\in\mathbb N.\ \exists k\in\mathbb N.\ (n=2k\vee n=2k+1)$.
- Dokažimo $\forall m\in\mathbb N.\ \exists\ell\in\mathbb N.\ (m^2=4\ell\vee m^2=4\ell+1)$.
  - (2) Naj bo $m\in\mathbb N$. Dokažimo $\exists\ell\in\mathbb N.\ (m^2=4\ell\vee m^2=4\ell+1)$.
    - (3) Velja $\exists k\in\mathbb N.\ (m=2k\vee m=2k+1)$ zaradi (1) in (2). *(uporaba $\forall$)*
    - (4) Imamo $k\in\mathbb N$ in velja $m=2k\vee m=2k+1$ zaradi (3). *(uporaba $\exists$)*
    - Zaradi (4) obravnavamo primera.
      - (5) Predpostavimo $m=2k$.
        - (6) Velja $m^2=4k^2$ zaradi (5).
        - (7) Velja $k^2\in\mathbb N$ zaradi (4).
        - (8) Velja $m^2=4k^2\vee m^2=4k^2+1$ zaradi (6). *(levi disjunkt)*
        - (9) Velja $\exists\ell.\ \dots$ zaradi (7) in (8). *(priča $\ell:=k^2$)*
      - (10) Predpostavimo $m=2k+1$.
        - (11) Velja $m^2=4k^2+4k+1=4(k^2+k)+1$ zaradi (10).
        - (12) Velja $k^2+k\in\mathbb N$ zaradi (4).
        - (13) Velja $m^2=4(k^2+k)\vee m^2=4(k^2+k)+1$ zaradi (11). *(desni disjunkt)*
        - (14) Velja $\exists\ell.\ \dots$ zaradi (12) in (13). *(priča $\ell:=k^2+k$)*
    - (15) Velja $\exists\ell.\ \dots$ zaradi (9) in (14). *(uporaba $\vee$)*
  - (16) Velja $\forall m.\ \exists\ell.\ \dots$ zaradi (2) in (15).

Opazi: priča je v vsakem primeru drugačna. Zato $\exists$ v cilju dokažemo **znotraj** vsakega primera.

**c)** (1) Imamo $f\in\mathbb R^{\mathbb R}$. Dokažimo $\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ f(x)\le y$.
- (2) Naj bo $x\in\mathbb R$. Dokažimo $\exists y\in\mathbb R.\ f(x)\le y$.
  - (3) Velja $f(x)\le f(x)$ (refleksivnost $\le$).
  - (4) Velja $f(x)\in\mathbb R$ zaradi (1) in (2).
  - (5) Velja $\exists y\in\mathbb R.\ f(x)\le y$ zaradi (4) in (3). *(priča $y:=f(x)$)*
- (6) Velja $\forall x.\ \exists y.\ f(x)\le y$ zaradi (2) in (5).

**d)** Desno stran implikacije smo dokazali v c). Implikacija z resnično desno stranjo je resnična:
- (1) Imamo $f\in\mathbb R^{\mathbb R}$.
- (2) Predpostavimo $\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ f(x)\le M$. Dokažimo $\forall x\in\mathbb R.\ \exists y\in\mathbb R.\ f(x)\le y$.
  - (3) Velja zaradi naloge 2c.
- (4) Velja cela implikacija zaradi (2) in (3).

Drugi način: izjava je poseben primer 1g (z $A=B=\mathbb R$ in $p(M,x)\equiv f(x)\le M$), zato lahko prepišeš tisti dokaz.

**e)** (1) Imamo $f\in\mathbb R^{\mathbb R}$.
- (2) Predpostavimo $\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ f(x)\le M$. Dokažimo $\exists N\in\mathbb R.\ \forall y\in\mathbb R.\ 2\cdot f(y)+7\le N$. *(vezano spremenljivko preimenujemo v $y$)*
  - (3) Imamo $M\in\mathbb R$ in velja $\forall x\in\mathbb R.\ f(x)\le M$ zaradi (2). *(uporaba $\exists$ takoj)*
  - (4) Velja $2M+7\in\mathbb R$ zaradi (3).
  - Podamo $N:=2M+7$. Dokažimo $\forall y\in\mathbb R.\ 2\cdot f(y)+7\le 2M+7$.
    - (5) Naj bo $y\in\mathbb R$.
    - (6) Velja $f(y)\le M$ zaradi (3) in (5). *(uporaba $\forall$)*
    - (7) Velja $2f(y)+7\le 2M+7$ zaradi (6) (računanje z neenačbami).
  - (8) Velja $\forall y.\ 2f(y)+7\le 2M+7$ zaradi (5) in (7).
  - (9) Velja $\exists N.\ \forall y.\ 2f(y)+7\le N$ zaradi (4) in (8). *(priča $N:=2M+7$)*
- (10) Velja cela implikacija zaradi (2) in (9).

**f)** Leva stran je neresnična: $x\mapsto x^2+7$ ni navzgor omejena. Implikacija z neresnično levo stranjo je resnična. Po korakih:
- (1) Predpostavimo $\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ x^2+7\le M$. Dokažimo $\exists M'\in\mathbb R.\ \forall x\in\mathbb R.\ x^2+8\le M'$.
  - (2) Imamo $M\in\mathbb R$ in velja $\forall x\in\mathbb R.\ x^2+7\le M$ zaradi (1).
  - Podamo $M':=M+1$. Dokažimo $\forall y\in\mathbb R.\ y^2+8\le M+1$.
    - (3) Naj bo $y\in\mathbb R$. (4) Velja $y^2+7\le M$ zaradi (2) in (3). (5) Torej $y^2+8\le M+1$.

To je isti dokaz kot e), le z $M+1$ namesto $2M+7$. Neomejenosti funkcije ni treba dokazovati.

---

**3.** *(vaje 2.7)*

**a)** $\neg p\vee\neg q\Leftrightarrow\neg(p\wedge q)$

Smer $\Rightarrow$:
- (1) Predpostavimo $\neg p\vee\neg q$. Dokažimo $\neg(p\wedge q)$.
  - (2) Predpostavimo $p\wedge q$. Dokažimo $\bot$.
    - Zaradi (1) obravnavamo primera.
      - (3) Predpostavimo $\neg p$. (4) Velja $p$ zaradi (2). (5) Velja $\bot$ zaradi (4) in (3).
      - (6) Predpostavimo $\neg q$. (7) Velja $q$ zaradi (2). (8) Velja $\bot$ zaradi (7) in (6).
    - (9) Velja $\bot$ zaradi (5) in (8). *(uporaba $\vee$)*
  - (10) Velja $\neg(p\wedge q)$ zaradi (2) in (9). *(vpeljava $\neg$)*
- (11) Velja smer $\Rightarrow$ zaradi (1) in (10).

Smer $\Leftarrow$ (rabi izključeno tretje: iz $\neg(p\wedge q)$ ne vemo, katera je napačna):
- (12) Predpostavimo $\neg(p\wedge q)$. Dokažimo $\neg p\vee\neg q$.
  - (13) Velja $p\vee\neg p$. *(izključeno tretje)* Zaradi (13) obravnavamo primera.
    - (14) Predpostavimo $p$. Dokažimo desni disjunkt $\neg q$.
      - (15) Predpostavimo $q$. Dokažimo $\bot$.
        - (16) Velja $p\wedge q$ zaradi (14) in (15). (17) Velja $\bot$ zaradi (16) in (12).
      - (18) Velja $\neg q$ zaradi (15) in (17). (19) Velja $\neg p\vee\neg q$ zaradi (18).
    - (20) Predpostavimo $\neg p$. (21) Velja $\neg p\vee\neg q$ zaradi (20). *(levi disjunkt)*
  - (22) Velja $\neg p\vee\neg q$ zaradi (19) in (21). *(uporaba $\vee$)*
- (23) Velja smer $\Leftarrow$ zaradi (12) in (22).

(24) Velja $\Leftrightarrow$ zaradi (11) in (23).

S tabelo:

| $p$ | $q$ | $\neg p\vee\neg q$ | $p\wedge q$ | $\neg(p\wedge q)$ | $\Leftrightarrow$ |
|---|---|---|---|---|---|
| $\top$ | $\top$ | $\bot$ | $\top$ | $\bot$ | $\top$ |
| $\top$ | $\bot$ | $\top$ | $\bot$ | $\top$ | $\top$ |
| $\bot$ | $\top$ | $\top$ | $\bot$ | $\top$ | $\top$ |
| $\bot$ | $\bot$ | $\top$ | $\bot$ | $\top$ | $\top$ |

**b)** $(p\Rightarrow q)\vee(q\Rightarrow p)$

| $p$ | $q$ | $p\Rightarrow q$ | $q\Rightarrow p$ | $\vee$ |
|---|---|---|---|---|
| $\top$ | $\top$ | $\top$ | $\top$ | $\top$ |
| $\top$ | $\bot$ | $\bot$ | $\top$ | $\top$ |
| $\bot$ | $\top$ | $\top$ | $\bot$ | $\top$ |
| $\bot$ | $\bot$ | $\top$ | $\top$ | $\top$ |

S poenostavljanjem:

$(p\Rightarrow q)\vee(q\Rightarrow p)$

$=(\neg p\vee q)\vee(\neg q\vee p)$

$=(p\vee\neg p)\vee(q\vee\neg q)$

$=\top\vee\top=\top$

---

**4.** *(2017, n3)* $\bigl((\exists x\in X.\ p(x))\Rightarrow(\forall x\in X.\ q(x))\bigr)\Rightarrow\bigl(\forall a,b\in X.\ p(a)\Rightarrow q(b)\bigr)$
- (1) Predpostavimo $(\exists x\in X.\ p(x))\Rightarrow(\forall x\in X.\ q(x))$. Dokažimo $\forall a,b\in X.\ p(a)\Rightarrow q(b)$.
  - (2) Naj bosta $a,b\in X$. Dokažimo $p(a)\Rightarrow q(b)$.
    - (3) Predpostavimo $p(a)$. Dokažimo $q(b)$.
      - (4) Velja $\exists x\in X.\ p(x)$ zaradi (2) in (3). *(vpeljava $\exists$, priča $x:=a$)*
      - (5) Velja $\forall x\in X.\ q(x)$ zaradi (1) in (4). *(uporaba $\Rightarrow$)*
      - (6) Velja $q(b)$ zaradi (5) in (2). *(uporaba $\forall$)*
    - (7) Velja $p(a)\Rightarrow q(b)$ zaradi (3) in (6).
  - (8) Velja $\forall a,b\in X.\ p(a)\Rightarrow q(b)$ zaradi (2) in (7).
- (9) Velja cela implikacija zaradi (1) in (8).

Ključ: predpostavka (1) je implikacija, zato jo uporabimo tako, da **dokažemo njeno levo stran** (4).

**5.** *(2020, n3)* $\bigl(\forall x,y\in A.\ P(x,y)\vee Q(x)\bigr)\Rightarrow\forall a\in A.\ \bigl(\neg Q(a)\Rightarrow P(a,a)\bigr)$
- (1) Predpostavimo $\forall x,y\in A.\ P(x,y)\vee Q(x)$. Dokažimo $\forall a\in A.\ (\neg Q(a)\Rightarrow P(a,a))$.
  - (2) Naj bo $a\in A$. Dokažimo $\neg Q(a)\Rightarrow P(a,a)$.
    - (3) Predpostavimo $\neg Q(a)$. Dokažimo $P(a,a)$.
      - (4) Velja $P(a,a)\vee Q(a)$ zaradi (1) in (2). *(uporaba $\forall$ z $x:=a$, $y:=a$)*
      - Zaradi (4) obravnavamo primera.
        - (5) Predpostavimo $P(a,a)$. Dokažimo $P(a,a)$: velja zaradi (5).
        - (6) Predpostavimo $Q(a)$. Dokažimo $P(a,a)$.
          - (7) Velja $\bot$ zaradi (6) in (3).
          - (8) Velja $P(a,a)$ zaradi (7). *(iz $\bot$ karkoli)*
      - (9) Velja $P(a,a)$ zaradi (5) in (8). *(uporaba $\vee$)*
    - (10) Velja $\neg Q(a)\Rightarrow P(a,a)$ zaradi (3) in (9).
  - (11) Velja $\forall a\in A.\ \dots$ zaradi (2) in (10).
- (12) Velja cela implikacija zaradi (1) in (11).

Ključ: v $\forall x,y$ smeš za obe spremenljivki vstaviti **isti** element $a$.

**6.** *(2021, n3)* $\bigl(\exists f\in B^{A+1}.\ \top\bigr)\Rightarrow\Bigl(\bigl(\forall b\in B.\ P(b)\bigr)\Rightarrow\exists x\in B.\ P(x)\Bigr)$
- (1) Predpostavimo $\exists f\in B^{A+1}.\ \top$. Dokažimo $(\forall b\in B.\ P(b))\Rightarrow\exists x\in B.\ P(x)$.
  - (2) Imamo $f\in B^{A+1}$ zaradi (1). *(uporaba $\exists$)*
  - (3) Predpostavimo $\forall b\in B.\ P(b)$. Dokažimo $\exists x\in B.\ P(x)$.
    - (4) Velja $\iota_2(())\in A+1$, ker je $()\in1$.
    - (5) Velja $f(\iota_2(()))\in B$ zaradi (2) in (4).
    - (6) Velja $P(f(\iota_2(())))$ zaradi (3) in (5). *(uporaba $\forall$)*
    - (7) Velja $\exists x\in B.\ P(x)$ zaradi (5) in (6). *(priča $x:=f(\iota_2(()))$)*
  - (8) Velja notranja implikacija zaradi (3) in (7).
- (9) Velja cela implikacija zaradi (1) in (8).

Zakaj je predpostavka (1) potrebna: brez nje bi bila $B$ lahko prazna. Takrat $\forall b\in B.\ P(b)$ velja (prazno), $\exists x\in B.\ P(x)$ pa ne. Predpostavka (1) pove, da $B$ ni prazna, ker $A+1$ ni prazna.

**7.** *(2019, n3)* $\bigl(\exists f\in A^{A+1}.\ \forall a\in A.\ f(\iota_1(a))=a\bigr)\Leftrightarrow(\exists z\in A.\ \top)$

Smer $\Rightarrow$:
- (1) Predpostavimo $\exists f\in A^{A+1}.\ \forall a\in A.\ f(\iota_1(a))=a$. Dokažimo $\exists z\in A.\ \top$.
  - (2) Imamo $f\in A^{A+1}$ in velja $\forall a\in A.\ f(\iota_1(a))=a$ zaradi (1).
  - (3) Velja $\iota_2(())\in A+1$.
  - (4) Velja $f(\iota_2(()))\in A$ zaradi (2) in (3).
  - Podamo $z:=f(\iota_2(()))$. Velja $z\in A$ zaradi (4), $\top$ pa očitno.
- (5) Velja smer $\Rightarrow$ zaradi (1) in (4).

Drugi del predpostavke (2) tu ni potreben.

Smer $\Leftarrow$:
- (6) Predpostavimo $\exists z\in A.\ \top$. Dokažimo $\exists f\in A^{A+1}.\ \forall a\in A.\ f(\iota_1(a))=a$.
  - (7) Imamo $z\in A$ zaradi (6).
  - Podamo $f$ s predpisom po primerih:
    - $f(\iota_1(a)):=a$ za $a\in A$,
    - $f(\iota_2(u)):=z$ za $u\in1$.
  - Dokažimo $f\in A^{A+1}$: vsak element $A+1$ je $\iota_1(a)$ ali $\iota_2(u)$, oba primera sta pokrita, vrednosti $a$ in $z$ sta v $A$ (zaradi (7)).
  - Dokažimo $\forall a\in A.\ f(\iota_1(a))=a$.
    - (8) Naj bo $a\in A$. (9) Velja $f(\iota_1(a))=a$ po definiciji $f$.
- (10) Velja smer $\Leftarrow$ zaradi (6) in (9).

(11) Velja $\Leftrightarrow$ zaradi (5) in (10).

Ključ za $\Leftarrow$: priča za $f$ potrebuje vrednost na $\iota_2(())$. To je natanko element $z$, ki ga da predpostavka.

**8.** *(2018, n3)* $\Bigl(\forall x\in A.\ \neg\bigl(\varphi(x)\Rightarrow\psi(x)\bigr)\Bigr)\Rightarrow\bigl(\exists y\in A.\ \varphi(y)\bigr)\vee\bigl(\forall z\in A.\ \vartheta(z)\bigr)$
- (1) Predpostavimo $\forall x\in A.\ \neg(\varphi(x)\Rightarrow\psi(x))$. Dokažimo $(\exists y\in A.\ \varphi(y))\vee(\forall z\in A.\ \vartheta(z))$.
  - (2) Velja $(\exists y\in A.\ \varphi(y))\vee\neg(\exists y\in A.\ \varphi(y))$. *(izključeno tretje)* Zaradi (2) obravnavamo primera.
    - (3) Predpostavimo $\exists y\in A.\ \varphi(y)$. Potem velja levi disjunkt zaradi (3).
    - (4) Predpostavimo $\neg\exists y\in A.\ \varphi(y)$. Dokažimo desni disjunkt $\forall z\in A.\ \vartheta(z)$.
      - (5) Naj bo $z\in A$. Dokažimo $\vartheta(z)$.
        - (6) Velja $\neg(\varphi(z)\Rightarrow\psi(z))$ zaradi (1) in (5).
        - Dokažimo $\varphi(z)\Rightarrow\psi(z)$:
          - (7) Predpostavimo $\varphi(z)$. Dokažimo $\psi(z)$.
            - (8) Velja $\exists y\in A.\ \varphi(y)$ zaradi (5) in (7). *(priča $y:=z$)*
            - (9) Velja $\bot$ zaradi (8) in (4).
            - (10) Velja $\psi(z)$ zaradi (9).
          - (11) Velja $\varphi(z)\Rightarrow\psi(z)$ zaradi (7) in (10).
        - (12) Velja $\bot$ zaradi (11) in (6).
        - (13) Velja $\vartheta(z)$ zaradi (12). *(iz $\bot$ karkoli)*
      - (14) Velja $\forall z\in A.\ \vartheta(z)$ zaradi (5) in (13).
      - (15) Velja desni disjunkt, torej cela disjunkcija, zaradi (14).
  - (16) Velja disjunkcija zaradi (3) in (15). *(uporaba $\vee$)*
- (17) Velja cela implikacija zaradi (1) in (16).

Kako do ideje: v primeru (4) ne vemo nič o $\vartheta$, zato mora $\vartheta(z)$ priti iz $\bot$. Protislovje dobimo iz (6): dokažemo $\varphi(z)\Rightarrow\psi(z)$. To gre, ker vsaka predpostavka $\varphi(z)$ takoj trči ob (4).
