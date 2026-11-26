---
tags: [lmn, rešitve]
---
# Lekcija 3: rešitve

Rešitve nalog 1–5 so povzete po uradnih rešitvah vaj (`LMN-vaje-1-rešitve.pdf`).

**1.** *(vaje 1.8)*
- a) Avtomorfizem = izomorfizem množice nase. Npr. $\mathrm{id}_{\mathbb R}$ (sam sebi inverz) in $x\mapsto x+1$ (inverz $x\mapsto x-1$). Deluje tudi vsaka nekonstantna linearna $x\mapsto ax+b$, $a\ne0$.
- b) Iščemo $f:\mathbb R\to(0,1)$ z limitama $0$ pri $-\infty$ in $1$ pri $+\infty$: raztegnjen in premaknjen arkus tangens.
  $$f(x) := \tfrac1\pi\arctan x+\tfrac12,\qquad g(y) := \tan\bigl(\pi(y-\tfrac12)\bigr).$$
  Inverz dobiš kot v srednji šoli: iz $y=f(x)$ izraziš $x$. (Spremenljivk ni treba zamenjati; $g$ lahko pišeš z $y$.)
- c) Ideja: $\mathrm{in}_1()$ gre v $0$, vse ostalo se premakne za ena.
  $$f(\mathrm{in}_1()) := 0,\quad f(\mathrm{in}_2(n)) := n+1;\qquad g(m) := \begin{cases}\mathrm{in}_1() & m=0\\ \mathrm{in}_2(m-1) & m\ne0\end{cases}$$
  - $g\circ f$: $g(f(\mathrm{in}_1())) = g(0) = \mathrm{in}_1()$ ✓; $g(f(\mathrm{in}_2 n)) = g(n+1) = \mathrm{in}_2(n)$, ker $n+1\ne0$ ✓.
  - $f\circ g$: če $m=0$: $f(\mathrm{in}_1()) = 0 = m$ ✓; če $m\ne0$: $f(\mathrm{in}_2(m-1)) = (m-1)+1 = m$ ✓.
- d) Prvi sumand na nenegativna, drugi na negativna števila.
  $$f(\mathrm{in}_1(n)) := n,\quad f(\mathrm{in}_2(n)) := -(n+1);\qquad g(m) := \begin{cases}\mathrm{in}_1(m) & m\ge0\\ \mathrm{in}_2(-m-1) & m<0\end{cases}$$
  - $g\circ f$: $g(n) = \mathrm{in}_1(n)$ ✓ (ker $n\ge0$); $g(-(n+1)) = \mathrm{in}_2(n+1-1) = \mathrm{in}_2(n)$ ✓ (ker $-(n+1)<0$).
  - $f\circ g$: če $m\ge0$: $f(\mathrm{in}_1 m) = m$ ✓; če $m<0$: $f(\mathrm{in}_2(-m-1)) = -(-m-1+1) = m$ ✓.

**2.** *(vaje 1.9)*
- a) **Je.** To je $x\mapsto2x$, inverz $y\mapsto\frac y2$.
- b) **Ni.** To je $x\mapsto0$; ni injektivna (vse gre v $0$), zato inverz ne bi bil enoličen.
- c) **Je.** Iz $u=x+y$, $v=x-y$ dobiš $x=\frac{u+v}2$, $y=\frac{u-v}2$, torej inverz $(u,v)\mapsto\bigl(\frac{u+v}2,\frac{u-v}2\bigr)$.
- d) **Ni.** Formula iz c) ne da celih števil (npr. $(1,2)\mapsto(\frac32,-\frac12)$). Še več, preslikava ni surjektivna: $x+y$ in $x-y$ se razlikujeta za $2y$, zato imata **enako parnost**. Par $(1,2)$ zato ni v sliki in inverz ne bi bil celovit.

**3.** *(vaje 1.10)*
- a) Strogo naraščajoče zaporedje $a$ opišeš z začetnim členom in razlikami (ki so pozitivne). Začetni člen je poljuben realen, zato ga pošlješ v pozitivna z $e^x$:
  $$f(a) := \Bigl(n\mapsto\begin{cases}e^{a_0} & n=0\\ a_n-a_{n-1} & n>0\end{cases}\Bigr),\qquad g(b) := \Bigl(m\mapsto \ln b_0+\sum_{k<m}b_{k+1}\Bigr).$$
  $g(f(a))_m = a_0+(a_1-a_0)+\dots+(a_m-a_{m-1}) = a_m$ (teleskopska vsota), $f(g(b))$ vrne $e^{\ln b_0}=b_0$ in razlike $b_n$.
- b) Stereografska projekcija: krožnica $S^1=\{(x,y)\mid x^2+y^2=1\}$ brez vrha $(0,1)$. Premica skozi $(0,1)$ in točko $(t,0)$ seka krožnico še v eni točki.
  $$f(t) := \Bigl(\frac{2t}{t^2+1},\ \frac{t^2-1}{t^2+1}\Bigr),\qquad g(x,y) := \frac{x}{1-y}.$$
  Preverjanje je računsko (pri $f(g(x,y))$ uporabiš $x^2+y^2=1$).

**4.** *(vaje 1.11)* Povsod: $f$ gre z leve na desno, $g$ z desne na levo.
- a) $f(\mathrm{in}_1 a) := \mathrm{in}_2 a$, $f(\mathrm{in}_2 b) := \mathrm{in}_1 b$; $g$ enako (zamenja oznaki nazaj). Preizkusa: $g(f(\mathrm{in}_1 a)) = g(\mathrm{in}_2 a) = \mathrm{in}_1 a$ ✓, $g(f(\mathrm{in}_2 b)) = \mathrm{in}_2 b$ ✓, in simetrično za $f\circ g$.
- b) Tri vrste elementov:
  - $f(\mathrm{in}_1(\mathrm{in}_1 a)) := \mathrm{in}_1 a$, $f(\mathrm{in}_1(\mathrm{in}_2 b)) := \mathrm{in}_2(\mathrm{in}_1 b)$, $f(\mathrm{in}_2 c) := \mathrm{in}_2(\mathrm{in}_2 c)$
  - $g(\mathrm{in}_1 a) := \mathrm{in}_1(\mathrm{in}_1 a)$, $g(\mathrm{in}_2(\mathrm{in}_1 b)) := \mathrm{in}_1(\mathrm{in}_2 b)$, $g(\mathrm{in}_2(\mathrm{in}_2 c)) := \mathrm{in}_2 c$
  - Preizkus: v vsakem od treh primerov $g(f(\cdot))$ in $f(g(\cdot))$ vrne isti element (6 vrstic, vse neposredno iz definicij).
- c) Zgled 2: $f(a,\mathrm{in}_1 b) := \mathrm{in}_1(a,b)$, $f(a,\mathrm{in}_2 c) := \mathrm{in}_2(a,c)$; $g(\mathrm{in}_1(a,b)) := (a,\mathrm{in}_1 b)$, $g(\mathrm{in}_2(a,c)) := (a,\mathrm{in}_2 c)$. Oba preizkusa po dveh primerih.
- d) Zgled 3: $f(h) := h(())$, $g(a) := (()\mapsto a)$.
  $g(f(h)) = (()\mapsto h(())) = h$ (ekstenzionalnost: $1$ ima en element), $f(g(a)) = (()\mapsto a)(()) = a$ ✓.
- e) Zgled 5: $f(h) := (h(\bot),h(\top))$, $g(x,y) := (\bot\mapsto x,\ \top\mapsto y)$.
  $g(f(h)) = (\bot\mapsto h(\bot),\ \top\mapsto h(\top)) = h$ (ujemata se na $\bot$ in $\top$), $f(g(x,y)) = (x,y)$ ✓.
- f) $f(h) := ()$, $g(()) := $ prazna preslikava $\emptyset\to A$.
  $g(f(h)) = $ prazna preslikava $= h$, ker iz $\emptyset$ v $A$ obstaja **ena sama** preslikava. $f(g(())) = ()$ ✓.
- g) Zgled 4: $f(h) := \bigl(a\mapsto h(\mathrm{in}_1 a),\ b\mapsto h(\mathrm{in}_2 b)\bigr)$, $g(k,l) := \bigl(\mathrm{in}_1 a\mapsto k(a),\ \mathrm{in}_2 b\mapsto l(b)\bigr)$.
  $g(f(h))$ se s $h$ ujema na $\mathrm{in}_1 a$ in na $\mathrm{in}_2 b$, torej $=h$; $f(g(k,l)) = (a\mapsto k(a),\ b\mapsto l(b)) = (k,l)$ ✓.
- h) $f(h) := (\mathrm{pr}_1\circ h,\ \mathrm{pr}_2\circ h)$, $g(k,l) := \bigl(a\mapsto(k(a),l(a))\bigr)$.
  $g(f(h)) = \bigl(a\mapsto(\mathrm{pr}_1 h(a),\mathrm{pr}_2 h(a))\bigr) = (a\mapsto h(a)) = h$; $f(g(k,l)) = \bigl(a\mapsto k(a),\ a\mapsto l(a)\bigr) = (k,l)$ ✓.

**5.** *(vaje 1.12)* Ker je $f$ izomorfizem, obstaja $f^{-1}:B\to A$.
- Za $\varphi:A^C\to B^C$, $\varphi(g) := f\circ g$ je inverz $\psi(k) := f^{-1}\circ k$:
  - $\psi(\varphi(g)) = f^{-1}\circ(f\circ g) = (f^{-1}\circ f)\circ g = \mathrm{id}_A\circ g = g$ ✓
  - $\varphi(\psi(k)) = f\circ(f^{-1}\circ k) = (f\circ f^{-1})\circ k = \mathrm{id}_B\circ k = k$ ✓
- Za $h\mapsto h\circ f$ ($C^B\to C^A$) je inverz $l\mapsto l\circ f^{-1}$:
  - $(h\circ f)\circ f^{-1} = h\circ\mathrm{id}_B = h$ ✓
  - $(l\circ f^{-1})\circ f = l\circ\mathrm{id}_A = l$ ✓

---

**6. $A^{1+B}\cong A^B\times A$** (števila: $a^{1+b}=a^b\cdot a$)
$$f(h) := \bigl(b\mapsto h(\mathrm{in}_2 b),\ h(\mathrm{in}_1 ())\bigr)$$
$$g(k,a) := \bigl(\mathrm{in}_1(t)\mapsto a,\ \mathrm{in}_2(b)\mapsto k(b)\bigr)$$
- $f\circ g$: $f(g(k,a)) = \bigl(b\mapsto g(k,a)(\mathrm{in}_2 b),\ g(k,a)(\mathrm{in}_1())\bigr) = (b\mapsto k(b),\ a) = (k,a)$. ✓
- $g\circ f$: naj bo $h\in A^{1+B}$. Preverimo vrednosti $g(f(h))$ na obeh vrstah elementov $1+B$:
  $g(f(h))(\mathrm{in}_1 t) = h(\mathrm{in}_1())$, in ker je $t=()$, je to $h(\mathrm{in}_1 t)$. ✓
  $g(f(h))(\mathrm{in}_2 b) = (b'\mapsto h(\mathrm{in}_2 b'))(b) = h(\mathrm{in}_2 b)$. ✓
  Po ekstenzionalnosti $g(f(h))=h$.

---

**7. $A\times(A+1)\cong A^2+A$** (števila: $a(a+1)=a^2+a$)
$$f(a,\mathrm{in}_1(a')) := \mathrm{in}_1(\top\mapsto a,\ \bot\mapsto a'),\qquad f(a,\mathrm{in}_2(())) := \mathrm{in}_2(a)$$
$$g(\mathrm{in}_1(h)) := (h(\top),\ \mathrm{in}_1(h(\bot))),\qquad g(\mathrm{in}_2(a)) := (a,\ \mathrm{in}_2(()))$$
- $g\circ f$: primer $(a,\mathrm{in}_1 a')$: $g(\mathrm{in}_1(\top\mapsto a,\bot\mapsto a')) = (a,\mathrm{in}_1 a')$ ✓. Primer $(a,\mathrm{in}_2())$: $g(\mathrm{in}_2 a) = (a,\mathrm{in}_2())$ ✓.
- $f\circ g$: primer $\mathrm{in}_1(h)$: $f(h(\top),\mathrm{in}_1 h(\bot)) = \mathrm{in}_1(\top\mapsto h(\top),\bot\mapsto h(\bot)) = \mathrm{in}_1(h)$, ker se preslikavi ujemata na $\top$ in $\bot$ (ekstenzionalnost) ✓. Primer $\mathrm{in}_2(a)$: $f(a,\mathrm{in}_2()) = \mathrm{in}_2(a)$ ✓.

(Če $A^2$ razumeš kot $A\times A$, je rešitev enaka, le z $(a,a')$ namesto $(\top\mapsto a,\bot\mapsto a')$.)

---

**8. $\mathbb R^{\mathbb N}\cong\mathbb R\times\mathbb R^{\mathbb N}$**
- $g\circ f$: naj bo $a\in\mathbb R^{\mathbb N}$. $g(f(a)) = g(a(0), a\circ s)$. Ekstenzionalnost, naj bo $n\in\mathbb N$:
  če $n=0$: $g(a(0),a\circ s)(0) = a(0)$ ✓;
  če $n>0$: $g(a(0),a\circ s)(n) = (a\circ s)(n-1) = a(n-1+1) = a(n)$ ✓.
- $f\circ g$: naj bo $(x,b)$. $f(g(x,b)) = \bigl(g(x,b)(0),\ g(x,b)\circ s\bigr) = (x,\ g(x,b)\circ s)$.
  Za vsak $n$: $(g(x,b)\circ s)(n) = g(x,b)(n+1) = b(n+1-1) = b(n)$, ker je $n+1>0$. Torej $g(x,b)\circ s=b$ in $f(g(x,b)) = (x,b)$ ✓.

---

**9. $(X+Y)\times(X\setminus Y)\cong(X\times X)\setminus(Y\times Y)$**
$$f(\mathrm{in}_1(x), z) := (x,z),\qquad f(\mathrm{in}_2(y), z) := (z,y)$$
Dobro definirano: $z\notin Y$, zato $(x,z)\notin Y\times Y$ in $(z,y)\notin Y\times Y$ ✓.

$g(u,v)$ za $(u,v)\in X\times X$, $(u,v)\notin Y\times Y$:
- če $v\notin Y$: $g(u,v) := (\mathrm{in}_1(u),\ v)$ (res $v\in X\setminus Y$ ✓);
- če $v\in Y$: potem $u\notin Y$ (sicer bi bil $(u,v)\in Y\times Y$), in $g(u,v) := (\mathrm{in}_2(v),\ u)$ ✓.

Primera se ne prekrivata in pokrijeta vse, zato je $g$ dobro definirana.
- $g\circ f$: $g(f(\mathrm{in}_1 x,z)) = g(x,z)$, $z\notin Y$, torej $(\mathrm{in}_1 x,z)$ ✓. $g(f(\mathrm{in}_2 y,z)) = g(z,y)$, $y\in Y$, torej $(\mathrm{in}_2 y,z)$ ✓.
- $f\circ g$: če $v\notin Y$: $f(\mathrm{in}_1 u,v)=(u,v)$ ✓. Če $v\in Y$: $f(\mathrm{in}_2 v,u)=(u,v)$ ✓.
