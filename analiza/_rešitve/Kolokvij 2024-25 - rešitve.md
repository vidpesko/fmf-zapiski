---
predmet: Analiza 1
tags: [analiza, kolokvij, rešitve]
---
# Kolokvij 2024/25: rešitve (uradne, s točkovanjem)

← [[analiza/Testi/Kolokvij 2024-25|Kolokvij 2024-25]]

## 1. naloga
Najprej rešimo neenačbo za realne $q$, racionalnost upoštevamo na koncu.

$q^2-2q-1<0$ za $q\in(1-\sqrt2,1+\sqrt2)$, sicer $\ge0$.

**Primer 1:** $q\in(-\infty,1-\sqrt2]\cup[1+\sqrt2,\infty)$. Neenačba $q^2-2q-1\le1$, tj. $q^2-2q-2\le0$, ima rešitev $q\in[1-\sqrt3,1+\sqrt3]$. Presek s pogojem primera:
$$R_1=[1-\sqrt3,1-\sqrt2]\cup[1+\sqrt2,1+\sqrt3].$$
**Primer 2:** $q\in(1-\sqrt2,1+\sqrt2)$. Neenačba $-(q^2-2q-1)\le1$, tj. $q^2-2q\ge0$, ima rešitev $q\in(-\infty,0]\cup[2,\infty)$. Presek:
$$R_2=(1-\sqrt2,0]\cup[2,1+\sqrt2).$$
Torej
$$A=\big([1-\sqrt3,0]\cup[2,1+\sqrt3]\big)\cap\mathbb Q.$$
$\inf A=1-\sqrt3$, $\sup A=1+\sqrt3$ (ker je $\mathbb Q$ gosta v $\mathbb R$, so v $A$ racionalna števila poljubno blizu krajišč). Ker $1\pm\sqrt3\notin\mathbb Q$, nista v $A$, zato **$\min A$ in $\max A$ ne obstajata**.

*Točkovanje:* rešitev neenačbe 12, $\inf$ in $\sup$ 4, dokaz, da min in max ne obstajata, 4.

## 2. naloga
Kvocient:
$$\frac{a_{n+1}}{a_n}=\frac{(n+1)^{2024}}{2024^{n+1}}\cdot\frac{2024^n}{n^{2024}}=\frac{\left(1+\frac1n\right)^{2024}}{2024}.$$
To je $<1\iff\left(1+\frac1n\right)^{2024}<2024\iff n>\frac1{\sqrt[2024]{2024}-1}$. Naj bo $N$ najmanjše naravno število s tem pogojem. Od $N$ naprej zaporedje **pada**, vsi členi so pozitivni, torej je navzdol omejeno z 0. Po izreku o monotonih zaporedjih (T19) konvergira, recimo k $a$.

Rekurzivno: $a_{n+1}=\frac{(1+\frac1n)^{2024}}{2024}a_n$. V limiti ($\lim(1+\frac1n)^{2024}=1$, $\lim a_{n+1}=\lim a_n=a$):
$$a=\frac a{2024}\ \Rightarrow\ a=0.$$
**Sklep:** $\lim\frac{n^{2024}}{2024^n}=0$.

*Točkovanje:* pada od nekod dalje 10, konvergentnost 5, limita 5.

## 3. naloga
Pišimo $z=\lvert z\rvert e^{i\varphi}$. Po De Moivru $z^3=\lvert z\rvert^3e^{3i\varphi}$. Desna stran $\lvert z\rvert+6$ je pozitivno realno število s kotom $0$:
$$\lvert z\rvert^3e^{3i\varphi}=(\lvert z\rvert+6)e^{i(0+2k\pi)}.$$
**Absolutni vrednosti:** $\lvert z\rvert^3=\lvert z\rvert+6$, tj. $r^3-r-6=0$, $(r-2)(r^2+2r+3)=0$. Drugi faktor nima realnih ničel, zato $\lvert z\rvert=2$.
**Koti:** $3\varphi=2k\pi$, različne rešitve za $k\in\{0,1,2\}$.
$$z_k=2e^{\frac{2k\pi i}3}:\qquad z_0=2,\quad z_1=-1+i\sqrt3,\quad z_2=-1-i\sqrt3.$$

*Točkovanje:* Eulerjeva oblika 6, absolutna vrednost 6, koti 6, rešitve 2.

## 4. naloga
$B$ je unija koncentričnih krožnic s središčem $0$ in polmeri $1,2,3,\dots$ ter točke $0$.

**$i:\mathbb R\to B$:** $i(x)=e^{i\arctan x}$. Slika leži na enotski krožnici ($\lvert i(x)\rvert=1\in\mathbb Z$). Injektivna: $\arctan$ je injektiven z vrednostmi v $(-\frac\pi2,\frac\pi2)$, kota iz tega intervala se razlikujeta za manj kot $2\pi$, zato različna kota dasta različni točki.

**$j:B\to\mathbb R$:** vsak $z\ne0$ zapišemo enolično kot $z=\lvert z\rvert e^{i\varphi}$, $\varphi\in[0,2\pi)$.
$$j(z)=\begin{cases}0;&z=0,\\ \lvert z\rvert-\frac\varphi{2\pi};&z\ne0.\end{cases}$$
Injektivnost: za $\lvert z\rvert=m\in\mathbb N$ je $j(z)\in(m-1,m]$; ti intervali so za različne $m$ disjunktni in ne vsebujejo 0. Znotraj iste krožnice je $\varphi\mapsto m-\frac\varphi{2\pi}$ injektivna. Torej je $j$ injektivna.

*(Po CBS sledi še $\lvert B\rvert=\lvert\mathbb R\rvert$.)*

*Točkovanje:* skica 5, $i$ 5, $j$ 10.

## 5. naloga
Označimo $a_n(A)=\frac{\lvert A\cap\{1,\dots,n\}\rvert}n$.

**a)** Ker je $A_1\subseteq A_1\cup A_2$, je $a_n(A_1)\le a_n(A_1\cup A_2)$ za vsak $n$; v limiti $d(A_1)\le d(A_1\cup A_2)$. Enako za $A_2$, zato $\max\{d(A_1),d(A_2)\}\le d(A_1\cup A_2)$.
Ker je $\lvert(A_1\cup A_2)\cap\{1..n\}\rvert\le\lvert A_1\cap\{1..n\}\rvert+\lvert A_2\cap\{1..n\}\rvert$, je $a_n(A_1\cup A_2)\le a_n(A_1)+a_n(A_2)$; v limiti $d(A_1\cup A_2)\le d(A_1)+d(A_2)$.

**b)** $A_0=\{1,\dots,10\}$, $A_k=\{10^{2k}+1,\dots,10^{2k+1}\}$ za $k\in\mathbb N$, $A=\bigcup_kA_k$ (bloki, ki se izmenjujejo z enako dolgimi »luknjami«, vsak 10-krat daljši od prejšnjega). Potem
$$a_{10^{2k}}(A)\le\frac1{10},\qquad a_{10^{2k+1}}(A)\ge\frac9{10}.$$
Dve podzaporedji z različnima »nivojema«, zato $(a_n)$ ni Cauchyjevo in ne konvergira.

**c)** $0\le a_n\le1$, zato je zaporedje omejeno in $E\subseteq[\inf E,\sup E]$; $\inf E$ in $\sup E$ sta stekališči (s predavanj). Dokazati je treba, da je vsak $s\in(\inf E,\sup E)$ stekališče.

*Ključna ocena:* $\sigma_n=\lvert A\cap\{1..n\}\rvert$, $\sigma_{n+1}-\sigma_n\in\{0,1\}$.
- Če $\sigma_{n+1}=\sigma_n$: $\lvert a_{n+1}-a_n\rvert=\frac{\sigma_n}{n(n+1)}\le\frac1{n+1}$.
- Če $\sigma_{n+1}=\sigma_n+1$: $\lvert a_{n+1}-a_n\rvert=\frac{n-\sigma_n}{n(n+1)}\le\frac1{n+1}$.

*Protislovje:* recimo, da $s$ ni stekališče. Potem obstaja $\varepsilon>0$, da je v $(s-\varepsilon,s+\varepsilon)$ le končno členov; z zmanjšanjem $\varepsilon$ in velikim $N$ dosežemo, da za $n>N$ ni členov v $(s-\varepsilon,s)$ in da je $\frac1N<\varepsilon$. Ker sta $\inf E$, $\sup E$ stekališči, obstajata $n_2>n_1>N$ z $a_{n_1}<s-\varepsilon$ in $a_{n_2}>s$. Naj bo $j$ največji indeks v $[n_1,n_2)$ z $a_j<s-\varepsilon$. Potem $a_{j+1}\ge s$ in $\lvert a_{j+1}-a_j\rvert>\varepsilon>\frac1N>\frac1{j+1}$, kar je v protislovju z oceno. Torej je $s$ stekališče in $E=[\inf E,\sup E]$.

*(Ideja: koraki zaporedja gredo proti 0, zato zaporedje ne more »preskočiti« intervala med dvema stekališčema, ampak gre skozi vse vmes. Isto kot DN 8.4 v [[analiza/Lekcije/Lekcija 4 - Limite zaporedij|lekciji 4]], naloga 28.)*

*Točkovanje:* a) 5, b) 5, ocena $\lvert a_{n+1}-a_n\rvert\le\frac1{n+1}$ 5, $E=[\inf E,\sup E]$ 5.
