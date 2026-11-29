---
tags: [lmn, rešitve]
---
# Lekcija 6: rešitve

Za vaje 3 uradnih rešitev ni, zato so rešitve 1–3 in 5 naše. Pri 4 (vaje 2.9) se končni rezultati ujemajo z uradnimi rešitvami (`LMN-vaje-2-rešitve.pdf`); tam so izpeljani algebraično, tu po elementih. Rešitve 6–13 so naše.

Oznake pri enačbah: za element $x$ je $a:=(x\in A)$, $b:=(x\in B)$, $c:=(x\in C)$, $\chi:=(x\in X)$.

---

**1.** *(vaje 3.1)*

**a)** $\bigcup_{S\subseteq A}S=A$
- $\subseteq$: če je $x\in S$ za neki $S\subseteq A$, je $x\in A$.
- $\supseteq$: za $x\in A$ vzemi $S:=A$ (velja $A\subseteq A$).

**b)** $\bigcap_{t\in(0,1)}[0,t]=\{0\}$
- $0\in[0,t]$ za vsak $t$.
- Če je $x<0$, je $x\notin[0,t]$.
- Če je $x>0$, vzemi $t:=\frac{\min(x,1)}2\in(0,1)$. Ker je $t<x$, je $x\notin[0,t]$.

**c)** $\bigcap_{t\in(0,1)}(0,t)=\emptyset$
- Če je $x\le0$, $x$ ni v nobenem $(0,t)$.
- Če je $x>0$, vzemi $t:=\frac{\min(x,1)}2\in(0,1)$. Ker je $t<x$, je $x\notin(0,t)$.

Primerjaj z b): razlika je le v krajišču $0$.

**d)** $\bigcap_{n\in\mathbb N}(n,\infty)=\emptyset$. Za vsak $x\in\mathbb R$ obstaja $n\in\mathbb N$ z $n\ge x$ (arhimedska lastnost). Za ta $n$ je $x\notin(n,\infty)$.

**e)** $\bigcup_{t\in(0,1)}[-t,t]=(-1,1)$
- $\subseteq$: če je $|x|\le t<1$, je $x\in(-1,1)$.
- $\supseteq$: za $|x|<1$ vzemi $t:=\frac{1+|x|}2$. Velja $t\in(0,1)$ in $|x|\le t$.
- $\pm1$ nista v uniji, ker je $t<1$.

**f)** $\bigcup_{k\in\{0,\dots,n-1\}}\bigl[\frac kn,\frac{k+1}n\bigr]=[0,1]$
- $\subseteq$: $0\le\frac kn$ in $\frac{k+1}n\le\frac nn=1$.
- $\supseteq$: za $x=1$ vzemi $k:=n-1$. Za $0\le x<1$ vzemi $k:=\lfloor nx\rfloor\in\{0,\dots,n-1\}$. Potem je $k\le nx<k+1$, torej $x\in[\frac kn,\frac{k+1}n]$.

**g)** Ker je $x\mapsto x^3$ strogo naraščajoča, je $L=(-\infty,\sqrt[3]2)$ in $D=(\sqrt[3]2,\infty)$. Rezultat je $\{\sqrt[3]2\}$.
- $x$ je v preseku $\iff$ za vse $\ell<\sqrt[3]2<d$ velja $\ell\le x\le d$.
- $\sqrt[3]2$ to izpolni.
- Če je $x>\sqrt[3]2$, vzemi $d:=\frac{x+\sqrt[3]2}2\in D$. Ker je $d<x$, je $x\notin[\ell,d]$.
- Če je $x<\sqrt[3]2$, vzemi $\ell:=\frac{x+\sqrt[3]2}2\in L$. Ker je $x<\ell$, je $x\notin[\ell,d]$.

Tako lahko $\sqrt[3]2$ »definiramo« s samimi racionalnimi operacijami: kot edino točko med vsemi $\ell$ in $d$.

---

**2.** *(vaje 3.2)* Funkcija izbire za $I$ je element $\prod_{(x,y)\in S}I(x,y)$: preslikava $c:S\to\mathbb R$, za katero je $x\le c(x,y)\le y$ za vsak $(x,y)\in S$.

**a)** $c(x,y):=x$. (Tudi $c(x,y):=y$ ali $\frac{x+y}2$.)

**b)** Naj bo $n:=\bigl\lceil\frac1{y-x}\bigr\rceil$ in $c(x,y):=\frac{\lceil nx\rceil}n$.
- $n\ge1$ (ker je $y-x>0$) in $\frac1n\le y-x$.
- $\lceil nx\rceil\ge nx$, torej $c(x,y)\ge x$.
- $\lceil nx\rceil<nx+1$, torej $c(x,y)<x+\frac1n\le y$.
- $c(x,y)$ je racionalno (celo število deljeno z $n$).

**c)** Po primerih:
- če je $x\notin\mathbb Q$: $c(x,y):=x$;
- če je $x\in\mathbb Q$ in $y\notin\mathbb Q$: $c(x,y):=y$;
- če sta $x,y\in\mathbb Q$: $c(x,y):=x+\frac{y-x}{\sqrt2}$.

V zadnjem primeru je $\frac{y-x}{\sqrt2}$ iracionalno (neničelno racionalno število deljeno s $\sqrt2$), zato je tudi vsota z racionalnim $x$ iracionalna. Ker je $0<\frac1{\sqrt2}<1$, leži med $x$ in $y$.

---

**3.** *(vaje 3.3)* $\prod_{i\in I}\sum_{j\in J}A_{i,j}\cong\sum_{f\in J^I}\prod_{i\in I}A_{i,f(i)}$

**Elementi.**
- Levo: preslikava $u$ z domeno $I$, kjer je $u(i)\in\sum_{j}A_{i,j}$. Torej je $u(i)=(j,a)$ par z $j\in J$ in $a\in A_{i,j}$.
- Desno: par $(f,v)$, kjer je $f\in J^I$ in $v\in\prod_iA_{i,f(i)}$, torej $v(i)\in A_{i,f(i)}$.

Beri: »za vsak $i$ izberi $j$ in element« je isto kot »najprej izberi preslikavo $i\mapsto j$, nato za vsak $i$ element«.

**Preslikavi.** ($\pi_1,\pi_2$: prva in druga komponenta para.)
- $\Phi(u):=\bigl(i\mapsto\pi_1(u(i)),\ i\mapsto\pi_2(u(i))\bigr)$.
  Dobro definirana: $\pi_2(u(i))\in A_{i,\pi_1(u(i))}$, ker je $u(i)\in\sum_jA_{i,j}$.
- $\Psi(f,v):=\bigl(i\mapsto(f(i),v(i))\bigr)$.
  Dobro definirana: $(f(i),v(i))\in\sum_jA_{i,j}$, ker je $v(i)\in A_{i,f(i)}$.

**Kompoziciji.**
- $\Psi(\Phi(u))=\bigl(i\mapsto(\pi_1(u(i)),\pi_2(u(i)))\bigr)=(i\mapsto u(i))=u$
- $\Phi(\Psi(f,v))=\bigl(i\mapsto f(i),\ i\mapsto v(i)\bigr)=(f,v)$

---

**4.** *(vaje 2.9)* Po receptu iz razdelka 2: $N$ = kje sme $x$ biti v $X$ (iz $\chi=\top$), $M$ = kje mora biti (kjer $\chi=\bot$ ne gre). Rešitve so $M\subseteq X\subseteq N$.

**a)** $X\cup A=B$, po elementih $\chi\vee a\iff b$.
- $\chi=\top$: $\top\iff b$, torej $b$. $N=B$.
- $\chi=\bot$: $a\iff b$. Ne gre, ko $a\ne b$: $M=A\oplus B$.
- Rešitve: $A\oplus B\subseteq X\subseteq B$. Rešljivo $\iff A\subseteq B$. Takrat: $B\setminus A\subseteq X\subseteq B$.

**b)** $A\setminus X=B$ in $X\setminus A=C$: $(a\wedge\neg\chi\iff b)$ in $(\chi\wedge\neg a\iff c)$.
- $\chi=\top$: $\bot\iff b$ in $\neg a\iff c$. $N=B^c\cap(A\oplus C)$.
- $\chi=\bot$: $a\iff b$ in $\bot\iff c$. $M=(A\oplus B)\cup C$.
- Rešitve: $(A\oplus B)\cup C\subseteq X\subseteq B^c\cap(A\oplus C)$.
- Rešljivo $\iff B\subseteq A$ in $A\cap C=\emptyset$. Takrat je rešitev ena sama: $X=(A\setminus B)\cup C$.

**c)** $A\cap X=B$ in $A\cup X=C$: $(a\wedge\chi\iff b)$ in $(a\vee\chi\iff c)$.
- $\chi=\top$: $a\iff b$ in $c$. $N=C\cap(A\oplus B)^c$.
- $\chi=\bot$: $\neg b$ in $a\iff c$. $M=B\cup(A\oplus C)$.
- Rešitve: $B\cup(A\oplus C)\subseteq X\subseteq C\cap(A\oplus B)^c$.
- Rešljivo $\iff B\subseteq A\subseteq C$. Takrat: $B\cup(C\setminus A)\subseteq X\subseteq C\setminus(A\setminus B)$.

**d)** $A\cup X=B$ in $B\cap X=A$: $(a\vee\chi\iff b)$ in $(b\wedge\chi\iff a)$.
- $\chi=\top$: $b$ in $b\iff a$. $N=A\cap B$.
- $\chi=\bot$: $a\iff b$ in $\neg a$, torej $\neg a\wedge\neg b$. $M=A\cup B$.
- Rešitve: $A\cup B\subseteq X\subseteq A\cap B$. Rešljivo $\iff A=B$, takrat je $X=A=B$.

**e)** $A\setminus X=X\setminus B$ in $X\setminus A=C\setminus X$.
- $\chi=\top$: $\bot\iff\neg b$ in $\neg a\iff\bot$, torej $a\wedge b$. $N=A\cap B$.
- $\chi=\bot$: $a\iff\bot$ in $\bot\iff c$, torej $\neg a\wedge\neg c$. $M=A\cup C$.
- Rešitve: $A\cup C\subseteq X\subseteq A\cap B$. Rešljivo $\iff C\subseteq A\subseteq B$, takrat je $X=A$.

---

**5.** *(vaje 3.4)*

**a)** $x\in C_n$ natanko tedaj, ko ima $x$ **kak** trojiški zapis $0{,}d_1d_2d_3\dots$, v katerem so prve $n$ števke $d_1,\dots,d_n$ vse $0$ ali $2$. Besedo »kak« potrebujemo, ker imajo nekatera števila dva zapisa: $\frac13=0{,}1000\ldots_3=0{,}0222\ldots_3$ in $1=0{,}222\ldots_3$.

**b)** $x\in C$ natanko tedaj, ko ima $x$ trojiški zapis, v katerem so **vse** števke $0$ ali $2$.

**c)** $\ell(n,r)=\sum_{k=0}^{n-1}\frac{r_k}{3^{k+1}}$ in $d(n,r)=\ell(n,r)+\frac1{3^n}$.

**d)** $\Phi:2^{\mathbb N}\to C$, $\Phi(s):=\sum_{k=0}^\infty\frac{2\cdot s(k)}{3^{k+1}}$ (z $\bot=0$, $\top=1$). To je število z zapisom $0{,}d_1d_2\ldots_3$, kjer je $d_{k+1}=2s(k)$.
- $\Phi(s)\in C$ po b).
- Surjektivnost: po b).
- Injektivnost: naj se $s\ne s'$ prvič razlikujeta pri $k$. Razlika vrednosti je vsaj $\frac2{3^{k+1}}-\sum_{m>k}\frac2{3^{m+1}}=\frac2{3^{k+1}}-\frac1{3^{k+1}}>0$.

Inverz: $x\mapsto(k\mapsto d_{k+1}/2)$, kjer so $d_i$ števke (edinega) zapisa $x$ samo z $0$ in $2$.

---

**6.** *(2020, n4)*

**a)** $\bigcup\mathcal P(A)=A$. Po definiciji: $x\in\bigcup\mathcal P(A)\iff\exists S\in\mathcal P(A).\ x\in S$.
- $\subseteq$: naj bo $x\in\bigcup\mathcal P(A)$. Imamo $S\in\mathcal P(A)$ z $x\in S$. Ker je $S\subseteq A$, je $x\in A$.
- $\supseteq$: naj bo $x\in A$. Podamo $S:=A$. Velja $A\in\mathcal P(A)$ (ker $A\subseteq A$) in $x\in A$. Torej $x\in\bigcup\mathcal P(A)$.

**b)** $\bigcup\bigcup(A\times A)=A$. Po definiciji:

$z\in\bigcup\bigcup(A\times A)\iff\exists T\in\bigcup(A\times A).\ z\in T\iff\exists p\in A\times A.\ \exists T\in p.\ z\in T$

- $\subseteq$: imamo $p\in A\times A$, $T\in p$ in $z\in T$.
  - Ker je $p\in A\times A$, je $p=(x,y)=\{\{x\},\{x,y\}\}$ za neka $x,y\in A$.
  - $T\in p$, torej $T=\{x\}$ ali $T=\{x,y\}$.
  - V obeh primerih je $z=x$ ali $z=y$, torej $z\in A$.
- $\supseteq$: naj bo $z\in A$.
  - Podamo $p:=(z,z)=\{\{z\}\}\in A\times A$ in $T:=\{z\}\in p$.
  - Velja $z\in T$.

Ideja: prvi $\bigcup$ »odpre« pare v množici $\{x\}$ in $\{x,y\}$, drugi $\bigcup$ jih odpre v elemente.

---

**7.** *(2017, n4)* $A\cap X=B\setminus X$, po elementih $a\wedge\chi\iff b\wedge\neg\chi$.
- $\chi=\top$: $a\iff\bot$, torej $\neg a$. $N=U\setminus A$.
- $\chi=\bot$: $\bot\iff b$, torej $\neg b$. Ne gre za $x\in B$: $M=B$.

**Rešitve:** vse $X$ z $B\subseteq X\subseteq U\setminus A$.
**Rešljivo** natanko tedaj, ko $A\cap B=\emptyset$. Element iz $A\cap B$ ne bi smel biti ne v $X$ ne zunaj $X$.

Preizkus: če je $B\subseteq X\subseteq U\setminus A$, je $A\cap X=\emptyset$ in $B\setminus X=\emptyset$.

---

**8.** *(2015, n4)* Komplement je v univerzalni množici $U$.

**a)**
- (1) Predpostavimo $X\cap Y\subseteq X^c\cup Z$. Dokažimo $X\cap Y\subseteq Z$.
  - (2) Naj bo $x\in X\cap Y$. Dokažimo $x\in Z$.
    - (3) Zaradi (1) in (2) velja $x\in X^c\cup Z$. Obravnavamo primera.
      - (4) Predpostavimo $x\in X^c$. Zaradi (2) velja $x\in X$, kar je v protislovju s (4). Torej $\bot$ in iz tega $x\in Z$.
      - (5) Predpostavimo $x\in Z$. Cilj velja.

**b)** $A\oplus B\subseteq A\oplus C$ pomeni: $\forall x.\ (a\veebar b)\Rightarrow(a\veebar c)$.

Implikacija je neresnična le, ko je $a\veebar b=\top$ in $a\veebar c=\bot$. Iz tabele sta to dve vrstici:
- $a=\top$, $b=\bot$, $c=\top$: $x\in(A\cap C)\setminus B$
- $a=\bot$, $b=\top$, $c=\bot$: $x\in B\setminus(A\cup C)$

Torej:

$A\oplus B\subseteq A\oplus C$

$\iff\forall x.\ \neg\bigl(x\in(A\cap C)\setminus B\bigr)\wedge\neg\bigl(x\in B\setminus(A\cup C)\bigr)$

$\iff(A\cap C)\setminus B=\emptyset\ \wedge\ B\setminus(A\cup C)=\emptyset$ *($\forall$ razpade po $\wedge$)*

$\iff(A\cap C\subseteq A\cap B)\wedge(B\setminus(A\cup C)=\emptyset)$

Zadnji korak: $(A\cap C)\setminus B=\emptyset\iff A\cap C\subseteq B\iff A\cap C\subseteq A\cap B$.

---

**9.** *(2016, n3)* $X\cup(A\cap B)=A$ in $B\setminus X=B\setminus A$, po elementih $(\chi\vee(a\wedge b)\iff a)$ in $(b\wedge\neg\chi\iff b\wedge\neg a)$.

| $a$ | $b$ | $\chi=\top$ dovoljen? | $\chi=\bot$ dovoljen? |
|---|---|---|---|
| $\top$ | $\top$ | da | ne (2. enačba: $\top\iff\bot$) |
| $\top$ | $\bot$ | da | ne (1. enačba: $\bot\iff\top$) |
| $\bot$ | $\top$ | ne (1. enačba: $\top\iff\bot$) | da |
| $\bot$ | $\bot$ | ne (1. enačba) | da |

Za vsak element je natanko ena možnost: $x\in X\iff x\in A$. **Edina rešitev je $X=A$.** Preizkus: $A\cup(A\cap B)=A$ in $B\setminus A=B\setminus A$.

---

**10.** *(2021, n4)* Označimo $U:=\bigcup_{n\in\mathbb N}\bigl(\{k\mid k\le n\}\times\{j\mid j\ge n\}\bigr)$.

**Korak 1: kaj je $U$.** $(k,j)\in U\iff\exists n\in\mathbb N.\ k\le n\wedge n\le j\iff k\le j$.
- $\Rightarrow$: tranzitivnost $\le$.
- $\Leftarrow$: podamo $n:=k$.

Torej $U=\{(k,j)\in\mathbb N\times\mathbb N\mid k\le j\}$. To ni cel $\mathbb N\times\mathbb N$, je pa izomorfna.

**Korak 2: izomorfizem.**
- $\varphi:U\to\mathbb N\times\mathbb N$, $\varphi(k,j):=(k,\ j-k)$. Velja $j-k\in\mathbb N$, ker je $k\le j$ (in $0\in\mathbb N$).
- $\psi:\mathbb N\times\mathbb N\to U$, $\psi(a,b):=(a,\ a+b)$. Velja $\psi(a,b)\in U$, ker je $a\le a+b$.

Kompoziciji:
- $\psi(\varphi(k,j))=(k,\ k+(j-k))=(k,j)$
- $\varphi(\psi(a,b))=(a,\ (a+b)-a)=(a,b)$

---

**11.** *(2009, n4)* $\mathcal P(A)^B\cong\mathcal P(B)^A$

**Z zakoni** (lekcija 3 in $\mathcal P(X)\cong2^X$):

$\mathcal P(A)^B\cong(2^A)^B\cong2^{B\times A}\cong2^{A\times B}\cong(2^B)^A\cong\mathcal P(B)^A$

**Neposredno:**
- $F(f):=\bigl(a\mapsto\{b\in B\mid a\in f(b)\}\bigr)$ za $f\in\mathcal P(A)^B$
- $G(g):=\bigl(b\mapsto\{a\in A\mid b\in g(a)\}\bigr)$ za $g\in\mathcal P(B)^A$

Kompoziciji:
- $G(F(f))(b)=\{a\in A\mid b\in F(f)(a)\}=\{a\in A\mid a\in f(b)\}=f(b)$, ker je $f(b)\subseteq A$. Torej $G(F(f))=f$.
- $F(G(g))=g$ enako.

Ideja: obe strani opisujeta isto: katera $a$ so povezana s katerimi $b$ (podmnožica $A\times B$).

---

**12.** *(2022, n4, Matematika)* »$A$ je enojec« pomeni $\exists a\in A.\ \forall b\in A.\ b=a$.

**Smer $\Rightarrow$:**
- (1) Predpostavimo $\exists a\in A.\ \forall b\in A.\ b=a$. (2) Imamo $a\in A$ z $\forall b\in A.\ b=a$.
- Dokažimo $\neg\forall f\in A^{\mathbb N}.\ \exists g\in A^{\mathbb N}.\ \exists n.\ f(n)\ne g(n)$.
  - (3) Predpostavimo $\forall f.\ \exists g.\ \exists n.\ f(n)\ne g(n)$. Dokažimo $\bot$.
  - (4) Naj bo $f:=(n\mapsto a)\in A^{\mathbb N}$.
  - (5) Zaradi (3) in (4) imamo $g\in A^{\mathbb N}$ in $n\in\mathbb N$ z $f(n)\ne g(n)$.
  - (6) $g(n)\in A$, zaradi (2) je $g(n)=a=f(n)$. To je v protislovju s (5), torej $\bot$.

**Smer $\Leftarrow$:**
- (7) Predpostavimo $\neg\forall f.\ \exists g.\ \exists n.\ f(n)\ne g(n)$.
- (8) Po pravilih za negacijo (lekcija 4) to pomeni $\exists f\in A^{\mathbb N}.\ \forall g\in A^{\mathbb N}.\ \forall n\in\mathbb N.\ f(n)=g(n)$. Imamo tak $f$.
- Dokažimo $\exists a\in A.\ \forall b\in A.\ b=a$. Podamo $a:=f(0)\in A$.
  - (9) Naj bo $b\in A$. Dokažimo $b=f(0)$.
  - (10) Naj bo $g:=(n\mapsto b)\in A^{\mathbb N}$. Zaradi (8) velja $f(0)=g(0)=b$.

Opomba: (8) uporabi negacijo kvantifikatorjev, ki temelji na izključenem tretjem. Na kolokviju je dovolj, da se skličeš na to pravilo.

---

**13.** *(2018, n4)*

**a)** Naj bo $S\subseteq X$. Elementi ${\uparrow}S$ so podmnožice $X$, torej ${\uparrow}S\in\mathcal P(\mathcal P(X))$.
- **Gornja:** naj bo $S'\in{\uparrow}S$ in $S'\subseteq T\subseteq X$. Potem je $S\subseteq S'\subseteq T$, torej $T\in{\uparrow}S$.
- **Zaprta za preseke:** naj bo $\mathcal B\subseteq{\uparrow}S$. Dokažimo $S\subseteq\bigcap\mathcal B$.
  - Naj bo $x\in S$. Potem je $x\in X$.
  - Za vsak $T\in\mathcal B$ velja $S\subseteq T$, torej $x\in T$.
  - Zato $x\in\bigcap\mathcal B$. Ker je $\bigcap\mathcal B\subseteq X$, je $\bigcap\mathcal B\in{\uparrow}S$.

  (To velja tudi za $\mathcal B=\emptyset$: $\bigcap\emptyset=X\supseteq S$.)

**b)** Preslikavi:
- $\varphi:\Phi\to\mathcal P(X)$, $\varphi(\mathcal A):=\bigcap\mathcal A$
- $\psi:\mathcal P(X)\to\Phi$, $\psi(S):={\uparrow}S$ (dobro definirana po a)

**$\varphi(\psi(S))=\bigcap{\uparrow}S=S$:**
- $\subseteq$: $S\in{\uparrow}S$, torej je vsak element preseka v $S$.
- $\supseteq$: za $x\in S$ in vsak $T\supseteq S$ je $x\in T$.

**$\psi(\varphi(\mathcal A))={\uparrow}\bigl(\bigcap\mathcal A\bigr)=\mathcal A$:** označimo $D:=\bigcap\mathcal A$.
- $\supseteq$: če je $T\in\mathcal A$, je $D\subseteq T$ (element preseka je v vsakem članu), torej $T\in{\uparrow}D$.
- $\subseteq$: naj bo $D\subseteq T\subseteq X$.
  - $\mathcal A$ je zaprta za vse preseke, za $\mathcal B:=\mathcal A$ dobimo $D\in\mathcal A$.
  - $\mathcal A$ je gornja in $D\subseteq T$, torej $T\in\mathcal A$.

Ideja: vsak $\mathcal A\in\Phi$ je natanko »vse nadmnožice svojega najmanjšega člana« $D$.
