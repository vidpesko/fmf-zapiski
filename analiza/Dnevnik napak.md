---
predmet: Analiza 1
tags: [analiza, napake]
---
# Dnevnik napak

← [[analiza/Analiza|Analiza]]

Vsaka napaka: kje, kaj sem naredil narobe, **zakaj**, in pravilo, da se ne ponovi. Pred kolokvijem preberi celoten dnevnik.

| Datum | Naloga | Tip | Napaka | Zakaj | Pravilo za naprej |
|---|---|---|---|---|---|
| 3. 12. | L1, 1 a | C | Ko je bila neenačba $(x-3)^2>(3-2x)(x+1)^2$, sem faktoriziral vsako stran posebej ($3-2x$ zapisal kot $x-\frac32$, brez faktorja $-2$). | Produkta na obeh straneh ne moreš primerjati; pri izpostavljanju sem izgubil koeficient. | Pri polinomski neenačbi **vse na eno stran**, primerjaj z $0$, šele nato faktoriziraj (Horner). $a-bx=-b(x-\frac ab)$. |
| 3. 12. | L1, 1 a | C | Nisem dokončal primera $x+1<0$ ($x<-1$ in $x\ge3$). | Pozabil sem presek pogojev v primeru. | Vsak primer zaključi s presekom: »prazno« ali interval. |
| 3. 12. | L1, 1 b | C | Diskriminanta $16-2$ namesto $16-4\cdot1\cdot1=12$; v faktorju napačen predznak ($x-2+\dots$ namesto $x+2-\sqrt3$). | Površnost pri formuli $D=b^2-4ac$. | $D=b^2-4ac$ vedno izpiši s številkami. Pri kvadratni neenačbi ne faktoriziraj: parabola navzgor je $<0$ **med** ničlama. |
| 4. 12. | L1, 2 | C | Števec $2x^2-5x-3$ je bil pravilen, ničle pa sem dobil $6$ in $-1$ namesto $3$ in $-\frac12$: v formuli $x_{1,2}=\frac{-b\pm\sqrt D}{2a}$ nisem delil z imenovalcem $2$. | Ulomek v ulomku ($\frac{\frac52\pm\frac72}{2}$), zadnji korak izpustil. | Razcep preveri z enim številom: pri $x=0$ mora $2(x-x_1)(x-x_2)$ dati isto kot števec ($-3$). Raje reši $2x^2-5x-3=0$ brez deljenja z $2$. |
| 4. 12. | L1, 2 | C | V tabeli predznakov na $(-\infty,-1)$ napisal $-$, čeprav so vsi štirje faktorji negativni (produkt je $+$). | Tabelo sem pisal po stolpcih pri ničlah, ne po intervalih. | Stolpci tabele so **intervali**. Za skrajno desni interval je vse $+$; pri vsaki enojni ničli se predznak zamenja. |
| 4. 12. | L1, 4 | C | Neenačbo $\frac{\lvert x+4\rvert}{x+1}<\sqrt{x+2}$ sem kvadriral brez delitve na primere. | Leva stran je za $x<-1$ negativna, kvadriranje tam ni ekvivalentno. | Pred kvadriranjem preveri, da sta **obe strani $\ge0$**; sicer razdeli na primere po predznaku. |
| 4. 12. | L1, 6 a | C | Za $A=\{1+\frac1n\}$ rekel $\inf=\min=2$ in sup ni dosežen (strani zamenjane). | Nisem preveril, ali členi naraščajo ali padajo. | Najprej izpiši prve 3 elemente. Če padajo, je prvi element **max**, inf je limita. |
| 4. 12. | L1, 6 b | C | Pri dokazu $\inf B=0$ sem **izbral** konkreten $\varepsilon=0{,}0\ldots01$ in zapisal »$\varepsilon$ ni največja spodnja meja«. | Narobe razumljena karakterizacija z $\varepsilon$. | $\varepsilon>0$ je **poljuben**; zanj poiščeš element (Arhimed: $10^{-k}<\varepsilon$). Dokazuješ, da $\inf+\varepsilon$ **ni spodnja meja**. |
| 6. 12. | L2, 3 b | A | $\operatorname{Re}z^2$ sem prebral kot $(\operatorname{Re}z)^2=x^2$ (dobil parabolo). | Narobe prebran zapis. | $\operatorname{Re}z^2=\operatorname{Re}(z^2)=x^2-y^2$. Najprej izračunaj $z^2$, nato vzemi realni del. |
| 6. 12. | L2, 6 | A | Pri skici unije dveh primerov sem hiperbolo $xy=1$ uporabil kot mejo povsod, tudi v primeru $y>x$, kjer pogoja $xy>1$ ni. Polmer kroga označil 2 namesto $\sqrt2$. | Mejo iz enega primera sem prenesel v drugega. | Pri uniji primerov vsak primer nariši **samo v svojem območju** (z njegovimi pogoji), šele nato združi. Robne točke preveri posebej (prazen krogec). |
| 6. 12. | L2, 12 b | A | Za $-8+8\sqrt3i$ dvom med $\varphi=\frac\pi3$ in $-\frac\pi3$; pravilno je $\frac{2\pi}3$ (II. kvadrant). | $\arctan\frac yx$ da kot le v I. ali IV. kvadrantu. | Najprej skiciraj točko. Če je $x<0$, kotu iz $\arctan$ prištej $\pi$. Preveri: $r(\cos\varphi+i\sin\varphi)$ mora vrniti prvotno število. |
| 6. 12. | L2, 12 b | A | $2(-\cos\frac\pi3+i\sin\frac\pi3)$ izračunal kot $-\sqrt3+i$ (vrednosti za $\frac\pi6$). | Zamenjal $\cos$ in $\sin$ za $\frac\pi3$ in $\frac\pi6$. | $\cos\frac\pi3=\frac12$, $\sin\frac\pi3=\frac{\sqrt3}2$. Preveri z zasukom: sosednji koren $=z_1\cdot e^{i2\pi/n}$ (pri $n=4$ množi z $i$). |
| 6. 12. | L2, 14 | A | V formuli $z=\frac{-b\pm\sqrt D}{2a}$ v števec napisal $b^2$ namesto $-b$. | Zamenjal dele formule (po računanju $D$ ostal pri $b^2$). | Formulo najprej izpiši s črkami, šele nato vstavi. Preveri z Vieto: $z_1+z_2=-\frac ba$. |
| 6. 12. | L2, 15 | A | $\lvert z\rvert=\sqrt{x^2-y^2}$ namesto $\sqrt{x^2+y^2}$. | Zamešal z $\operatorname{Re}z^2=x^2-y^2$. | $\lvert z\rvert$ je dolžina (Pitagora): vedno **vsota** $\sqrt{x^2+y^2}$. |
| 6. 12. | L2, 15 | A | Po kvadriranju v primeru $y=-1$ obdržal $x=0$, čeprav sem sam postavil pogoj $x^2-1\ge0$. | Pogoja pred kvadriranjem nisem uporabil na koncu. | Po kvadriranju **vsako rešitev preveri s pogojem** (ali v prvotni enačbi). |
| 7. 12. | L3, 6 b | D | Za $B\subseteq A$ (nepadajoča 0/1 zaporedja) sem vzel isto injekcijo $f:B\to\mathbb R$ kot pri a) in hotel dokazati $\lvert B\rvert=\lvert\mathbb R\rvert$. | Podmnožica množice z močjo $\mathbb R$ ima lahko manjšo moč; ena injekcija da le $\le$. | Najprej izpiši nekaj elementov: če jih lahko **oštevilčiš** (en parameter $k\in\mathbb N$), je množica števna, išči bijekcijo z $\mathbb N$. |
| 7. 12. | L3, 9 | D | Za injekcijo $\mathbb R\times\{0,1\}\to\mathbb R$ sem uporabil $\tan x$ in zapisal sliko $[-\frac\pi2,\frac\pi2]$. | Zamenjal smer: $\tan$ slika $(-\frac\pi2,\frac\pi2)\to\mathbb R$, na $\mathbb R$ ni definiran povsod in ni injektiven. | $\mathbb R\to$ omejen interval: $\arctan$, slika je **odprt** $(-\frac\pi2,\frac\pi2)$. Pred uporabo preveri: domena, kodomena, injektivnost. |
| 7. 12. | L3, 11 | D | Za injekcijo krožnica $\to[0,1]$ predlagal $\arctan\frac yx$. | $\frac yx$ je enak za $(x,y)$ in $(-x,-y)$ (nasprotni točki se zlepita), pri $x=0$ ni definiran. | Točke na krožnici opiši s kotom: $(\cos t,\sin t)$, $t\in[0,2\pi)$ je enolično; nato $t\mapsto\frac t{2\pi}$. Za vsako formulo preveri, ali dve različni točki ne dasta iste vrednosti. |
| 7. 12. | L3, 14 | D | Bijekcija $\mathbb Z\to\mathbb N$: $x\le0\mapsto2x+1$ (da negativna števila); kodiranje $(x_1,\dots,x_n)\mapsto p_{x_1}\cdots p_{x_n}$. | Formule nisem preizkusil na $x=-1$; vrednost v indeksu praštevila izgubi vrstni red ($(1,2)$ in $(2,1)$ dasta isto). | $\varphi(x)=2x$ za $x>0$, $-2x+1$ za $x\le0$. Kodiranje: **položaj = praštevilo, vrednost = eksponent**: $p_1^{\varphi(x_1)}\cdots p_n^{\varphi(x_n)}$. Vsako formulo preizkusi na 2–3 robnih vrednostih. |
| 8. 12. | L4, 1 | B | Pri limiti po definiciji zapisal $\lvert a_n-3\rvert\le a_n<\varepsilon$. | Namesto ocene $\frac8{2n-1}$ napisal $a_n$; manjkal korak od $n$ do $N$. | Verižna neenakost v celoti: $\lvert a_n-a\rvert\le\frac C{2n-1}\le\frac C{2N-1}<\varepsilon$ (prvi $\le$ ker $n\ge N$, $<$ iz izbire $N$). Na koncu sklep. |
| 8. 12. | L4, 8 | B | Pri $a_n=\frac1n-\frac2n+\dots+(-1)^{n-1}\frac nn$ sem gledal le zadnji člen in dobil stekališči $\pm1$. | Vsota $n$ členov se spreminja z $n$; ne moreš vzeti le zadnjega člena (ali limite člena za členom). | Najprej vsoto v zaprti obliki (pari $(1-2)+(3-4)+\dots$ za sod/lih $n$), šele nato limita podzaporedij. |

## Ponavljajoči se vzorci
- **Računske napake pri preoblikovanju** (L1 1a, 1b, 2: formula za kvadratno enačbo): po vsakem koraku preveri z enim številom, npr. $x=0$.
- **Kvadriranje brez preverjanja predznaka** (L1 4, L2 15): kvadriraš samo, ko sta obe strani $\ge0$, in na koncu rešitve preveriš s tem pogojem.
- **Karakterizacija z $\varepsilon$** (L1 6 a, b): $\varepsilon$ je poljuben, element iščeš ti.
- **Vrednosti $\cos$/$\sin$ standardnih kotov** (L2 12 b): na plonk listek tabela kotov $\frac\pi6,\frac\pi4,\frac\pi3$.
- **Tabela predznakov** (L1 2): stolpci so intervali, predznak se menja pri enojnih ničlah.
