---
predmet: Analiza 1
tags: [analiza, rešitve, tip-E, tip-G]
---
# Lekcija 5: rešitve

← [[analiza/Lekcije/Lekcija 5 - Rekurzivna zaporedja in izreki o konvergenci|Lekcija 5 - Rekurzivna zaporedja in izreki o konvergenci]]

Po rešitvah vaj (sklop 3), rezultatih DN 6 in DN 8 ter uradnih rešitvah kolokvijev. Pri rekurzijah sledi koraki **kandidati → skica → omejenost (indukcija) → monotonost → T19 → limita**. Na kolokviju vsak korak zapiši, ker se točkuje posebej.

---

## A. Vaje

### 1. (vaje 3.7) $a_{n+1}=1+\frac14a_n^2$, $a_1=1$
**Kandidati:** $L=1+\frac{L^2}4\iff L^2-4L+4=0\iff(L-2)^2=0$, edini kandidat $L=2$.
**Monotonost** (velja za vsak $a_1$): $a_{n+1}-a_n=\frac{a_n^2}4-a_n+1=\frac{(a_n-2)^2}4\ge0$. Zaporedje **narašča**.
**Omejenost:** z indukcijo $1\le a_n<2$. Baza: $a_1=1$. Korak: če $1\le a_n<2$, je $a_n^2<4$ in $a_{n+1}=1+\frac{a_n^2}4<1+1=2$; očitno $a_{n+1}\ge1$.
**Sklep:** narašča in je navzgor omejeno, torej konvergira (T19); limita je kandidat $L=2$.

**Drug $a_1$:** zaporedje vedno narašča.
- $\lvert a_1\rvert\le2$: $a_2=1+\frac{a_1^2}4\in[1,2]$, od tu naprej kot zgoraj, $a_n\to2$.
- $\lvert a_1\rvert>2$: $a_2>2$ in zaporedje narašča. Če bi konvergiralo, bi bila limita $\ge a_2>2$, edini kandidat pa je 2. Zato **divergira** (proti $\infty$).

### 2. (vaje 3.8)
**a)** $a_1=\sqrt2$, $a_{n+1}=\sqrt{2+a_n}$. Kandidat: $L=\sqrt{2+L}$, $L\ge0$ ⇒ $L^2-L-2=0$ ⇒ $L=2$.
Omejenost: $0<a_n<2$ z indukcijo: $a_{n+1}=\sqrt{2+a_n}<\sqrt4=2$.
Narašča: $a_{n+1}>a_n\iff2+a_n>a_n^2\iff(a_n-2)(a_n+1)<0$, kar velja za $0<a_n<2$.
**Limita 2.** (Iz lekcije 1: $a_n=2\cos\frac\pi{2^{n+1}}\to2$.)

**b)** $b_1=\sin1\in(0,1)$, $b_{n+1}=\sin b_n$. Za $x\in(0,\pi)$ velja $0<\sin x<x$. Z indukcijo je $b_n\in(0,1)$ in $b_{n+1}=\sin b_n<b_n$: pada in je navzdol omejeno z 0, torej konvergira k $L\in[0,1)$. $L=\sin L$ ima za $L\ge0$ le rešitev $L=0$ (za $L>0$ je $\sin L<L$). **Limita 0.**

### 3. (vaje 3.1)
**a)** $a_{n+1}-a_n=\frac1{2n+1}+\frac1{2n+2}-\frac1{n+1}=\frac1{2n+1}-\frac1{2n+2}>0$: **narašča**. Ima $n$ členov, vsak $\le\frac1{n+1}<\frac1n$, zato $a_n<1$; tudi $a_n\ge\frac12$. Omejeno in naraščajoče, zato konvergentno (limita je $\ln2$).

**b)** $n+1$ členov. $a_{n+1}-a_n=\frac1{\sqrt{2n+1}}+\frac1{\sqrt{2n+2}}-\frac1{\sqrt n}\ge\frac2{\sqrt{2n+2}}-\frac1{\sqrt n}=\frac{\sqrt2}{\sqrt{n+1}}-\frac1{\sqrt n}>0$, ker $2n>n+1$ za $n>1$ (za $n=1$ preveri neposredno: $\frac1{\sqrt3}+\frac12-1>0$). **Narašča**, navzdol omejeno z $a_1$. Navzgor **ni omejeno**: $a_n\ge\frac{n+1}{\sqrt{2n}}\to\infty$.

### 4. (vaje 3.2) Fibonacci
$\lambda^2=\lambda+1$, $\lambda_{1,2}=\frac{1\pm\sqrt5}2$. Označimo $\varphi=\frac{1+\sqrt5}2$, $\psi=\frac{1-\sqrt5}2$.
$a_n=C_1\varphi^n+C_2\psi^n$. $a_0=0$: $C_1+C_2=0$. $a_1=1$: $C_1(\varphi-\psi)=C_1\sqrt5=1$.
$$a_n=\frac1{\sqrt5}\left[\left(\frac{1+\sqrt5}2\right)^n-\left(\frac{1-\sqrt5}2\right)^n\right].$$

### 5. (vaje 3.3)
$\lambda^2=\lambda-\frac14\iff\left(\lambda-\frac12\right)^2=0$: dvojna ničla $\frac12$. $a_n=(C_1+C_2n)\frac1{2^n}$.
$a_0=C_1=1$, $a_1=\frac{1+C_2}2=1\Rightarrow C_2=1$.
$$a_n=\frac{n+1}{2^n}.$$
(Preveri: $a_2=a_1-\frac14a_0=\frac34$ in formula da $\frac{3}{4}$ ✓.)

### 6. (vaje 3.4)
$t_n$ = število pokritij hodnika dolžine $n$. Zadnja plošča je $1\times1$ (4 barve, ostane $t_{n-1}$) ali $2\times1$ (5 barv, ostane $t_{n-2}$):
$$t_n=4t_{n-1}+5t_{n-2},\quad t_0=1,\ t_1=4.$$
$\lambda^2=4\lambda+5$: $\lambda=5$, $\lambda=-1$. $t_n=C_15^n+C_2(-1)^n$, $C_1+C_2=1$, $5C_1-C_2=4$ ⇒ $C_1=\frac56$, $C_2=\frac16$.
$$t_n=\frac{5^{n+1}+(-1)^n}6.$$
(Preveri: $t_2=\frac{125+1}6=21=4\cdot4+5$ ✓.)

### 7. (vaje 3.13)
**Cauchy:** za $m>n$
$$\lvert a_m-a_n\rvert=\left\lvert\sum_{k=n+1}^m\frac{\sin k}{2^k}\right\rvert\le\sum_{k=n+1}^m\frac1{2^k}<\frac1{2^n}.$$
Za $\varepsilon>0$ izberi $N$ z $2^N>\frac1\varepsilon$. Za $m>n\ge N$ je $\lvert a_m-a_n\rvert<\frac1{2^N}<\varepsilon$. Zaporedje je Cauchyjevo, torej konvergentno (T21).
**Drugače (T19):** $c_n=\sum_{k=1}^n\frac{1+\sin k}{2^k}$ narašča (členi $\ge0$) in je $\le\sum\frac2{2^k}<2$, torej konvergira; $d_n=\sum_{k=1}^n\frac1{2^k}\to1$. $a_n=c_n-d_n$ konvergira kot razlika.

---

## B. Domače naloge

### 8. (DN 6.3) $a_{n+1}=\frac16(a_n^2+a_n+6)$
Kandidati: $6L=L^2+L+6\iff L^2-5L+6=0\iff L\in\{2,3\}$.
$a_{n+1}-a_n=\frac{a_n^2-5a_n+6}6=\frac{(a_n-2)(a_n-3)}6$. $f(x)=\frac{x^2+x+6}6$ narašča za $x>0$.
**Omejenost** $0<a_n<2$: $a_1=1$; iz $0<a_n<2$ sledi $0<a_{n+1}=f(a_n)<f(2)=2$.
**Narašča:** za $a_n<2$ sta $a_n-2<0$ in $a_n-3<0$, torej $a_{n+1}-a_n>0$.
**Sklep:** konvergira (T19), limita $\le2$, torej **$L=2$**.

**Drug $a_1>0$:**
- $0<a_1<2$: kot zgoraj, $\to2$. $a_1=2$ ali $a_1=3$: konstantno.
- $2<a_1<3$: $a_n\in(2,3)$ (ker $f(2)=2$, $f(3)=3$, $f$ narašča), $a_{n+1}-a_n<0$: pada, $\to2$.
- $a_1>3$: $a_n>3$ in narašča. Limita bi bila $>3$, takega kandidata ni: **divergira**.

### 9. (DN 6.4)
$\frac4{3+\frac4x}=\frac{4x}{3x+4}$, torej $f(x)=3+\frac{4x}{3x+4}=3+\frac43-\frac{16/3}{3x+4}$ narašča za $x>0$.
Kandidati: $(L-3)(3L+4)=4L\iff3L^2-9L-12=0\iff L^2-3L-4=0\iff L\in\{4,-1\}$.
Omejenost: $0<x_n<4$ ⇒ $x_{n+1}=f(x_n)<f(4)=4$. Narašča: $x_2=3+\frac{12}{13}>x_1=3$, in ker $f$ narašča, iz $x_{n+1}>x_n$ sledi $x_{n+2}=f(x_{n+1})>f(x_n)=x_{n+1}$.
**Narašča, omejeno, limita 4.**

### 10. (DN 6.5) $a_{n+1}=\sqrt{4a_n-3}$, $a_1=5$
Kandidati: $L^2=4L-3\iff L\in\{1,3\}$.
Omejenost $a_n>3$: $a_1=5$; iz $a_n>3$ sledi $a_{n+1}=\sqrt{4a_n-3}>\sqrt9=3$.
Pada: $a_{n+1}<a_n\iff4a_n-3<a_n^2\iff(a_n-1)(a_n-3)>0$, kar velja za $a_n>3$.
**Pada, navzdol omejeno s 3, limita 3** (kandidat 1 odpade, ker $a_n>3$).

### 11. (DN 6.7) aritmetično-geometrična sredina
- Po neenakosti AG ($\sqrt{xy}\le\frac{x+y}2$) je $a_{n+1}\le b_{n+1}$ za vsak $n\ge1$, torej $a_n\le b_n$ za $n\ge2$.
- $a_{n+1}=\sqrt{a_nb_n}\ge\sqrt{a_na_n}=a_n$: $(a_n)$ narašča (od $n=2$).
- $b_{n+1}=\frac{a_n+b_n}2\le\frac{b_n+b_n}2=b_n$: $(b_n)$ pada (od $n=2$).
- $a_2\le a_n\le b_n\le b_2$: obe sta omejeni, po T19 konvergirata, $a_n\to A$, $b_n\to B$.
- Iz $b_{n+1}=\frac{a_n+b_n}2$ v limiti $B=\frac{A+B}2$, torej $A=B$.

(To je ravno situacija iz T30: intervali $[a_n,b_n]$ so vloženi.)

### 12. (DN 6.8)
$a=0$: vsi členi so 0, limita 0.
$a>0$: $a_1=\sqrt a$, $a_{n+1}=\sqrt{a+a_n}$. Kandidat $L=\sqrt{a+L}$, $L>0$ ⇒ $L^2-L-a=0$ ⇒ $L=\frac{1+\sqrt{1+4a}}2$.
Narašča: $a_2=\sqrt{a+\sqrt a}>\sqrt a=a_1$; $g(x)=\sqrt{a+x}$ narašča, zato indukcija.
Omejeno z $L$: $a_1=\sqrt a<L$ (ker $L^2=a+L>a$); iz $a_n<L$ sledi $a_{n+1}=\sqrt{a+a_n}<\sqrt{a+L}=L$.
**Limita $\frac{1+\sqrt{1+4a}}2$.**

### 13. (DN 6.9)
$\lambda^2=\frac23\lambda+\frac13\iff3\lambda^2-2\lambda-1=0\iff\lambda\in\{1,-\frac13\}$. $a_n=C_1+C_2\left(-\frac13\right)^n\to C_1$.
$a_1=C_1-\frac{C_2}3=1$, $a_2=C_1+\frac{C_2}9=b$. Odštej: $\frac49C_2=b-1$, $C_2=\frac94(b-1)$, $C_1=1+\frac34(b-1)=\frac{1+3b}4$.
**Limita $\frac{1+3b}4$.**
*Hitreje z invarianto:* $a_{n+2}+\frac13a_{n+1}=a_{n+1}+\frac13a_n=\dots=a_2+\frac13a_1=b+\frac13$. V limiti $\frac43L=b+\frac13$, $L=\frac{3b+1}4$.

### 14. (DN 8.2)
**a)** $b_{n+1}=b_n+\lvert a_{n+1}-a_{n+2}\rvert\ge b_n$: narašča. Po predpostavki (z $m=1$) je $b_n\le1$. Po T19 konvergira.
**b)** Ker $(b_n)$ konvergira, je Cauchyjevo (T21): za $\varepsilon>0$ obstaja $N$, da je $\lvert b_k-b_l\rvert<\varepsilon$ za $k,l\ge N$. Za $n>m>N$:
$$\lvert a_m-a_n\rvert\le\lvert a_m-a_{m+1}\rvert+\dots+\lvert a_{n-1}-a_n\rvert=b_{n-1}-b_{m-1}<\varepsilon.$$
Torej je $(a_n)$ Cauchyjevo in zato konvergentno (T21).

---

## C. Kolokviji

### 15. (2014/15, 4)
Kandidati: $L(L+1)=5L-3\iff L^2-4L+3=0\iff L\in\{1,3\}$. Skica: pri $a_1=2$ narašča proti 3.
$f(x)=\frac{5x-3}{x+1}=5-\frac8{x+1}$ narašča za $x>-1$.
**Omejenost $1<a_n<3$:** $a_1=2$. Iz $1<a_n<3$: $a_{n+1}=f(a_n)\in(f(1),f(3))=(1,3)$. (Uradno: $\frac{5a_n-3}{a_n+1}>1\iff4a_n>4$ in $<3\iff2a_n<6$.)
**Narašča:** $a_{n+1}-a_n=\frac{5a_n-3-a_n^2-a_n}{a_n+1}=-\frac{(a_n-1)(a_n-3)}{a_n+1}>0$ za $a_n\in(1,3)$.
**Limita:** konvergira (T19), $a_n\ge2$, torej **$L=3$**.
**Drug $a_1>1$:** $a_1\in(1,3)$: narašča proti 3. $a_1=3$: konstantno. $a_1>3$: $a_n>3$ (ker $f(3)=3$, $f$ narašča) in pada, torej $\to3$. **Ne, za vsak $a_1>1$ zaporedje konvergira proti 3.**
(Točkovanje: skica 3, opazka 1, omejenost 4, monotonost 4, konvergenca in limita 4, drugi $a_1$ 4.)

### 16. (2015/16, 4)
Kandidati: $L=-\frac{L^2}3+2L\iff L(L-3)=0$, $L\in\{0,3\}$.
**$a_n\le3$:** $f(x)=-\frac{x^2}3+2x$ ima maksimum $f(3)=3$, torej $a_{n+1}\le3$ za vsak $n$ (in $a_1<3$).
**$a_n>0$:** $a_1>0$; $a_{n+1}=\frac{a_n(6-a_n)}3>0$ za $a_n\in(0,3]$.
**Narašča:** $a_{n+1}-a_n=a_n-\frac{a_n^2}3=\frac{a_n(3-a_n)}3\ge0$.
**Sklep:** narašča in je omejeno, konvergira; $L\ge a_1>0$, torej **$L=3$**.

### 17. (2016/17, 4)
**a)** Kandidat: $L=\frac{L^2}2+L\iff L=0$.
Narašča (za vsak $a_0$): $a_{n+1}-a_n=\frac{a_n^2}2\ge0$.
Navzgor omejeno z 0: $a_0=-1\le0$. Če $a_n\in[-1,0]$ (spodnja meja zaradi naraščanja), je $a_{n+1}=\frac{a_n(a_n+2)}2\le0$, ker $a_n\le0$ in $a_n+2>0$.
**Konvergira (T19), limita 0.**
**b)** $a_0=0$: $a_n=0$ za vse $n$. $a_0>0$: narašča; če bi bilo omejeno, bi konvergiralo k $L\ge a_0>0$, edini kandidat pa je 0. **Neomejeno, divergira.**

### 18. (2017/18, 4)
**a)** Skica: $f(x)=1+\frac2x$ pada, pajkova skica je spirala okoli 2: $a_1=1$, $a_2=3$, $a_3=\frac53$, $a_4=\frac{11}5$, … zaporedje niha okoli 2 in se mu približuje, ni monotono.
**b)** $a_{n+2}=1+\frac2{1+\frac2{a_n}}=\frac{3a_n+2}{a_n+2}=:g(a_n)$. Podzaporedji $b_k=a_{2k-1}$ ($b_1=1$) in $c_k=a_{2k}$ ($c_1=3$) zadoščata $b_{k+1}=g(b_k)$, $c_{k+1}=g(c_k)$.
$g(x)-x=\frac{-x^2+x+2}{x+2}=-\frac{(x-2)(x+1)}{x+2}$ in $g(x)-2=\frac{x-2}{x+2}$.
- Za $0<x<2$: $x<g(x)<2$. Z indukcijo $b_k<b_{k+1}<2$: $(b_k)$ narašča, omejeno, $\to b$ z $b=g(b)$, $b\in\{-1,2\}$, $b\ge1$ ⇒ $b=2$.
- Za $x>2$: $2<g(x)<x$. Podobno $(c_k)$ pada proti 2.
- Za $\varepsilon>0$ obstaja $K$ z $\lvert b_k-2\rvert<\varepsilon$ in $\lvert c_k-2\rvert<\varepsilon$ za $k\ge K$. Za $n\ge2K$ je $\lvert a_n-2\rvert<\varepsilon$. **Limita 2.**

(Točkovanje: skica in opazka 6, rekurzija za podzaporedji 4, konvergenca podzaporedij 6, sklep 4.)

### 19. (2019/20, 6)
$\lambda^2=\frac52\lambda-1\iff2\lambda^2-5\lambda+2=0\iff\lambda\in\{\frac12,2\}$. $a_n=C_1\frac1{2^n}+C_22^n$.
Če $C_2\ne0$, je $\lvert a_n\rvert\ge\lvert C_2\rvert2^n-\lvert C_1\rvert\to\infty$: divergira. Če $C_2=0$, $a_n=C_1\frac1{2^n}\to0$.
Konvergira $\iff C_2=0$. Iz $a_0=1$: $C_1=1$, $a_n=\frac1{2^n}$, torej **$a_1=\frac12$** (edina vrednost).

### 20. (2018/19, 4)
**a)** $a_0=0$: konstantno 0. $a_0>0$: z indukcijo $a_n>0$, in ker $(1+a_n^2)^2\ge1$:
$0<a_{n+1}\le\frac{a_n}2$, torej $0<a_n\le\frac{a_0}{2^n}\to0$ (sendvič). $a_0<0$: preslikava je liha ($f(-x)=-f(x)$), zato je zaporedje nasprotno tistemu z $-a_0>0$ in gre prav tako proti 0.
**b)** Konstantno zaporedje $a_n=a_0\ne0$ dobimo, če je $2(1+a_0^2)^2=1$, torej $1+a_0^2=\pm\frac1{\sqrt2}$, npr. $a_0^2=\frac1{\sqrt2}-1<0$, $a_0=i\sqrt{1-\frac1{\sqrt2}}$. Imenovalec ni nikoli 0, zaporedje je konstantno in ne gre proti 0.

### 21. (2011/12, 2)
**a)** Kandidat $L=\frac{L+1}2\iff L=1$. Z indukcijo $a_n>1$: $a_1=\sqrt2>1$; iz $a_n>1$ sledi $a_{n+1}=\frac{a_n+1}2>1$. Pada: $a_{n+1}-a_n=\frac{1-a_n}2<0$. **Limita 1.**
**b)** Z indukcijo: $a_1=\sqrt2$ je iracionalen. Če je $a_n$ iracionalen in bi bil $a_{n+1}$ racionalen, bi bil $a_n=2a_{n+1}-1$ racionalen. Protislovje.

### 22. (2013/14, 3)
$a_{n+1}=2-\frac1{a_n}$. Kandidat: $L^2-2L+1=0$, $L=1$.
$a_n>1$: $a_1=2$; iz $a_n>1$ sledi $\frac1{a_n}<1$ in $a_{n+1}>1$.
Pada: $a_{n+1}-a_n=2-\frac1{a_n}-a_n=-\frac{(a_n-1)^2}{a_n}<0$. **Limita 1.**

### 23. (2022/23, 5 Ped)
a) $1,\ \sqrt2,\ \sqrt2^{\sqrt2},\ \sqrt2^{\sqrt2^{\sqrt2}}$.
b) Kandidati: $x=(\sqrt2)^x$ ima rešitvi $2$ in $4$ ($\sqrt2^2=2$, $\sqrt2^4=4$).
Narašča: $a_0=1\le\sqrt2=a_1$; iz $a_n\le a_{n+1}$ sledi $a_{n+1}=\sqrt2^{a_n}\le\sqrt2^{a_{n+1}}=a_{n+2}$ (eksponentna funkcija z osnovo $>1$ narašča).
Omejeno z 2: $a_0=1\le2$; iz $a_n\le2$ sledi $a_{n+1}\le\sqrt2^2=2$.
c) Konvergira, limita $\le2$, torej **2**.

---

## F. Teoretične naloge

### 24. (2021/22, 4) ⭐
$\lambda^2=\frac72\lambda-\frac32\iff2\lambda^2-7\lambda+3=0\iff\lambda\in\{3,\frac12\}$. Vse rešitve: $a_n=C\cdot3^n+D\cdot2^{-n}$, $C,D\in\mathbb R$.
Divergira $\iff C\ne0$ (če $C=0$, gre proti 0; če $C\ne0$, je $\lvert a_n\rvert\ge\lvert C\rvert3^n-\lvert D\rvert\to\infty$).
$\Phi:(\mathbb R\setminus\{0\})\times\mathbb R\to\mathcal A$, $\Phi(C,D)=(C3^n+D2^{-n})_n$ je bijekcija: surjektivna po zgornjem, injektivna, ker iz enakih $a_1,a_2$ sledi $3C_1+\frac12D_1=3C_2+\frac12D_2$ in $9C_1+\frac14D_1=9C_2+\frac14D_2$, od tod $C_1=C_2$, $D_1=D_2$.
Injekciji: $F:(\mathbb R\setminus\{0\})\times\mathbb R\to\mathbb R^2$, $F(x,y)=(x,y)$, in $G:\mathbb R^2\to(\mathbb R\setminus\{0\})\times\mathbb R$, $G(x,y)=(e^x,y)$.
**Sklep:** $f=F\circ\Phi^{-1}:\mathcal A\to\mathbb R^2$ in $g=\Phi\circ G:\mathbb R^2\to\mathcal A$ sta injektivni (kompozicija injekcij), po Cantor–Bernsteinu (T14) je $\lvert\mathcal A\rvert=\lvert\mathbb R^2\rvert$.
(Točkovanje: rekurzija 5, pogoj za divergenco 2, korespondenca 3, injekcija $\to\mathbb R^2$ 4, injekcija $\mathbb R^2\to$ 6.)

### 25. (2022/23, 5 Mat) Hofstadter ⭐
**a)** Da je $G_n$ definiran, mora biti $G_{n-1}\in\{0,\dots,n-1\}$ (da je $G_{G_{n-1}}$ že izračunan). Dokažemo z (močno) indukcijo: za vse $k\le n$ je $0\le G_k\le k$.
- Baza $n=0$: $G_0=0$.
- Korak: naj velja za $k=0,\dots,n$. Potem $G_n\in\{0,\dots,n\}$, zato je $G_{G_n}$ definiran in po predpostavki $0\le G_{G_n}\le G_n\le n$. Torej $G_{n+1}=n+1-G_{G_n}\ge1$ in $G_{n+1}\le n+1$.

**b)** Prvi členi: $0,1,1,2,3,3,4,4,5,6,\dots$ Domneva: $G_{n+1}-G_n\in\{0,1\}$. Indukcija (za vse $k\le n$):
- Baza: $G_1-G_0=1$.
- Korak: $G_{n+2}-G_{n+1}=(n+2-G_{G_{n+1}})-(n+1-G_{G_n})=1-(G_{G_{n+1}}-G_{G_n})$. Po predpostavki je $G_{n+1}=G_n$ ali $G_{n+1}=G_n+1$. V prvem primeru je razlika $G_{G_{n+1}}-G_{G_n}=0$, v drugem je po predpostavki (za $k=G_n\le n$) v $\{0,1\}$. Torej $G_{n+2}-G_{n+1}\in\{0,1\}$.

Zato je zaporedje **naraščajoče**. **Neomejeno:** naraščajoče zaporedje naravnih števil, ki je omejeno, je od nekod konstantno: $G_n=M$ za $n\ge N$. Za $n\ge N+1$ potem $M=n-G_{G_{n-1}}=n-G_M$, torej $n=M+G_M$ za vse velike $n$, kar ni mogoče (leva stran raste, desna je konstantna).
(Točkovanje: a) 8, b) 12: indukcija 7, naraščanje 2, neomejenost 3.)

### 26. (2019/20, 7) ⭐
**a)** $b_n=\prod_{k=1}^n\left(1+\frac1{2^k}\right)$. $b_n=\left(1+\frac1{2^n}\right)b_{n-1}>b_{n-1}$: narašča. Omejenost: $\ln b_n=\sum_{k=1}^n\ln\left(1+\frac1{2^k}\right)<\sum_{k=1}^n\frac1{2^k}<1$, torej $b_n<e$. Po T19 konvergira; limito označimo z $b$.
**b)** Ker $\frac{a_{n+1}}{a_n}$ ne konvergira k 1, obstaja $t>0$, da je neskončno členov izven $(1-t,1+t)$. Večjih od $1+t$ je le končno mnogo (ker $\frac{a_{n+1}}{a_n}\le1+\frac1{2^n}\to1$), zato je neskončno mnogo $\frac{a_{n+1}}{a_n}<q:=1-t$.
$a_n=\frac{a_n}{a_{n-1}}\cdots\frac{a_2}{a_1}\cdot a_1$. Naj bo $f(n)$ število faktorjev, manjših od $q$. Te ocenimo s $q$, ostale z $1+\frac1{2^k}$; njihov produkt je $\le b_n\le b$. Torej
$$0<a_n\le q^{f(n)}\,b\,a_1.$$
Ker $f(n)\to\infty$, gre desna stran proti 0, po sendviču $a_n\to0$.

### 27. (2020/21, 5b) ⭐
**Ne.** Protiprimer: $c_n=1$, če je $n=2^k$ ($k\in\mathbb N_0$), sicer $c_n=0$. Če je $n$ potenca števila 2, je tudi $2n$, in obratno; zato $c_{2n}=c_n$ in $c_{2n}-c_n=0$ za vse $n$. Toda $(c_n)$ ima stekališči 0 in 1, zato ni konvergentno in ni Cauchyjevo (za $\varepsilon=\frac12$ in vsak $N$ obstajata $m=2^k\ge N$ in $n=2^k+1$ z $\lvert c_m-c_n\rvert=1$).

### 28. Izreci in dokaži
Primerjaj s teorijo v [[analiza/Lekcije/Lekcija 5 - Rekurzivna zaporedja in izreki o konvergenci|lekciji]] (T19, T30, T21, T22, T23). Pri T22 je omejenost potrebna: $0,1,0,2,0,3,\dots$ ima eno stekališče in divergira.

### 29. P/N trditve
- a) **P.** T21.
- b) **P.** T19.
- c) **P.** Pada in je navzdol omejeno z 0 (T19).
- d) **P.** T19.
- e) **N.** To ni Cauchyjev pogoj (manjka »za vse $m,n\ge N$«). $a_n=(-1)^n$: $a_1=a_3$, pogoj velja, zaporedje pa ni Cauchyjevo.
- f) **P.** To je Cauchyjev pogoj (T21).
- g) **P.** $\left(1+\frac1{n+1}\right)^n\to e$; konvergentno je Cauchyjevo.
- h) **N.** $\sqrt n$ je neomejeno, Cauchyjevo zaporedje pa je omejeno. (Ali: $\sqrt{4n}-\sqrt n=\sqrt n\ge1$.)
- i) **P.** $\sqrt[n]n\to1$.
- j) **P.** Prvi korak dokaza T21 (z $\varepsilon=1$).
- k) **P.** $0\le\frac{1+\cos n}{n^2}\le\frac2{n^2}\to0$; konvergentno je Cauchyjevo.
- l) **P.** T22.
- m) **N.** $0,1,0,2,0,3,\dots$
- n) **P.** Če $(a_n)$ narašča in $a_{n_k}\to L$, je za vsak $n$ neki $n_k\ge n$ in $a_n\le a_{n_k}\le L$. Navzgor omejeno ⇒ konvergira (T19).
- o) **N.** Harmonične vsote $H_n=1+\frac12+\dots+\frac1n$: $H_{n+1}-H_n=\frac1{n+1}<\frac1n$, a $H_{2n}-H_n\ge n\cdot\frac1{2n}=\frac12$, zato ni Cauchyjevo.
- p) **P.** Za $m>n$: $\lvert a_m-a_n\rvert\le\sum_{k=n}^{m-1}\frac1{2^k}<\frac1{2^{n-1}}$ (recept 5), torej Cauchyjevo in konvergentno.
