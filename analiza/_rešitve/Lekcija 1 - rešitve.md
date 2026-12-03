---
predmet: Analiza 1
tags: [analiza, rešitve]
---
# Lekcija 1: rešitve

← [[analiza/Lekcije/Lekcija 1 - Neenačbe, sup in inf, indukcija, iracionalnost|Lekcija 1]]

Uradne rešitve vaj so tudi v `Gradivo/ana1_sklop_1.pdf`.

---

## A. Neenačbe

### 1. (vaje 1.1)
**a)** Območje: $3-2x\ge0$ in $x\ne-1$, torej $x\le\frac32$, $x\ne-1$.
- $x<-1$: $3-x>0$, $x+1<0$, leva stran je negativna, desna $\ge0$. Ni rešitev.
- $-1<x\le\frac32$: pomnožimo z $x+1>0$: $3-x>(x+1)\sqrt{3-2x}$. Obe strani $\ge0$, kvadriramo:
  $9-6x+x^2>(x^2+2x+1)(3-2x)=-2x^3-x^2+4x+3$
  $2x^3+2x^2-10x+6>0$
  $x^3+x^2-5x+3>0$
  Ničla $x=1$, Horner: $(x-1)(x^2+2x-3)=(x-1)^2(x+3)>0$, torej $x>-3$ in $x\ne1$.

Rešitev: $x\in(-1,1)\cup(1,\frac32]$.

**b)** $-2<x^2+4x+3<2$.
- Desno: $x^2+4x+1<0$, ničli $-2\pm\sqrt3$, torej $x\in(-2-\sqrt3,-2+\sqrt3)$.
- Levo: $x^2+4x+5=(x+2)^2+1>0$ vedno.

Rešitev: $x\in(-2-\sqrt3,\,-2+\sqrt3)$.

**c)** $-1<1-\lvert x-1\rvert<1\iff0<\lvert x-1\rvert<2\iff x\in(-1,3)$, $x\ne1$.

Rešitev: $x\in(-1,1)\cup(1,3)$.

### 2. (DN 1.4)
Prenesemo $-1$ na levo:
$\frac{x^2+10x-29+x^2-15x+26}{x^2-15x+26}>0\iff\frac{2x^2-5x-3}{(x-2)(x-13)}>0\iff\frac{(2x+1)(x-3)}{(x-2)(x-13)}>0$.

Ničle po vrsti: $-\frac12,\ 2,\ 3,\ 13$. Za velike $x$ je izraz pozitiven, predznak se menja pri vsaki (enojni) ničli:

| interval | $(-\infty,-\frac12)$ | $(-\frac12,2)$ | $(2,3)$ | $(3,13)$ | $(13,\infty)$ |
|---|---|---|---|---|---|
| predznak | + | − | + | − | + |

Rešitev: $x\in(-\infty,-\frac12)\cup(2,3)\cup(13,\infty)$.

### 3. (DN 1.5)
Rezultati (iz DN):
- a) $x>-\frac32$
- b) $x\notin[-3,1]$
- c) $(-\infty,-6]\cup\{-2\}\cup[-\frac23,\infty)$
- d) $(-2,\infty)$
- e) $(-\infty,-4)\cup(-4,-2]$
- f) $(-\infty,-\frac23)\cup(-\frac23,0)\cup(1,\infty)$
- g) $[-\frac13,\frac13]\cup[1,3]$
- h) $(-2\sqrt2,4)$
- i) $\emptyset$
- j) $[-\frac12,0)\cup(0,2)$
- k) $[-1,1]$
- l) $(-1,2-2\sqrt2]\cup[0,\infty)$

Postopki za ⭐:

**e)** $x\ne-4$. $\lvert x\rvert\ge\lvert x+4\rvert\iff x^2\ge x^2+8x+16\iff x\le-2$. Rešitev $(-\infty,-4)\cup(-4,-2]$. (Geometrijsko: $x$ je vsaj tako daleč od $-4$ kot od $0$.)

**g)** Primeri po ničlah $-1$ in $\frac12$:
- $x<-1$: $\lvert x+1\rvert-\lvert2x-1\rvert=(-x-1)-(1-2x)=x-2$; $\lvert x-2\rvert\le1\iff x\in[1,3]$, presek prazen.
- $-1\le x<\frac12$: $(x+1)-(1-2x)=3x$; $\lvert3x\rvert\le1\iff x\in[-\frac13,\frac13]$.
- $x\ge\frac12$: $(x+1)-(2x-1)=2-x$; $\lvert2-x\rvert\le1\iff x\in[1,3]$.

Rešitev $[-\frac13,\frac13]\cup[1,3]$.

**j)** Območje $x\ge-\frac12$, $x\ne2$.
- $x>2$: desna stran negativna, ni rešitev.
- $-\frac12\le x<2$: obe strani $\ge0$, kvadriramo in pomnožimo z $(2-x)^2>0$:
  $(2x+1)(2-x)^2<(x+2)^2$
  $2x^3-7x^2+4x+4<x^2+4x+4$
  $2x^2(x-4)<0\iff x<4,\ x\ne0$.

Rešitev $[-\frac12,0)\cup(0,2)$.

**l)** Območje $x>-1$. Substitucija $t=\sqrt{x+1}>0$, $x=t^2-1$, $x+2=t^2+1$:
$t^2-1+\frac{t^2+1}{t}\ge2\ \big/\cdot t>0$
$t^3+t^2-3t+1\ge0$
Ničla $t=1$: $(t-1)(t^2+2t-1)\ge0$, ničli kvadratnega faktorja $t=-1\pm\sqrt2$. Za $t>0$: $(t-1)(t-(\sqrt2-1))(t+1+\sqrt2)\ge0\iff t\le\sqrt2-1$ ali $t\ge1$.
- $t\le\sqrt2-1\iff x+1\le3-2\sqrt2\iff x\le2-2\sqrt2$
- $t\ge1\iff x\ge0$

Rešitev $(-1,2-2\sqrt2]\cup[0,\infty)$.

### 4. (kolokvij 2015/16)
Območje: $x\ge-2$, $x\ne-1$.
- $x\in[-2,-1)$: leva stran negativna, desna $\ge0$, **vsi** taki $x$ so rešitve.
- $x>-1$: $\lvert x+4\rvert=x+4$, pomnožimo z $x+1>0$ in kvadriramo:
  $x^2+8x+16<(x+1)^2(x+2)=x^3+4x^2+5x+2$
  $0<x^3+3x^2-3x-14=(x-2)(x^2+5x+7)$
  Kvadratni faktor nima realnih ničel (diskriminanta $-3$), je pozitiven, torej $x>2$.

Rešitev: $[-2,-1)\cup(2,\infty)$.

### 5. (kolokvij 2014/15)
Območje $x\ge1$. Obe strani pozitivni, kvadriramo:
$x-1+2\sqrt{(x-1)(2x-1)}+2x-1<4x-2$
$2\sqrt{(x-1)(2x-1)}<x$
Spet kvadriramo ($x>0$): $4(2x^2-3x+1)<x^2\iff7x^2-12x+4<0$, ničli $\frac{6\pm2\sqrt2}{7}$.

Ker $\frac{6-2\sqrt2}7\approx0{,}45<1$: rešitev $x\in\left[1,\frac{6+2\sqrt2}{7}\right)$.

---

## B. Supremum in infimum

### 6. (vaje 1.11)
**a)** $1+\frac1n$ pada. $\max A=\sup A=2$ (pri $n=1$). $\inf A=1$: $1$ je spodnja meja, za $\varepsilon>0$ izberemo $n>\frac1\varepsilon$, pa je $1+\frac1n<1+\varepsilon$. $\min A$ ne obstaja, ker $1+\frac1n>1$.

**b)** $\inf B=0$: $0$ je spodnja meja, in $10^{-k}=0{,}0\dots01\in B$ je poljubno majhen. $0\notin B$, torej $\min$ ne obstaja. $\sup B=1$: $0{,}99\dots91\in B$ je poljubno blizu $1$, $1\notin B$, torej $\max$ ne obstaja.

**c)**
- $c=0$: $C_0=\{\frac12\}$, vse štiri so $\frac12$.
- $c>0$: $e^{cx}$ narašča od $1$ proti $\infty$, izraz pada od $\frac12$ proti $0$. $\max=\sup=\frac12$ (pri $x=0$), $\inf=0$, $\min$ ne obstaja.
- $c<0$: $e^{cx}$ pada od $1$ proti $0$, izraz narašča od $\frac12$ proti $1$. $\min=\inf=\frac12$, $\sup=1$, $\max$ ne obstaja.

### 7. (vaje 1.12)
**a)** Naj bosta $A,B$ neprazni in navzdol omejeni, $\alpha=\inf A$, $\beta=\inf B$.
- Spodnja meja: za $a\in A$, $b\in B$ je $a+b\ge\alpha+\beta$.
- Največja: za $\varepsilon>0$ obstajata $a<\alpha+\frac\varepsilon2$ in $b<\beta+\frac\varepsilon2$, torej $a+b<\alpha+\beta+\varepsilon$.

**b)** Enako z obrnjenimi neenakostmi (za navzgor omejeni množici).

**c), d)** $A-B=A+(-B)$, kjer je $-B=\{-b\mid b\in B\}$, in velja $\inf(-B)=-\sup B$, $\sup(-B)=-\inf B$. Uporabi a) in b).

Smiselnost: množici morata biti neprazni, potrebne meje pa končne (ali dovolimo $\pm\infty$, a se izognemo izrazu $\infty-\infty$).

### 8. (DN 3.1)
**a)** $x^2-6x=(x-3)^2-9$. $\min A=\inf A=-9$ (pri $x=3$). Navzgor neomejena: $\sup$, $\max$ ne obstajata.

**b)** $\frac{2n-3}{n}=2-\frac3n$ narašča. $\min=\inf=-1$ ($n=1$), $\sup=2$, $\max$ ne obstaja.

**c)** $\inf C=1$: $1{,}0\dots033\in C$ je poljubno blizu $1$. Število $1$ ima zapisa $1{,}000\dots$ in $0{,}999\dots$, nobeden nima trojk, torej $1\notin C$ in $\min$ ne obstaja. $\sup C=3$: $2{,}99\dots933\in C$. $3=3{,}000\dots$ ima samo eno trojko, $3\notin C$, $\max$ ne obstaja.

**d)** $1+x^2\ge1$, torej $\frac2{1+x^2}\in(0,2]$ in izraz $\in(-1,1]$. $\max=\sup=1$ (pri $x=0$), $\inf=-1$ (ko $x\to\infty$), $\min$ ne obstaja.

**e)** Deljenje: $\frac{m-2m^2}{m^2+4}=-2+\frac{m+8}{m^2+4}$. Ulomek $\frac{m+8}{m^2+4}$ je pozitiven in pada (vrednosti $\frac95,\frac{10}8,\frac{11}{13},\dots$; $(m+9)(m^2+4)<(m+8)((m+1)^2+4)$ za $m\ge1$) ter gre proti $0$.
$\max=\sup=-\frac15$ (pri $m=1$), $\inf=-2$, $\min$ ne obstaja.

### 9. (kolokvij 2016/17)
Območje $x\ge2$. Obe strani pozitivni, kvadriramo:
$x-1+x-2+2\sqrt{(x-1)(x-2)}>2x-1$
$\sqrt{(x-1)(x-2)}>1$
$x^2-3x+1>0$, ničli $\frac{3\pm\sqrt5}2$. Z $x\ge2$: $A=\left(\frac{3+\sqrt5}2,\infty\right)$.

$\inf A=\frac{3+\sqrt5}{2}$; $\min$, $\max$, $\sup$ ne obstajajo.

### 10. (kolokvij 2018/19)
Območje: $x\ge-1$, $x\ne2$. Za $-1\le x<2$ je $x+2>0$ in $x-2<0$, desna stran je negativna, leva $\ge0$: ni rešitev. Za $x>2$: pomnožimo z $x-2>0$ in kvadriramo:
$(x+1)(x-2)^2\le(x+2)^2$
$x^3-3x^2+4\le x^2+4x+4$
$x(x^2-4x-4)\le0$, ničle $0,\ 2\pm2\sqrt2$.
Za $x>2$ sta $x>0$ in $x-(2-2\sqrt2)>0$, torej potrebujemo $x\le2+2\sqrt2$.

$A=(2,2+2\sqrt2]$: $\inf A=2$, $\min$ ne obstaja, $\max A=\sup A=2+2\sqrt2$.

---

## C. Indukcija

### 11. (vaje 1.7)
Baza $n=1$ povsod očitna ($1=1$). Koraki:
- a) $\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2$
- b) $\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{(n+1)(2n^2+7n+6)}6=\frac{(n+1)(n+2)(2n+3)}6$
- c) $\frac{n^2(n+1)^2}4+(n+1)^3=\frac{(n+1)^2(n^2+4n+4)}4=\frac{(n+1)^2(n+2)^2}4$

### 12. (vaje 1.8)
**a)** Brez indukcije: vsak člen je $\frac1{\sqrt k}\ge\frac1{\sqrt n}$, vseh je $n$, torej je vsota $\ge\frac n{\sqrt n}=\sqrt n$.
Z indukcijo: korak $\sqrt n+\frac1{\sqrt{n+1}}\ge\sqrt{n+1}\iff\sqrt{n(n+1)}+1\ge n+1\iff\sqrt{n(n+1)}\ge n$, kar drži.

**b)** Baza: $1\le2\cdot\frac12=1$. Korak: $(n+1)!=(n+1)\,n!\le(n+1)\cdot2\left(\frac n2\right)^n$. Želimo $\le2\left(\frac{n+1}2\right)^{n+1}$. Po krajšanju z $\frac{2(n+1)}{2^n}$ je to $n^n\le\frac{(n+1)^n}2\iff\left(1+\frac1n\right)^n\ge2$, kar velja po Bernoulliju: $\left(1+\frac1n\right)^n\ge1+n\cdot\frac1n=2$.

### 13. (vaje 1.9)
Baza $n=1$: premica razdeli ravnino na $2=\frac{1\cdot2}2+1$ dela. Korak: $(n+1)$-va premica seka prejšnjih $n$ premic v $n$ različnih točkah, ki jo razdelijo na $n+1$ kosov; vsak kos razpolovi eno območje. Novih območij je $n+1$:
$\frac{n(n+1)}2+1+(n+1)=\frac{(n+1)(n+2)}2+1$.

### 14. (vaje 1.10)
Baza $n=1$: $a+b$. Korak (z dogovorom $\binom n{-1}=\binom n{n+1}=0$):
$(a+b)^{n+1}=(a+b)\sum_{k=0}^n\binom nk a^{n-k}b^k=\sum_{k=0}^{n}\binom nk a^{n+1-k}b^k+\sum_{k=1}^{n+1}\binom n{k-1}a^{n+1-k}b^k$
$=\sum_{k=0}^{n+1}\left[\binom nk+\binom n{k-1}\right]a^{n+1-k}b^k=\sum_{k=0}^{n+1}\binom{n+1}k a^{n+1-k}b^k$
(Pascalova enakost $\binom nk+\binom n{k-1}=\binom{n+1}k$.)

### 15. (DN 2.2)
Baza $n=2$: $2^4-1=15$. Korak: $2^{2^{n+1}}-1=\left(2^{2^n}\right)^2-1=\left(2^{2^n}-1\right)\left(2^{2^n}+1\right)$, prvi faktor je deljiv s $15$.

### 16. (DN 2.8)
Hitro: $2^3=8\equiv1\pmod7$, zato $2^{3n+1}\equiv2$ in $2^{6n+2}\equiv4$, vsota $1+2+4=7\equiv0$.
Z indukcijo: $a_n=1+2\cdot8^n+4\cdot64^n$; $a_1=1+16+256=273=7\cdot39$. Velja $a_{n+1}-64a_n=1+16\cdot8^n-64-128\cdot8^n=-63-112\cdot8^n$, kar je deljivo s $7$. Torej $7\mid a_n\Rightarrow7\mid a_{n+1}$.

### 17. (DN 2.7)
Baza $n=1$: enakost. Korak:
$(1+h)^{n+1}\le(1+h)(1+(2^n-1)h)=1+2^nh+(2^n-1)h^2\le1+2^nh+(2^n-1)h=1+(2^{n+1}-1)h$,
kjer smo uporabili $h^2\le h$ za $h\in[0,1]$.

### 18. (kolokvij 2016/17)
Baza: $10+3\cdot64+5=207=9\cdot23$. Korak: naj bo $10^n+3\cdot4^{n+2}+5=9k$.
$10^{n+1}+3\cdot4^{n+3}+5=9\cdot10^n+10^n+12\cdot4^{n+2}+5=9\cdot10^n+9\cdot4^{n+2}+\underbrace{10^n+3\cdot4^{n+2}+5}_{9k}=9(10^n+4^{n+2}+k)$.

### 19. (kolokvij 2017/18)
Baza: $1>\frac1e$. Korak: $(n+1)!=(n+1)\,n!>(n+1)\frac{n^n}{e^n}$. Dovolj je $(n+1)\frac{n^n}{e^n}\ge\frac{(n+1)^{n+1}}{e^{n+1}}\iff e\ge\left(1+\frac1n\right)^n$, kar velja, ker zaporedje $\left(1+\frac1n\right)^n$ narašča proti $e$.

---

## D. Iracionalnost

### 20. (vaje 1.2)
Če $n$ ni potenca $2$, ima lih delitelj $m>1$: $n=mt$. Za lih $m$ velja $a^m+1=(a+1)(a^{m-1}-a^{m-2}+\dots+1)$. Z $a=2^t$: $2^t+1$ deli $2^n+1$ in $1<2^t+1<2^n+1$, torej $2^n+1$ ni praštevilo.

### 21. (vaje 1.3)
Naj bo $\sqrt n=\frac pq$ okrajšano in $q>1$. Potem $nq^2=p^2$. Naj bo $r$ praštevilo, ki deli $q$; potem $r\mid p^2$, torej $r\mid p$, protislovje z okrajšanostjo. Torej $q=1$ in $\sqrt n=p\in\mathbb N$.

### 22. (vaje 1.4)
Vzemimo $\sqrt2^{\sqrt2}$. Če je racionalno, vzemi $x=y=\sqrt2$. Če ni, vzemi $x=\sqrt2^{\sqrt2}$, $y=\sqrt2$: $x^y=\sqrt2^{\sqrt2\cdot\sqrt2}=\sqrt2^2=2$. V obeh primerih par obstaja.

### 23. (vaje 1.5)
**a)** S protislovjem: če je $\sqrt x=r\in\mathbb Q$, je $x=r^2\in\mathbb Q$. Če je $q+x=r$, je $x=r-q\in\mathbb Q$. Če je $qx=r$, je $x=\frac rq\in\mathbb Q$.

**b)** Nič splošnega:
- $x+y$: $\sqrt2+(-\sqrt2)=0$ racionalno, $\sqrt2+\sqrt2$ iracionalno.
- $xy$: $\sqrt2\cdot\sqrt2=2$ racionalno, $\sqrt2\cdot\sqrt3$ iracionalno.
- $\sqrt q$ (za $q>0$): $\sqrt4=2$ racionalno, $\sqrt2$ iracionalno.

### 24. (vaje 1.6)
Naj bo $a<b$. Ker je $\mathbb Q$ gosta v $\mathbb R$, obstaja $r\in\mathbb Q$ z $\frac{a}{\sqrt2}<r<\frac b{\sqrt2}$ (lahko $r\ne0$). Potem je $r\sqrt2\in(a,b)$ iracionalno (po 23 a).
(Gostota: izberi $n>\frac1{b-a}$ in $m=\lfloor na\rfloor+1$; potem $a<\frac mn<b$.)

### 25. (DN 1.1)
Če $\sqrt2+\sqrt{17}=r\in\mathbb Q$, je $r^2=19+2\sqrt{34}$, torej $\sqrt{34}=\frac{r^2-19}2\in\mathbb Q$. A $34$ ni popoln kvadrat, zato je $\sqrt{34}$ iracionalen (21). Protislovje.

### 26. (DN 1.2)
- $\sqrt{\frac{n+1}n}=r$: potem $\sqrt{n(n+1)}=nr\in\mathbb Q$, torej je $n(n+1)$ popoln kvadrat. A $n^2<n(n+1)<(n+1)^2$. Protislovje.
- $\sqrt{n+\sqrt n}=r$: potem $\sqrt n=r^2-n\in\mathbb Q$, torej $n=m^2$ in $r^2=m^2+m$. A $m^2<m^2+m<(m+1)^2$, $m^2+m$ ni kvadrat, $r$ ni racionalen. Protislovje.

### 27. (DN 1.3)
Opomba: $cx+d\ne0$, sicer bi bil $x=-\frac dc$ racionalen. Naj bo $\frac{ax+b}{cx+d}=r\in\mathbb Q$. Potem $x(a-rc)=rd-b$. Če $a\ne rc$, je $x$ racionalen, protislovje. Torej $a=rc$ in $b=rd$, od koder $r=\frac ac=\frac bd$, tj. $ad=bc$. Obratno: če $ad=bc$, je $\frac ac=\frac bd=r$ in $ax+b=r(cx+d)$, izraz je enak $r\in\mathbb Q$.

**Odgovor: $ad=bc$.**

### 28. (kolokvij 2018/19)
Naj bo $\log_2n=\frac pq$ z $p\ge0$, $q\ge1$ celima. Potem $2^p=n^q$. Po enoličnem razcepu na prafaktorje ima $n$ samo prafaktor $2$: $n=2^k$. Torej $2^p=2^{kq}$ in $\frac pq=k$ je celo. Če $n$ ni potenca $2$, je $\log_2n$ iracionalen.

### 29. (kolokvij 2017/18)
Naj bo $r=\sqrt n+\sqrt{n+5}\in\mathbb Q$, $r>0$. Potem $\sqrt{n+5}-\sqrt n=\frac{5}{r}\in\mathbb Q$ in $\sqrt n=\frac12\left(r-\frac5r\right)\in\mathbb Q$, $\sqrt{n+5}\in\mathbb Q$. Po 21: $n=a^2$, $n+5=b^2$, torej $(b-a)(b+a)=5$, $b-a=1$, $b+a=5$, $a=2$, $b=3$.

**Odgovor: $n=4$** ($\sqrt4+\sqrt9=5$).

---

## E. Dedekindovi rezi

### 30. (vaje 1.13)
- (1) $0\in E$. Ker $\frac1{k!}\le\frac1{2^{k-1}}$, je $1+\frac1{1!}+\dots+\frac1{n!}\le1+1+\frac12+\dots+\frac1{2^{n-1}}<3$, torej $3\notin E$.
- (2) Če $p<s_n$ in $q<p$, je $q<s_n$.
- (3) Če $p<s_n$, vzemi $r=s_n\in\mathbb Q$: $r<s_{n+1}$, torej $r\in E$ in $r>p$.

Rez $E$ predstavlja število $e$.

### 31. (vaje 1.14)
Produkt pozitivnih rezov: $A\cdot B=\{q\in\mathbb Q\mid q\le ab$ za neka pozitivna $a\in A$, $b\in B\}$; $2^*=\{q\in\mathbb Q\mid q<2\}$.
- $\subseteq$: za $a,b>0$ v $\sqrt2$ je $ab\le\frac{a^2+b^2}{2}<\frac{2+2}2=2$.
- $\supseteq$: za $q<2$ poišči racionalen $a>0$ z $q<a^2<2$ (decimalni približki $q_n$ za $\sqrt2$: $q_n^2>2-4\cdot10^{-n}-10^{-2n}\to2$). Potem $q\le a\cdot a$.

### 32. (vaje 1.15)
$A=\{t\ge0\mid t^n<x\}$ je neprazna ($0\in A$) in omejena z $1+x$ (ker $(1+x)^n>x$). Naj bo $y=\sup A$.
- Če $y^n<x$: za majhen $h>0$ je $(y+h)^n<y^n+nh(y+1)^{n-1}<x$, torej $y+h\in A$, $y$ ni zgornja meja.
- Če $y^n>x$: za majhen $h>0$ je $(y-h)^n>y^n-nhy^{n-1}>x$, torej je $y-h$ tudi zgornja meja, $y$ ni najmanjša.

Torej $y^n=x$. Enoličnost: $t\mapsto t^n$ na $(0,\infty)$ strogo narašča.

---

## F. Teoretične naloge

### 33. (kolokvij 2019/20, 2. naloga)
Indukcija po številu otrok $2k+1$, $k\ge1$.
- **Baza** ($3$ otroci $A,B,C$): naj bosta $A$ in $B$ najbližja para. Vržeta drug v drugega, zato $C$ ostane suh.
- **Korak** ($2k+1\to2k+3$): naj bosta $A,B$ najbližja dvojica; zmočita drug drugega. Preostalih je $2k+1$ otrok.
  - Če nihče od njih ne vrže v $A$ ali $B$, mečejo samo med seboj in po indukcijski predpostavki eden ostane suh.
  - Če kdo od njih vrže v $A$ ali $B$, potem preostalih $2k+1$ otrok dobi največ $2k$ balonov, zato vsaj eden ostane suh.

Točkovanje: baza 3, korak 4, primer, ko predpostavke ne moremo uporabiti, 3 (od 10). Ključno: razdeli na primera in ne pozabi drugega.

### 34. (kolokvij 2015/16, 3. naloga a)
- **Baza** $n=1$: $\sqrt2=2\cos\frac\pi4$.
- **Korak:** po predpostavki je $n+1$ korenov enako $\sqrt{2+2\cos\frac\pi{2^{n+1}}}$. Z $1+\cos2t=2\cos^2t$ za $t=\frac\pi{2^{n+2}}$:
$\sqrt{2(1+\cos2t)}=\sqrt{4\cos^2t}=2\lvert\cos t\rvert=2\cos\frac\pi{2^{n+2}}$,
ker je $t\in(0,\frac\pi2)$ in zato $\cos t>0$. ∎

### 35. Izreci in dokaži
Primerjaj s teorijo v [[analiza/Lekcije/Lekcija 1 - Neenačbe, sup in inf, indukcija, iracionalnost|Lekciji 1]] (izreki T1–T6, T25). Preveri: ali si napisal **natančno izjavo** (vse predpostavke, npr. »neprazna« in »navzgor omejena« pri T25, $x\ge-1$ pri T5) in ali je vsak korak dokaza utemeljen.

### 36. P/N trditve (uradni odgovori + utemeljitev)
- a) **N.** $\emptyset$ ali $\mathbb N$ (ni navzgor omejena) nimata natančne zgornje meje v $\mathbb R$.
- b) **P.** $x\ne y$, ker je eno racionalno, drugo ne. Po gostoti (T4) med njima leži racionalen $z$; ker leži strogo vmes, je $z\ne x$.
- c) **P.** $A$ je neprazna in navzgor omejena s $\pi$, po Dedekindovem aksiomu (T25) ima supremum.
- d) **P.** Vzemi $x=y=\sqrt2$. Če je $\sqrt2^{\sqrt2}$ racionalno, smo končali. Sicer vzemi $x=\sqrt2^{\sqrt2}$, $y=\sqrt2$: $x^y=\sqrt2^{2}=2$.
- e) **P.** $M=\mathbb Q$ (vsak $r\in\mathbb Q$ je $\frac{2015r}{2015}$), $\mathbb Q$ pa je gosta v $\mathbb R$ (T4).
- f) **N.** $(0,1)$ je navzdol omejena z $0$, a nima najmanjšega elementa ($\inf=0\notin(0,1)$).
- g) **N.** $(0,1)$: $\sup=1$ ni element množice.
- h) **P.** Binomska formula: $2^n=(1+1)^n=\sum_{k=0}^n\binom nk$.
- i) **N.** $q=0$: $qr=0$ je racionalno. (Za $q\ne0$ trditev velja.)
- j) **N.** $\sqrt2+(-\sqrt2)=0$.
- k) **N.** Rez je podmnožica $\mathbb Q$, zaprta navzdol. $A=(-2,2)$ vsebuje $1$, ne pa $-3<1$, in ni podmnožica $\mathbb Q$.
- l) **P.** Reza sta primerljiva: če $a\in A\setminus B$, je vsak $b\in B$ manjši od $a$ (sicer bi bil $a\le b$ in $a\in B$), torej $B\subseteq A$. Zato sta $A\cup B$ in $A\cap B$ kar večji oziroma manjši od obeh rezov.
- m) **P.** Če bi bil $\sqrt x=q\in\mathbb Q$, bi bil $x=q^2\in\mathbb Q$.
- n) **P.** $A\subseteq[-1,1]$ je neprazna in navzgor omejena, zato ima supremum (T25). Celo $\max A=1$ pri $x=\frac2\pi$.
- o) **N.** $-A$ ni zaprta navzdol. Primer: $A=\{q\in\mathbb Q\mid q<0\}$ (število $0$), $-A=\{q>0\}$ vsebuje $1$, ne pa $-1<1$.
- p) **P.** Če bi bil $\sqrt[n]x=q\in\mathbb Q$, bi bil $x=q^n\in\mathbb Q$.
- q) **P.** $q^3+q=q(q^2+1)<0\iff q<0$. $A=\{q\in\mathbb Q\mid q<0\}$ je neprazna, različna od $\mathbb Q$, zaprta navzdol in brez največjega elementa: rez, ki predstavlja $0$.
- r) **N.** $A=\{-\frac{\sqrt2}n\mid n\in\mathbb N\}$: vsi elementi so iracionalni, $\sup A=0\in\mathbb Q$.
- s) **P.** Če bi bil $2020-\sqrt e=q\in\mathbb Q$, bi bil $\sqrt e=2020-q$ racionalen in $e=(\sqrt e)^2$ racionalen, protislovje ($e$ je iracionalno).
