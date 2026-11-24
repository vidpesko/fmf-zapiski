---
tags: [lmn, rešitve]
---
# Lekcija 3: rešitve

Naloge 1–4: uradne rešitve v `LMN-vaje-1-rešitve.pdf`. Kratko za 1.9: (a) da, (b) ne (vse slika v $0$), (c) da, (d) ne (npr. $(1,0)$ ni v sliki, ker imata $x+y$ in $x-y$ vedno enako parnost).

---

**5. $A^{1+B}\cong A^B\times A$** (števila: $a^{1+b}=a^b\cdot a$)
$$f(h) := \bigl(b\mapsto h(\mathrm{in}_2 b),\ h(\mathrm{in}_1 ())\bigr)$$
$$g(k,a) := \bigl(\mathrm{in}_1(t)\mapsto a,\ \mathrm{in}_2(b)\mapsto k(b)\bigr)$$
- $f\circ g$: $f(g(k,a)) = \bigl(b\mapsto g(k,a)(\mathrm{in}_2 b),\ g(k,a)(\mathrm{in}_1())\bigr) = (b\mapsto k(b),\ a) = (k,a)$. ✓
- $g\circ f$: naj bo $h\in A^{1+B}$. Preverimo vrednosti $g(f(h))$ na obeh vrstah elementov $1+B$:
  $g(f(h))(\mathrm{in}_1 t) = h(\mathrm{in}_1())$, in ker je $t=()$, je to $h(\mathrm{in}_1 t)$. ✓
  $g(f(h))(\mathrm{in}_2 b) = (b'\mapsto h(\mathrm{in}_2 b'))(b) = h(\mathrm{in}_2 b)$. ✓
  Po ekstenzionalnosti $g(f(h))=h$.

---

**6. $A\times(A+1)\cong A^2+A$** (števila: $a(a+1)=a^2+a$)
$$f(a,\mathrm{in}_1(a')) := \mathrm{in}_1(\top\mapsto a,\ \bot\mapsto a'),\qquad f(a,\mathrm{in}_2(())) := \mathrm{in}_2(a)$$
$$g(\mathrm{in}_1(h)) := (h(\top),\ \mathrm{in}_1(h(\bot))),\qquad g(\mathrm{in}_2(a)) := (a,\ \mathrm{in}_2(()))$$
- $g\circ f$: primer $(a,\mathrm{in}_1 a')$: $g(\mathrm{in}_1(\top\mapsto a,\bot\mapsto a')) = (a,\mathrm{in}_1 a')$ ✓. Primer $(a,\mathrm{in}_2())$: $g(\mathrm{in}_2 a) = (a,\mathrm{in}_2())$ ✓.
- $f\circ g$: primer $\mathrm{in}_1(h)$: $f(h(\top),\mathrm{in}_1 h(\bot)) = \mathrm{in}_1(\top\mapsto h(\top),\bot\mapsto h(\bot)) = \mathrm{in}_1(h)$, ker se preslikavi ujemata na $\top$ in $\bot$ (ekstenzionalnost) ✓. Primer $\mathrm{in}_2(a)$: $f(a,\mathrm{in}_2()) = \mathrm{in}_2(a)$ ✓.

(Če $A^2$ razumeš kot $A\times A$, je rešitev enaka, le z $(a,a')$ namesto $(\top\mapsto a,\bot\mapsto a')$.)

---

**7. $\mathbb R^{\mathbb N}\cong\mathbb R\times\mathbb R^{\mathbb N}$**
- $g\circ f$: naj bo $a\in\mathbb R^{\mathbb N}$. $g(f(a)) = g(a(0), a\circ s)$. Ekstenzionalnost, naj bo $n\in\mathbb N$:
  če $n=0$: $g(a(0),a\circ s)(0) = a(0)$ ✓;
  če $n>0$: $g(a(0),a\circ s)(n) = (a\circ s)(n-1) = a(n-1+1) = a(n)$ ✓.
- $f\circ g$: naj bo $(x,b)$. $f(g(x,b)) = \bigl(g(x,b)(0),\ g(x,b)\circ s\bigr) = (x,\ g(x,b)\circ s)$.
  Za vsak $n$: $(g(x,b)\circ s)(n) = g(x,b)(n+1) = b(n+1-1) = b(n)$, ker je $n+1>0$. Torej $g(x,b)\circ s=b$ in $f(g(x,b)) = (x,b)$ ✓.

---

**8. $(X+Y)\times(X\setminus Y)\cong(X\times X)\setminus(Y\times Y)$**
$$f(\mathrm{in}_1(x), z) := (x,z),\qquad f(\mathrm{in}_2(y), z) := (z,y)$$
Dobro definirano: $z\notin Y$, zato $(x,z)\notin Y\times Y$ in $(z,y)\notin Y\times Y$ ✓.

$g(u,v)$ za $(u,v)\in X\times X$, $(u,v)\notin Y\times Y$:
- če $v\notin Y$: $g(u,v) := (\mathrm{in}_1(u),\ v)$ (res $v\in X\setminus Y$ ✓);
- če $v\in Y$: potem $u\notin Y$ (sicer bi bil $(u,v)\in Y\times Y$), in $g(u,v) := (\mathrm{in}_2(v),\ u)$ ✓.

Primera se ne prekrivata in pokrijeta vse, zato je $g$ dobro definirana.
- $g\circ f$: $g(f(\mathrm{in}_1 x,z)) = g(x,z)$, $z\notin Y$, torej $(\mathrm{in}_1 x,z)$ ✓. $g(f(\mathrm{in}_2 y,z)) = g(z,y)$, $y\in Y$, torej $(\mathrm{in}_2 y,z)$ ✓.
- $f\circ g$: če $v\notin Y$: $f(\mathrm{in}_1 u,v)=(u,v)$ ✓. Če $v\in Y$: $f(\mathrm{in}_2 v,u)=(u,v)$ ✓.
