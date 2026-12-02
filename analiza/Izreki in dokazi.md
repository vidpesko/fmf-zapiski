---
predmet: Analiza 1
tags: [analiza, teorija, izreki]
---
# Izreki in dokazi (teoretični del kolokvija)

← [[analiza/Analiza|Analiza]]

Na kolokviju sta **2 teoretični nalogi s predavanj**, vsaka dvigne oceno za 1 (3 računske naloge = največ 8). Tu so izreki, ki najverjetneje pridejo, s kratkimi dokazi. Za vsak izrek se nauči: **natančno izjavo**, **idejo dokaza v enem stavku**, nato dokaz.

⭐ = najverjetneje (osnovni izreki poglavja, kratki dokazi).

> Oznake izrekov in vrstni red se lahko razlikujejo od predavanj. Če v zapiskih s predavanj najdeš izrek, ki ga tu ni, mi povej, pa ga dodam.

---

## A. Števila

### T1 ⭐ $\sqrt2$ ni racionalno število
**Dokaz.** Denimo $\sqrt2=\frac pq$, okrajšano. Potem $p^2=2q^2$, torej je $p^2$ sod in zato $p$ sod: $p=2k$. Od tod $4k^2=2q^2$, $q^2=2k^2$, torej je tudi $q$ sod. Protislovje z okrajšanostjo. ∎
*Posplošitev:* $\sqrt n$ je naravno ali iracionalno (vaje 1.3).

### T2 ⭐ Karakterizacija supremuma
$M=\sup A$ ⟺ (i) $a\le M$ za vse $a\in A$ in (ii) za vsak $\varepsilon>0$ obstaja $a\in A$, da je $a>M-\varepsilon$.
**Dokaz.** (⇒) (i) je definicija zgornje meje. Če bi za nek $\varepsilon$ veljalo $a\le M-\varepsilon$ za vse $a$, bi bil $M-\varepsilon$ manjša zgornja meja. (⇐) Po (i) je $M$ zgornja meja. Če bi bila $M'<M$ zgornja meja, vzemi $\varepsilon=M-M'$: po (ii) obstaja $a>M'$, protislovje. ∎

### T3 ⭐ Arhimedska lastnost
Za vsak $x\in\mathbb R$ obstaja $n\in\mathbb N$, da je $n>x$.
**Dokaz.** Sicer bi bila $\mathbb N$ navzgor omejena in bi imela $s=\sup\mathbb N$ (Dedekindov aksiom). Po T2 obstaja $n>s-1$, torej $n+1>s$ in $n+1\in\mathbb N$. Protislovje. ∎
*Posledica:* za vsak $\varepsilon>0$ obstaja $n$ z $\frac1n<\varepsilon$.

### T4 Gostota $\mathbb Q$ v $\mathbb R$
Za $a<b$ obstaja $q\in\mathbb Q$ z $a<q<b$.
**Dokaz.** Po T3 izberi $n$ z $\frac1n<b-a$. Naj bo $m$ najmanjše celo število z $m>na$ (obstaja po T3). Potem $m-1\le na<m$, torej $a<\frac mn\le a+\frac1n<b$. ∎
*Posledica:* med $a<b$ je tudi iracionalno število: $q\sqrt2$ za $q\in(\frac a{\sqrt2},\frac b{\sqrt2})$, $q\ne0$.

### T5 ⭐ Bernoullijeva neenakost
Za $x\ge-1$ in $n\in\mathbb N$ velja $(1+x)^n\ge1+nx$.
**Dokaz (indukcija).** $n=1$: enakost. Korak: $(1+x)^{n+1}=(1+x)^n(1+x)\ge(1+nx)(1+x)=1+(n+1)x+nx^2\ge1+(n+1)x$; pri prvem neenačaju smo pomnožili z $1+x\ge0$. ∎

### T6 $\mathbb Q$ nima lastnosti supremuma
$A=\{q\in\mathbb Q\mid q^2<2\}$ je navzgor omejena, a nima supremuma v $\mathbb Q$ (ker bi bil enak $\sqrt2\notin\mathbb Q$, T1). Zato potrebujemo $\mathbb R$ (Dedekindovi rezi).

---

## B. Kompleksna števila

### T7 ⭐ Lastnosti absolutne vrednosti
$\lvert zw\rvert=\lvert z\rvert\lvert w\rvert$ in $\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$.
**Dokaz.** $\lvert zw\rvert^2=zw\overline{zw}=z\bar z\,w\bar w=\lvert z\rvert^2\lvert w\rvert^2$.
$\lvert z+w\rvert^2=(z+w)(\bar z+\bar w)=\lvert z\rvert^2+\lvert w\rvert^2+2\operatorname{Re}(z\bar w)\le\lvert z\rvert^2+\lvert w\rvert^2+2\lvert z\rvert\lvert w\rvert=(\lvert z\rvert+\lvert w\rvert)^2$, ker $\operatorname{Re}u\le\lvert u\rvert$. ∎

### T8 ⭐ Množenje v polarni obliki in de Moivre
$r(\cos\alpha+i\sin\alpha)\cdot s(\cos\beta+i\sin\beta)=rs(\cos(\alpha+\beta)+i\sin(\alpha+\beta))$, zato $(\cos\varphi+i\sin\varphi)^n=\cos n\varphi+i\sin n\varphi$.
**Dokaz.** Zmnožimo: realni del $\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$, imaginarni $\sin\alpha\cos\beta+\cos\alpha\sin\beta=\sin(\alpha+\beta)$ (adicijska izreka). De Moivre z indukcijo po $n$. ∎

### T9 $n$-ti koreni
Za $w=Re^{i\theta}\ne0$ ima $z^n=w$ natanko $n$ rešitev $z_k=\sqrt[n]R\,e^{i(\theta+2k\pi)/n}$, $k=0,\dots,n-1$.
**Dokaz.** $z=re^{i\varphi}$: $r^ne^{in\varphi}=Re^{i\theta}$ ⟺ $r=\sqrt[n]R$ in $n\varphi=\theta+2k\pi$. Za $k$ in $k+n$ dobimo isti $z$, za $k=0,\dots,n-1$ pa različne argumente v $[\frac\theta n,\frac\theta n+2\pi)$. ∎

---

## C. Moč množic

### T10 ⭐ $\mathbb N\times\mathbb N$ je števna
**Dokaz.** $f(m,n)=2^{m-1}(2n-1)$ je bijekcija $\mathbb N\times\mathbb N\to\mathbb N$: vsako naravno število se na en sam način zapiše kot (potenca 2)·(liho število). ∎
(Ali: razvrstimo pare po diagonalah $m+n=2,3,4,\dots$)

### T11 ⭐ Števna unija števnih množic je števna; $\mathbb Q$ je števna
**Dokaz.** Naj bo $A_m=\{a_{m1},a_{m2},\dots\}$. Preslikava $\mathbb N\times\mathbb N\to\bigcup A_m$, $(m,n)\mapsto a_{mn}$, je surjektivna, zato je unija največ števna (T10). $\mathbb Q=\bigcup_{q\in\mathbb N}\{\frac pq\mid p\in\mathbb Z\}$. ∎

### T12 ⭐ $\mathbb R$ ni števna (Cantorjev diagonalni postopek)
**Dokaz.** Dovolj za $(0,1)$. Denimo, da so $x_1,x_2,\dots$ vsa števila v $(0,1)$, $x_n=0{,}d_{n1}d_{n2}d_{n3}\dots$ Definiraj $y=0{,}e_1e_2\dots$ z $e_n=5$, če $d_{nn}\ne5$, in $e_n=4$ sicer. Potem $y\in(0,1)$ in se od $x_n$ razlikuje na $n$-tem mestu (in nima dveh zapisov, ker nima cifer 0 in 9), torej $y\ne x_n$ za vse $n$. Protislovje. ∎

### T13 Cantorjev izrek: $\lvert A\rvert<\lvert\mathcal P(A)\rvert$
**Dokaz.** $a\mapsto\{a\}$ je injekcija. Naj bo $f:A\to\mathcal P(A)$ poljubna. $D=\{a\in A\mid a\notin f(a)\}$. Če bi bil $D=f(d)$, potem $d\in D\iff d\notin f(d)=D$. Protislovje, torej $f$ ni surjektivna. ∎

### T14 Cantor–Bernstein–Schröder (samo izjava)
Če obstajata injekciji $A\to B$ in $B\to A$, potem $\lvert A\rvert=\lvert B\rvert$. Pri računskih nalogah to pomeni: namesto bijekcije poišči dve injekciji.

---

## D. Zaporedja

### T15 ⭐ Limita je enolična
**Dokaz.** Naj $a_n\to a$ in $a_n\to b$, $a\ne b$, $\varepsilon=\frac{\lvert a-b\rvert}{2}$. Za dovolj velik $n$ je $\lvert a_n-a\rvert<\varepsilon$ in $\lvert a_n-b\rvert<\varepsilon$, torej $\lvert a-b\rvert\le\lvert a-a_n\rvert+\lvert a_n-b\rvert<2\varepsilon=\lvert a-b\rvert$. Protislovje. ∎

### T16 ⭐ Konvergentno zaporedje je omejeno
**Dokaz.** Za $\varepsilon=1$ obstaja $N$, da je $\lvert a_n-a\rvert<1$ za $n\ge N$, torej $\lvert a_n\rvert<\lvert a\rvert+1$. Potem $\lvert a_n\rvert\le\max\{\lvert a_1\rvert,\dots,\lvert a_{N-1}\rvert,\lvert a\rvert+1\}$ za vse $n$. ∎
(Obrat ne velja: $(-1)^n$.)

### T17 Računska pravila
Če $a_n\to a$ in $b_n\to b$, potem $a_n+b_n\to a+b$, $a_nb_n\to ab$, in $\frac{a_n}{b_n}\to\frac ab$, če $b\ne0$.
**Dokaz (vsota).** Za $\varepsilon>0$ izberi $N$, da je $\lvert a_n-a\rvert<\frac\varepsilon2$ in $\lvert b_n-b\rvert<\frac\varepsilon2$ za $n\ge N$. Potem $\lvert a_n+b_n-a-b\rvert<\varepsilon$.
**(produkt)** $\lvert a_nb_n-ab\rvert\le\lvert a_n\rvert\lvert b_n-b\rvert+\lvert b\rvert\lvert a_n-a\rvert\le M\lvert b_n-b\rvert+\lvert b\rvert\lvert a_n-a\rvert\to0$, kjer je $M$ meja za $\lvert a_n\rvert$ (T16). ∎

### T18 ⭐ Izrek o sendviču
Če $a_n\le c_n\le b_n$ (od nekod naprej) in $a_n\to L$, $b_n\to L$, potem $c_n\to L$.
**Dokaz.** Za $\varepsilon>0$ je za velike $n$: $L-\varepsilon<a_n\le c_n\le b_n<L+\varepsilon$. ∎

### Štirje izreki, ki povejo, *da* zaporedje konvergira (ne pa h čemu)

#### T19 ⭐ Monotono in omejeno zaporedje je konvergentno
**Dokaz.** Naj $(a_n)$ narašča in bo navzgor omejeno; $s=\sup\{a_n\}$ obstaja. Za $\varepsilon>0$ po T2 obstaja $N$ z $a_N>s-\varepsilon$. Za $n\ge N$: $s-\varepsilon<a_N\le a_n\le s$, torej $\lvert a_n-s\rvert<\varepsilon$. Limita je $\sup$ (pri padajočem $\inf$). ∎

#### T20 ⭐ Bolzano–Weierstrass: vsako omejeno zaporedje ima konvergentno podzaporedje
**Dokaz (bisekcija).** $a_n\in[c_0,d_0]$. Razpolovi interval; vsaj ena polovica vsebuje neskončno členov, to je $[c_1,d_1]$. Ponavljaj: dobiš $[c_k,d_k]$ dolžine $\frac{d_0-c_0}{2^k}$ z neskončno členi. Izberi $n_1<n_2<\dots$ z $a_{n_k}\in[c_k,d_k]$. $(c_k)$ narašča, $(d_k)$ pada, obe omejeni, torej konvergirata (T19) k isti limiti (razlika $\to0$). Po sendviču (T18) $a_{n_k}$ konvergira k tej limiti. ∎
(Drug dokaz: vsako zaporedje ima monotono podzaporedje; nato T19.)

#### T21 ⭐ Cauchyjev pogoj: zaporedje v $\mathbb R$ konvergira ⟺ je Cauchyjevo
Cauchyjevo: $\forall\varepsilon>0\ \exists N\ \forall m,n\ge N:\ \lvert a_m-a_n\rvert<\varepsilon$.
**Dokaz.** (⇒) $\lvert a_m-a_n\rvert\le\lvert a_m-a\rvert+\lvert a-a_n\rvert<\frac\varepsilon2+\frac\varepsilon2$.
(⇐) Cauchyjevo je omejeno (kot T16 z $\varepsilon=1$). Po T20 ima podzaporedje $a_{n_k}\to a$. Za $\varepsilon>0$ izberi $N$ iz Cauchyjevega pogoja za $\frac\varepsilon2$ in $k$ z $n_k\ge N$, $\lvert a_{n_k}-a\rvert<\frac\varepsilon2$. Za $n\ge N$: $\lvert a_n-a\rvert\le\lvert a_n-a_{n_k}\rvert+\lvert a_{n_k}-a\rvert<\varepsilon$. ∎

#### T22 Omejeno zaporedje z natanko enim stekališčem je konvergentno
**Dokaz.** Naj bo $s$ edino stekališče in $a_n\not\to s$. Potem za nek $\varepsilon>0$ neskončno členov leži izven $(s-\varepsilon,s+\varepsilon)$. Ti tvorijo omejeno podzaporedje, ki ima po T20 stekališče $t$ z $\lvert t-s\rvert\ge\varepsilon$. To je stekališče $(a_n)$, protislovje. ∎

> Ti štirje so verjetno »4 izreki, ki povejo, da zaporedje konvergira«. Če so na predavanjih navedeni drugi, mi pošlji seznam.

### T23 Zaporedje $\left(1+\frac1n\right)^n$ konvergira (število $e$)
**Ideja.** $a_n=\left(1+\frac1n\right)^n$ narašča in je omejeno, nato T19.
- Narašča: $\frac{a_{n+1}}{a_n}=\left(\frac{n(n+2)}{(n+1)^2}\right)^{n+1}\cdot\frac{n+1}{n}=\left(1-\frac1{(n+1)^2}\right)^{n+1}\frac{n+1}n\ge\left(1-\frac1{n+1}\right)\frac{n+1}n=1$ (Bernoulli, T5).
- Omejeno: binomska formula, $\binom nk\frac1{n^k}\le\frac1{k!}\le\frac1{2^{k-1}}$, torej $a_n\le1+1+\frac12+\frac14+\dots<3$. ∎

### T24 Stekališče in podzaporedja
$s$ je stekališče $(a_n)$ (v vsaki okolici $s$ je neskončno členov) ⟺ obstaja podzaporedje $a_{n_k}\to s$.
**Dokaz.** (⇐) V vsaki okolici so vsi $a_{n_k}$ od nekod naprej. (⇒) Izberi $n_1$ z $\lvert a_{n_1}-s\rvert<1$, nato $n_2>n_1$ z $\lvert a_{n_2}-s\rvert<\frac12$, …, $n_k>n_{k-1}$ z $\lvert a_{n_k}-s\rvert<\frac1k$ (mogoče, ker je členov neskončno). ∎
$\limsup a_n$ = največje stekališče, $\liminf a_n$ = najmanjše.

---

## Kako se učiti
- Vsak dan se nauči izreke iz poglavja te lekcije (glej [[analiza/Plan|Plan]]), ~30–45 min.
- Test: pokrij dokaz, napiši izjavo in dokaz na prazen list, primerjaj.
- Na plonk listku naj bodo **izjave in ključni koraki** (ideja v eni vrstici), ne celi dokazi.
