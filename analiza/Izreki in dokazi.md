---
predmet: Analiza 1
tags: [analiza, teorija, izreki]
---
# Izreki in dokazi (teoretični del kolokvija)

← [[analiza/Analiza|Analiza]]

Na kolokviju sta **2 teoretični nalogi s predavanj**, vsaka dvigne oceno za 1 (3 računske naloge = največ 8). Tu so izreki, ki najverjetneje pridejo, s kratkimi dokazi. Za vsak izrek se nauči: **natančno izjavo**, **idejo dokaza v enem stavku**, nato dokaz.

⭐ = najverjetneje (osnovni izreki poglavja, kratki dokazi).

**Kako je organizirano:** ta zapisek je **pregled vse teorije** za kolokvij. Iste izreke z dokazi najdeš tudi v lekcijah, vsakega pri temi, kjer ga potrebuješ, skupaj s teoretičnimi nalogami s kolokvijev (P/N trditve z utemeljitvijo). Ko se izrek v lekciji popravi ali doda, se posodobi tudi tukaj.

| Poglavje | Izreki | Lekcija |
|---|---|---|
| A. Števila | T1–T6, T25–T28 | [[analiza/Lekcije/Lekcija 1 - Neenačbe, sup in inf, indukcija, iracionalnost\|Lekcija 1]] |
| B. Kompleksna števila | T7–T9, T29 | [[analiza/Lekcije/Lekcija 2 - Kompleksna števila\|Lekcija 2]] |
| C. Moč množic | T10–T14 | [[analiza/Lekcije/Lekcija 3 - Moč množic\|Lekcija 3]] |
| D. Zaporedja, limite | T15–T18, T20, T24, T31–T35 | [[analiza/Lekcije/Lekcija 4 - Limite zaporedij\|Lekcija 4]] |
| D. Izreki o konvergenci | T19, T30, T21, T22, T23 | [[analiza/Lekcije/Lekcija 5 - Rekurzivna zaporedja in izreki o konvergenci\|Lekcija 5]] |

> **Preverjeno 2. 12.** z zapiski predavanj na tvojem računalniku (`Gradivo/Zapiski predavanj`: 1. števila, 2. zaporedja; zapiski so iz let 2017/18–2018/19) in s skripto Globevnik–Brojan (`skripta.pdf`, pogl. 1–2). Izreki, ki jih v zapiskih ni, so označeni *(ni v zapiskih)*: tisti so manj verjetni. Številke T so naše, ne s predavanj.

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
$A=\{q\in\mathbb Q\mid q>0,\ q^2<2\}$ je navzgor omejena (z $2$), a v $\mathbb Q$ nima supremuma. Zato potrebujemo $\mathbb R$ (Dedekindovi rezi).
**Dokaz (s predavanj).** Za racionalen $a>0$ naj bo $q=\frac{2a+2}{a+2}\in\mathbb Q$. Izračun:
$q-a=\frac{2-a^2}{a+2}$
$q^2-2=\frac{2(a^2-2)}{(a+2)^2}$
- Če $a^2<2$: $q>a$ in $q^2<2$, torej $A$ nima največjega elementa.
- Če $a^2>2$: $q<a$ in $q^2>2$, torej med racionalnimi zgornjimi mejami ni najmanjše.
- $a^2=2$ ni mogoče (T1).

Torej v $\mathbb Q$ ni najmanjše zgornje meje množice $A$. ∎

### T25 ⭐ Dedekindov aksiom (izrek o supremumu)
Vsaka neprazna navzgor omejena množica $\mathcal A\subset\mathbb R$ ima natančno zgornjo mejo.
**Dokaz (z rezi, kot na predavanjih).** Realna števila so rezi; $A\le B$ pomeni $A\subseteq B$. Naj bo $B$ zgornja meja množice $\mathcal A$. Definiraj $C=\bigcup_{A\in\mathcal A}A$.
- $C$ je rez: $C\ne\emptyset$ (vsebuje neki $A\ne\emptyset$); $C\subseteq B$, torej $C\ne\mathbb Q$; če $p\in C$, je $p\in A$ za nek $A$, in vsak $q<p$ je v $A\subseteq C$; $A$ nima največjega elementa, zato ga nima niti $C$ pri $p$.
- $C$ je zgornja meja: $A\subseteq C$ za vse $A\in\mathcal A$.
- $C$ je najmanjša: če $D<C$, obstaja $s\in C\setminus D$, torej $s\in A$ za nek $A$, in $D<A$; $D$ ni zgornja meja. ∎
Infimum: $\inf\mathcal A=-\sup(-\mathcal A)$.

### T26 Decimalni zapis: periodičen ⟺ racionalen
**Dokaz.** (⇒) Če $x=d'.d_1\dots d_k\overline{d_{k+1}\dots d_{k+m}}$, je $10^{k+m}x-10^kx$ celo število, torej $x=\frac{\text{celo}}{10^{k+m}-10^k}\in\mathbb Q$. (⇐) Pri deljenju $m:n$ so ostanki iz $\{0,1,\dots,n-1\}$; po največ $n$ korakih se ostanek ponovi (ali deljenje konča), od tam se cifre ponavljajo. ∎

### T27 Obstoj $n$-tega korena
Za $x>0$ in $n\in\mathbb N$ obstaja natanko en $y>0$ z $y^n=x$. Dokaz: $E=\{t\ge0\mid t^n<x\}$, $y=\sup E$ (T25), pokaži, da $y^n<x$ in $y^n>x$ vodita v protislovje. Celoten dokaz: [[analiza/_rešitve/Lekcija 1 - rešitve|Lekcija 1 - rešitve]], naloga 32 (vaje 1.15).

### T28 Trikotniška neenakost v $\mathbb R$
$\lvert x+y\rvert\le\lvert x\rvert+\lvert y\rvert$ in $\big\lvert\lvert x\rvert-\lvert y\rvert\big\rvert\le\lvert x\pm y\rvert$.
**Dokaz.** Primeri po predznakih: če sta $x,y$ istega predznaka, velja enakost; če $x>0>y$, je $\lvert x+y\rvert$ enako $\lvert x\rvert-\lvert y\rvert$ ali $\lvert y\rvert-\lvert x\rvert$, oboje $\le\lvert x\rvert+\lvert y\rvert$. Druga: $\lvert x\rvert=\lvert(x+y)-y\rvert\le\lvert x+y\rvert+\lvert y\rvert$, torej $\lvert x\rvert-\lvert y\rvert\le\lvert x+y\rvert$; simetrično. ∎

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

### T29 $\mathbb C$ je obseg; lastnosti konjugacije
$(a,b)+(c,d)=(a+c,b+d)$, $(a,b)(c,d)=(ac-bd,ad+bc)$. Inverz $\alpha=(a,b)\ne0$: $\alpha^{-1}=\left(\frac{a}{a^2+b^2},\frac{-b}{a^2+b^2}\right)$ (preveri $\alpha\alpha^{-1}=(1,0)$).
$\overline{\alpha+\beta}=\bar\alpha+\bar\beta$, $\overline{\alpha\beta}=\bar\alpha\bar\beta$, $\operatorname{Re}\alpha=\frac{\alpha+\bar\alpha}2$, $\operatorname{Im}\alpha=\frac{\alpha-\bar\alpha}{2i}$, $\alpha\bar\alpha=\lvert\alpha\rvert^2$. Dokaz: izračun v komponentah.
$\mathbb C$ ni mogoče urediti ($i^2=-1<0$ bi bilo v protislovju z $x^2\ge0$).

---

## C. Moč množic

### T10 $\mathbb N\times\mathbb N$ je števna *(v zapiskih kot del dokaza za $\mathbb Q$)*
**Dokaz.** $f(m,n)=2^{m-1}(2n-1)$ je bijekcija $\mathbb N\times\mathbb N\to\mathbb N$: vsako naravno število se na en sam način zapiše kot (potenca 2)·(liho število). ∎
(Ali: razvrstimo pare po diagonalah $m+n=2,3,4,\dots$)

### T11 ⭐ $\mathbb Z$ in $\mathbb Q$ sta števni (števna unija števnih je števna)
**Na predavanjih:** $\mathbb Z=\{0,1,-1,2,-2,\dots\}$; ulomke $\frac mn$ zapišemo v tabelo (vrstica $n$, stolpec $m$) in jih štejemo po diagonalah, ponovitve izpustimo.
**Splošno.** Naj bo $A_m=\{a_{m1},a_{m2},\dots\}$. Preslikava $\mathbb N\times\mathbb N\to\bigcup A_m$, $(m,n)\mapsto a_{mn}$, je surjektivna, zato je unija največ števna (T10). $\mathbb Q=\bigcup_{q\in\mathbb N}\{\frac pq\mid p\in\mathbb Z\}$. ∎

### T12 ⭐ $\mathbb R$ ni števna (Cantorjev diagonalni postopek)
**Dokaz.** Dovolj za $(0,1)$. Denimo, da so $x_1,x_2,\dots$ vsa števila v $(0,1)$, $x_n=0{,}d_{n1}d_{n2}d_{n3}\dots$ Definiraj $y=0{,}e_1e_2\dots$ z $e_n=5$, če $d_{nn}\ne5$, in $e_n=4$ sicer. Potem $y\in(0,1)$ in se od $x_n$ razlikuje na $n$-tem mestu (in nima dveh zapisov, ker nima cifer 0 in 9), torej $y\ne x_n$ za vse $n$. Protislovje. ∎

### T13 Cantorjev izrek *(ni v zapiskih)*: $\lvert A\rvert<\lvert\mathcal P(A)\rvert$
**Dokaz.** $a\mapsto\{a\}$ je injekcija. Naj bo $f:A\to\mathcal P(A)$ poljubna. $D=\{a\in A\mid a\notin f(a)\}$. Če bi bil $D=f(d)$, potem $d\in D\iff d\notin f(d)=D$. Protislovje, torej $f$ ni surjektivna. ∎

### T14 Cantor–Bernstein–Schröder (samo izjava) *(ni v zapiskih)*
Če obstajata injekciji $A\to B$ in $B\to A$, potem $\lvert A\rvert=\lvert B\rvert$. Pri računskih nalogah to pomeni: namesto bijekcije poišči dve injekciji.

---

## D. Zaporedja

### T15 ⭐ Limita je enolična
**Dokaz.** Naj $a_n\to a$ in $a_n\to b$, $a\ne b$, $\varepsilon=\frac{\lvert a-b\rvert}{2}$. Za dovolj velik $n$ je $\lvert a_n-a\rvert<\varepsilon$ in $\lvert a_n-b\rvert<\varepsilon$, torej $\lvert a-b\rvert\le\lvert a-a_n\rvert+\lvert a_n-b\rvert<2\varepsilon=\lvert a-b\rvert$. Protislovje. ∎

### T16 ⭐ Konvergentno zaporedje je omejeno
**Dokaz.** Za $\varepsilon=1$ obstaja $N$, da je $\lvert a_n-a\rvert<1$ za $n\ge N$, torej $\lvert a_n\rvert<\lvert a\rvert+1$. Potem $\lvert a_n\rvert\le\max\{\lvert a_1\rvert,\dots,\lvert a_{N-1}\rvert,\lvert a\rvert+1\}$ za vse $n$. ∎
(Obrat ne velja: $(-1)^n$.)

### T17 ⭐ Računska pravila
Če $a_n\to a$ in $b_n\to b$, potem $a_n\pm b_n\to a\pm b$, $a_nb_n\to ab$, in $\frac{a_n}{b_n}\to\frac ab$, če $b_n\ne0$, $b\ne0$.
**Dokaz (vsota).** Za $\varepsilon>0$ izberi $N$, da je $\lvert a_n-a\rvert<\frac\varepsilon2$ in $\lvert b_n-b\rvert<\frac\varepsilon2$ za $n\ge N$. Potem $\lvert a_n+b_n-a-b\rvert<\varepsilon$.
**(produkt)** $\lvert a_nb_n-ab\rvert\le\lvert a_n\rvert\lvert b_n-b\rvert+\lvert b\rvert\lvert a_n-a\rvert\le M\lvert b_n-b\rvert+\lvert b\rvert\lvert a_n-a\rvert\to0$, kjer je $M$ meja za $\lvert a_n\rvert$ (T16). **(1/a_n)** Ker $a\ne0$, so od nekod naprej vsi $\lvert a_n\rvert>\frac{\lvert a\rvert}2$; naj bo $\eta=\min\{\frac{\lvert a\rvert}2,\lvert a_1\rvert,\dots,\lvert a_M\rvert\}>0$. Potem $\left\lvert\frac1a-\frac1{a_n}\right\rvert=\frac{\lvert a_n-a\rvert}{\lvert a\rvert\lvert a_n\rvert}\le\frac{\lvert a_n-a\rvert}{\lvert a\rvert\eta}\to0$. ∎

### T18 ⭐ Izrek o sendviču
Če $a_n\le c_n\le b_n$ (od nekod naprej) in $a_n\to L$, $b_n\to L$, potem $c_n\to L$.
**Dokaz.** Za $\varepsilon>0$ je za velike $n$: $L-\varepsilon<a_n\le c_n\le b_n<L+\varepsilon$. ∎

### T31 Podzaporedje konvergentnega zaporedja konvergira k isti limiti
**Dokaz.** Za $\varepsilon>0$ obstaja $M$ z $\lvert x_n-x\rvert<\varepsilon$ za $n\ge M$. Ker $n_i\ge i$, je $\lvert x_{n_i}-x\rvert<\varepsilon$ za $i\ge M$. ∎
*Posledica:* rep zaporedja ima isto limito. Če ima zaporedje dve podzaporedji z različnima limitama, divergira.

### T32 Če $a_n\le b_n$ za vse $n$, je $\lim a_n\le\lim b_n$
**Dokaz.** Če $a=\lim a_n>b=\lim b_n$, vzemi $\varepsilon=\frac{a-b}2$: za velike $n$ je $b_n<b+\varepsilon=a-\varepsilon<a_n$. Protislovje. ∎

### T20 ⭐ Vsako omejeno zaporedje ima stekališče (Bolzano–Weierstrass)
**Dokaz (s predavanj).** Naj bo $m$ spodnja meja, $M$ zgornja. $U=\{u\in\mathbb R\mid a_n<u$ za največ končno mnogo $n\}$. $m\in U$, torej $U\ne\emptyset$; $M+1\notin U$ (vsi členi so manjši od $M+1$) in če $u\in U$, so v $U$ tudi vsa manjša števila, zato je $U$ navzgor omejena z $M+1$. Naj bo $a=\sup U$ (T25). Za $\varepsilon>0$: $a-\frac\varepsilon2\in U$ (če $b\in U$, so v $U$ vsa manjša števila), $a+\frac\varepsilon2\notin U$. Torej je levo od $a+\frac\varepsilon2$ neskončno členov, levo od $a-\frac\varepsilon2$ pa končno. V $(a-\varepsilon,a+\varepsilon)$ je neskončno členov: $a$ je stekališče. ∎
*Posledica (s T24):* vsako omejeno zaporedje ima konvergentno podzaporedje.
(Drug dokaz: bisekcija intervala, kjer vsakič izberemo polovico z neskončno členi.)

### Štirje izreki, ki povejo, *da* zaporedje konvergira (ne pa h čemu)

Po zapiskih predavanj so to verjetno: **T19** (monotono + omejeno), **T30** (vloženi intervali), **T21** (Cauchyjev pogoj), **T22** (omejeno z enim stekališčem).

#### T19 ⭐ Monotono zaporedje je konvergentno ⟺ je omejeno
Če $a_n$ narašča in je navzgor omejeno, je $\lim a_n=\sup a_n$; če pada in je navzdol omejeno, je $\lim a_n=\inf a_n$.
**Dokaz.** (⇒) T16. (⇐) Naj $(a_n)$ narašča, $a=\sup a_n$ (obstaja, T25). Za $\varepsilon>0$ po T2 obstaja $M$ z $a_M>a-\varepsilon$. Ker zaporedje narašča, za $n\ge M$: $a-\varepsilon<a_M\le a_n\le a$, torej $\lvert a_n-a\rvert<\varepsilon$. ∎
*Primer s predavanj:* $b_n=\frac1{\sqrt n}$ pada, $b_n>0$, torej konvergira; limita $c\ge0$ zadošča $c\le\frac1{\sqrt n}$ za vse $n$, torej $c^2\le\frac1n$ in $c=0$ (Arhimed).

#### T30 ⭐ Izrek o vloženih intervalih
Naj bodo $I_n=[a_n,b_n]$ zaprti intervali z $I_{n+1}\subseteq I_n$ in $\lim(b_n-a_n)=0$. Potem obstaja natanko eno število $c$, ki leži v vseh $I_n$: $\{c\}=\bigcap_n I_n$.
**Dokaz.** $(a_n)$ narašča in je navzgor omejeno z $b_1$, $(b_n)$ pada in je navzdol omejeno z $a_1$; po T19 obe konvergirata. $0=\lim(b_n-a_n)=\lim b_n-\lim a_n$, torej imata isto limito $c$. Ker $a_n\le c=\sup a_k$ in $c=\inf b_k\le b_n$, je $c\in I_n$ za vse $n$. Enoličnost: če $c,c'\in I_n$ za vse $n$, je $\lvert c-c'\rvert\le b_n-a_n\to0$. ∎

#### T21 ⭐ Cauchyjev pogoj: zaporedje konvergira ⟺ je Cauchyjevo
Cauchyjevo: $\forall\varepsilon>0\ \exists M\ \forall m,n\ge M:\ \lvert a_m-a_n\rvert<\varepsilon$.
**Dokaz (s predavanj).** (⇒) $\lvert a_m-a_n\rvert\le\lvert a_m-a\rvert+\lvert a-a_n\rvert<2\varepsilon$.
(⇐) *Omejeno:* za $\varepsilon=1$ obstaja $M$ z $\lvert a_n-a_M\rvert<1$ za $n\ge M$; vsi členi razen $a_1,\dots,a_{M-1}$ ležijo v $(a_M-1,a_M+1)$. Po T20 ima stekališče $s$. *$s$ je limita:* sicer bi za nek $\varepsilon$ zunaj $(s-\varepsilon,s+\varepsilon)$ ležalo neskončno členov; to omejeno podzaporedje ima stekališče $t$ z $\lvert t-s\rvert\ge\varepsilon$, ki je tudi stekališče $(a_n)$. Cauchyjevo zaporedje pa ne more imeti dveh stekališč: v $(s-\frac\varepsilon3,s+\frac\varepsilon3)$ in v $(t-\frac\varepsilon3,t+\frac\varepsilon3)$ je neskončno členov, torej obstajata $m,n\ge M$ z $\lvert a_m-a_n\rvert\ge\frac\varepsilon3$. Protislovje. ∎

#### T22 Omejeno zaporedje z enim samim stekališčem je konvergentno
**Dokaz.** Drugi del dokaza T21: če bi bilo zunaj $(s-\varepsilon,s+\varepsilon)$ neskončno členov, bi imelo to podzaporedje (T20) še eno stekališče $t\ne s$. ∎
*Opomba:* omejenost je potrebna: $1,1,1,2,1,3,1,4,\dots$ ima eno stekališče in divergira.

### T23 ⭐ Zaporedje $\left(1+\frac1n\right)^n$ konvergira (število $e$)
**Dokaz (s predavanj).** Po binomski formuli
$a_n=\sum_{k=0}^n\binom nk\frac1{n^k}=1+1+\frac1{2!}\left(1-\frac1n\right)+\frac1{3!}\left(1-\frac1n\right)\left(1-\frac2n\right)+\dots+\frac1{n!}\left(1-\frac1n\right)\cdots\left(1-\frac{n-1}n\right)$,
ker $\binom nk\frac1{n^k}=\frac1{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}=\frac1{k!}\left(1-\frac1n\right)\cdots\left(1-\frac{k-1}n\right)$.
- **Narašča:** v $a_{n+1}$ je vsak oklepaj $\left(1-\frac j{n+1}\right)>\left(1-\frac jn\right)$, poleg tega ima $a_{n+1}$ en pozitiven člen več. Torej $a_n<a_{n+1}$.
- **Omejeno:** vsak oklepaj je $\le1$, zato $a_n\le1+1+\frac1{2!}+\dots+\frac1{n!}\le1+1+\frac12+\frac1{2^2}+\dots+\frac1{2^{n-1}}<1+\frac{1}{1-\frac12}=3$.

Po T19 konvergira; limito označimo z $e$. ∎

### T33 Posebne limite (s predavanj)
- $\lvert a\rvert<1\Rightarrow a^n\to0$; $a>1\Rightarrow a^n\to\infty$. *Dokaz:* za $a\in(0,1)$ je $a^n$ padajoče in omejeno z $0$, limita $L$ zadošča $L=aL$, torej $L=0$; za negativne $a$ sendvič $-\lvert a\rvert^n\le a^n\le\lvert a\rvert^n$. Za $a>1$: naraščajoče, če bi bilo omejeno, bi bila limita $L=aL$, $L=0$, nemogoče.
- $\sqrt[n]a\to1$ za $a>0$. *Dokaz ($a>1$):* $\sqrt[n]a$ pada in je $\ge1$, limita $L\ge1$; če $L>1$, je $a\ge L^n\to\infty$ za vse $n$, protislovje.
- $\sqrt[n]n\to1$. *Dokaz:* $n=(1+(\sqrt[n]n-1))^n\ge\binom n2(\sqrt[n]n-1)^2$, torej $0\le\sqrt[n]n-1\le\sqrt{\frac2{n-1}}\to0$, sendvič.
- $\frac{n^\alpha}{q^n}\to0$ za $q>1$. *Dokaz:* $a_{n+1}=\left(1+\frac1n\right)^\alpha\frac1q\,a_n$ in $\left(1+\frac1n\right)^\alpha\frac1q<1$ od nekod naprej; od tam pada in je $\ge0$, limita $L=\frac1qL$, torej $L=0$.

### T34 $\limsup$ in $\liminf$
Za omejeno $(a_n)$ je $J$ množica stekališč, $\limsup a_n=\sup J$, $\liminf a_n=\inf J$ (in sta tudi stekališči, torej max/min $J$).
**Karakterizacija:** $s=\limsup a_n$ ⟺ za vsak $\varepsilon>0$: (1) $a_n>s+\varepsilon$ za kvečjemu končno mnogo $n$ in (2) $a_n>s-\varepsilon$ za neskončno mnogo $n$.
Tudi: $\limsup a_n=\inf_n\left(\sup_{k\ge n}a_k\right)=\lim_n\left(\sup_{k\ge n}a_k\right)$ ($\sup_{k\ge n}a_k$ pada, T19).
Če $a_n\le b_n$, je $\limsup a_n\le\limsup b_n$ in $\liminf a_n\le\liminf b_n$.

### T35 Zaporedja kompleksnih števil
$z_n\to z$ ⟺ $\operatorname{Re}z_n\to\operatorname{Re}z$ in $\operatorname{Im}z_n\to\operatorname{Im}z$. Posledično: računska pravila in Cauchyjev pogoj veljajo tudi v $\mathbb C$.
**Dokaz.** (⇒) $\lvert\operatorname{Re}z_n-\operatorname{Re}z\rvert\le\lvert z_n-z\rvert<\varepsilon$, enako za $\operatorname{Im}$. (⇐) $\lvert z_n-z\rvert=\sqrt{(\operatorname{Re}z_n-\operatorname{Re}z)^2+(\operatorname{Im}z_n-\operatorname{Im}z)^2}<\sqrt2\,\varepsilon$. ∎

### T24 ⭐ Stekališče in podzaporedja
$s$ je stekališče $(a_n)$ (v vsaki okolici $s$ je neskončno členov) ⟺ obstaja podzaporedje $a_{n_k}\to s$.
**Dokaz.** (⇐) V vsaki okolici so vsi $a_{n_k}$ od nekod naprej. (⇒) Izberi $n_1$ z $\lvert a_{n_1}-s\rvert<1$, nato $n_2>n_1$ z $\lvert a_{n_2}-s\rvert<\frac12$, …, $n_k>n_{k-1}$ z $\lvert a_{n_k}-s\rvert<\frac1k$ (mogoče, ker je členov neskončno). ∎
$\limsup a_n$ = največje stekališče, $\liminf a_n$ = najmanjše.

---

## Kako se učiti
- Izreke se učiš sproti v lekcijah (tabela zgoraj): preberi dokaz, ga pokrij in napiši sam. Teoretične naloge v vsaki lekciji (razdelek F) so za preverjanje.
- Ta zapisek uporabi za ponavljanje celote, npr. v nedeljo in ponedeljek pred kolokvijem.
- Test: pokrij dokaz, napiši izjavo in dokaz na prazen list, primerjaj.
- Na plonk listku naj bodo **izjave in ključni koraki** (ideja v eni vrstici), ne celi dokazi.
