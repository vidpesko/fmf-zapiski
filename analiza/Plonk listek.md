---
predmet: Analiza 1
tags: [analiza, plonk-listek]
---
# Plonk listek: Analiza 1 (1. kolokvij)

← [[analiza/Analiza|Analiza]]

Osnova je postavljena vnaprej; vsako lekcijo dopolnimo z recepti in triki, ki jih predelaš.

**Za tiskanje (A4, obojestransko):** [[analiza/Plonk listek A4.pdf|Plonk listek A4.pdf]] (osnutek 7. 12.; vir: `analiza/_viri/plonk-a4.html`). Kar dodaš med reševanjem, mi pošlji, da ga posodobim.

## 1. Števila, neenačbe, sup/inf (tipa C, F)

**Neenačbe – recept**
1. Definicijsko območje (koren $\ge0$, imenovalec $\ne0$).
2. Razbij na primere po predznaku izrazov v $\lvert\cdot\rvert$ in imenovalcu.
3. Kvadriraš **samo**, ko sta obe strani $\ge0$.
4. Z imenovalcem množiš samo, ko poznaš njegov predznak (ali množi z $(\text{imenovalec})^2>0$).
5. Na koncu presek z območjem primera, nato unija primerov.

**Supremum**
- $M=\sup A$ ⟺ $M$ je zgornja meja **in** za vsak $\varepsilon>0$ obstaja $a\in A$ z $a>M-\varepsilon$.
- $\max A$ obstaja ⟺ $\sup A\in A$.
- Aksiom: vsaka neprazna navzgor omejena $A\subset\mathbb R$ ima $\sup$.
- Za $\{f(n)\}$: zapiši $f(n)=c\pm\frac{\cdot}{\cdot}$ in poglej monotonost.
- Zapis na testu (npr. $\{1+\frac1n\}$):
  1. Monotonost (izpiši prve 3 elemente).
  2. Dosežena stran: meja + element v $A$ ⟹ $\max=\sup$ (ali $\min=\inf$).
  3. Druga stran: (i) meja, (ii) za vsak $\varepsilon>0$ Arhimed: $n>\frac1\varepsilon$ ⟹ element bližje kot $\varepsilon$.
  4. Je ta vrednost v $A$? Če ne, min/max ne obstaja.

**Indukcija**
- Baza $n=1$ (ali $n_0$), korak $n\Rightarrow n+1$: v izrazu za $n+1$ **poišči** izraz za $n$.
- Deljivost: $a^{n+1}-1=a(a^n-1)+(a-1)$.

**Iracionalnost**
- $\sqrt n$ je naravno ali iracionalno.
- Dokaz: predpostavi $=\frac pq$ okrajšano, pripelji do skupnega delitelja.
- racionalno $\pm$ iracionalno = iracionalno.
- racionalno ($\ne0$) $\cdot$ iracionalno = iracionalno.
- vsota/produkt dveh iracionalnih je lahko racionalen.

**Triki (lekcija 1)**
- $\lvert A\rvert\ge\lvert B\rvert\iff A^2\ge B^2$
- Ulomek $>0$: vse na eno stran, tabela predznakov ničel števca in imenovalca.
- Koren v neenačbi z $x$ zunaj: substitucija $t=\sqrt{x+a}\ge0$.
- $\sqrt a+\sqrt b=r\in\mathbb Q$ ⟹ $\sqrt b-\sqrt a=\frac{b-a}{r}\in\mathbb Q$ ⟹ oba korena racionalna.
- $\log_2 n\in\mathbb Q$ ⟹ $2^p=n^q$ ⟹ $n=2^k$ (enoličen razcep).
- Deljivost s 7, 9, …: računaj ostanke ($8\equiv1\pmod 7$).
- $x^y$ racionalen pri iracionalnih $x,y$: $(\sqrt2^{\sqrt2})^{\sqrt2}=2$.
- $\frac1{k!}\le\frac1{2^{k-1}}$

**Bernoullijeva neenakost**

$(1+x)^n\ge1+nx$ za $x\ge-1$

$\left(1+\frac1n\right)^n\ge2$ (Bernoulli)

$\left(1+\frac1n\right)^n<e$ (narašča proti $e$)

$ab\le\frac{a^2+b^2}{2}$

**Binomska formula**

$(a+b)^n=\sum_{k=0}^n\binom nk a^{n-k}b^k$

## 2. Kompleksna števila (tip A)

$z=x+iy=r e^{i\varphi}=r(\cos\varphi+i\sin\varphi)$

$\lvert z\rvert^2=z\bar z=x^2+y^2$

$\operatorname{Re}z=\frac{z+\bar z}{2}$

$\operatorname{Im}z=\frac{z-\bar z}{2i}$

$\lvert zw\rvert=\lvert z\rvert\lvert w\rvert$

$\arg(zw)=\arg z+\arg w$

De Moivre: $(re^{i\varphi})^n=r^ne^{in\varphi}$

Koreni $z^n=Re^{i\theta}$: $z_k=\sqrt[n]R\,e^{i\frac{\theta+2k\pi}{n}}$, $k=0,\dots,n-1$

Rotacija okoli $s$ za kot $\alpha$: $z\mapsto s+e^{i\alpha}(z-s)$

**Množice v $\mathbb C$**
- $\lvert z-a\rvert=r$: krožnica s središčem $a$.
- $\lvert z-a\rvert=\lvert z-b\rvert$: simetrala daljice $ab$.
- $\lvert z-a\rvert+\lvert z-b\rvert=2c$: elipsa z gorišči $a,b$.
- Enačba z $\lvert z\rvert$ in $\bar z$: piši $z=x+iy$ ali $z=re^{i\varphi}$ in primerjaj absolutni vrednosti ter argumenta.
- $\lvert z-a\rvert=k\lvert z-b\rvert$, $k\ne1$: krožnica (Apolonij).
- $z^n\in$ premica skozi $0$ ⟹ $z$ na $n$ premicah skozi $0$ (argument deli z $n$).
- $w^2\in\mathbb R\iff w\in\mathbb R$ ali $w\in i\mathbb R$.

**Recepti in triki (lekcija 2)**
- $z^n=\bar z$: loči $z=0$, nato pomnoži z $z$: $z^{n+1}=\lvert z\rvert^2$.
- Le $z^k$, $\bar z^k$, $\lvert z\rvert^{2k}$ v enačbi: substitucija $w=z^k$.
- Razcep: $z^5-z^4+z-1=(z-1)(z^4+1)$.
- $\sqrt{a+bi}$: $(u+iv)^2=a+bi$ ⟹ $u^2-v^2=a$, $2uv=b$.
- $z\in\mathbb R\iff z=\bar z$
- $z\in i\mathbb R\iff z=-\bar z$
- $\lvert z\rvert=1\iff\bar z=\frac1z$
- $\alpha z+\bar\alpha\bar z=2\operatorname{Re}(\alpha z)$
- $\lvert z+w\rvert=\lvert z\rvert+\lvert w\rvert$ ⟺ $z,w$ v isti smeri.
- Realni koeficienti ⟹ ničle v konjugiranih parih.
- Kvadrat s središčem $s$, oglišče $a$: $s+i^k(a-s)$.
- Enakostranični trikotnik s težiščem $s$: $b=s+\omega(a-s)$, $c=s+\omega^2(a-s)$, $\omega=e^{2\pi i/3}$.
- $1+\omega+\omega^2=0$
- $\lvert e^{i\varphi}-1\rvert=2\lvert\sin\frac\varphi2\rvert$
- $1+e^{i\varphi}=2\cos\frac\varphi2\,e^{i\varphi/2}$
- $\sum_{k=0}^ne^{ik\varphi}=\frac{e^{i(n+1)\varphi}-1}{e^{i\varphi}-1}$
- $\cos n\varphi$, $\sin n\varphi$: razvij $(\cos\varphi+i\sin\varphi)^n$ binomsko.

## 3. Moč množic (tip D)

- $\lvert A\rvert=\lvert B\rvert$ ⟺ obstaja bijekcija $A\to B$.
- Cantor–Bernstein: injekciji $A\to B$ in $B\to A$ ⟹ $\lvert A\rvert=\lvert B\rvert$.
- Števne: $\mathbb N,\mathbb Z,\mathbb Q,\mathbb N\times\mathbb N$, števna unija števnih, končne podmnožice $\mathbb N$.
- Moč $\mathbb R$: $\mathbb R$, vsak interval, $\mathbb R^2$, $\mathbb C$, $\{0,1\}^{\mathbb N}$, $\mathcal P(\mathbb N)$.
- $(0,1)\to(a,b)$: $x\mapsto a+(b-a)x$.
- $(0,1)\to(0,\infty)$: $x\mapsto\frac{x}{1-x}$.
- $(-\frac\pi2,\frac\pi2)\to\mathbb R$: $\tan x$.
- Hotel: $[0,1)\to(0,1)$, $0\mapsto\frac12$, $\frac1n\mapsto\frac1{n+1}$, ostalo fiksno.
- $\mathbb N\times\mathbb N\to\mathbb N$: $(m,n)\mapsto2^{m-1}(2n-1)$.
- $\mathbb Z\to\mathbb N_0$: $k\mapsto2k$ ($k\ge0$), $k\mapsto-2k-1$ ($k<0$).
- Ni števna: $\mathcal P(\mathbb N)$, $\{0,1\}^{\mathbb N}$, $\mathbb R\setminus\mathbb Q$, $\mathbb Z^{\mathbb N}$. Cantor: $\lvert A\rvert<\lvert\mathcal P(A)\rvert$.

**Recepti in triki (lekcija 3)**
- Števnost: razvrsti v zaporedje (tabela $n\mapsto$ element), ali injekcija v $\mathbb N$/$\mathbb Q$, ali števna unija števnih ($A=\bigcup_mA_m$, $A_m\sim\mathbb N^m$).
- $\mathbb N^m\to\mathbb N$: $(a_1,\dots,a_m)\mapsto2^{a_1}3^{a_2}\cdots p_m^{a_m}$.
- Neštevnost: injekcija iz $\mathcal P(\mathbb N)$ (podmnožica $S$ $\mapsto$ element, ki si zapomni $S$).
- Kosi: vsak kos v svoj disjunktni interval ($\arctan$ da $(-\frac\pi2,\frac\pi2)$), nato CBS. Za injektivnost: slike kosov disjunktne.
- Zaporedje $\to$ število: **desetiško** $0{,}x_1x_2\ldots$ (brez števke 9 ni dvojnih zapisov).
- Število $\to$ zaporedje: **dvojiško**, zapis brez repa enic.
- Množica odprtih disjunktnih intervalov $\to\mathbb Q$: v vsakem izberi racionalno število.
- Izreži števno: $C\cup S\to C\cup T$, na $C$ identiteta, $S\to T$ bijekcija.
- Lok $e^{it}\mapsto t$; $[0,1]\to S^1$: $x\mapsto e^{i\pi x}$.
- $\lvert\mathbb R^2\rvert=\lvert\mathbb R\rvert$: prepletanje decimalk.
- Bijekcija na kvadrat s »podaljšano« daljico: skrči **celo** premico (staro + novo), ne le dodanega dela.

## 4. Limite zaporedij (tip B)

$\lim a_n=a$ ⟺ $\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ \lvert a_n-a\rvert<\varepsilon$

Cauchy: $\forall\varepsilon>0\ \exists N\ \forall m,n\ge N:\ \lvert a_m-a_n\rvert<\varepsilon$ (v $\mathbb R$ ⟺ konvergentno)

Monotono in omejeno ⟹ konvergentno

Omejeno ⟹ ima konvergentno podzaporedje (Bolzano–Weierstrass)

$\left(1+\frac an\right)^n\to e^a$

$\sqrt[n]{a}\to1$ za $a>0$

$\sqrt[n]{n}\to1$

$\frac{n^k}{a^n}\to0$ za $a>1$

$\frac{a^n}{n!}\to0$

$\frac{a_{n+1}}{a_n}\to q$ ⟹ $\sqrt[n]{a_n}\to q$

$\lvert q\rvert<1$ ⟹ $q^n\to0$

**Triki**
- Razlika korenov: pomnoži s konjugiranim izrazom.
- Vsota $n$ členov: sendvič (najmanjši člen $\cdot n$ ≤ vsota ≤ največji člen $\cdot n$).
- $\sqrt[n]{a^n+b^n}$: sendvič z $\max(a,b)$.
- Stekališča: razdeli na podzaporedja po ostanku $n$ (npr. sodi/lihi).
- $\limsup$ = največje stekališče, $\liminf$ = najmanjše.

## 5. Rekurzivna zaporedja (tipa E, G)

**$a_{n+1}=f(a_n)$ – recept**
1. Kandidati za limito: $a=f(a)$.
2. Pajkova skica (graf $f$ in $y=x$) pokaže, kam gre zaporedje.
3. Z indukcijo omejenost (med $a_1$ in kandidatom).
4. Monotonost: predznak $a_{n+1}-a_n=f(a_n)-a_n$.
5. Monotono + omejeno ⟹ konvergira; limita je kandidat v pravem intervalu.
6. Če $f$ pada: podzaporedji $a_{2n}$ in $a_{2n+1}$ sta monotoni.

**Linearna rekurzija** $a_{n+2}=pa_{n+1}+qa_n$
- Karakteristična enačba $\lambda^2=p\lambda+q$.
- Različna korena: $a_n=A\lambda_1^n+B\lambda_2^n$.
- Dvojni koren: $a_n=(A+Bn)\lambda^n$.
- $A,B$ iz začetnih členov.
