---
predmet: Analiza 1
tags: [analiza, kolokvij, priprava]
---
# Priprava na kolokvij (vaje)

← [[analiza/Plan|Plan]] · zapiski z vaj: `_viri/Priprava na kolokvij (vaje).pdf`

> **Pred kolokvijem še enkrat preglej vseh 5 nalog.** Asistent jih je izbral za pripravo; vsaj dve sta dobesedno iz lanskih kolokvijev, zato bo letošnji verjetno zelo podoben.

| # | Naloga | Od kod | Recept |
|---|---|---|---|
| 1 | $a_n=\sqrt{n^2+2n}-n$, $b_n=\sqrt{2n^2+n}-n$: $\lim a_n$, $\lim b_n$, $\lim a_n^{b_n}$ | **kolokvij 2025/26, 2.** | konjugirano; $1^\infty$: $e^{\lim(a_n-1)b_n}$ |
| 2 | $A=\left\{\frac{m^2-4}{m^2-2}\mid m\in\mathbb Z\right\}$: min, max, inf, sup | | $1-\frac2{m^2-2}$, graf + celi $m$; utemelji vsako vrednost |
| 3 | a) $i\frac{e^{i\varphi}+1}{e^{i\varphi}-1}=\operatorname{ctg}\frac\varphi2$; b) $(z+i)^7+(z-i)^7=0$ ⇒ $z_k=\operatorname{ctg}\frac{(1+2k)\pi}{14}$; c) Vieta: $\operatorname{ctg}^2\frac\pi{14}+\operatorname{ctg}^2\frac{3\pi}{14}+\operatorname{ctg}^2\frac{5\pi}{14}=21$ | | $w=\frac{z+i}{z-i}$, $w^7=-1$; binom, $z^6-21z^4+35z^2-7=0$, $w=z^2$ |
| 4 | $B=\{z\in\mathbb C\mid\lvert z\rvert\in\mathbb Z\}$: injekciji $\mathbb R\to B$, $B\to\mathbb R$ | **kolokvij 2024/25, 4.** | $e^{i\arctan x}$; $j(z)=r-1+\frac\varphi{2\pi}$, $\varphi\in(0,2\pi]$ |
| 5 | $a_k=\frac k{2^k}$, $b_n=\frac{a_1^n+\dots+a_n^n}n$: konvergenca, limita | kolokvij 2018/19, 5b ([[analiza/Lekcije/Lekcija 4 - Limite zaporedij\|L4]] 25) | $a_k$ pada ⇒ $0\le b_n\le a_1^n$, sendvič |

**Pozor pri 4:** kot mora pokriti celo krožnico: $\varphi\in(0,2\pi]$ ali $[0,2\pi)$, ne odprt $(0,2\pi)$ (sicer manjka točka $z=r$).
