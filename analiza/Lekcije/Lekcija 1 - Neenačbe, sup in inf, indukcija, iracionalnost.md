---
predmet: Analiza 1
tags: [analiza, lekcija, tip-C, tip-F]
datum: 2026-12-02
---
# Lekcija 1: Neenačbe, sup in inf, indukcija, iracionalnost

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Lekcija 1 - rešitve|Lekcija 1 - rešitve]]

**Tipa C in F** iz [[analiza/Analiza starih kolokvijev|Analiza starih kolokvijev]]: skupaj se pojavita v skoraj vsakem kolokviju (10–20 točk). Vir: vaje *sklop 1* (`ana1_sklop_1_naloge`), domače naloge DN 1–3 in kolokviji 2014/15–2018/19.

**Teorija za kolokvij (30–45 min):** nauči se izreke **T1–T6 in T25–T28** iz [[analiza/Izreki in dokazi|Izreki in dokazi]] (izjava + dokaz), predvsem ⭐: $\sqrt2\notin\mathbb Q$, karakterizacija supremuma, Arhimedska lastnost, Bernoulli, Dedekindov aksiom (dokaz z rezi).

**Čas: ~3 h.** Najprej preberi teorijo (20 min), nato reši naloge, označene z ⭐ (obvezne, ~2 h). Ostale so za utrjevanje, če ostane čas. Rešitve odpri šele, ko nalogo rešiš ali se zatakneš za več kot 10 min.

---

## Teorija

### Neenačbe (recept)
1. **Definicijsko območje:** pod korenom $\ge0$, imenovalec $\ne0$.
2. **Primeri:** razbij realno os na intervale, kjer imajo izrazi v $\lvert\cdot\rvert$ in imenovalci stalen predznak.
3. **Kvadriranje** je ekvivalentno samo, ko sta obe strani $\ge0$. Če je ena stran negativna, je neenačba v tistem primeru takoj rešena (ali nerešljiva).
4. **Ulomek:** z imenovalcem množiš samo, ko poznaš njegov predznak. Druga pot: vse prenesi na eno stran, $\frac{P(x)}{Q(x)}>0$, in naredi tabelo predznakov ničel $P$ in $Q$.
5. **Polinom 3. stopnje:** celoštevilske ničle so delitelji prostega člena; razcep s Hornerjem.
6. **Substitucija** $t=\sqrt{x+a}$ odpravi koren (pazi: $t\ge0$).
7. Na koncu: presek z območjem primera, unija čez primere. Preizkusi eno točko.

Uporabno:
- $\lvert A\rvert<B \iff -B<A<B$
- $\lvert A\rvert>B \iff A>B$ ali $A<-B$
- $\lvert A\rvert\ge\lvert B\rvert \iff A^2\ge B^2$

### Supremum in infimum
- $M$ je **zgornja meja** $A$, če $a\le M$ za vse $a\in A$.
- $\sup A$ je **najmanjša** zgornja meja: $M=\sup A$ ⟺ (i) $a\le M$ za vse $a\in A$ **in** (ii) za vsak $\varepsilon>0$ obstaja $a\in A$ z $a>M-\varepsilon$.
- $\max A$ obstaja ⟺ $\sup A\in A$ (in takrat $\max A=\sup A$).
- **Dedekindov aksiom:** vsaka neprazna navzgor omejena $A\subset\mathbb R$ ima $\sup A$.
- Za $\inf$ in $\min$ vse enako, z obrnjenimi neenakostmi.

**Recept za množico $\{f(n)\mid n\in\mathbb N\}$:** zapiši $f(n)=c\pm g(n)$, kjer $g(n)\to0$ monotono (deljenje polinomov). Če zaporedje narašča: $\min=f(1)$, $\sup=c$ (ni dosežen). Pri dokazu $\sup$ pokaži (i) in (ii).

**Recept za množico, podano z neenačbo:** reši neenačbo, dobiš unijo intervalov; robne točke so $\inf$/$\sup$; zaprt rob pomeni $\min$/$\max$.

### Matematična indukcija
- **Baza:** trditev za $n=1$ (ali prvi $n_0$).
- **Korak:** predpostavi $P(n)$, dokaži $P(n+1)$. V izrazu za $n+1$ **poišči izraz za $n$** in uporabi predpostavko.
- Deljivost: $a^{n+1}-b=a(a^n-b)+(ab-b)$.
- Neenakost: v koraku pogosto potrebuješ še eno pomožno neenakost (npr. Bernoulli $(1+x)^n\ge1+nx$ ali $(1+\frac1n)^n<e$).

### Iracionalnost
- **$\sqrt n$ je naravno ali iracionalno** (vaje 1.3). Torej: $\sqrt n$ racionalno ⟺ $n$ je popoln kvadrat.
- **Dokaz s protislovjem:** predpostavi $x=\frac pq$ (okrajšano), pripelji do skupnega delitelja $p,q$ ali do protislovja z (1.3).
- racionalno $+$ iracionalno = iracionalno
- racionalno ($\ne0$) $\cdot$ iracionalno = iracionalno
- iracionalno $+$ iracionalno je lahko karkoli ($\sqrt2+(-\sqrt2)=0$)
- **Trik za vsote korenov:** če je $r=\sqrt a+\sqrt b$ racionalen, kvadriraj ali uporabi $\sqrt b-\sqrt a=\frac{b-a}{r}$.
- **Gostota:** med poljubnima $a<b$ obstajata racionalno in iracionalno število.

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

**7. (vaje 1.12)** Naj bosta $A$ in $B$ podmnožici v $\mathbb R$. Vsota in razlika množic sta definirani s predpisom $A\pm B=\{a\pm b\mid a\in A,\ b\in B\}$. Dokaži spodnje enakosti. Kdaj so te formule smiselne?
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

**32. (vaje 1.15)** Z uporabo Dedekindovega aksioma dokaži, da za vsak realen $x>0$ in vsak $n\in\mathbb N$ obstaja natanko eno realno število $y=\sqrt[n]x>0$, da velja $y^n=x$.

---

## Po reševanju
- Napake mi pošlji (ali jih vpiši v [[analiza/Dnevnik napak|Dnevnik napak]]).
- Jutri ([[analiza/Plan|Plan]], dan 2): kompleksna števila + ponovitev: 2 neenačbi in 1 sup/inf iz te lekcije.
