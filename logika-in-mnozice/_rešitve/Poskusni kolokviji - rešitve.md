---
predmet: Logika in množice
tags: [lmn, rešitve]
---
# Poskusni kolokviji: rešitve

> Naloge: [[Poskusni kolokviji]]. Najprej reši sam na čas, nato primerjaj. Napake zapiši v [[Dnevnik napak]].

---

## Poskusni kolokvij 1

### 1. (A)
**a)** Razdelimo po $p$.
- Zgornja polovica ($p=\top$): ⊤⊤⊤⊥, to je $q\vee r$.
- Spodnja polovica ($p=\bot$): vse ⊤.

Vzorec »$X$ zgoraj, $\top$ spodaj« da $p\Rightarrow X$:
$$V=p\Rightarrow(q\vee r).$$
Preverimo: $V$ je ⊥ samo pri $p=\top$, $q\vee r=\bot$, torej v vrstici ⊤⊥⊥. ✓

**b)** Da, tavtologija je. Iskanje protiprimera: implikacija je ⊥ le, če je leva stran ⊤ in desna ⊥.
- Desna $p\Rightarrow r=\bot$ zahteva $p=\top$, $r=\bot$.
- Leva: $p\Rightarrow q=\top$ pri $p=\top$ zahteva $q=\top$.
- Potem je $q\Rightarrow r=\top\Rightarrow\bot=\bot$, zato je leva stran ⊥. Protislovje.

Protiprimera ni, zato je izjava tavtologija.

### 2. (B) $A^{B\times2}\cong A^B\times A^B$
Števila: $a^{2b}=a^b\cdot a^b$. ✓

Element leve: $h:B\times 2\to A$, ki ima vrednosti $h(b,\top)$ in $h(b,\bot)$. To sta dve preslikavi $B\to A$.

- $f(h):=\bigl(b\mapsto h(b,\top),\ b\mapsto h(b,\bot)\bigr)$
- $g(k,l)(b,\top):=k(b)$
- $g(k,l)(b,\bot):=l(b)$

**$g\circ f=\mathrm{id}$:** naj bo $h\in A^{B\times2}$. Označimo $k:=(b\mapsto h(b,\top))$, $l:=(b\mapsto h(b,\bot))$, torej $f(h)=(k,l)$. Naj bo $b\in B$.
- $g(f(h))(b,\top)=g(k,l)(b,\top)=k(b)=h(b,\top)$
- $g(f(h))(b,\bot)=g(k,l)(b,\bot)=l(b)=h(b,\bot)$

Vsak element $B\times2$ je oblike $(b,\top)$ ali $(b,\bot)$, zato po ekstenzionalnosti $g(f(h))=h$.

**$f\circ g=\mathrm{id}$:** naj bo $(k,l)\in A^B\times A^B$.
$$f(g(k,l))=\bigl(b\mapsto g(k,l)(b,\top),\ b\mapsto g(k,l)(b,\bot)\bigr)=(b\mapsto k(b),\ b\mapsto l(b))=(k,l).$$

### 3. (C)
- (1) Predpostavimo $\forall x\in A.\ p(x)\Rightarrow q(x)$.
- (2) Predpostavimo $\exists x\in A.\ p(x)$. Cilj: $\exists y\in A.\ q(y)$.
- (3) Iz (2) dobimo $x\in A$ in $p(x)$.
- (4) Zaradi (1) in (3) velja $p(x)\Rightarrow q(x)$.
- (5) Zaradi (4) in (3) velja $q(x)$.
- (6) Podamo $y:=x$. Zaradi (3) je $x\in A$, zaradi (5) velja $q(x)$. Torej $\exists y\in A.\ q(y)$.
- (7) Torej velja $(\exists x\in A.\ p(x))\Rightarrow\exists y\in A.\ q(y)$ (vpeljava ⇒, (2)–(6)).
- (8) Torej velja celotna izjava (vpeljava ⇒, (1)–(7)).

### 4. (D)
**a)** $\bigcup_{n\ge1}[\frac1n,2-\frac1n]=(0,2)$.
- $\subseteq$: če je $\frac1n\le x\le2-\frac1n$, je $0<x<2$.
- $\supseteq$: naj bo $0<x<2$. Izberemo $n\ge\max(\frac1x,\frac1{2-x})$. Potem $\frac1n\le x$ in $\frac1n\le 2-x$, torej $x\in[\frac1n,2-\frac1n]$.
- $0$ in $2$ nista v uniji, ker je $\frac1n>0$ in $2-\frac1n<2$.

$\bigcap_{n\ge1}(-\frac1n,1+\frac1n)=[0,1]$.
- $\supseteq$: za $0\le x\le1$ je $-\frac1n<0\le x\le 1<1+\frac1n$ za vsak $n$.
- $\subseteq$: če je $x<0$, vzemi $n\ge\frac1{|x|}$, potem $x\le-\frac1n$, torej $x\notin(-\frac1n,1+\frac1n)$. Če je $x>1$, vzemi $n\ge\frac1{x-1}$, potem $x\ge1+\frac1n$.

**b)** $|\sum_i A_i|=1+2+2=5$, $|\prod_i A_i|=1\cdot2\cdot2=4$.
Elementa produkta (funkciji izbire): $(0\mapsto a,\ 1\mapsto b,\ 2\mapsto d)$ in $(0\mapsto a,\ 1\mapsto c,\ 2\mapsto e)$.

### 5. (E)
**a)** $\forall n\in\mathbb N.\ \bigl(n>2\wedge\exists k\in\mathbb N.\ n=2k\bigr)\Rightarrow\exists p,q\in\mathbb N.\ P(p)\wedge P(q)\wedge n=p+q$

**b)** $\forall x,y\in\mathbb N.\ \bigl(P(x)\wedge\exists k\in\mathbb N.\ x=2k\bigr)\wedge\bigl(P(y)\wedge\exists m\in\mathbb N.\ y=2m\bigr)\Rightarrow x=y$

**c)**
- (i) NE: protiprimer $x=-1$, ker je $y^2\ge0$.
- (ii) DA: priča $y=0$.
- (iii) DA: za dani $x$ izberemo $y=x+1$.
- (iv) DA: priča $x=0$ (v $\mathbb N$ je $0$).

### 6. (F) $A\cup X=B$
Za element: $a\vee\chi\iff b$.
- $\chi=\top$: $\top\iff b$, torej $b$. $x$ sme biti v $X$, ko $x\in B$: $N=B$.
- $\chi=\bot$: $a\iff b$. Ne velja, ko $a\ne b$, takrat mora biti $x\in X$: $M=A\oplus B$.

Rešitve: $A\oplus B\subseteq X\subseteq B$.
Rešljivo $\iff A\oplus B\subseteq B\iff A\subseteq B$ (element iz $A\setminus B$ bi bil v $A\oplus B$, ne pa v $B$).
Takrat je $A\oplus B=B\setminus A$, rešitve so $B\setminus A\subseteq X\subseteq B$.

---

## Poskusni kolokvij 2

### 1. (A)
**a)** Po $p$ ne gre lepo (zgoraj ⊤⊤⊤⊥, spodaj ⊤⊤⊥⊤). Razdelimo po $q$.
- $q=\top$ (vrstice 1, 2, 5, 6): ⊤⊤⊤⊤.
- $q=\bot$ (vrstice 3, 4, 7, 8, v $(p,r)$ = ⊤⊤, ⊤⊥, ⊥⊤, ⊥⊥): ⊤⊥⊥⊤, to je $p\Leftrightarrow r$.

Vzorec »$\top$ pri $q=\top$, $X$ pri $q=\bot$« da $q\vee X$:
$$V=q\vee(p\Leftrightarrow r).$$

**b)** Ni poln. Oba veznika ohranjata $\top$: $\top\wedge\top=\top$ in $\top\Rightarrow\top=\top$. Z indukcijo je vsaka izjava, sestavljena iz $\wedge$ in $\Rightarrow$, resnična, ko so vse spremenljivke ⊤. Negacija $\neg p$ pri $p=\top$ da ⊥, zato je ne moremo izraziti.

**c)** Je poln: $\neg p=p\Rightarrow\bot$. Ker je $\{\neg,\Rightarrow\}$ poln nabor, je poln tudi $\{\Rightarrow,\bot\}$.
(Dodatno: $p\vee q=(p\Rightarrow\bot)\Rightarrow q$, $p\wedge q=\neg(p\Rightarrow\neg q)$.)

### 2. (B) $A^{\mathbb N}\cong A^{\mathbb N}\times A^{\mathbb N}$
Ideja: zaporedje razdelimo na soda in liha mesta.
- $f(a):=\bigl(n\mapsto a(2n),\ n\mapsto a(2n+1)\bigr)$
- $g(b,c)(m):=b(m/2)$, če je $m$ sod
- $g(b,c)(m):=c\bigl((m-1)/2\bigr)$, če je $m$ lih

**$g\circ f=\mathrm{id}$:** naj bo $a\in A^{\mathbb N}$ in $m\in\mathbb N$.
- $m=2n$ sod: $g(f(a))(2n)=a(2\cdot n)=a(m)$.
- $m=2n+1$ lih: $g(f(a))(2n+1)=a(2n+1)=a(m)$.

Po ekstenzionalnosti $g(f(a))=a$.

**$f\circ g=\mathrm{id}$:** naj bo $(b,c)$.
$$f(g(b,c))=\bigl(n\mapsto g(b,c)(2n),\ n\mapsto g(b,c)(2n+1)\bigr)=(n\mapsto b(n),\ n\mapsto c(n))=(b,c).$$

### 3. (C)
- (1) Predpostavimo $\exists b\in B.\ \top$.
- (2) Iz (1) dobimo $b\in B$.
- (3) Naj bo $f\in B^A$. Cilj: $\exists g\in B^{A+1}.\ \forall a\in A.\ g(\iota_1(a))=f(a)$.
- (4) Podamo $g:A+1\to B$ s predpisom $g(\iota_1(a)):=f(a)$, $g(\iota_2(())):=b$. To je preslikava v $B$, ker je $f(a)\in B$ in zaradi (2) $b\in B$.
- (5) Naj bo $a\in A$. Po definiciji $g$ velja $g(\iota_1(a))=f(a)$.
- (6) Torej $\forall a\in A.\ g(\iota_1(a))=f(a)$, in $g$ je priča za $\exists g$.
- (7) Ker je bil $f$ poljuben, velja $\forall f\in B^A.\ \exists g\dots$
- (8) Torej velja celotna implikacija (vpeljava ⇒, (1)–(7)).

Opomba: brez (1) izjava ne velja. Če je $B=\emptyset$, nimamo vrednosti za $g(\iota_2(()))$.

### 4. (D)
**a)** Naj bo $S$ poljubna množica.
$S\in\mathcal P(A\cap B)$
$\iff\forall x.\ x\in S\Rightarrow(x\in A\wedge x\in B)$
$\iff\forall x.\ (x\in S\Rightarrow x\in A)\wedge(x\in S\Rightarrow x\in B)$ ($p\Rightarrow q\wedge r$)
$\iff(\forall x.\ x\in S\Rightarrow x\in A)\wedge(\forall x.\ x\in S\Rightarrow x\in B)$ ($\forall$ in $\wedge$)
$\iff S\in\mathcal P(A)\wedge S\in\mathcal P(B)\iff S\in\mathcal P(A)\cap\mathcal P(B)$.

**b)** Ne velja. Protiprimer: $A=\{1\}$, $B=\{2\}$. Potem $\{1,2\}\in\mathcal P(A\cup B)$, ni pa ne v $\mathcal P(A)$ ne v $\mathcal P(B)$. (Velja le $\supseteq$.)

**c)** $\bigcup_n A_n=\mathbb N$, ker je že $A_0=\mathbb N$.
$\bigcap_n A_n=\emptyset$: za vsak $k\in\mathbb N$ je $k\notin A_{k+1}$.

### 5. (E)
**a)** $\forall p\in P.\ \exists x\in T.\ \neg(x\in p)$

**b)** $\forall x\in T.\ \exists p,q\in P.\ p\ne q\wedge x\in p\wedge x\in q$

**c)** $\exists x,y,z\in T.\ \neg\exists p\in P.\ x\in p\wedge y\in p\wedge z\in p$

**d)** $\neg\forall p\in P.\ \exists x\in T.\ \neg(x\in p)\iff\exists p\in P.\ \forall x\in T.\ x\in p$ (»obstaja premica, na kateri ležijo vse točke«).

### 6. (F) $A\cap X=B$ in $X\setminus A=C$
Za element: $a\wedge\chi\iff b$ in $\chi\wedge\neg a\iff c$.
- $\chi=\top$: $a\iff b$ in $\neg a\iff c$. Sme biti v $X$: $N=\{x\mid a=b,\ c=\neg a\}=(A\cap B\setminus C)\cup(C\setminus(A\cup B))$.
- $\chi=\bot$: $\bot\iff b$ in $\bot\iff c$, torej $b=c=\bot$. Ne velja, ko $b\vee c$, takrat mora biti v $X$: $M=B\cup C$.

Rešljivo $\iff M\subseteq N$:
- $x\in B$ mora biti v $N$: $a=\top$, $c=\bot$, torej $B\subseteq A$ in $B\cap C=\emptyset$.
- $x\in C$ mora biti v $N$: $a=\bot$, $b=\bot$, torej $C\cap A=\emptyset$.

Pogoj: $B\subseteq A$ in $A\cap C=\emptyset$ (od tod sledi $B\cap C=\emptyset$). Takrat je $N=B\cup C=M$, zato je rešitev **ena sama**: $X=B\cup C$.

---

## Poskusni kolokvij 3

### 1. (A)
**a)** Da (Peirceov zakon). Protiprimer bi zahteval $p=\bot$ in $(p\Rightarrow q)\Rightarrow p=\top$. Pri $p=\bot$ je $p\Rightarrow q=\top$, torej $(p\Rightarrow q)\Rightarrow p=\top\Rightarrow\bot=\bot$. Protislovje, zato je tavtologija.

**b)** Ni. Desna stran ⊥: $(p\Rightarrow q)=\top$ in $r=\bot$. Leva ⊤: $p\Rightarrow(q\Rightarrow\bot)=p\Rightarrow\neg q=\top$.
- Če $p=\top$: iz $p\Rightarrow q$ sledi $q=\top$, iz $p\Rightarrow\neg q$ pa $q=\bot$. Ne gre.
- Če $p=\bot$: obe implikaciji sta ⊤ za vsak $q$.

Protiprimera: $(p,q,r)=(\bot,\top,\bot)$ in $(\bot,\bot,\bot)$.

**c)** $V$ je ⊥ v vrsticah $(\top,\bot,\bot)$ in $(\bot,\bot,\top)$.
$$\mathrm{KNO}:\ (\neg p\vee q\vee r)\wedge(p\vee q\vee\neg r)$$

### 2. (B) $(A+B)\times(A+B)\cong(A\times A+A\times B)+(B\times A+B\times B)$
Števila: $(a+b)^2=a^2+ab+ba+b^2$. ✓ Leva stran ima 4 oblike elementov.
- $f(\iota_1(a),\iota_1(a')):=\iota_1(\iota_1(a,a'))$
- $f(\iota_1(a),\iota_2(b)):=\iota_1(\iota_2(a,b))$
- $f(\iota_2(b),\iota_1(a)):=\iota_2(\iota_1(b,a))$
- $f(\iota_2(b),\iota_2(b')):=\iota_2(\iota_2(b,b'))$

$g$ je obratno, po štirih primerih:
- $g(\iota_1(\iota_1(a,a'))):=(\iota_1(a),\iota_1(a'))$
- $g(\iota_1(\iota_2(a,b))):=(\iota_1(a),\iota_2(b))$
- $g(\iota_2(\iota_1(b,a))):=(\iota_2(b),\iota_1(a))$
- $g(\iota_2(\iota_2(b,b'))):=(\iota_2(b),\iota_2(b'))$

**$g\circ f=\mathrm{id}$:** po primerih, npr. $g(f(\iota_1(a),\iota_2(b)))=g(\iota_1(\iota_2(a,b)))=(\iota_1(a),\iota_2(b))$. Ostali trije primeri enako.
**$f\circ g=\mathrm{id}$:** po primerih, npr. $f(g(\iota_2(\iota_1(b,a))))=f(\iota_2(b),\iota_1(a))=\iota_2(\iota_1(b,a))$. Ostali enako.

Na kolokviju izpiši **vse** primere.

### 3. (C)
- (1) Predpostavimo $\forall x,y\in A.\ R(x,y)\Rightarrow R(y,x)$.
- (2) Predpostavimo $\forall x\in A.\ \exists y\in A.\ R(x,y)$.
- (3) Naj bo $x\in A$. Cilj: $\exists y\in A.\ R(y,x)$.
- (4) Zaradi (2) in (3) velja $\exists y\in A.\ R(x,y)$.
- (5) Iz (4) dobimo $y\in A$ in $R(x,y)$.
- (6) Zaradi (1), (3), (5) velja $R(x,y)\Rightarrow R(y,x)$.
- (7) Zaradi (6) in (5) velja $R(y,x)$.
- (8) Podamo $y$ (iz (5)): $y\in A$ in $R(y,x)$. Torej $\exists y\in A.\ R(y,x)$.
- (9) Ker je bil $x$ poljuben, velja $\forall x\in A.\ \exists y\in A.\ R(y,x)$.
- (10) Zapremo obe implikaciji (vpeljava ⇒, (2)–(9) in (1)–(9)).

### 3\*. (C, težja)
- (1) Predpostavimo $\exists a\in A.\ \top$. Iz (1) dobimo $a\in A$.
- (2) Predpostavimo $(\forall x\in A.\ p(x))\Rightarrow q$. Cilj: $\exists x\in A.\ (p(x)\Rightarrow q)$.
- (3) Izključeno tretje za $\exists x\in A.\ \neg p(x)$. Obravnavamo dva primera.
- **Primer 1:** $\exists x\in A.\ \neg p(x)$.
	- Dobimo $x\in A$ in $\neg p(x)$.
	- Podamo $x$. Dokažimo $p(x)\Rightarrow q$: predpostavimo $p(x)$. Zaradi $p(x)$ in $\neg p(x)$ velja $\bot$, iz $\bot$ sledi $q$.
- **Primer 2:** $\neg\exists x\in A.\ \neg p(x)$.
	- Dokažimo $\forall x\in A.\ p(x)$. Naj bo $x\in A$. Izključeno tretje za $p(x)$:
		- Če $p(x)$, smo končali.
		- Če $\neg p(x)$, potem velja $\exists x\in A.\ \neg p(x)$ (priča $x$), kar je v protislovju s predpostavko primera 2. Iz $\bot$ sledi $p(x)$.
	- Zaradi (2) velja $q$.
	- Podamo $x:=a$ (iz (1)). Dokažimo $p(a)\Rightarrow q$: predpostavimo $p(a)$; $q$ že velja.
- V obeh primerih velja cilj. Zapremo obe implikaciji.

Zakaj potrebujemo (1): pri $A=\emptyset$ in $q=\top$ je leva stran ⊤, desna ($\exists$ nad praznim) pa ⊥.

### 4. (D)
**a)** $\bigcup_{t\in(0,1)}(t-1,t]=(-1,1)$.
- $\subseteq$: $t-1>-1$ in $t<1$.
- $\supseteq$: naj bo $-1<x<1$. Če $x>0$, vzemi $t=x$: $x\in(x-1,x]$. Če $x\le0$, vzemi poljuben $t\in(0,x+1)$: potem $t-1<x\le0<t$.

$\bigcap_{t\in(0,1)}(t-1,t]=\{0\}$.
- $0\in(t-1,t]$ za vsak $t\in(0,1)$, ker $t-1<0<t$.
- Če $x>0$, vzemi $t<\min(x,1)$, potem $x>t$, torej $x\notin(t-1,t]$.
- Če $-1<x<0$, vzemi $t=x+1\in(0,1)$, potem $x=t-1\notin(t-1,t]$. Če $x\le-1$, $x\notin$ nobenega intervala.

**b)** Naj bo $x$ poljuben.
$x\in\bigcap_i(A_i\cap B)$
$\iff\forall i\in I.\ (x\in A_i\wedge x\in B)$
$\iff(\forall i\in I.\ x\in A_i)\wedge x\in B$
$\iff x\in(\bigcap_i A_i)\cap B$.

Pri tretjem koraku smo v smeri $\Rightarrow$ potrebovali $I\ne\emptyset$, da iz $\forall i.\ x\in B$ dobimo $x\in B$ (vstavimo nek $i\in I$).
Pri $I=\emptyset$ je leva stran $\bigcap\emptyset=X$ (vsa univerzalna množica), desna pa $X\cap B=B$. Enakost velja le, če $B=X$.

### 5. (E)
**a)** $\exists m\in\mathbb N.\ \forall n\in\mathbb N.\ n\ge m\Rightarrow a_n>0$

**b)** $\forall m\in\mathbb N.\ \exists n\in\mathbb N.\ n\ge m\wedge a_n=0$

**c)** $\forall x,y\in\mathbb R.\ f(x)=f(y)\Rightarrow x=y$

**d)** $\exists x\in\mathbb R.\ f(x)=0\wedge\forall y\in\mathbb R.\ f(y)=0\Rightarrow y=x$

**e)** DA. Za dani $\varepsilon>0$ izberemo $n>\frac1\varepsilon$; potem $\frac1{n+1}<\frac1n<\varepsilon$. (Za $\varepsilon\le0$ je premisa neresnična.)

### 6. (G)
**a)** Naj bo $y\in B$.
$y\in f_*(S\cup T)$
$\iff\exists x\in A.\ (x\in S\vee x\in T)\wedge f(x)=y$
$\iff(\exists x\in S.\ f(x)=y)\vee(\exists x\in T.\ f(x)=y)$ ($\exists$ in $\vee$)
$\iff y\in f_*(S)\cup f_*(T)$.

**b)** Naj bo $y\in f_*(S\cap T)$. Dobimo $x\in S\cap T$ z $f(x)=y$. Ker $x\in S$, je $y\in f_*(S)$; ker $x\in T$, je $y\in f_*(T)$.

Protiprimer za enakost: $A=\{1,2\}$, $B=\{0\}$, $f$ konstantna, $S=\{1\}$, $T=\{2\}$. Potem $f_*(S\cap T)=f_*(\emptyset)=\emptyset$, $f_*(S)\cap f_*(T)=\{0\}$.
