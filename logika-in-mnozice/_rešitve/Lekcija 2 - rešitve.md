---
tags: [lmn, rešitve]
---
# Lekcija 2: rešitve

Rešitve nalog 1–7 so povzete po uradnih rešitvah vaj (`LMN-vaje-1-rešitve.pdf`).

**1.** *(vaje 1.1)* Primeri; možnih je še veliko drugih.
- a) $\diamondsuit$
- b) $\bigl((),\heartsuit\bigr)$
- c) $\bigl((3,\heartsuit),\star\bigr)$
- d) $\bigl(3,(\heartsuit,\star)\bigr)$
- e) $(3,\heartsuit,\star)$
- f) $\bigl(1,\mathrm{in}_2(\star)\bigr)$
- g) $\mathrm{in}_2(1,\star)$ (element $A\times C$, označen z $\mathrm{in}_2$)
- h) preslikava $B\to A$: $\heartsuit\mapsto3$, $\diamondsuit\mapsto1$
- i) **prazna preslikava** $\emptyset\to A$ (edini element $A^\emptyset$)
- j) preslikava $B\to A+C$: $\heartsuit\mapsto\mathrm{in}_1(2)$, $\diamondsuit\mapsto\mathrm{in}_2(\star)$
- k) preslikava $A+B\to C$: $x\mapsto\star$ (edina, ker ima $C$ en element)

Pazi pri f) in g): pri f) je vsota **znotraj** para, pri g) je par **znotraj** oznake.

**2.** *(vaje 1.2)* $f(666)=666$, ker je največji delitelj vsakega $n\ge1$ kar $n$.
$f$ **ni dobro definirana**, ker je $0\in\mathbb N$: vsako naravno število deli $0$, zato bi moral biti $f(0)$ največje naravno število, ki pa ne obstaja. Prirejanje ni **celovito** (za $0$ ni vrednosti).
(Če bi bil $\mathbb N=\{1,2,\dots\}$, bi bila $f$ dobro definirana in enaka $\mathrm{id}_{\mathbb N}$.)

**3.** *(vaje 1.3)*
$$\min(\pi,\sqrt[3]{31}) = \begin{cases}\pi & \text{če } \pi\le\sqrt[3]{31}\\ \sqrt[3]{31} & \text{če } \sqrt[3]{31}\le\pi\end{cases} = \sqrt[3]{31},$$
ker je $\sqrt[3]{31}\approx3{,}14138$ malo manj kot $\pi\approx3{,}14159$ (oz. $31<\pi^3\approx31{,}006$).

**4.** *(vaje 1.4)*
$$\bigl(f\mapsto\min(f(0),f(1))\bigr)(x\mapsto3-2x) = \min\bigl(3-2\cdot0,\ 3-2\cdot1\bigr) = \min(3,1) = 1.$$

**5.** *(vaje 1.5)* Računaj od znotraj navzven.

Prvi izračun:
- $\psi(x\mapsto2x+1) = \bigl(n\mapsto(2n+1) + (2(2n+1)+1)\bigr) = (n\mapsto 6n+4)$
- $\theta(n\mapsto6n+4) = \bigl(k\mapsto 6k^2+4\bigr)$
- vstavi $7$: $6\cdot49+4 = \mathbf{298}$

Drugi izračun:
- $\theta(x\mapsto2x+1) = (k\mapsto 2k^2+1)$
- $\psi(k\mapsto2k^2+1) = \bigl(n\mapsto(2n^2+1) + (2(2n^2+1)^2+1)\bigr) = (n\mapsto 8n^4+10n^2+4)$
- vstavi $7$: $8\cdot2401+10\cdot49+4 = \mathbf{19702}$

Rezultata sta različna: $\theta\circ\psi\ne\psi\circ\theta$.

**6.** *(vaje 1.6)*
- a) **Natanko ena**: vsak $x\in A$ gre lahko samo v $()$. Predpis $x\mapsto()$. Torej $1^A\cong1$.
- b) **Toliko, kot je elementov $A$**: preslikava $f:1\to A$ je določena z eno vrednostjo $f(())\in A$. Natančneje $A^1\cong A$ z izomorfizmom $f\mapsto f(())$ in inverzom $x\mapsto\bigl(()\mapsto x\bigr)$.

**7.** *(vaje 1.7)*
- a) Npr. $(x,y)\mapsto(x,x,y)$.
  Ne deluje $(a,a)\mapsto(a,a,a)$: ni celovito (kam gre $(1,2)$?). Ne deluje $(x,y)\mapsto(x,y,x+y)$: na splošni množici $A$ ni seštevanja.
- b) Element $C^A$ je $f:A\to C$, rezultat mora biti preslikava $A\times B\to C$. Nastavek $f\mapsto\bigl((a,b)\mapsto\ ?\bigr)$, kjer je $?\in C$ sestavljen iz $f,a,b$: vzemi $f\mapsto\bigl((a,b)\mapsto f(a)\bigr)$, krajše $f\mapsto f\circ\mathrm{pr}_1$.
- c) Nastavek $f\mapsto(x\mapsto\ ?)$ z $?\in A$:
  - $f\mapsto(x\mapsto x)$, tj. $f\mapsto\mathrm{id}_A$ (konstantna)
  - $f\mapsto(x\mapsto f(x))$, tj. $f\mapsto f$ (identiteta na $A^A$)
  - $f\mapsto(x\mapsto f(f(x)))$, tj. $f\mapsto f\circ f$

  Niso nujno različne: če ima $A$ nič ali en element, ima $A^A$ en sam element, zato obstaja ena sama preslikava $A^A\to A^A$.

**8.** $2\times2\times2$: 8 · $2+2+2$: 6 · $2^3$: 8 · $3^2$: 9 · $1^{\mathbb N}$: 1 · $\emptyset^\emptyset$: 1 (prazna preslikava) · $(1+1)^\emptyset$: 1.

**9.**
- a) **Ni.** Ni enolično: $\tfrac12=\tfrac24$, a $f$ bi dala $1$ in $2$.
- b) **Je.** Vsak element $\mathbb N+\mathbb N$ je natanko oblike $\mathrm{in}_1(n)$ ali $\mathrm{in}_2(n)$.
- c) **Ni.** Pri $x=0$ se primera prekrivata in data različni vrednosti ($1\ne-1$), zato ni enolično.
- d) **Ni.** Ni celovito: manjka primer $(a,\mathrm{in}_2(c))$.

**10.**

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

**11.** $g\circ f$ z $g=(x\mapsto x+1)$, $f=(y\mapsto2y)$: $(g\circ f)(5)=g(f(5))=g(10)=11$.

**12.** Štirje elementi:
- $(a\mapsto\top, b\mapsto\top)$ ↔ $\{a,b\}$
- $(a\mapsto\top, b\mapsto\bot)$ ↔ $\{a\}$
- $(a\mapsto\bot, b\mapsto\top)$ ↔ $\{b\}$
- $(a\mapsto\bot, b\mapsto\bot)$ ↔ $\emptyset$

To je ideja izomorfizma $\mathcal P(A)\cong 2^A$.
