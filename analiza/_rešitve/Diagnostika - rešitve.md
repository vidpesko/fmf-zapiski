---
predmet: Analiza 1
tags: [analiza, diagnostika, rešitve]
---
# Diagnostika: rešitve

← [[analiza/Diagnostika|Diagnostika]]

## 1.
- a) **N.** Protiprimer: $a_n=(-1)^n$ je omejeno, a ima dve stekališči $\pm1$.
- b) **P.** $\mathbb Q$ je števna unija števnih množic $\{\frac pq\mid p\in\mathbb Z\}$, $q\in\mathbb N$ (ali: injekcija $\frac pq\mapsto 2^{\lvert p\rvert}3^q5^{[p<0]}$ v okrajšani obliki).
- c) **P.** Izrek o monotonem zaporedju: limita je $\sup\{a_n\}$.
- d) **N.** Rešitve so $1,i,-1,-i$, torej štiri ($n$-ta stopnja ima $n$ korenov).
- e) **N.** $A=(0,1)$: $\sup A=1\notin A$, maksimuma ni. Obstaja samo supremum (aksiom).

## 2.
**a)** Definicijsko območje: $x\ge-3$.
- Če $x+1<0$ (torej $x\in[-3,-1)$): leva stran $\ge0>$ desna, neenačba velja.
- Če $x\ge-1$: obe strani nenegativni, kvadriramo: $x+3>x^2+2x+1$, torej $x^2+x-2<0$, $(x+2)(x-1)<0$, $x\in(-2,1)$. S pogojem: $x\in[-1,1)$.

Rešitev: $x\in[-3,1)$.

**b)** $\frac{2n-1}{n+2}=2-\frac{5}{n+2}$. Ker $\frac5{n+2}$ pada, zaporedje **narašča**.
- $\min A=\inf A=\frac{1}{3}$ (pri $n=1$).
- $\sup A=2$: $2$ je zgornja meja, ker $\frac5{n+2}>0$; je najmanjša, ker za vsak $\varepsilon>0$ obstaja $n$ z $\frac5{n+2}<\varepsilon$.
- $\max A$ ne obstaja, ker $2-\frac5{n+2}<2$ za vse $n$.

## 3.
**a)** Baza $n=1$: $7-1=6$. Korak: če $7^n-1=6k$, je
$7^{n+1}-1=7\cdot7^n-1=7(7^n-1)+6=7\cdot6k+6=6(7k+1)$.

**b)** Denimo $\sqrt2+\sqrt3=r\in\mathbb Q$. Kvadriramo: $5+2\sqrt6=r^2$, torej $\sqrt6=\frac{r^2-5}{2}\in\mathbb Q$. A $\sqrt6$ je iracionalen: če $\sqrt6=\frac pq$ okrajšano, je $p^2=6q^2$, torej $2\mid p$, $p=2p'$, $2p'^2=3q^2$, torej $2\mid q$; protislovje z okrajšanostjo. (Splošno: $\sqrt n$ je naravno ali iracionalno.)

## 4.
**a)** $-8i=8e^{-i\pi/2}$. Torej $\lvert z\rvert=2$ in $3\varphi=-\frac\pi2+2k\pi$, $\varphi=-\frac\pi6+\frac{2k\pi}3$, $k=0,1,2$.
- $k=0$: $2e^{-i\pi/6}=\sqrt3-i$
- $k=1$: $2e^{i\pi/2}=2i$
- $k=2$: $2e^{i7\pi/6}=-\sqrt3-i$

Oglišča enakostraničnega trikotnika na krožnici s polmerom 2.

**b)** Točke, ki so bližje $1$ kot $-i$ (ali enako daleč). Meja je simetrala daljice med $1$ in $-i$: $(x-1)^2+y^2=x^2+(y+1)^2\iff -2x=2y\iff y=-x$. Test $z=1$: $0\le\sqrt2$ drži. Množica je zaprta polravnina $x+y\ge0$ (nad premico $y=-x$, vključno s premico).

## 5.
**a)** $f(x)=\frac{x}{1-x}$. Inverz: $y=\frac x{1-x}\iff x=\frac y{1+y}\in(0,1)$ za $y>0$. (Tudi $f(x)=\frac1x-1$ ali $\tan\frac{\pi x}2$.)

**b)** Trik s »hotelom«: zaporedje $0,\frac12,\frac13,\frac14,\dots$ zamaknemo za eno mesto:
- $g(0)=\frac12$
- $g(\frac1n)=\frac1{n+1}$ za $n\ge2$
- $g(x)=x$ sicer.

Slika: $\{\frac12,\frac13,\dots\}\cup$ (ostalo) $=(0,1)$, injektivnost je očitna po kosih.

## 6.
- a) $\sqrt{n^2+3n}-n=\frac{3n}{\sqrt{n^2+3n}+n}=\frac{3}{\sqrt{1+3/n}+1}\to\frac32$.
- b) $\left(1+\frac2n\right)^n\to e^2$ (pravilo $(1+\frac an)^n\to e^a$).
- c) Sendvič: $5^n\le3^n+5^n\le2\cdot5^n$, torej $5\le\sqrt[n]{\cdot}\le5\sqrt[n]2\to5$. Limita je $5$.

## 7.
Kandidat: $a=\frac{a^2+2}3\iff a^2-3a+2=0\iff a\in\{1,2\}$.
- **Omejenost** $0\le a_n<1$ (indukcija): $a_1=0$; če $0\le a_n<1$, je $a_{n+1}=\frac{a_n^2+2}3\in[\frac23,1)$.
- **Monotonost:** $a_{n+1}-a_n=\frac{a_n^2-3a_n+2}{3}=\frac{(a_n-1)(a_n-2)}3>0$, ker sta oba faktorja negativna.
- Naraščajoče in navzgor omejeno, torej konvergentno; limita reši $a=\frac{a^2+2}3$ in je $\le1$, torej $\lim a_n=1$.

## 8.
Karakteristična enačba $q^2=q+2$, $q\in\{2,-1\}$. $a_n=A\,2^n+B(-1)^n$.
- $a_0=0$: $A+B=0$
- $a_1=3$: $2A-B=3$

$A=1$, $B=-1$, torej $a_n=2^n-(-1)^n$. (Preverba: $a_2=a_1+2a_0=3=4-1$.)
