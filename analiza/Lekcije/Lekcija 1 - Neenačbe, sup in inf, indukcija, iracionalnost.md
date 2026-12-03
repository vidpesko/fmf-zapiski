---
predmet: Analiza 1
tags: [analiza, lekcija, tip-C, tip-F]
datum: 2026-12-02
---
# Lekcija 1: Neenačbe, sup in inf, indukcija, iracionalnost

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Lekcija 1 - rešitve|Lekcija 1 - rešitve]]

**Tipa C in F** iz [[analiza/Analiza starih kolokvijev|Analiza starih kolokvijev]]: skupaj se pojavita v skoraj vsakem kolokviju (10–20 točk). Vir: vaje *sklop 1* (`ana1_sklop_1_naloge`), domače naloge DN 1–3 in kolokviji 2014/15–2018/19.

**Teorija za kolokvij:** vsi izreki s predavanj za to poglavje (T1–T6, T25–T28) so spodaj v teoriji, vsak pri svoji temi, z dokazom. Najpomembnejši so označeni z ⭐: $\sqrt2\notin\mathbb Q$, karakterizacija supremuma, Arhimedska lastnost, Bernoulli, Dedekindov aksiom. Pregled vse teorije za kolokvij: [[analiza/Izreki in dokazi|Izreki in dokazi]].

**Čas: ~3,5 h.**
1. Teorija z izreki (45 min): pri vsakem izreku preberi dokaz, nato ga pokrij in napiši sam.
2. Naloge z ⭐ (~2 h), vključno s teoretičnimi nalogami v razdelku F.
3. Ostale naloge so za utrjevanje, če ostane čas.

Rešitve odpri šele, ko nalogo rešiš ali se zatakneš za več kot 10 min.

---

## Teorija

### Neenačbe (recept)
1. **Definicijsko območje:** pod korenom $\ge0$, imenovalec $\ne0$.
2. **Primeri:** razbij realno os na intervale, kjer imajo izrazi znotraj absolutnih vrednosti in imenovalci stalen predznak (vsak je na celem intervalu ali pozitiven ali negativen).
3. **Kvadriranje** je ekvivalentno samo, ko sta obe strani $\ge0$. Če je ena stran negativna, je neenačba v tistem primeru takoj rešena (ali nerešljiva).
4. **Ulomek:** z imenovalcem množiš samo, ko poznaš njegov predznak. Druga pot: vse prenesi na eno stran, $\frac{P(x)}{Q(x)}>0$, in naredi tabelo predznakov ničel $P$ in $Q$.
5. **Polinom 3. stopnje:** celoštevilske ničle so delitelji prostega člena; razcep s Hornerjem.
6. **Substitucija** $t=\sqrt{x+a}$ odpravi koren (pazi: $t\ge0$).
7. Na koncu: presek z območjem primera, unija čez primere. Preizkusi eno točko.

Uporabno:
- $\lvert A\rvert<B \iff -B<A<B$
- $\lvert A\rvert>B \iff A>B$ ali $A<-B$
- $\lvert A\rvert\ge\lvert B\rvert \iff A^2\ge B^2$

**Izreki s predavanj** (teoretični del kolokvija: nauči se izjavo in dokaz)

#### Izrek T28: Trikotniška neenakost v $\mathbb R$
$\lvert x+y\rvert\le\lvert x\rvert+\lvert y\rvert$ in $\big\lvert\lvert x\rvert-\lvert y\rvert\big\rvert\le\lvert x\pm y\rvert$.
**Dokaz.** Primeri po predznakih: če sta $x,y$ istega predznaka, velja enakost; če $x>0>y$, je $\lvert x+y\rvert$ enako $\lvert x\rvert-\lvert y\rvert$ ali $\lvert y\rvert-\lvert x\rvert$, oboje $\le\lvert x\rvert+\lvert y\rvert$. Druga: $\lvert x\rvert=\lvert(x+y)-y\rvert\le\lvert x+y\rvert+\lvert y\rvert$, torej $\lvert x\rvert-\lvert y\rvert\le\lvert x+y\rvert$; simetrično. ∎

### Supremum in infimum
- $M$ je **zgornja meja** $A$, če $a\le M$ za vse $a\in A$.
- $\sup A$ je **najmanjša** zgornja meja: $M=\sup A$ ⟺ (i) $a\le M$ za vse $a\in A$ **in** (ii) za vsak $\varepsilon>0$ obstaja $a\in A$ z $a>M-\varepsilon$.
- $\max A$ obstaja ⟺ $\sup A\in A$ (in takrat $\max A=\sup A$).
- **Dedekindov aksiom:** vsaka neprazna navzgor omejena $A\subset\mathbb R$ ima $\sup A$.
- Za $\inf$ in $\min$ vse enako, z obrnjenimi neenakostmi.

**Recept za množico $\{f(n)\mid n\in\mathbb N\}$:** zapiši $f(n)=c\pm g(n)$, kjer $g(n)\to0$ monotono (deljenje polinomov). Če zaporedje narašča: $\min=f(1)$, $\sup=c$ (ni dosežen). Pri dokazu $\sup$ pokaži (i) in (ii).

**Recept za množico, podano z neenačbo:** reši neenačbo, dobiš unijo intervalov; robne točke so $\inf$/$\sup$; zaprt rob pomeni $\min$/$\max$.

**Izreki s predavanj** (teoretični del kolokvija: nauči se izjavo in dokaz)

#### Izrek T2 ⭐: Karakterizacija supremuma
$M=\sup A$ ⟺ (i) $a\le M$ za vse $a\in A$ in (ii) za vsak $\varepsilon>0$ obstaja $a\in A$, da je $a>M-\varepsilon$.
**Dokaz.** (⇒) (i) je definicija zgornje meje. Če bi za nek $\varepsilon$ veljalo $a\le M-\varepsilon$ za vse $a$, bi bil $M-\varepsilon$ manjša zgornja meja. (⇐) Po (i) je $M$ zgornja meja. Če bi bila $M'<M$ zgornja meja, vzemi $\varepsilon=M-M'$: po (ii) obstaja $a>M'$, protislovje. ∎

#### Izrek T25 ⭐: Dedekindov aksiom (izrek o supremumu)
Vsaka neprazna navzgor omejena množica $\mathcal A\subset\mathbb R$ ima natančno zgornjo mejo.
**Dokaz (z rezi, kot na predavanjih).** Realna števila so rezi; $A\le B$ pomeni $A\subseteq B$. Naj bo $B$ zgornja meja množice $\mathcal A$. Definiraj $C=\bigcup_{A\in\mathcal A}A$.
- $C$ je rez: $C\ne\emptyset$ (vsebuje neki $A\ne\emptyset$); $C\subseteq B$, torej $C\ne\mathbb Q$; če $p\in C$, je $p\in A$ za nek $A$, in vsak $q<p$ je v $A\subseteq C$; $A$ nima največjega elementa, zato ga nima niti $C$ pri $p$.
- $C$ je zgornja meja: $A\subseteq C$ za vse $A\in\mathcal A$.
- $C$ je najmanjša: če $D<C$, obstaja $s\in C\setminus D$, torej $s\in A$ za nek $A$, in $D<A$; $D$ ni zgornja meja. ∎
Infimum: $\inf\mathcal A=-\sup(-\mathcal A)$.

#### Izrek T6: $\mathbb Q$ nima lastnosti supremuma
$A=\{q\in\mathbb Q\mid q>0,\ q^2<2\}$ je navzgor omejena (z $2$), a v $\mathbb Q$ nima supremuma. Zato potrebujemo $\mathbb R$ (Dedekindovi rezi).
**Dokaz (s predavanj).** Za racionalen $a>0$ naj bo $q=\frac{2a+2}{a+2}\in\mathbb Q$. Izračun:
$q-a=\frac{2-a^2}{a+2}$
$q^2-2=\frac{2(a^2-2)}{(a+2)^2}$
- Če $a^2<2$: $q>a$ in $q^2<2$, torej $A$ nima največjega elementa.
- Če $a^2>2$: $q<a$ in $q^2>2$, torej med racionalnimi zgornjimi mejami ni najmanjše.
- $a^2=2$ ni mogoče (T1).

Torej v $\mathbb Q$ ni najmanjše zgornje meje množice $A$. ∎

#### Izrek T3 ⭐: Arhimedska lastnost
Za vsak $x\in\mathbb R$ obstaja $n\in\mathbb N$, da je $n>x$.
**Dokaz.** Sicer bi bila $\mathbb N$ navzgor omejena in bi imela $s=\sup\mathbb N$ (Dedekindov aksiom). Po T2 obstaja $n>s-1$, torej $n+1>s$ in $n+1\in\mathbb N$. Protislovje. ∎
*Posledica:* za vsak $\varepsilon>0$ obstaja $n$ z $\frac1n<\varepsilon$.

#### Izrek T4: Gostota $\mathbb Q$ v $\mathbb R$
Za $a<b$ obstaja $q\in\mathbb Q$ z $a<q<b$.
**Dokaz.** Po T3 izberi $n$ z $\frac1n<b-a$. Naj bo $m$ najmanjše celo število z $m>na$ (obstaja po T3). Potem $m-1\le na<m$, torej $a<\frac mn\le a+\frac1n<b$. ∎
*Posledica:* med $a<b$ je tudi iracionalno število: $q\sqrt2$ za $q\in(\frac a{\sqrt2},\frac b{\sqrt2})$, $q\ne0$.

### Matematična indukcija
- **Baza:** trditev za $n=1$ (ali prvi $n_0$).
- **Korak:** predpostavi $P(n)$, dokaži $P(n+1)$. V izrazu za $n+1$ **poišči izraz za $n$** in uporabi predpostavko.
- Deljivost: $a^{n+1}-b=a(a^n-b)+(ab-b)$.
- Neenakost: v koraku pogosto potrebuješ še eno pomožno neenakost (npr. Bernoulli $(1+x)^n\ge1+nx$ ali $(1+\frac1n)^n<e$).

**Izreki s predavanj** (teoretični del kolokvija: nauči se izjavo in dokaz)

#### Izrek T5 ⭐: Bernoullijeva neenakost
Za $x\ge-1$ in $n\in\mathbb N$ velja $(1+x)^n\ge1+nx$.
**Dokaz (indukcija).** $n=1$: enakost. Korak: $(1+x)^{n+1}=(1+x)^n(1+x)\ge(1+nx)(1+x)=1+(n+1)x+nx^2\ge1+(n+1)x$; pri prvem neenačaju smo pomnožili z $1+x\ge0$. ∎

### Iracionalnost
- **$\sqrt n$ je naravno ali iracionalno** (vaje 1.3). Torej: $\sqrt n$ racionalno ⟺ $n$ je popoln kvadrat.
- **Dokaz s protislovjem:** predpostavi $x=\frac pq$ (okrajšano), pripelji do skupnega delitelja $p,q$ ali do protislovja z (1.3).
- racionalno $+$ iracionalno = iracionalno
- racionalno ($\ne0$) $\cdot$ iracionalno = iracionalno
- iracionalno $+$ iracionalno je lahko karkoli ($\sqrt2+(-\sqrt2)=0$)
- **Trik za vsote korenov:** če je $r=\sqrt a+\sqrt b$ racionalen, kvadriraj ali uporabi $\sqrt b-\sqrt a=\frac{b-a}{r}$.
- **Gostota:** med poljubnima $a<b$ obstajata racionalno in iracionalno število.

**Izreki s predavanj** (teoretični del kolokvija: nauči se izjavo in dokaz)

#### Izrek T1 ⭐: $\sqrt2$ ni racionalno število
**Dokaz.** Denimo $\sqrt2=\frac pq$, okrajšano. Potem $p^2=2q^2$, torej je $p^2$ sod in zato $p$ sod: $p=2k$. Od tod $4k^2=2q^2$, $q^2=2k^2$, torej je tudi $q$ sod. Protislovje z okrajšanostjo. ∎
*Posplošitev:* $\sqrt n$ je naravno ali iracionalno (vaje 1.3).

#### Izrek T26: Decimalni zapis: periodičen ⟺ racionalen
**Dokaz.** (⇒) Če $x=d'.d_1\dots d_k\overline{d_{k+1}\dots d_{k+m}}$, je $10^{k+m}x-10^kx$ celo število, torej $x=\frac{\text{celo}}{10^{k+m}-10^k}\in\mathbb Q$. (⇐) Pri deljenju $m:n$ so ostanki iz $\{0,1,\dots,n-1\}$; po največ $n$ korakih se ostanek ponovi (ali deljenje konča), od tam se cifre ponavljajo. ∎

#### Izrek T27: Obstoj $n$-tega korena
Za $x>0$ in $n\in\mathbb N$ obstaja natanko en $y>0$ z $y^n=x$. Dokaz: $E=\{t\ge0\mid t^n<x\}$, $y=\sup E$ (T25), pokaži, da $y^n<x$ in $y^n>x$ vodita v protislovje. Celoten dokaz: [[analiza/_rešitve/Lekcija 1 - rešitve|Lekcija 1 - rešitve]], naloga 32 (vaje 1.15).

---

## A. Neenačbe (tip C)

**1. ⭐ (vaje 1.1)** Reši neenačbe:
- a) $\dfrac{3-x}{x+1}>\sqrt{3-2x}$
- b) $\lvert x^2+4x+3\rvert<2$
- c) $\lvert1-\lvert x-1\rvert\rvert<1$

**2. ⭐ (DN 1.4)** Poišči vse realne $x$, ki ustrezajo neenačbi $\dfrac{x^2+10x-29}{x^2-15x+26}>-1$.

**3. (DN 1.5)** Reši neenačbe (rezultati so v DN, postopki v rešitvah za ⭐):
- a) $\lvert x-1\rvert<x+4$
- b) $\lvert2x-3\rvert<x^2$
- c) $\lvert x+\lvert2x+4\rvert\rvert\ge2$
- d) $\lvert x-1\rvert-\lvert x+2\rvert<3$
- e) ⭐ $\left\lvert\dfrac{x}{x+4}\right\rvert\ge1$
- f) $\left\lvert\dfrac{x+4}{3x+2}\right\rvert>\dfrac1x$
- g) ⭐ $\big\lvert\lvert x+1\rvert-\lvert2x-1\rvert\big\rvert\le1$
- h) $\lvert x^2-x\rvert-\lvert x\rvert<8$
- i) $\sqrt{1-x}-\sqrt x>\dfrac{3}{\sqrt5}$
- j) ⭐ $\sqrt{2x+1}<\dfrac{x+2}{2-x}$
- k) $\sqrt{1+x}+\sqrt{1-x}>1$
- l) ⭐ $x+\dfrac{x+2}{\sqrt{x+1}}\ge2$

**4. ⭐ (kolokvij 2015/16, 2. naloga)** Poišči vsa realna števila $x$, ki zadoščajo neenačbi $\dfrac{\lvert x+4\rvert}{x+1}<\sqrt{x+2}$.

**5. (kolokvij 2014/15, 2. naloga)** Poišči vsa realna števila $x$, ki zadoščajo neenačbi $\sqrt{x-1}+\sqrt{2x-1}<\sqrt{4x-2}$.

---

## B. Supremum in infimum (tip C)

**6. ⭐ (vaje 1.11)** Za naslednje množice določi supremum, infimum, minimum in maksimum, če obstajajo.
- a) $A=\{1+\frac1n\mid n\in\mathbb N\}$
- b) $B=\{x\in(0,1)\mid x$ ima v decimalnem zapisu vsaj eno enko$\}$
- c) $C_c=\left\{\dfrac{1}{1+e^{cx}}\;\middle|\;x\ge0\right\}$, kjer je $c\in\mathbb R$.

**7. ⭐ (vaje 1.12; dokazna)** Naj bosta $A$ in $B$ podmnožici v $\mathbb R$. Vsota in razlika množic sta definirani s predpisom $A\pm B=\{a\pm b\mid a\in A,\ b\in B\}$. Dokaži spodnje enakosti. Kdaj so te formule smiselne?
- a) $\inf(A+B)=\inf A+\inf B$
- b) $\sup(A+B)=\sup A+\sup B$
- c) $\inf(A-B)=\inf A-\sup B$
- d) $\sup(A-B)=\sup A-\inf B$

**8. ⭐ (DN 3.1)** Določi supremum, infimum, minimum in maksimum naslednjih množic, če obstajajo.
- a) $A=\{x^2-6x\mid x>0\}$
- b) $B=\left\{\frac{2n-3}{n}\;\middle|\;n\in\mathbb N\right\}$
- c) $C=\{x\in[1,3]\mid x$ ima v decimalnem zapisu vsaj dve trojki$\}$
- d) $D=\left\{\frac{2}{1+x^2}-1\;\middle|\;x\in\mathbb R\right\}$
- e) $E=\left\{\frac{m-2m^2}{m^2+4}\;\middle|\;m\in\mathbb N\right\}$

**9. ⭐ (kolokvij 2016/17, 2. naloga a)** Naj bo $A=\{x\in\mathbb R\mid\sqrt{x-1}+\sqrt{x-2}>\sqrt{2x-1}\}$. Določi tista izmed števil $\min A$, $\inf A$, $\max A$ in $\sup A$, ki obstajajo.

**10. ⭐ (kolokvij 2018/19, 2. naloga a)** Naj bo $A=\left\{x\in\mathbb R\;\middle|\;\sqrt{x+1}\le\dfrac{\lvert x+2\rvert}{x-2}\right\}$. Določi tista izmed števil $\min A$, $\inf A$, $\max A$ in $\sup A$, ki obstajajo.

---

## C. Indukcija (tip F)

**11. ⭐ (vaje 1.7)** Dokaži, da za vsa naravna števila $n$ veljajo enakosti:
- a) $1+2+\dots+n=\dfrac{n(n+1)}{2}$
- b) $1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}{6}$
- c) $1^3+2^3+\dots+n^3=\dfrac{n^2(n+1)^2}{4}$

**12. ⭐ (vaje 1.8)** Dokaži, da za vsa naravna števila $n$ veljata neenakosti:
- a) $\dfrac1{\sqrt1}+\dfrac1{\sqrt2}+\dots+\dfrac1{\sqrt n}\ge\sqrt n$
- b) $n!\le2\left(\dfrac n2\right)^n$

**13. (vaje 1.9)** Dokaži, da $n$ paroma nevzporednih premic v ravnini, od katerih se nobene tri ne sekajo v isti točki, razdeli ravnino na $\frac{n(n+1)}{2}+1$ delov.

**14. (vaje 1.10)** Dokaži binomsko formulo: za vsaki realni števili $a$ in $b$ in za vsako naravno število $n$ velja
$$(a+b)^n=a^n+\binom n1a^{n-1}b+\binom n2a^{n-2}b^2+\dots+b^n=\sum_{k=0}^n\binom nk a^{n-k}b^k.$$

**15. ⭐ (DN 2.2)** Dokaži, da je za vsako naravno število $n\ge2$ število $2^{2^n}-1$ deljivo s $15$.

**16. ⭐ (DN 2.8)** Pokaži, da je za vsako naravno število $n$ število $1+2^{3n+1}+2^{6n+2}$ deljivo s $7$.

**17. (DN 2.7)** Naj bo $h\in[0,1]$. Pokaži, da za vsak $n\in\mathbb N$ velja $(1+h)^n\le1+(2^n-1)h$.

**18. ⭐ (kolokvij 2016/17, 2. naloga b)** Dokaži, da je število $10^n+3\cdot4^{n+2}+5$ deljivo z $9$ za vsako naravno število $n$.

**19. ⭐ (kolokvij 2017/18, 2. naloga a)** Pokaži, da za vsako naravno število $n$ velja neenakost $n!>\dfrac{n^n}{e^n}$.

---

## D. Iracionalnost in lastnosti števil (tip F)

**20. (vaje 1.2)** Dokaži: če je $2^n+1$ praštevilo, potem je $n$ oblike $2^k$, kjer je $k$ naravno število ali $0$.

**21. ⭐ (vaje 1.3)** Naj bo $n$ naravno število. Dokaži, da je število $\sqrt n$ bodisi naravno bodisi iracionalno.

**22. (vaje 1.4)** Dokaži, da obstajata iracionalni števili $x$ in $y$, za kateri je število $x^y$ racionalno.

**23. ⭐ (vaje 1.5)** Naj bo $q$ neničelno racionalno število, $x>0$ in $y$ pa iracionalni števili.
- a) Dokaži, da so števila $\sqrt x$, $q+x$ in $qx$ iracionalna.
- b) Ali lahko kaj podobnega povemo o številih $x+y$, $xy$ in $\sqrt q$?

**24. (vaje 1.6)** Dokaži, da med poljubnima različnima realnima številoma obstaja iracionalno število.

**25. ⭐ (DN 1.1)** Pokaži, da $\sqrt2+\sqrt{17}$ ni racionalno število.

**26. (DN 1.2)** Naj bo $n$ naravno število. Pokaži, da sta $\sqrt{n+\sqrt n}$ in $\sqrt{\frac{n+1}{n}}$ iracionalni števili.

**27. (DN 1.3)** Naj bodo $a,b,c,d$ neničelna racionalna števila in $x$ iracionalno število. V kakšni zvezi morajo biti $a,b,c,d$, da bo $\dfrac{ax+b}{cx+d}$ racionalno število?

**28. ⭐ (kolokvij 2018/19, 2. naloga b)** Pokaži, da je za vsako naravno število $n$ število $\log_2n$ bodisi celo bodisi iracionalno.

**29. ⭐ (kolokvij 2017/18, 2. naloga b)** Poišči vsa naravna števila $n$, za katera je število $\sqrt n+\sqrt{n+5}$ racionalno.

---

## E. Dedekindovi rezi (nizka prioriteta; samo za P/N trditve)

Definicija: **Dedekindov rez** je $A\subset\mathbb Q$, za katero velja (1) $A\ne\emptyset$ in $A\ne\mathbb Q$; (2) če $p\in A$ in $q<p$, je $q\in A$; (3) $A$ nima največjega elementa. Rez $A$ predstavlja število $\sup A$.

**30. (vaje 1.13)** Dana je množica $E=\{q\in\mathbb Q\mid q<1+\frac1{1!}+\frac1{2!}+\dots+\frac1{n!}$ za nek $n\in\mathbb N\}$. Dokaži, da množica $E$ določa Dedekindov rez.

**31. (vaje 1.14)** Definirajmo rez $\sqrt2=\{q\in\mathbb Q\mid q<0$ ali $q^2<2\}$. Dokaži, da velja $\sqrt2\cdot\sqrt2=2^*$.

**32. (vaje 1.15; dokazna)** Z uporabo Dedekindovega aksioma dokaži, da za vsak realen $x>0$ in vsak $n\in\mathbb N$ obstaja natanko eno realno število $y=\sqrt[n]x>0$, da velja $y^n=x$.

---

## F. Teoretične naloge (teoretični del kolokvija)

Letošnji **teoretični nalogi** sta najverjetneje **dokazni nalogi** kot 4. in 5. naloga kolokvija 2025/26 (moč množice zaporedij s Cauchyjevim pogojem; dokaz z definicijo supremuma za nov pojem). Pri takih nalogah ni recepta: prebereš definicijo in dokažeš z izreki iz teorije. Za to poglavje so take naloge:
- iz te lekcije: 7 (supremum vsote množic), 18 in 19 (indukcija), 28 in 29 (iracionalnost), 32 (obstoj korena z Dedekindovim aksiomom);
- s kolokvijev: 33 in 34 spodaj.

**33. ⭐ (kolokvij 2019/20, 2. naloga)** Liho število otrok (predpostavimo, da so vsaj trije) se razporedi po travniku, tako da razdalja med nobenima dvema otrokoma ni enaka. Na znak vsak vzame svoj vodni balon in ga vrže v osebo, ki mu je najbližje, in jo zadene ter zmoči. Z indukcijo dokaži, da vsaj ena oseba ostane suha. (Namig: kaj se zgodi z dvojico, ki si je najbližje?)

**34. ⭐ (kolokvij 2015/16, 3. naloga a)** Pokaži, da za vsak $n\in\mathbb N$ velja enakost
$$\underbrace{\sqrt{2+\sqrt{2+\dots+\sqrt{2+\sqrt2}}}}_{n\text{ korenov}}=2\cos\frac{\pi}{2^{n+1}}.$$

**35. Izreci in dokaži** (brez gledanja v teorijo, nato primerjaj):
- a) $\sqrt2$ ni racionalno število. (T1)
- b) Karakterizacija supremuma z $\varepsilon$. (T2)
- c) Arhimedska lastnost; pri dokazu uporabi Dedekindov aksiom. (T3)
- d) $\mathbb Q$ je gosta v $\mathbb R$. (T4)
- e) Bernoullijeva neenakost. (T5)
- f) $\mathbb Q$ nima lastnosti supremuma. (T6)
- g) Dedekindov aksiom, dokaz z rezi. (T25)

**36. (P/N trditve s kolokvijev 2014/15–2020/21; za preverjanje definicij)** Ali je trditev pravilna (P) ali napačna (N)? Odgovor **utemelji**: dokaz ali protiprimer.
- a) (2014/15) Vsaka podmnožica realnih števil ima natančno zgornjo mejo.
- b) (2014/15) Če je $x$ racionalno število in $y$ iracionalno število, obstaja med njima tako racionalno število $z$, da je $x\ne z$.
- c) (2015/16) Naj bo $A\subset\mathbb R$ taka neprazna podmnožica, da za vsak njen element $a\in A$ velja $a\le\pi$. Potem ima množica $A$ natančno zgornjo mejo.
- d) (2015/16) Obstajata pozitivni iracionalni števili $x$ in $y$, da je število $x^y$ racionalno.
- e) (2015/16) Množica $M=\{\frac q{2015}\mid q\in\mathbb Q\}$ je povsod gosta podmnožica realnih števil.
- f) (2015/16) Vsaka navzdol omejena množica vsebuje najmanjši element.
- g) (2016/17) Vsaka navzgor omejena množica $A\subset\mathbb R$ ima največji element.
- h) (2016/17) Za vsako naravno število $n$ je $\binom n0+\binom n1+\binom n2+\dots+\binom n{n-1}+\binom nn=2^n$.
- i) (2016/17) Naj bo število $q$ racionalno, število $r$ pa iracionalno. Število $qr$ je potem iracionalno.
- j) (2017/18) Vsota dveh iracionalnih števil je vedno iracionalno število.
- k) (2017/18) Množica $A=\{x\in\mathbb R\mid x^2<4\}$ določa nek Dedekindov rez.
- l) (2018/19) Unija in presek dveh različnih Dedekindovih rezov sta spet Dedekindova reza.
- m) (2018/19) Kvadratni koren pozitivnega iracionalnega števila je iracionalno število.
- n) (2019/20) Podmnožica realnih števil $A=\{\sin(\frac1x)\mid x>0\}\subset\mathbb R$ ima natančno zgornjo mejo.
- o) (2019/20) Naj bo $A$ Dedekindov rez, ki predstavlja število $x$. Množica $-A=\{-a\mid a\in A\}$ je potem Dedekindov rez, ki predstavlja število $-x$.
- p) (2019/20) Če je realno število $x>0$ iracionalno, je za vsak $n\in\mathbb N$ iracionalno tudi število $\sqrt[n]x$.
- q) (2020/21) Množica $A=\{q\in\mathbb Q\mid q^3+q<0\}$ določa Dedekindov rez.
- r) (2020/21) Če je $A$ omejena množica iracionalnih števil, je tudi njen supremum iracionalno število.
- s) (2020/21) Število $2020-\sqrt e$ je iracionalno.

---

## Po reševanju
- Napake mi pošlji (ali jih vpiši v [[analiza/Dnevnik napak|Dnevnik napak]]).
- Naslednja: [[analiza/Lekcije/Lekcija 2 - Kompleksna števila|Lekcija 2 - Kompleksna števila]].
