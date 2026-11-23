---
tags: [lmn, rešitve]
---
# Lekcija 2: rešitve

Naloge 1–5: uradne rešitve v `LMN-vaje-1-rešitve.pdf`. Kratki odgovori za preverjanje: 1.2 $f(666)=666$, ni dobro definirana zaradi $0$ · 1.3 $\sqrt[3]{31}$ · 1.4 $1$ · 1.5 prvi izračun $298$ · 1.6 a) ena, b) toliko kot je elementov $A$.

**6.** $2\times2\times2$: 8 · $2+2+2$: 6 · $2^3$: 8 · $3^2$: 9 · $1^{\mathbb N}$: 1 · $\emptyset^\emptyset$: 1 (prazna preslikava) · $(1+1)^\emptyset$: 1.

**7.**
a) **Ni.** Ni enolično: $\tfrac12=\tfrac24$, a $f$ bi dala $1$ in $2$.
b) **Je.** Vsak element $\mathbb N+\mathbb N$ je natanko oblike $\mathrm{in}_1(n)$ ali $\mathrm{in}_2(n)$.
c) **Ni.** Pri $x=0$ se primera prekrivata in data različni vrednosti ($1\ne-1$), zato ni enolično.
d) **Ni.** Ni celovito: manjka primer $(a,\mathrm{in}_2(c))$.

**8.**
| element | množica |
|---|---|
| $\pi$ | $\mathbb R$ |
| $(x\mapsto\pi)$ | $\mathbb R^{\mathbb R}$ |
| $(\pi,e)$ | $\mathbb R\times\mathbb R$ |
| $(x\mapsto e^x)(\pi)$ | $\mathbb R$ (to je število $e^\pi$) |
| $(f\mapsto f(\pi))$ | $\mathbb R^{(\mathbb R^{\mathbb R})}$ |
| $(f\mapsto f(\pi))(x\mapsto\pi)$ | $\mathbb R$ (to je $\pi$) |
| $\mathrm{in}_2(\pi)$ | $\mathbb R+\mathbb R$ |
| $(\mathrm{in}_1(x)\mapsto\pi,\ \mathrm{in}_2(y)\mapsto e)$ | $\mathbb R^{\mathbb R+\mathbb R}$ |
| $x\mapsto(y\mapsto x+y)$ | $(\mathbb R^{\mathbb R})^{\mathbb R}$ |

**9.** $g\circ f$ z $g=(x\mapsto x+1)$, $f=(y\mapsto2y)$: $(g\circ f)(5)=g(f(5))=g(10)=11$.

**10.** Štirje elementi:
- $(a\mapsto\top, b\mapsto\top)$ ↔ $\{a,b\}$
- $(a\mapsto\top, b\mapsto\bot)$ ↔ $\{a\}$
- $(a\mapsto\bot, b\mapsto\top)$ ↔ $\{b\}$
- $(a\mapsto\bot, b\mapsto\bot)$ ↔ $\emptyset$

To je ideja izomorfizma $\mathcal P(A)\cong 2^A$.
