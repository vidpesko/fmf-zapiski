---
predmet: Analiza 1
tags: [analiza, rešitve]
---
# Podobne naloge: rešitve

← [[analiza/Testi/Podobne naloge|Podobne naloge]]

## 1a
$a_n=\frac{4n}{\sqrt{n^2+4n}+n}=\frac4{\sqrt{1+\frac4n}+1}\to2$. $\ b_n=n\left(\sqrt{3+\frac1n}-1\right)\to\infty$.
$\frac{a_n}2\to1$, $b_n\to\infty$: tip $1^\infty$, limita je $e^{\lim(\frac{a_n}2-1)b_n}$.
$a_n-2=\sqrt{n^2+4n}-(n+2)=\frac{n^2+4n-(n+2)^2}{\sqrt{n^2+4n}+n+2}=\frac{-4}{\sqrt{n^2+4n}+n+2}$, torej
$$\left(\tfrac{a_n}2-1\right)b_n=\frac{-2\left(\sqrt{3n^2+n}-n\right)}{\sqrt{n^2+4n}+n+2}=\frac{-2\left(\sqrt{3+\frac1n}-1\right)}{\sqrt{1+\frac4n}+1+\frac2n}\to\frac{-2(\sqrt3-1)}2=1-\sqrt3.$$
**Limita: $e^{1-\sqrt3}$.**

## 1b
- $\sqrt{n^2+n}-n=\frac n{\sqrt{n^2+n}+n}\to\frac12$: osnova **ne** gre proti 1. Od nekod je osnova $\le\frac34$, zato $0\le(\dots)^n\le\left(\frac34\right)^n\to0$. **Limita 0.**
- $2\sqrt{n^2+n}-2n\to1$: tip $1^\infty$. $2\sqrt{n^2+n}-2n-1=\frac{2n}{\sqrt{n^2+n}+n}-1=\frac{n-\sqrt{n^2+n}}{\sqrt{n^2+n}+n}=\frac{-n}{\left(\sqrt{n^2+n}+n\right)^2}$. Krat $n$: $\frac{-n^2}{(\sqrt{n^2+n}+n)^2}\to-\frac14$. **Limita $e^{-1/4}$.**

## 2a
$\frac{m^2+1}{m^2-3}=1+\frac4{m^2-3}$ ($m^2-3\ne0$ za cele $m$). Odvisno le od $m^2$:
- $m=0$: $-\frac13$; $m=\pm1$: $-1$; $m=\pm2$: $5$;
- $\lvert m\rvert\ge3$: $m^2-3\ge6>0$ in narašča, zato $1<1+\frac4{m^2-3}\le\frac53$.

Vsi elementi so v $[-1,5]$, $-1$ in $5$ sta v $A$. **$\min A=\inf A=-1$, $\max A=\sup A=5$.**

## 2b
Sodi $n$: $\frac n{n+1}\in[\frac23,1)$, narašča proti 1. Lihi $n$: $-\frac n{n+1}\in(-1,-\frac12]$, pada proti $-1$.
**$\sup A=1$:** (1) vsi elementi so $<1$. (2) Naj bo $\varepsilon>0$; za sod $n>\frac1\varepsilon$ (Arhimed) je $\frac n{n+1}=1-\frac1{n+1}>1-\varepsilon$. $1\notin A$, zato **max ne obstaja**.
**$\inf A=-1$:** (1) vsi elementi so $>-1$. (2) Za lih $n>\frac1\varepsilon$ je $-\frac n{n+1}=-1+\frac1{n+1}<-1+\varepsilon$. $-1\notin A$, zato **min ne obstaja**.

## 3a
**a)** Pomnoži z $\overline{w-1}$: $\frac{(w+1)(\bar w-1)}{\lvert w-1\rvert^2}=\frac{1-w+\bar w-1}{2-w-\bar w}=\frac{-2i\sin\varphi}{2-2\cos\varphi}=-i\frac{2\sin\frac\varphi2\cos\frac\varphi2}{2\sin^2\frac\varphi2}=-i\operatorname{ctg}\frac\varphi2$.

**b)** $z=1$ ni rešitev, zato delimo: $w^5=1$ za $w=\frac{z+1}{z-1}$, $w\ne1$ (ker $z+1\ne z-1$). $w_k=e^{2k\pi i/5}$, $k=1,2,3,4$. Iz $w=\frac{z+1}{z-1}$: $z=\frac{w+1}{w-1}=-i\operatorname{ctg}\frac{k\pi}5$ (po a). Štiri različne vrednosti ($\operatorname{ctg}$ je injektiven na $(0,\pi)$), enačba pa je stopnje 4 (glej c), zato so to natanko vse rešitve.

**c)** $(z+1)^5-(z-1)^5=2\left(5z^4+10z^2+1\right)=0$. Z $u=z^2$: $5u^2+10u+1=0$. Ker $z_k^2=-\operatorname{ctg}^2\frac{k\pi}5$ in $\operatorname{ctg}\frac{3\pi}5=-\operatorname{ctg}\frac{2\pi}5$, $\operatorname{ctg}\frac{4\pi}5=-\operatorname{ctg}\frac\pi5$, sta ničli $u_1=-\operatorname{ctg}^2\frac\pi5$, $u_2=-\operatorname{ctg}^2\frac{2\pi}5$. Vieta: $u_1+u_2=-\frac{10}5=-2$, torej $\operatorname{ctg}^2\frac\pi5+\operatorname{ctg}^2\frac{2\pi}5=2$. (Bonus: $u_1u_2=\frac15$.)

## 3b
$z=0$ je rešitev. Za $z=re^{i\varphi}\ne0$: $r^5e^{5i\varphi}=16re^{-i\varphi}$.
Absolutno: $r^4=16$, $r=2$. Koti: $5\varphi=-\varphi+2k\pi$, $\varphi=\frac{k\pi}3$, $k=0,\dots,5$.
**Rešitve:** $0$ in $2e^{ik\pi/3}$: $2,\ 1+i\sqrt3,\ -1+i\sqrt3,\ -2,\ -1-i\sqrt3,\ 1-i\sqrt3$ (7 rešitev).

## 4a
$C$ = navpične premice $\operatorname{Re}z=m$, $m\in\mathbb Z$.
- $i:\mathbb R\to C$, $i(x)=ix$ (premica $\operatorname{Re}z=0$); injektivna očitno.
- $j:C\to\mathbb R$, $j(m+iy)=m\pi+\arctan y\in(m\pi-\frac\pi2,m\pi+\frac\pi2)$. Zapis $z=m+iy$ je enoličen. Intervali za različne $m$ so disjunktni (odprti), zato $j(z)=j(z')$ ⇒ isti $m$ ⇒ $\arctan y=\arctan y'$ ⇒ $y=y'$.

Po CBS $\lvert C\rvert=\lvert\mathbb R\rvert$.

## 4b
$E$ = krožnice s polmerom $\frac13$ okoli celih števil; disjunktne (razdalja središč $1>\frac23$).
- $i(x)=\frac13e^{i\arctan x}$ (na krožnici okoli 0); kot v $(-\frac\pi2,\frac\pi2)$, injektivno.
- Vsak $z\in E$ enolično $z=k+\frac13e^{i\varphi}$, $k\in\mathbb Z$, $\varphi\in[0,2\pi)$. $j(z)=k+\frac\varphi{2\pi}\in[k,k+1)$. Disjunktni intervali + injektivnost na vsaki krožnici ⇒ $j$ injektivna.

## 5a
Kvocient $\frac{a_{k+1}}{a_k}=\frac{(k+1)^2}{3k^2}\le1\iff k+1\le\sqrt3\,k\iff k\ge\frac1{\sqrt3-1}\approx1{,}37$. Torej $a_1=\frac13<a_2=\frac49$ in od $k=2$ naprej zaporedje pada: **največji člen je $a_2=\frac49$**.
Za $n\ge2$ (izpostavi največjega, $n$ členov, vsi pozitivni):
$$\frac49=\sqrt[n]{a_2^n}\le b_n\le\sqrt[n]{n\cdot a_2^n}=\frac49\sqrt[n]n.$$
Ker $\sqrt[n]n\to1$, je po sendviču **$\lim b_n=\frac49$**.

## 5b
$c_n>0$, $\frac{c_{n+1}}{c_n}=\left(1+\frac1n\right)^{10}\cdot\frac23<1\iff n>\frac1{\sqrt[10]{3/2}-1}$. Od tam pada, navzdol omejeno z 0, zato konvergira (T19) k $L$. Iz $c_{n+1}=\left(1+\frac1n\right)^{10}\frac23c_n$: $L=\frac23L$, **$L=0$**.
