---
tags: [lmn, rešitve]
---
# Lekcija 4: rešitve

Rešitve nalog 1–4 so povzete po uradnih rešitvah vaj (`LMN-vaje-2-rešitve.pdf`). Formul je pogosto več pravilnih; pomembno je, da povedo isto.

**1.** *(vaje 2.1)* Kontekst: vse spremenljivke so v $\mathbb N$.
- a) $\exists k\in\mathbb N.\ n=k^2$
- b) $\exists k\in\mathbb N.\ b=k\cdot a$ (okrajšava: $a\mid b$)
- c) $n\ne1\wedge\forall d\in\mathbb N.\ d\mid n\Rightarrow d=1\vee d=n$
  Brez okrajšave: $n\ne1\wedge\forall d\in\mathbb N.\ (\exists k\in\mathbb N.\ n=k\cdot d)\Rightarrow d=1\vee d=n$.
  ($1$ moramo izključiti posebej. $0$ ni treba: vsak $d$ deli $0$, torej tudi $d=2$, ki ni ne $1$ ne $0$.)
- d) Dobesedno: $\neg\exists a,b\in\mathbb N.\ n=a^b$. Ker pa je vsako število $n=n^1$, je mišljeno »ni netrivialna potenca«:
  $\neg\exists a,b\in\mathbb N.\ n=a^b\wedge b\ne0\wedge b\ne1$.
- e) $c\mid a\wedge c\mid b\wedge\forall d\in\mathbb N.\ d\mid a\wedge d\mid b\Rightarrow d\mid c$
  (»$c$ je skupni delitelj in vsak skupni delitelj deli $c$«. Različica z $d\le c$ je za pozitivna števila ekvivalentna.)

**2.** *(vaje 2.2)*
- a) Nekdo ima rad vse.
- b) Vsak ima nekoga rad.
- c) Ni res, da ima vsak nekoga rad. (= nekdo nima nikogar rad)
- d) Nekdo nekoga nima rad.
- e) Nekdo nima nikogar rad.
- f) $a$ nima vsakega rad. ($a$ je prosta spremenljivka, ime osebe)
- g) $a$ nekoga nima rad.
- h) Nikogar ni, ki bi koga imel rad.
- i) Nima vsak vsakogar rad.
- j) $a$ nima nikogar rad.
- k) Nekdo nima vsakega rad.
- l) Ni res, da ima nekdo vse rad. (= vsak nekoga nima rad)
- m) Ni res, da ima $a$ koga rad.
- n) Nihče nima nikogar rad.

Pari z istim pomenom (po pravilih za negacijo):
- c = e
- d = i = k
- f = g
- h = n
- j = m

**3.** *(vaje 2.3)*
- a) Obstaja število, ki je nad vsemi vrednostmi $f$: **$f$ je navzgor omejena**.
- b) Nad vsako vrednostjo $f$ obstaja kako število. To velja **za vsak** $f$ (vzemi $y:=f(x)$). Primerjaj z a): zamenjan vrstni red spremeni pomen.

**4.** *(vaje 2.4)*
- a) Kontekst $a\in\mathbb R^{\mathbb N}$: $\forall\varepsilon\in\mathbb R_{>0}.\ \exists n\in\mathbb N.\ \forall k,m\in\mathbb N_{\ge n}.\ |a_k-a_m|<\varepsilon$ (to je »Cauchyjevo zaporedje«)
- b) Kontekst $a\in\mathbb R^{\mathbb N}$, $\varepsilon\in\mathbb R_{>0}$: $\exists n\in\mathbb N.\ \forall k,m\in\mathbb N_{\ge n}.\ |a_k-a_m|<\varepsilon$
- c) $\neg\exists n\in\mathbb N.\ 6\mid n\wedge4\mid n$
- d) $\neg\forall n\in\mathbb N.\ 6\mid n\Rightarrow4\mid n$
- e) Kontekst $f\in\mathbb R^{\mathbb R}$: $\exists a\in\mathbb R.\ \forall x\in\mathbb R_{\ge a}.\ f(x)>0$
- f) Isto kot e): »za vsak dovolj velik« in »za vse dovolj velike« pomenita isto.

Opazi razliko med a) in b): v a) je $\varepsilon$ vezan ($\forall\varepsilon$), v b) je dan (kontekst).

**5.** *(Vaja 3.8)*
- a) $\forall x.\ \bigl(x\le0\Rightarrow\exists y.\ y^2=x\bigr)$: »vsako nepozitivno število ima realen kvadratni koren«. **NE** ($x=-1$).
- b) $\forall x.\ \bigl(x\le0\wedge\exists y.\ y^2=x\bigr)$: »vsa števila so nepozitivna in imajo koren«. **NE** ($x=1$).
- c) $\exists x.\ (x\le0\wedge x^2=-1)$: »obstaja nepozitivno število s kvadratom $-1$«. **NE** ($x^2\ge0$).
- d) $\exists x.\ (x\le0\Rightarrow x^2=-1)$: **DA**, vzemi $x=1$: premisa $1\le0$ je neresnična, implikacija resnična. (Formula ne pove nič smiselnega, zato $\exists$ s pogojem pišemo z $\wedge$.)

**6.** *(Vaja 3.12)* Samo **d)**.
- a) in b) dovolita $x=y$, torej povesta le »vsaj ena ničla«.
- c) je resnična za **vsak** $f$: vzemi $x=y$, premisa $x\ne y$ je neresnična.

**7.** *(2021, n2)*
- a) $\forall p\in P.\ p\parallel p$
- b) $\forall p,q\in P.\ \neg(p\parallel q)\Rightarrow p\perp q$
  (Izjava je v geometriji neresnična, a naloga zahteva le zapis.)
- c) $\forall p,q\in P.\ p\perp q\Rightarrow\exists x\in T.\ x\in p\wedge x\in q\wedge\forall y\in T.\ (y\in p\wedge y\in q\Rightarrow y=x)$
- d) $p,q$ sta dani (prosti): $\exists r\in P.\ p\parallel r\wedge q\parallel r$
- e) $p$ je dana: $\forall x\in T.\ x\in p\Rightarrow\exists q\in P.\ x\in q\wedge q\perp p$

**8.** *(2020, n2)*
- a) $\forall K\in\mathcal K.\ \exists S,U\in\mathcal T.\ S\ne U\wedge S\in K\wedge U\in K$
- b) $\forall S,U\in\mathcal T.\ \exists K\in\mathcal K.\ S\in K\wedge U\in K$
- c) $\forall K,L\in\mathcal K.\ K\circ\!\circ\,L\Rightarrow\exists S\in\mathcal T.\ S\in K\wedge S\in L$
- d) $A$ je dana: $\forall S\in\mathcal T.\ S\in A\Rightarrow\exists K\in\mathcal K.\ S\in K\wedge K\circ\!\circ\,A$
- e) $B,C$ sta dani: $\bigl(\exists S,U,V\in\mathcal T.\ S\ne U\wedge S\ne V\wedge U\ne V\wedge S\in B\wedge S\in C\wedge U\in B\wedge U\in C\wedge V\in B\wedge V\in C\bigr)\Rightarrow B=C$
  Oklepaj okoli $\exists$ je nujen, sicer bi $\exists$ segel čez $\Rightarrow$.

**9.** *(2022, n2)*
| | odgovor | utemeljitev |
|---|---|---|
| a) | NE | $x=1$, $y=0$: $1\cdot0\ne1$ |
| b) | DA | $y:=1/x$ |
| c) | DA | $x:=0$: premisa neresnična |
| d) | DA | $x:=0$ (ali $x=1$, $y=1$) |
| e) | NE | $x=0$: $0\ne0$ je neresnično |
| f) | NE | $x=0$ |
| g) | NE | za vsak $x$ izbere nasprotnik $y=0$: $x\cdot0=0\ne1$ |
| h) | DA | $x=1$, $y=1$ |
| i) | NE | nasprotnik izbere $y=1$: $x\cdot1=x\ne0$ |
| j) | DA | $y:=0$ |

**10.** *(2014, n1)*
- a) **DA**: $y:=x$, $z:=1$.
- b) **DA**: $x:=0$, nato za vsak $y$ vzemi $z:=0$.
- c) **DA**: $y:=1$, nato za vsak $x$ vzemi $z:=x$.
- d) **NE**: $x=1$, $y=0$.
- e) **DA**: $x:=0$, $z:=0$, potem $0=y\cdot0$ za vsak $y$.

**11.** *(2015, n1)* Opazi: $x\le y\wedge y\le x$ pomeni $x=y$.
- a) **NE**: pomeni »vsa števila so enaka« ($x=0$, $y=1$).
- b) **DA**: realna števila so linearno urejena.
- c) **DA**: $y:=x$.
- d) **NE**: pomeni »obstaja število, enako vsem«.
- e) **DA**: $x=y=0$.
- f) **DA**: $y:=x$ (ali uporabi b).
