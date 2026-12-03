---
predmet: Analiza 1
tags: [analiza, rešitve, kolokvij]
---
# Kolokvij 2025/26: rešitve

← [[analiza/Testi/Kolokvij 2025-26|Kolokvij 2025-26]]

Po uradnih rešitvah (`1. Kolokvij/Stari kolokviji/ana1_2526/ana1_res_k25_1.pdf`), s točkovanjem.

---

## 1. naloga
**a)** Oglišča so orientirana v pozitivni smeri. Za stranico $zw$ (v vrstnem redu iz naloge) dobimo manjkajoči oglišči kvadrata z rotacijo za $\mp\frac\pi2$:
$z_1=z-i(w-z)$
$w_1=w+i(z-w)$

Središče kvadrata je razpolovišče diagonale $zw_1$:
$$s_{zw}=\tfrac12(z+w+iz-iw)$$

- $e=\frac12(a+b+ia-ib)=\frac52+\frac12i$
- $f=\frac12(b+c+ib-ic)=3+3i$
- $g=\frac12(c+d+ic-id)=\frac12+\frac72i$
- $h=\frac12(d+a+id-ia)=i$

**b)** Diagonali $eg$ in $fh$ se razpolavljata: $\frac12(e+g)=\frac12(f+h)=\frac32+2i$.
Sta pravokotni in enako dolgi: $g-e=-2+3i$, $h-f=-3-2i=i(g-e)$.
Štirikotnik, katerega diagonali se razpolavljata, sta pravokotni in enako dolgi, je kvadrat. ∎

(Na kolokviju je bilo dovolj sklicati se na nalogo z vaj: to je [[analiza/Lekcije/Lekcija 2 - Kompleksna števila|Lekcija 2]], naloga 28.)

**Točkovanje:** a) 10, b) 10.

---

## 2. naloga
**a)** Množimo s konjugiranim izrazom:
$a_n=\frac{(\sqrt{n^2+2n}-n)(\sqrt{n^2+2n}+n)}{\sqrt{n^2+2n}+n}=\frac{2n}{\sqrt{n^2+2n}+n}=\frac{2}{\sqrt{1+\frac2n}+1}\to1$

$b_n=n\left(\sqrt{2+\frac1n}-1\right)\to\infty$, ker je to produkt zaporedja, ki gre proti $\infty$, in zaporedja, ki gre proti $\sqrt2-1>0$.

**b)** Limita tipa $1^\infty$: $\lim a_n^{b_n}=e^{\lim(a_n-1)b_n}$.
$(a_n-1)b_n=(\sqrt{n^2+2n}-n-1)(\sqrt{2n^2+n}-n)$
$\sqrt{n^2+2n}-(n+1)=\frac{n^2+2n-(n+1)^2}{\sqrt{n^2+2n}+n+1}=\frac{-1}{\sqrt{n^2+2n}+n+1}$
$(a_n-1)b_n=\frac{-n}{\sqrt{n^2+2n}+n+1}\left(\sqrt{2+\tfrac1n}-1\right)\to\frac{-1}{2}(\sqrt2-1)=\frac{1-\sqrt2}2$

$$\lim_{n\to\infty}a_n^{b_n}=e^{\frac{1-\sqrt2}2}$$

**Točkovanje:** a) 6 + 6, b) 8.

---

## 3. naloga
$f(x)=\sqrt{x^2-2x+2}=\sqrt{(x-1)^2+1}$ (zgornja polovica hiperbole $y^2=(x-1)^2+1$).

- **Negibna točka:** $f(x)=x\iff x\ge0$ in $x^2-2x+2=x^2\iff x=1$.
- **Omejenost:** $f(x)\ge1$ za vse $x$, zato $a_n\ge1$ za vse $n\ge2$ (ne glede na $a$).
- **Monotonost:** za $x\ge1$ velja $f(x)\le x$ ($x\ge0$ in $x^2-2x+2\le x^2\iff x\ge1$). Torej za $n\ge2$: $a_{n+1}=f(a_n)\le a_n$, zaporedje od 2. člena naprej pada.
- **Sklep:** padajoče in navzdol omejeno ⟹ konvergentno. Limita $L$ zadošča $L=f(L)$, torej $L=1$, **za vsak $a\in\mathbb R$**.

Opomba iz uradnih rešitev: sama pajkova skica ni dovolj za vse točke. Utemeljiti je treba $f(x)\ge1$ in $f(x)\le x$ za $x\ge1$ ter iz tega sklepati na omejenost in monotonost.

**Točkovanje:** omejenost 8, padanje 8, konvergenca 4.

---

## 4. naloga
**a)** $\lvert A\rvert=\lvert\mathbb R\rvert$ (Cantor–Bernstein z dvema injekcijama).
Vsak $a\in A$ je določen z izbirami $\varepsilon_n\in\{-1,0,1\}$, kjer je $a_n=a_{n-1}+\frac{\varepsilon_n}{2^n}$.

- $f:A\to[0,1)$: $x_n=\varepsilon_n+1\in\{0,1,2\}$, $f(a)=0.x_1x_2x_3\ldots$ v **desetiškem** zapisu. Ker so števke le $0,1,2$, zapis nima repa samih devetk, zato različna zaporedja dajo različna števila: $f$ je injektivna.
- $g:[0,1)\to A$: $x=0.x_1x_2x_3\ldots$ v **dvojiškem** zapisu (ki se ne konča s samimi enicami), $g(x)=a$ z $a_0=1$, $a_n=a_{n-1}+\frac{x_n}{2^n}$. Različna $x$ dajo različna zaporedja: $g$ je injektivna.

Po Cantor–Bernsteinu $\lvert A\rvert=\lvert[0,1)\rvert=\lvert\mathbb R\rvert$.

**b)** $B=A$: vsako zaporedje iz $A$ je Cauchyjevo. Za $\varepsilon>0$ izberi $n_0$ z $\frac1{2^{n_0}}<\varepsilon$. Za $m\ge n\ge n_0$:
$\lvert a_m-a_n\rvert\le\lvert a_m-a_{m-1}\rvert+\dots+\lvert a_{n+1}-a_n\rvert\le\frac1{2^m}+\dots+\frac1{2^{n+1}}<\frac1{2^n}\le\frac1{2^{n_0}}<\varepsilon$.
Cauchyjevo ⟹ konvergentno, torej $B=A$ in $\lvert B\rvert=\lvert\mathbb R\rvert$.

$C$: naraščajoča so natanko zaporedja, kjer vedno prištejemo $0$ ali $\frac1{2^n}$. Slika $g$ iz a) leži v $C$, zato je $g:[0,1)\to C$ injektivna in $\lvert\mathbb R\rvert\le\lvert C\rvert$. Ker $C\subseteq A$, je $\lvert C\rvert\le\lvert\mathbb R\rvert$. Torej $\lvert C\rvert=\lvert\mathbb R\rvert$.

**Točkovanje:** a) 8, b) 6 + 6.

---

## 5. naloga (Matematika)
**a)** Pokazati moramo, da je $A=\left\{\frac{\sqrt x-\sqrt y}{\sqrt{x-y}}\;\middle|\;x>y>0\right\}$ navzgor omejena (zaradi simetrije lahko vzamemo $x>y$).
$\frac{\sqrt x-\sqrt y}{\sqrt{x-y}}=\frac{x-y}{(\sqrt x+\sqrt y)\sqrt{x-y}}=\frac{\sqrt{x-y}}{\sqrt x+\sqrt y}<\frac{\sqrt x}{\sqrt x}=1$
Torej $\lVert f\rVert_{\frac12}\le1$.
Za $x=n$, $y=1$: $\frac{\sqrt n-1}{\sqrt{n-1}}\le\lVert f\rVert_{\frac12}$ in $\lim\frac{\sqrt n-1}{\sqrt{n-1}}=1$, zato $\lVert f\rVert_{\frac12}\ge1$.
Sledi $\lVert f\rVert_{\frac12}=1$.

**b)** Za $x\ne y$ in $f(x)\ne f(y)$:
$$\frac{\lvert g(f(x))-g(f(y))\rvert}{\lvert x-y\rvert^{\alpha\beta}}=\frac{\lvert g(f(x))-g(f(y))\rvert}{\lvert f(x)-f(y)\rvert^\beta}\cdot\left(\frac{\lvert f(x)-f(y)\rvert}{\lvert x-y\rvert^\alpha}\right)^\beta\le\lVert g\rVert_\beta\lVert f\rVert_\alpha^\beta.$$
Če $f(x)=f(y)$, je levi ulomek $0$ in meja še vedno velja. Množica je navzgor omejena, zato supremum obstaja (Dedekindov aksiom): $g\circ f$ je $\alpha\beta$-Hölderjeva. ∎

**Točkovanje:** a) 12, b) 8.

*(Pedagoška različica: ista množica $A$; $\sup A=1$, $\inf A=0$ (z $x=n+1$, $y=n$ dobimo $\frac1{\sqrt{n+1}+\sqrt n}\to0$), $\max$ in $\min$ ne obstajata.)*

---

## Teoretični vprašanji
- **T1:** glej izrek T19 v [[analiza/Izreki in dokazi|Izreki in dokazi]] (bo tudi v lekciji 5).
- **T2:** glej izreka T2 in T3 v [[analiza/Lekcije/Lekcija 1 - Neenačbe, sup in inf, indukcija, iracionalnost|Lekciji 1]].
