---
predmet: Analiza 1
tags: [analiza, rešitve, tip-D]
---
# Lekcija 3: rešitve

← [[analiza/Lekcije/Lekcija 3 - Moč množic|Lekcija 3 - Moč množic]]

Po rešitvah vaj (sklop 2), DN 5 in uradnih rešitvah kolokvijev. Pri vsaki nalogi je na koncu sklep v enem stavku: na kolokviju ga vedno napiši.

---

## A. Bijekcije in števnost (vaje)

### 1.
**a)** Razvrstitev: $1,2,3,\dots\mapsto0,1,2,\dots$
$f(n)=n-1$, $f^{-1}(k)=k+1$.

**b)** $(7\mathbb N_0+2)\cup(7\mathbb N_0+4)=\{2,9,16,\dots\}\cup\{4,11,18,\dots\}$. Razvrstimo izmenično:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $f(n)$ | 2 | 4 | 9 | 11 | 16 | 18 |

$f(n)=\frac{7n-3}2$ za lih $n$
$f(n)=\frac{7n-6}2$ za sod $n$
Inverz: $f^{-1}(k)=\frac{2k+3}7$ za $k=7l+2$, $f^{-1}(k)=\frac{2k+6}7$ za $k=7l+4$.

### 2.
Razvrstimo po diagonalah z vsoto $m+n=2,3,4,\dots$:
$(1,1);\ (2,1),(1,2);\ (3,1),(2,2),(1,3);\ \dots$
Točka $(m,n)$ je $n$-ta na $(m+n-1)$-vi diagonali, pred njo je $1+2+\dots+(m+n-2)$ točk:
$$f(m,n)=\frac{(m+n-2)(m+n-1)}2+n$$
Hitrejša alternativa (T10): $f(m,n)=2^{m-1}(2n-1)$.

### 3.
- a) $f(x)=(b-a)x+a$, $f^{-1}(y)=\frac{y-a}{b-a}$
- b) $f(x)=\tan\left(\pi x-\frac\pi2\right)$, $f^{-1}(y)=\frac1\pi\arctan y+\frac12$
- c) $f(x)=\ln(x-a)$, $f^{-1}(y)=e^y+a$

### 4.
$f((x_1,x_2,\dots))=\{i\in\mathbb N\mid x_i=1\}$ (množica mest, kjer je enica).
Inverz: $B\subseteq\mathbb N\mapsto$ zaporedje z $x_i=1$ za $i\in B$ in $x_i=0$ za $i\notin B$.

### 5.
**CBS:** $j:(0,1)\to[0,1]$, $j(x)=x$, je injektivna. $i:[0,1]\to(0,1)$, $i(x)=\frac12+\frac x4$, je injektivna (linearna) in slika je $[\frac12,\frac34]\subset(0,1)$. Po CBS je $\lvert(0,1)\rvert=\lvert[0,1]\rvert$. Isti preslikavi (zožitvi) dasta $\lvert[0,1)\rvert=\lvert[0,1]\rvert$.

**Hotel (eksplicitno):** $h:[0,1]\to(0,1)$
- $h(0)=\frac12$
- $h(1)=\frac13$
- $h(\frac1n)=\frac1{n+2}$ za $n\ge2$
- $h(x)=x$ sicer

Točke $0,1,\frac12,\frac13,\dots$ gredo bijektivno na $\frac12,\frac13,\frac14,\dots$, ostale so fiksne, zato je $h$ bijekcija.

### 6. (lani 4. naloga je bila iste vrste)
**a)** $\lvert A\rvert=\lvert\mathbb R\rvert$. Dve injekciji:
- $f:A\to[0,1)$, $f((x_1,x_2,\dots))=0{,}x_1x_2x_3\ldots$ v **desetiškem** zapisu. Števke so le 0 in 1, zato ni repa devetk in je zapis enoličen: različni zaporedji dasta različni števili. $f$ je injektivna.
- $g:[0,1)\to A$: $x$ zapišemo dvojiško $x=0{,}x_1x_2\ldots_2$ (zapis, ki se ne konča s samimi enicami, je enoličen), $g(x)=(x_1,x_2,\dots)$. Različni števili imata različna zapisa, zato je $g$ injektivna.

Po CBS je $\lvert A\rvert=\lvert[0,1)\rvert=\lvert\mathbb R\rvert$.
*(Zakaj ne dvojiško v $f$: $0{,}1000\ldots_2=0{,}0111\ldots_2$, dve zaporedji bi šli v isto število.)*

**b)** $B$ je števno neskončna. Zaporedje v $B$ ima najprej nekaj ničel, nato same enice (ali same ničle), zato je določeno z mestom prve enice. Bijekcija $f:\mathbb N_0\to B$:
- $f(0)=(0,0,0,\dots)$
- $f(n)=(\underbrace{0,\dots,0}_{n-1},1,1,1,\dots)$ za $n\ge1$

$\mathbb N_0$ je števno neskončna, torej tudi $B$.

### 7.
V vsakem intervalu $I\in A$ izberemo racionalno število $r_I\in I$ (racionalna števila so gosta). $f:A\to\mathbb Q$, $f(I)=r_I$.
Injektivnost: če $I\ne J$, sta disjunktna, zato $r_I\ne r_J$.
Torej $\lvert A\rvert\le\lvert\mathbb Q\rvert=\lvert\mathbb N\rvert$. Ker je $A$ neskončna, je števno neskončna.

### 8.
$F(\{a_1,\dots,a_k\})=2^{a_1-1}+2^{a_2-1}+\dots+2^{a_k-1}+1$, $F(\emptyset)=1$.
To je število, ki ima v dvojiškem zapisu (pred prištetjem 1) enice natanko na mestih $a_i-1$. Dvojiški zapis naravnega števila je enoličen, zato je $F$ injektivna, in vsako $m\in\mathbb N$ dobimo iz dvojiškega zapisa $m-1$, zato je surjektivna. $F$ je bijekcija na $\mathbb N$.

---

## B. Domača naloga 5

### 9. $\lvert\mathbb R\rvert=\lvert\mathbb R\times\{0,1\}\rvert$
- $i:\mathbb R\to\mathbb R\times\{0,1\}$, $i(x)=(x,0)$: injektivna.
- $j:\mathbb R\times\{0,1\}\to\mathbb R$: $j(x,0)=\arctan x\in(-\frac\pi2,\frac\pi2)$, $j(x,1)=\pi+\arctan x\in(\frac\pi2,\frac{3\pi}2)$. Na vsakem kosu je injektivna, sliki kosov sta disjunktni, zato je injektivna.

Po CBS sta množici enako močni.

### 10. $\lvert\mathbb R\rvert=\lvert(\mathbb R\times\{0\})\cup(\mathbb Z\times[0,1])\rvert$
Množico pišemo kot disjunktno unijo $(\mathbb R\times\{0\})\cup(\mathbb Z\times(0,1])$ (točke $(k,0)$ so že v prvem kosu).
- $i(x)=(x,0)$: injekcija $\mathbb R\to$ množica.
- $j(x,0)=e^x\in(0,\infty)$; $j(k,y)=-(\varphi(k)+y)$ za $y\in(0,1]$, kjer je $\varphi:\mathbb Z\to\mathbb N_0$ bijekcija ($\varphi(k)=2k$ za $k\ge0$, $\varphi(k)=-2k-1$ za $k<0$). Kos $\{k\}\times(0,1]$ gre na $[-\varphi(k)-1,-\varphi(k))$; ti intervali so za različne $k$ disjunktni in vsi v $(-\infty,0)$. Torej je $j$ injektivna.

Po CBS sta množici enako močni.

### 11. $\lvert[0,1]\rvert=\lvert S^1\rvert$, $S^1=\{x^2+y^2=1\}$
- $S^1\to[0,1]$: točko $(\cos t,\sin t)$ s $t\in[0,2\pi)$ pošljemo v $\frac t{2\pi}\in[0,1)$. Kot $t\in[0,2\pi)$ je za točko enolično določen, zato je preslikava injektivna.
- $[0,1]\to S^1$: $x\mapsto(\cos\pi x,\sin\pi x)$ (zgornja polkrožnica). Koti $\pi x\in[0,\pi]$ so različni in manjši od $2\pi$, zato je injektivna.

Po CBS sta množici enako močni.

### 12. $\lvert[0,1]^2\rvert=\lvert[0,1]\times[0,1)\rvert$
Hotel $h:[0,1]\to[0,1)$: $h(1)=\frac12$, $h(\frac1n)=\frac1{n+1}$ za $n\ge2$, sicer $h(x)=x$. Bijekcija je $F(x,y)=(x,h(y))$.

### 13. $\lvert[0,1]^2\rvert=\lvert[0,1)^2\rvert$
$F(x,y)=(h(x),h(y))$ s hotelom $h$ iz naloge 12. Produkt bijekcij je bijekcija.

### 14. $X$, $Y_n$, $Y$
- **$X$ ni števna.** Zaporedja ničel in enic so v $X$, zato je identiteta injekcija $A\to X$ (z $A$ iz naloge 6), torej $\lvert X\rvert\ge\lvert A\rvert=\lvert\mathbb R\rvert$. (Ali neposredno z diagonalnim postopkom: iz števila $x_{nn}$ naredi $x_{nn}+1$.)
- **$Y_n$ je števna.** $(x_1,\dots,x_n,0,0,\dots)\mapsto(x_1,\dots,x_n)$ je bijekcija $Y_n\to\mathbb Z^n$. $\mathbb Z^n$ je števna: z bijekcijo $\varphi:\mathbb Z\to\mathbb N$ je $(x_1,\dots,x_n)\mapsto2^{\varphi(x_1)}3^{\varphi(x_2)}\cdots p_n^{\varphi(x_n)}$ injekcija v $\mathbb N$ (enoličen razcep na praštevila), $\mathbb Z^n$ pa je neskončna.
- **$Y$ je števna** kot števna unija števnih množic (T11), in neskončna, ker vsebuje $Y_1\sim\mathbb Z$.

### 15.
**a)** $K=(0,1)\times\{0\}\ \cup\ \{1\}\times[0,1]\ \cup\ (0,1)\times\{1\}$ (tri disjunktne daljice). Bijekcija $g:K\to(0,1)$:
- $g(x,0)=\frac x3\in(0,\frac13)$
- $g(1,y)=\frac13+\frac y3\in[\frac13,\frac23]$
- $g(x,1)=\frac23+\frac x3\in(\frac23,1)$

Slike se sestavijo v $(0,1)$ brez prekrivanja, zato je $g$ bijekcija. Nato hotel $(0,1)\to(0,1]$: $\frac1n\mapsto\frac1{n-1}$ za $n\ge2$, ostalo fiksno. Kompozitum je bijekcija $K\to(0,1]$.

**b)** $L=(\mathbb R\times\{0\})\cup(\mathbb R\times\{1\})\cup(\mathbb Z\times(0,1))$ (disjunktno).
- $i(x)=(x,0)$: injekcija $\mathbb R\to L$.
- $j(x,0)=\arctan x\in(-2,2)$, $j(x,1)=10+\arctan x\in(8,12)$, $j(k,y)=20+2\varphi(k)+y\in(20+2\varphi(k),21+2\varphi(k))$ z bijekcijo $\varphi:\mathbb Z\to\mathbb N_0$ iz naloge 10. Vsi intervali so paroma disjunktni, na vsakem kosu je $j$ injektivna, torej je injektivna.

Po CBS je $\lvert L\rvert=\lvert\mathbb R\rvert$.

---

## C. Kolokviji

### 16. (2011/12)
**a)** $K$ je kvadrat $Q=[-1,1]^2$ in »križ« $C=([-2,2]\times\{0\})\cup(\{0\}\times[-2,2])$ (del osi). Del križa, ki je v kvadratu, je $C'=([-1,1]\times\{0\})\cup(\{0\}\times[-1,1])$.
$$F(x,y)=\begin{cases}\left(\frac x2,\frac y2\right); & xy=0\ (\text{točka na osi}),\\ (x,y); & xy\ne0.\end{cases}$$
Na križu $C$ je $F$ raztez s faktorjem $\frac12$, ki $C$ bijektivno preslika na $C'$. Točke kvadrata zunaj osi ($Q\setminus C'$) ostanejo na mestu. Ker je $Q=C'\cup(Q\setminus C')$ disjunktno, je $F$ bijekcija $K\to Q$.

**b)** $[-1,1]$ ima moč $\mathbb R$, torej obstaja bijekcija $g:[-1,1]\to\mathbb R$ (npr. iz naloge 5 in 3). Potem je $(x,y)\mapsto(g(x),g(y))$ bijekcija $Q\to\mathbb R^2$ in $(g\times g)\circ F$ bijekcija $K\to\mathbb R^2$.

### 17. (2013/14)
**a)** $N$ je pravokotnik $P=[0,2)\times[0,1]$ in polodprta daljica $D=\{(2y,y)\mid1\le y<2\}$.
- $f(x,y)=(\frac x2,y)$ preslika $P$ bijektivno na $K=[0,1)\times[0,1]$, daljico $D$ pa na $S=\{(y,y)\mid1\le y<2\}$.
- Zdaj moramo $K\cup S$ bijektivno preslikati na $K$. $S$ leži na premici $y=x$, ki seka $K$ v diagonali $L_0=\{(t,t)\mid0<t<1\}$ (in v izhodišču). $L_0$ in $S$ skupaj tvorita daljico $\{(t,t)\mid0<t<2\}$, ki jo z $t\mapsto\frac t2$ bijektivno skrčimo na $L_0$. Ostale točke $K$ pustimo pri miru:
$$F(x,y)=\begin{cases}\left(\frac x2,\frac y2\right); & x=y\in(0,2),\\ (x,y); & \text{sicer,}\end{cases}\qquad F:K\cup S\to K.$$
- Pazi: če bi samo $S$ skrčil na del diagonale, bi se slika prekrivala s točkami, ki so tam že bile, in $F$ ne bi bila injektivna (to je pogosta napaka). Zato skrčimo celo diagonalo.

Iskana bijekcija je $F\circ f:N\to[0,1)\times[0,1]$.

**b)** Vsi intervali neničelne dolžine so enako močni, zato obstajata bijekciji $f_1:[0,1)\to[-1,1]$ in $f_2:[0,1]\to(-1,1)$. $G(x,y)=(f_1(x),f_2(y))$ je bijekcija $[0,1)\times[0,1]\to[-1,1]\times(-1,1)$, $G\circ F\circ f$ pa bijekcija $N\to[-1,1]\times(-1,1)$.

### 18. (2015/16)
Razrežemo $A=\bigcup_{k\in\mathbb Z}A_k$ (disjunktno), kjer je
$A_k=(2k,2k+2)\times\{1\}\ \cup\ \{(x,x-2k-1)\mid x\in[2k,2k+2]\}\ \cup\ (2k,2k+2)\times\{-1\}$
(zgornji kos, poševna daljica z obema krajiščema, spodnji kos). Vsaka točka $A$ je v natanko enem $A_k$.

**1. korak:** $g:A\to\mathbb R\setminus\mathbb Z$, $A_k$ gre na $(k,k+1)$ po tretjinah:
- $g(x,1)=k+\frac{x-2k}6\in(k,k+\frac13)$
- $g(x,x-2k-1)=k+\frac13+\frac{x-2k}6\in[k+\frac13,k+\frac23]$
- $g(x,-1)=k+\frac23+\frac{x-2k}6\in(k+\frac23,k+1)$

**2. korak:** $h:\mathbb R\setminus\mathbb Z\to\mathbb R$. Iz $\mathbb R\setminus\mathbb Z$ izrežemo lihe večkratnike $\frac12$, iz $\mathbb R$ pa vse večkratnike $\frac12$; ostanka sta enaka.
$$h(x)=\begin{cases}\frac x2+\frac14; & x=\frac{2k+1}2,\\ x; & \text{sicer.}\end{cases}$$
$\frac{2k+1}2\mapsto\frac{2k+1}4+\frac14=\frac{k+1}2$: lihi večkratniki $\frac12$ gredo bijektivno na vse večkratnike $\frac12$.

$f=h\circ g$ je bijekcija $A\to\mathbb R$.

**Točkovanje:** opis $g$ 5, predpis $g$ 9, predpis $h$ 6.

### 19. (2019/20)
$A$ je unija koordinatnih osi, $B$ krožni lok na enotski krožnici od kota $0$ do $\frac{3\pi}2$ (tri četrtine krožnice).
- $j:B\to A$, $j(e^{it})=t$ za $t\in[0,\frac{3\pi}2]$: lok zravnamo na daljico na realni osi. Injektivna.
- $i:A\to B$: realno os pošljemo na odprto zgornjo polkrožnico, imaginarno os brez $0$ pa v lok s koti v $(\pi,\frac{3\pi}2)$:
$$i(x)=e^{i(\arctan x+\frac\pi2)}\ (x\in\mathbb R),\qquad i(iy)=e^{i(\frac12\arctan y+\frac{5\pi}4)}\ (y\ne0).$$
Koti so v $(0,\pi)$ oziroma v $(\pi,\frac{3\pi}2)$, oba predpisa sta injektivna (arctan je injektiven) in sliki sta disjunktni.

Po CBS sta $A$ in $B$ ekvipolentni.
**Točkovanje:** skici 3, $j$ 2, $i$ 5.

### 20. (2012/13)
**a)** $\lvert x+i\rvert=\sqrt{x^2+1}=\lvert x-i\rvert$, zato $\lvert f(x)\rvert=1$.

**b)** Da. Iz $\frac{x+i}{x-i}=\frac{y+i}{y-i}$: $(x+i)(y-i)=(y+i)(x-i)$, torej $xy-ix+iy+1=xy-iy+ix+1$, $2i(y-x)=0$, $x=y$.

**c)** Ne. $f(x)=1$ bi pomenilo $x+i=x-i$, kar ni mogoče. (Vse ostale točke krožnice dobimo: za $\lvert w\rvert=1$, $w\ne1$, je $x=i\frac{w+1}{w-1}$ realen. Torej je $f$ bijekcija $\mathbb R\to S^1\setminus\{1\}$.)

---

## F. Teoretične naloge

### 21. (2020/21)
**a)** Naj bo $A_m$ množica preslikav, ki so konstantne od $m$ dalje ($f(n)=f(m)$ za $n\ge m$). Taka $f$ je določena z $(f(1),\dots,f(m))$, zato je $f\mapsto(f(1),\dots,f(m))$ bijekcija $A_m\to\mathbb N^m$. $\mathbb N^m$ je števna ($(a_1,\dots,a_m)\mapsto2^{a_1}3^{a_2}\cdots p_m^{a_m}$ je injekcija v $\mathbb N$ zaradi enoličnega razcepa).
$A=\bigcup_{m\in\mathbb N}A_m$ je števna unija števnih množic, torej števna (T11). (Je neskončna: vsebuje vse konstantne preslikave.)
*Uradna alternativa:* $A_m$ identificiramo s končnimi zaporedji, vaje 2.20.

**b)** Ne. »Od nekje naprej« pomeni le za velike pozitivne $n$, vrednosti pri negativnih $n$ pa so poljubne. Za $S\subseteq\mathbb N$ definiramo
$$f_S(n)=\begin{cases}1; & n<0\text{ in }-n\in S,\\0; & \text{sicer.}\end{cases}$$
$f_S$ je od $0$ naprej konstantna, in $S\ne T\Rightarrow f_S\ne f_T$. Torej je $S\mapsto f_S$ injekcija $\mathcal P(\mathbb N)\to B$. Ker $\mathcal P(\mathbb N)$ ni števna (T13), tudi $B$ ni.
**Točkovanje:** a) 10, b) 5 (samo z utemeljitvijo).

### 22. (2022/23)
**a)** $\inf A=0$: $0$ je spodnja meja. Za $m>0$ obstaja $n$ z $\frac1{10^n}<m$, in $a=0{,}\underbrace{0\ldots0}_n111\ldots=\frac1{9\cdot10^n}<m$, $a\in A$ (perioda 1). Torej $m$ ni spodnja meja.
$\sup A=1$: $1$ je zgornja meja. Za $M<1$ obstaja $n$ z $1-\frac1{10^n}>M$, in $a=0{,}\underbrace{9\ldots9}_n888\ldots=1-\frac1{9\cdot10^n}>M$, $a\in A$ (perioda 8). Torej $M$ ni zgornja meja.
$0,1\notin A$, zato $\min A$ in $\max A$ ne obstajata.

**b)** Vsak $a\in A$ zapišemo kot $a=0{,}n_1\ldots n_k\,\overline{p_1\ldots p_l}$, kjer je $p_1\ldots p_l$ **standardna perioda** (najkrajša, ki se pojavi najprej), $n_1\ldots n_k$ pa neperiodični del. Oboje je z $a$ enolično določeno.
$$f(a)=p_1\ldots p_l\,9\,n_1\ldots n_k\in\mathbb N\quad(\text{zaporedje števk}).$$
Injektivnost: perioda nima števke 9, zato je perioda natanko del pred prvo devetko, neperiodični del pa del za njo. Iz njiju $a$ enolično rekonstruiramo.
Surjekcija $A\to\mathbb N$ obstaja, ker je $A$ neskončna (izberi zaporedje različnih $a_1,a_2,\dots\in A$, $a_n\mapsto n$, ostale v $1$).
**Točkovanje:** a) 10 (inf, sup po 4, min, max po 1), b) injekcija 8, surjekcija 2.

### 23. Izreci
Glej teorijo v lekciji: T10–T14.

### 24. P/N
- a) **P.** Interval ima moč $\mathbb R$: injekcija $[0,1]\to\mathbb R$ je inkluzija, $\mathbb R\to[0,1]$: $x\mapsto\frac12+\frac1\pi\arctan x$. CBS.
- b) **P.** $g(f(a))=g(f(a'))\Rightarrow f(a)=f(a')\Rightarrow a=a'$.
- c) **N.** $e^{2x+1}>0$, vrednosti $-1$ ne zavzame.
- d) **P.** $A=\mathbb R\setminus\mathbb N$: $\mathbb R\setminus A=\mathbb N$ je števna, $x\mapsto\frac1\pi\arctan x\in(-\frac12,\frac12)\subset A$ je injekcija $\mathbb R\to A$, inkluzija pa $A\to\mathbb R$. CBS.
- e) **P.** To je definicija.
- f) **P.** $(x,n)\mapsto n+\frac12+\frac1\pi\arctan x\in(n,n+1)$ je injekcija $\mathbb R\times\mathbb N\to\mathbb R$ (disjunktni intervali), $x\mapsto(x,1)$ v drugo smer. CBS.
- g) **P.** Hotel, naloga 5.
- h) **N.** Če bi bila iracionalna števila števna, bi bila $\mathbb R=\mathbb Q\cup(\mathbb R\setminus\mathbb Q)$ števna unija števnih, torej števna. Protislovje s T12.
- i) **N.** $(0,1)\cap\mathbb Q$ je števna, $[0,1]$ ni.
- j) **P.** $\mathbb Q\sim\mathbb N$; neskončno podmnožico $\mathbb N$ razvrstimo po velikosti v zaporedje.
- k) **P.** $A$ je neskončna, zato vsebuje zaporedje različnih elementov $a_1,a_2,\dots$; $f(a_n)=n$, vse ostale točke pošljemo v $1$.
- l) **N.** $\mathbb Q$ je števna, iracionalna števila niso (h).
- m) **N.** $A=\mathbb R$, $B=\mathbb N$: injekcija $\mathbb R\to\mathbb N$ bi pomenila, da je $\mathbb R$ števna.
- n) **P.** $\mathbb C=\mathbb R^2$ in $\lvert\mathbb R^2\rvert=\lvert\mathbb R\rvert$ (prepletanje decimalk + CBS).
- o) **P.** $\mathcal P(\mathbb N)\sim\{0,1\}^{\mathbb N}$ (naloga 4) $\sim\mathbb R$ (naloga 6).
- p) **N.** Cantorjev izrek T13: $\lvert\mathbb R\rvert<\lvert\mathcal P(\mathbb R)\rvert$.
- q) **N.** Cantorjev izrek T13.
- r) **P.** $\mathbb Q\times\mathbb Q\sim\mathbb N\times\mathbb N\sim\mathbb N$ (T10, T11) in $\mathbb Z\sim\mathbb N$.
