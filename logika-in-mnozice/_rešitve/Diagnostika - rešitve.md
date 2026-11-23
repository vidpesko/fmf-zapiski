---
tags: [lmn, rešitve]
---
# Diagnostika: rešitve (ne odpiraj pred oddajo!)

**1a)** Zgornja polovica ($p=\top$): ⊤⊤⊤⊥ = $q\vee r$. Spodnja ($p=\bot$): ⊤⊤⊥⊤ = $r\Rightarrow q$. Ni oblike »$X$ / $\top$«, zato razdeli po $q$: pri $q=\top$ je vse ⊤; pri $q=\bot$ vrstice $(p,r)$: ⊤⊤→⊤, ⊤⊥→⊥, ⊥⊤→⊥, ⊥⊥→⊤ = $p\Leftrightarrow r$. Torej
$$V = q\vee(p\Leftrightarrow r).$$
**1b)** Vrstici z ⊥: $(\top,\bot,\bot)$ in $(\bot,\bot,\top)$. KNO: $(\neg p\vee q\vee r)\wedge(p\vee q\vee\neg r)$.

**2)** Da. Protiprimer bi zahteval levo stran ⊤ in desno ⊥. Desna $\neg r\Rightarrow\neg p$ je ⊥ le pri $r=\bot$, $p=\top$. Tedaj $p\Rightarrow q$ zahteva $q=\top$, nato $q\Rightarrow r$ da $\top\Rightarrow\bot=\bot$. Protislovje, torej tavtologija. (Lahko tudi dokaz s pravili sklepanja.)

**3)** $f: A\times2\to A+A$, $f(a,\top)=\mathrm{in}_1(a)$, $f(a,\bot)=\mathrm{in}_2(a)$.
$g: A+A\to A\times2$, $g(\mathrm{in}_1(a))=(a,\top)$, $g(\mathrm{in}_2(a))=(a,\bot)$.
$g\circ f$: naj bo $(a,b)\in A\times2$. Primer $b=\top$: $g(f(a,\top))=g(\mathrm{in}_1 a)=(a,\top)$. Primer $b=\bot$ podobno. $f\circ g$: naj bo $u\in A+A$; primera $u=\mathrm{in}_1(a)$ in $u=\mathrm{in}_2(a)$, oba trivialna.

**4)** Struktura: $H\Rightarrow(E\Rightarrow C)$ (implikacija združuje desno).
1. Predpostavimo $H$: $\forall x\in A.\ (P(x)\Rightarrow\exists y\in A.\ Q(y))$.
2. Predpostavimo $\exists x\in A.\ P(x)$.
3. Dokažimo $\exists y\in A.\ Q(y)$.
4. Zaradi (2) naj bo $x_0\in A$ tak, da $P(x_0)$.
5. Zaradi (1) in $x_0\in A$ velja $P(x_0)\Rightarrow\exists y\in A.\ Q(y)$.
6. Zaradi (5) in (4) velja $\exists y\in A.\ Q(y)$. ∎

**5a)** $\exists M\in\mathbb R.\ \forall x\in\mathbb R.\ f(x)\le M$.
**5b)** $\forall n\in\mathbb N.\ \exists p\in\mathbb P.\ n<p$.
**5c)** 1 DA · 2 NE ($x:=y$) · 3 NE ($x=0$) · 4 **DA** ($x:=0$, premisa napačna).

**6a)** $(0,1]$ · $\{0\}$ · $\emptyset$.
**6b)** $\subseteq$: naj bo $x\in\bigcup\mathcal P(A)$. Torej obstaja $S\in\mathcal P(A)$ z $x\in S$. Ker $S\subseteq A$, je $x\in A$.
$\supseteq$: naj bo $x\in A$. Ker $A\in\mathcal P(A)$ in $x\in A$, je $x\in\bigcup\mathcal P(A)$. ∎
