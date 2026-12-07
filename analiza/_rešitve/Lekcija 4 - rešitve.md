---
predmet: Analiza 1
tags: [analiza, rešitve, tip-B]
---
# Lekcija 4: rešitve

← [[analiza/Lekcije/Lekcija 4 - Limite zaporedij|Lekcija 4 - Limite zaporedij]]

Po rešitvah vaj (sklop 3), rezultatih DN 6–8 in uradnih rešitvah kolokvijev. Pri vsaki nalogi je na koncu sklep v enem stavku: na kolokviju ga vedno napiši.

---

## A. Limite (vaje, sklop 3)

### 1. Limita po definiciji
$$a_n-3=\frac{6n-5\cos\frac{n\pi}2-6n+3}{2n-1}=\frac{3-5\cos\frac{n\pi}2}{2n-1}.$$
Ker je $\lvert3-5\cos\frac{n\pi}2\rvert\le3+5=8$, je
$$\lvert a_n-3\rvert\le\frac8{2n-1}.$$
Naj bo $\varepsilon>0$. $\frac8{2n-1}<\varepsilon\iff n>\frac12\left(\frac8\varepsilon+1\right)$. Izberimo $N\in\mathbb N$, $N>\frac12\left(\frac8\varepsilon+1\right)$ (obstaja po Arhimedu). Za $n\ge N$ velja $\lvert a_n-3\rvert\le\frac8{2n-1}\le\frac8{2N-1}<\varepsilon$.
**Sklep:** $\lim a_n=3$.

### 2.
- a) Deli z $n^3$: $\dfrac{2+\frac6{n^2}-\frac3{n^3}}{\frac7{n^2}-3+\frac2{n^3}}\to\dfrac2{-3}=-\dfrac23$.
- b) $\sqrt{n+1}-\sqrt n=\dfrac{(n+1)-n}{\sqrt{n+1}+\sqrt n}=\dfrac1{\sqrt{n+1}+\sqrt n}\to0$.
- c) $n^2\sqrt{n^2+1}-n^3=n^2\left(\sqrt{n^2+1}-n\right)=\dfrac{n^2}{\sqrt{n^2+1}+n}=\dfrac{n}{\sqrt{1+\frac1{n^2}}+1}\to\infty$.
  (Limita je $\infty$, zaporedje divergira. Ne zamenjaj z $n(\sqrt{n^2+1}-n)\to\frac12$.)
- d) Tip $1^\infty$: $\left(1+\frac2n\right)^{2n+3}\to e^{\lim\frac2n(2n+3)}=e^{\lim\left(4+\frac6n\right)}=e^4$.
  Drugače: $\left[\left(1+\frac2n\right)^n\right]^2\left(1+\frac2n\right)^3\to(e^2)^2\cdot1=e^4$.
- e) $\left(\frac n{n+1}\right)^n=\dfrac1{\left(1+\frac1n\right)^n}\to\dfrac1e$.
- f) $\log_2(2n-1)-\log_2n-1=\log_2\dfrac{2n-1}{2n}=\log_2\left(1-\dfrac1{2n}\right)$, zato
  $$n\left(\dots\right)=\log_2\left(1-\frac1{2n}\right)^n\to\log_2e^{-1/2}=-\frac1{2\ln2}.$$
  (Uporabili smo $\left(1-\frac1{2n}\right)^n\to e^{-1/2}$ in zveznost $\log_2$.)

### 3. $\frac{1000^n}{n!}\to0$
$a_n>0$ in $\dfrac{a_{n+1}}{a_n}=\dfrac{1000^{n+1}}{(n+1)!}\cdot\dfrac{n!}{1000^n}=\dfrac{1000}{n+1}$.
Za $n\ge1000$ je $\frac{a_{n+1}}{a_n}<1$, zato zaporedje od $n=1000$ naprej pada in je navzdol omejeno z 0, torej konvergira (T19, lekcija 5) k $L\ge0$. Iz $a_{n+1}=\frac{1000}{n+1}a_n$ v limiti: $L=0\cdot L=0$.
**Sklep:** $\lim\frac{1000^n}{n!}=0$.

### 4.
**a)** Naj bo $\varepsilon>0$. Obstaja $N$ z $\lvert x_k-x\rvert<\varepsilon$ za $k\ge N$. Za $n\ge N$:
$$\left\lvert\frac{x_1+\dots+x_n}n-x\right\rvert\le\frac{\lvert x_1-x\rvert+\dots+\lvert x_{N-1}-x\rvert}n+\frac{\lvert x_N-x\rvert+\dots+\lvert x_n-x\rvert}n\le\frac Cn+\frac{(n-N+1)\varepsilon}n<\frac Cn+\varepsilon,$$
kjer je $C=\lvert x_1-x\rvert+\dots+\lvert x_{N-1}-x\rvert$ konstanta (ni odvisna od $n$). Za $n>\frac C\varepsilon$ je to $<2\varepsilon$. Ker je $\varepsilon$ poljuben, povprečja konvergirajo k $x$.

**b)** Neenakost med harmonično, geometrično in aritmetično sredino:
$$\frac n{\frac1{x_1}+\dots+\frac1{x_n}}\le\sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}n.$$
Desna stran gre proti $x$ po a). Ker $\frac1{x_k}\to\frac1x$, gre po a) $\frac{\frac1{x_1}+\dots+\frac1{x_n}}n\to\frac1x$, torej gre leva stran proti $x$. Po sendviču $\sqrt[n]{x_1\cdots x_n}\to x$.

### 5.
**Dokaz.** Naj bo $x_1=a_1$ in $x_k=\frac{a_k}{a_{k-1}}$ za $k\ge2$. Potem $x_k\to a>0$ in $x_1x_2\cdots x_n=a_1\cdot\frac{a_2}{a_1}\cdots\frac{a_n}{a_{n-1}}=a_n$. Po 4b je $\sqrt[n]{a_n}=\sqrt[n]{x_1\cdots x_n}\to a$.

**Obrat ne velja:** $a_n=2+(-1)^n$ (členi $1,3,1,3,\dots$). $\sqrt[n]{a_n}$ leži med $1$ in $\sqrt[n]3$, torej gre proti 1. Kvocienti pa so izmenično $3$ in $\frac13$, zato $\frac{a_{n+1}}{a_n}$ nima limite.

- a) $a_n=n$: $\frac{n+1}n\to1$, torej $\sqrt[n]n\to1$.
- b) $\frac n{\sqrt[n]{n!}}=\sqrt[n]{\frac{n^n}{n!}}$. Za $c_n=\frac{n^n}{n!}$: $\frac{c_{n+1}}{c_n}=\frac{(n+1)^{n+1}}{(n+1)!}\cdot\frac{n!}{n^n}=\frac{(n+1)^n}{n^n}=\left(1+\frac1n\right)^n\to e$. Torej je limita $e$.
- c) $\frac{\ln n}n=\ln\sqrt[n]n\to\ln1=0$ (zveznost $\ln$).

### 6.
Vsota ima $n$ členov, največji je prvi, najmanjši zadnji:
$$\frac n{\sqrt{n^2+n}}\le a_n\le\frac n{\sqrt{n^2+1}}.$$
$\frac n{\sqrt{n^2+n}}=\frac1{\sqrt{1+\frac1n}}\to1$ in $\frac n{\sqrt{n^2+1}}=\frac1{\sqrt{1+\frac1{n^2}}}\to1$.
**Sklep:** po izreku o sendviču je $\lim a_n=1$.

### 7.
**a)** $a_n=(-1)^n-1$: za sode $n$ je $a_n=0$, za lihe $a_n=-2$. Stekališči: $0$ (podzaporedje $a_{2k}$) in $-2$ (podzaporedje $a_{2k-1}$). Drugih ni, ker zaporedje zavzame samo ti dve vrednosti.

**b)** $\cos\frac{n\pi}2$ je $1,0,-1,0$ za $n\equiv0,1,2,3\pmod4$:
- $n=4k$: $b_{4k}=1+\frac{4k}{4k+1}\to2$,
- $n$ lih: $b_n=1$,
- $n=4k+2$: $b_{4k+2}=1-\frac{4k+2}{4k+3}\to0$.

Podzaporedja $b_{4k}$, $b_{2k-1}$, $b_{4k+2}$ pokrijejo vse indekse. **Stekališča:** $0$ ($b_{4k+2}$), $1$ ($b_{2k-1}$), $2$ ($b_{4k}$).

### 8.
Števec $S_n=1-2+3-4+\dots+(-1)^{n-1}n$. Člene združi v pare $(1-2)+(3-4)+\dots$, vsak par je $-1$:
- $n$ sod: $S_n=-\frac n2$, torej $a_n=-\frac12$;
- $n$ lih: $S_n=-\frac{n-1}2+n=\frac{n+1}2$, torej $a_n=\frac{n+1}{2n}\to\frac12$.

Stekališči sta $-\frac12$ ($a_{2k}$) in $\frac12$ ($a_{2k-1}$).
**Sklep:** $\limsup a_n=\frac12$, $\liminf a_n=-\frac12$.

---

## B. Domače naloge 6–8

### 9.
$a_1=\frac2{10}=\frac15$, $a_2=\frac2{13}$, $a_3=\frac2{16}=\frac18$, … Ker imenovalec raste, je zaporedje **padajoče**; navzgor je omejeno z $a_1=\frac15$, navzdol z 0. Je monotono in omejeno, zato konvergentno; $\lim\frac2{3n+7}=0$.

### 10.
$\left\lvert\frac{3n+1}{2n-1}-\frac32\right\rvert=\left\lvert\frac{2(3n+1)-3(2n-1)}{2(2n-1)}\right\rvert=\frac5{2(2n-1)}$.
Naj bo $\varepsilon>0$ in $N\in\mathbb N$, $N>\frac12\left(\frac5{2\varepsilon}+1\right)$. Za $n\ge N$ je $\frac5{2(2n-1)}\le\frac5{2(2N-1)}<\varepsilon$. **Sklep:** limita je $\frac32$.

### 11.
Opazimo $\frac{3+3i}2=\frac{3i}{1+i}$ (res: $\frac{3i(1-i)}2=\frac{3+3i}2$). Torej
$$\frac{1+3ni}{n(1+i)}-\frac{3+3i}2=\frac{1+3ni-3ni}{n(1+i)}=\frac1{n(1+i)},\qquad\left\lvert\frac1{n(1+i)}\right\rvert=\frac1{n\sqrt2}.$$
Za $\varepsilon>0$ izberi $N>\frac1{\varepsilon\sqrt2}$; za $n\ge N$ je $\frac1{n\sqrt2}<\varepsilon$.

### 12.
Členov je $3n^2$ (od $n^4+1$ do $n^4+3n^2$). Sendvič:
$$\frac{3n^2}{\sqrt{n^4+3n^2}}\le a_n\le\frac{3n^2}{\sqrt{n^4+1}},$$
$\frac{3n^2}{\sqrt{n^4+3n^2}}=\frac3{\sqrt{1+\frac3{n^2}}}\to3$, $\frac{3n^2}{\sqrt{n^4+1}}=\frac3{\sqrt{1+\frac1{n^4}}}\to3$. **Sklep:** $a_n\to3$.

### 13.
- a) $0,1,0,2,0,3,\dots$ ($a_{2k-1}=0$, $a_{2k}=k$): edino stekališče je 0, zaporedje pa je neomejeno, torej divergira.
- b) $(-1)^n$.
- c) $(-1)^n$ (stekališči $-1$ in $1$).
- d) $1;\ 1,2;\ 1,2,3;\ 1,2,3,4;\ \dots$: vsako naravno število se pojavi neskončnokrat, zato so vsa naravna števila stekališča.

### 14.
**a)** $\frac n{\sqrt{n^2+1}}\to1$. Za sode $n$ je $\operatorname{arctg}\sqrt n\to\frac\pi2$, za lihe $\operatorname{arctg}(-\sqrt n)\to-\frac\pi2$.
Stekališči: $1+\frac\pi2$ ($a_{2k}$) in $1-\frac\pi2$ ($a_{2k-1}$).

**b)** $\left(\frac n{n-1}\right)^n=\dfrac1{\left(1-\frac1n\right)^n}\to\dfrac1{e^{-1}}=e$.
$n(n+1)$ je vedno sod. Kot $n(n+1)\frac\pi3$ je odvisen od $n\bmod3$:
- $n\equiv0$ ali $n\equiv2\pmod3$: $n(n+1)$ je deljivo s 3 in sodo, torej s 6, in $\cos=1$;
- $n\equiv1\pmod3$: $n(n+1)\equiv2\pmod6$, $\cos\frac{2\pi}3=-\frac12$.

Stekališči: $e$ (npr. $b_{3k}$) in $-\frac e2$ ($b_{3k+1}$).

### 15.
- a) $a_{2k-1}=\frac{2k-1}{2k}\to1$, $a_{2k}=\frac{2k+1}{2k}\to1$; obe podzaporedji pokrijeta vse indekse, torej je limita **1**.
- b) Limita je $0{,}212121\ldots=\frac{21}{99}=\frac7{33}$.

### 16.
- a) $1$. b) $0$. c) $\infty$ (deli z $n$: $\frac{n-\frac1n}{1+\frac5n}$).
- d) $n\sqrt{n^2+4}-n^2=n\left(\sqrt{n^2+4}-n\right)=\dfrac{4n}{\sqrt{n^2+4}+n}=\dfrac4{\sqrt{1+\frac4{n^2}}+1}\to2$.
- e) Deli s $3^n$: $\dfrac{2\left(\frac23\right)^n+3}{\left(\frac23\right)^n+1}\to3$.
- f) Deli z $n$: $\dfrac{1+\frac{(-1)^n}n}{1-\frac{(-1)^n}n}\to1$.

### 17.
- a) $e^3$.
- b) Osnova $\frac{2n-1}{n+2}\to2$; za velike $n$ je $\frac{2n-1}{n+2}\ge\frac32$, torej $a_n\ge\left(\frac32\right)^n\to\infty$. Limita je $\infty$ (ni tip $1^\infty$!).
- c) Tip $1^\infty$: $\frac{n^2+1}{n^2-2}-1=\frac3{n^2-2}$, torej $e^{\lim\frac{3n^2}{n^2-2}}=e^3$.

### 18.
Člen s korenom stopnje $k$ je $\frac1{\sqrt[k]{n+k}}\ge\frac1{\sqrt[k]{2n}}$. Če je $2^k\ge2n$, je $\sqrt[k]{2n}\le2$ in člen $\ge\frac12$. Takih $k\in\{1,\dots,n\}$ je vsaj $n-\log_2(2n)-1$, zato
$$a_n\ge\frac12\left(n-\log_2(2n)-1\right)\to\infty.$$
Zaporedje je neomejeno, torej divergentno.

---

## C. Kolokviji

### 19. (2022/23, 1)
**a)** Tip $1^\infty$: osnova $\frac{n+1}n\to1$, eksponent $\to\infty$. Velja
$$\left(\frac{n+1}n-1\right)\left(\sqrt{n^2-1}-\sqrt{n+1}\right)=\frac{\sqrt{n^2-1}-\sqrt{n+1}}n=\sqrt{1-\frac1{n^2}}-\sqrt{\frac1n+\frac1{n^2}}\to1-0=1.$$
**Limita je $e^1=e$.**

**b)** Največji člen je $2022^n$:
$$2022=\sqrt[n]{2022^n}\le\sqrt[n]{1^n+\dots+2022^n}\le\sqrt[n]{2022\cdot2022^n}=2022\sqrt[n]{2022}.$$
Ker $\sqrt[n]{2022}\to1$, je po sendviču **limita 2022**.
(Točkovanje: vsaka limita 10 točk.)

### 20. (2011/12, 3)
Členov je $2011n^3$. Največji je prvi, najmanjši zadnji:
$$\frac{2011n^3}{n\sqrt[3]{n^6+2011n^3}}\le a_n\le\frac{2011n^3}{n\sqrt[3]{n^6+1}}.$$
Leva: $\frac{2011n^2}{n^2\sqrt[3]{1+\frac{2011}{n^3}}}\to2011$. Desna: $\frac{2011n^2}{n^2\sqrt[3]{1+\frac1{n^6}}}\to2011$.
**Sklep:** po sendviču zaporedje konvergira in $\lim a_n=2011$.

### 21. (2014/15, 5)
**a)** $a_n$ ima $n+1$ členov. $a_1=\frac32$, $a_2=\frac{13}{12}$, $a_3=\frac{19}{20}$: domneva, da pada.
$$a_{n+1}-a_n=\frac1{2n+1}+\frac1{2n+2}-\frac1n.$$
Ker je $\frac1{2n+1}<\frac1{2n}$ in $\frac1{2n+2}<\frac1{2n}$, je $a_{n+1}-a_n<\frac1{2n}+\frac1{2n}-\frac1n=0$. Zaporedje pada in je navzdol omejeno z 0, zato je konvergentno (T19). (Limita je $\ln2$, kar pa tu ni potrebno.)

**b)** Ker pada, je za $n\ge3$: $0<a_n\le a_3=\frac{19}{20}$, torej $0<a_n^n\le\left(\frac{19}{20}\right)^n\to0$.
**Sklep:** po sendviču $\lim a_n^n=0$.
(Točkovanje: opazka, da pada 3, dokaz 7, sklep 2, ocena 4, limita 4.)

### 22. (2012/13, 3)
$n^{1-(-1)^n}$: za sode $n$ je $n^0=1$, za lihe $n^2$.
$\left(\frac{n+2}{n+1}\right)^n=\left(1+\frac1{n+1}\right)^n\to e$ in $\operatorname{tg}\frac{2n\pi}3\in\{0,-\sqrt3,\sqrt3\}$ je omejen.

**a)** Za lihe $n$ je $a_n\ge n^2-3\cdot\sqrt3\to\infty$ (prvi del je omejen, npr. z $3\sqrt3$, ker $\left(1+\frac1{n+1}\right)^n<e<3$). **Zaporedje ni omejeno.**

**b)** Lihi členi gredo proti $\infty$, zato ne dajo realnega stekališča. Za sode $n$: $a_n=\left(1+\frac1{n+1}\right)^n\operatorname{tg}\frac{2n\pi}3+1$. Sodi $n$ dajo vse ostanke po modulu 3 ($n\bmod6\in\{0,2,4\}$):
- $n\equiv0\pmod6$: $\operatorname{tg}(2k\pi)=0$, $a_n\to1$;
- $n\equiv4\pmod6$ ($n\equiv1\pmod3$): $\operatorname{tg}\frac{2\pi}3=-\sqrt3$, $a_n\to1-e\sqrt3$;
- $n\equiv2\pmod6$ ($n\equiv2\pmod3$): $\operatorname{tg}\frac{4\pi}3=\sqrt3$, $a_n\to1+e\sqrt3$.

**Stekališča:** $1$, $1-e\sqrt3$, $1+e\sqrt3$.

### 23. (2021/22, 2)
**Iracionalnost.** Recimo, da je $\sqrt[n]{2^n-1}=\frac ab$, okrajšan ulomek, $a,b\in\mathbb N$. Potem $a^n=b^n(2^n-1)$. Če praštevilo $p$ deli $b$, deli $b^n(2^n-1)=a^n$, torej deli $a$, kar je v protislovju z okrajšanostjo. Zato $b=1$ in $a^n=2^n-1$. Ker $1^n<2^n-1<2^n$ za $n\ge2$, je $1<a<2$, protislovje, ker je $a$ naravno.

**Limita.** $2^{n-1}\le2^n-1\le2^n$, torej
$$2\cdot2^{-1/n}=\sqrt[n]{2^{n-1}}\le\sqrt[n]{2^n-1}\le2.$$
Ker $2^{-1/n}=\frac1{\sqrt[n]2}\to1$, je po sendviču **limita 2**.
(Točkovanje: ulomek 3, $b=1$ 4, protislovje 3, limita 5.)

### 24. (2017/18, 5)
**a)** $\dfrac{a_{n+1}}{a_n}=\dfrac{(2n+2)!}{2^{3n+3}((n+1)!)^2}\cdot\dfrac{2^{3n}(n!)^2}{(2n)!}=\dfrac{(2n+2)(2n+1)}{8(n+1)^2}=\dfrac{2n+1}{4n+4}<1$.
Zaporedje pada; ker so členi pozitivni, je $0<a_n\le a_1=\frac14$: omejeno.

**b)** Pada in je navzdol omejeno, zato konvergira k $a$. Iz $a_{n+1}=\frac{2n+1}{4n+4}a_n$ v limiti $a=\frac12a$, torej **$a=0$**.

### 25. (2018/19, 5)
**a)** Da. Zaporedje iz blokov: $1;\ 1,\frac12;\ 1,\frac12,\frac13;\ \dots$ ($k$-ti blok je $1,\frac12,\dots,\frac1k$).
- Vsak $\frac1m$ se pojavi neskončnokrat, zato je stekališče.
- $0$: v vsaki okolici $(-\varepsilon,\varepsilon)$ so vsi $\frac1m$ z $m>\frac1\varepsilon$, teh je v zaporedju neskončno. Stekališče.
- $x\notin A$: če je $x<0$ ali $x>1$, ima okolico brez členov. Če je $x\in\left(\frac1{m+1},\frac1m\right)$, je ta interval okolica brez členov. Ni stekališče.

**b)** $a_{k+1}\le a_k\iff\frac{k+1}{2^{k+1}}\le\frac k{2^k}\iff k+1\le2k\iff k\ge1$. Torej pada in $a_k\le a_1=\frac12$.
$$0\le b_n=\frac{a_1^n+\dots+a_n^n}n\le\frac{n\cdot\left(\frac12\right)^n}n=\frac1{2^n}\to0.$$
**Sklep:** po sendviču $\lim b_n=0$.

---

## F. Teoretične naloge

### 26. (2021/22, 5) ⭐
**Desna neenakost.** Naj bo $a=\limsup a_n$, $b=\limsup b_n$, $p=\limsup(a_n+b_n)$ in $\varepsilon>0$. Po T34 je $a_n>a+\varepsilon$ le za končno mnogo $n$ in $b_n>b+\varepsilon$ le za končno mnogo $n$. Za vse ostale $n$ (vsi razen končno mnogo) je $a_n+b_n\le a+b+2\varepsilon$. Zato je $a_n+b_n>a+b+2\varepsilon$ le za končno mnogo $n$ in vsako stekališče $(a_n+b_n)$ je $\le a+b+2\varepsilon$, torej $p\le a+b+2\varepsilon$. Ker je $\varepsilon>0$ poljuben, je $p\le a+b$.

*(Drug način s podzaporedji: izberi podzaporedje $a_{k_n}+b_{k_n}\to p$; iz njega podzaporedje, kjer $a_{l_n}\to\alpha\le a$; iz tega še podzaporedje, kjer $b_{m_n}\to\beta\le b$. Na zadnjem je $p=\alpha+\beta\le a+b$.)*

**Leva neenakost.** Desno neenakost uporabimo za $A_n=a_n+b_n$ in $B_n=-a_n$:
$$\limsup b_n=\limsup(A_n+B_n)\le\limsup(a_n+b_n)+\limsup(-a_n).$$
Ker je $\limsup(-a_n)=-\liminf a_n$ (stekališča $-a_n$ so nasprotna stekališčem $a_n$), dobimo $\liminf a_n+\limsup b_n\le\limsup(a_n+b_n)$.

**Primer s strogima neenačajema:** $a_n=\sin\frac{n\pi}2$ (členi $1,0,-1,0,\dots$) in $b_n=\cos\frac{n\pi}2$ (členi $0,-1,0,1,\dots$). Potem $a_n+b_n$: $1,-1,-1,1,\dots$, torej
$\liminf a_n+\limsup b_n=-1+1=0<\limsup(a_n+b_n)=1<\limsup a_n+\limsup b_n=2$.

### 27. (2020/21, 5a; DN 6.11) ⭐
**a)** Naj bo $\varepsilon>0$. Ker $a_n\to a$, obstaja $N$ z $\lvert a_n-a\rvert<\varepsilon$ za $n\ge N$. Ker je $\sigma$ injektivna, je $\sigma(n)<N$ le za končno mnogo $n$ (vsaka od vrednosti $1,\dots,N-1$ ima največ en original). Zato obstaja $N'$, da je $\sigma(n)\ge N$ za vse $n\ge N'$. Za $n\ge N'$ je $\lvert a_{\sigma(n)}-a\rvert<\varepsilon$. Torej $d_n\to a$ in po računskih pravilih $b_n=d_n^2\to a^2$.

**b)** $a_n=\frac1n\to0$ in $\sigma(n)=1$ za lihe $n$, $\sigma(n)=n$ za sode $n$. Potem $a_{\sigma(n)}$ je $1$ za lihe in $\frac1n$ za sode $n$: dve stekališči ($1$ in $0$), divergira.

### 28. (DN 8.4\*)
Naj bo $\liminf a_n<a<\limsup a_n$ in $\varepsilon>0$, ki ga lahko vzamemo tako majhnega, da je $\liminf a_n<a-\varepsilon$ in $a+\varepsilon<\limsup a_n$. Od nekega $N$ naprej je $\lvert a_{n+1}-a_n\rvert<\varepsilon$. Zaporedje je neskončnokrat pod $a$ (blizu $\liminf$) in neskončnokrat nad $a$ (blizu $\limsup$). Vsakič, ko gre od člena $a_m<a$ do poznejšega člena nad $a$, obstaja prvi indeks $k>m$ z $a_k\ge a$; za ta $k$ je $a_{k-1}<a\le a_k<a_{k-1}+\varepsilon<a+\varepsilon$. Torej $a_k\in[a,a+\varepsilon)$. Takih prehodov je neskončno, zato je v $(a-\varepsilon,a+\varepsilon)$ neskončno členov: $a$ je stekališče.

### 29. Izreci in dokaži
Primerjaj s teorijo v [[analiza/Lekcije/Lekcija 4 - Limite zaporedij|lekciji]] (T15, T16, T17, T18, T24, T20, T33). Obrat T16 ne velja: $(-1)^n$ je omejeno in divergentno.

### 30. P/N trditve
- a) **N.** $(-1)^n$ je omejeno in divergentno.
- b) **N.** Limita je odvisna le od repa: za $n\ge\max(N,2013)$ se nič ne spremeni.
- c) **P.** To je definicija: zunaj vsake okolice je končno členov; za $N$ vzamemo indeks, večji od vseh teh.
- d) **N.** $0,1,0,2,0,3,\dots$ ima edino realno stekališče 0, a nima limite (neomejeno).
- e) **P.** Za vsak $k$ je neskončno členov $>k$ (sicer bi bilo zaporedje navzgor omejeno). Izberi $n_1$ z $a_{n_1}>1$, nato $n_2>n_1$ z $a_{n_2}>2$, … Potem $a_{n_k}>k\to\infty$.
- f) **N.** $a_n=n$.
- g) **N.** $(-1)^n$.
- h) **P.** T32 z $b_n=0$: iz $a_n>0$ sledi $\lim a_n\ge0$. (Limita je lahko 0, ne more pa biti negativna.)
- i) **P.** Sendvič: $\sqrt[n]2\to1$ in $\sqrt[n]n\to1$.
- j) **P.** $a_{2k}=\sin(k\pi)=0$, konstantno podzaporedje.
- k) **P.** $-\frac1{2^n}<a_n<\frac1{2^n}$, sendvič: $a_n\to0$.
- l) **N.** $\frac{(-1)^n}n\to0$ ni monotono.
- m) **P.** Bolzano–Weierstrass (T20) in T24.
- n) **N.** $a_n=(-1)^n$: $\lvert a_n\rvert=1$ je konstantno (monotono in omejeno), $a_n$ divergira.
- o) **P.** $1;\ 1,2;\ 1,2,3;\ \dots$ Vsako naravno število je neskončnokrat člen; vsako $x\notin\mathbb N$ ima okolico brez naravnih števil, torej brez členov.
- p) **N.** Če bi bila vsa racionalna števila stekališča, bi bilo stekališče tudi $\sqrt2$: v vsaki okolici $\sqrt2$ je racionalno $q$, okoli $q$ pa neskončno členov (v manjši okolici, ki je v prvi). Množica stekališč bi vsebovala iracionalno število.
- q) **P.** Oštevilči $\mathbb Q=\{q_1,q_2,\dots\}$ (T11) in vzemi $a_n=q_n$. V vsaki okolici realnega $x$ je neskončno racionalnih števil, vsako je člen.
- r) **N.** $a_n=(-1)^n$: za vsak $N$ vzemi $\varepsilon=3$. Pogoj pove le, da je zaporedje omejeno.
- s) **P.** To je definicija $\lim a_n=1$.
- t) **P.** $\sqrt[n]{n^{2020}}=\left(\sqrt[n]n\right)^{2020}\to1$; konvergentno je omejeno.
- u) **N.** $\left(1-\frac2n\right)^{2n}\to e^{-4}$.
- v) **N.** $z_n=0$ za lihe in $z_n=n$ za sode $n$: edino stekališče 0, zaporedje je neomejeno.
- w) **N.** $a_n=(-1)^n$: $a_{2n}=1\to1$, $a_n$ divergira.
