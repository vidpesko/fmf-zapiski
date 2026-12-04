---
predmet: Analiza 1
tags: [analiza, lekcija, tip-D]
datum: 2026-12-04
---
# Lekcija 3: Moč množic

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Lekcija 3 - rešitve|Lekcija 3 - rešitve]]

**Tip D** iz [[analiza/Analiza starih kolokvijev|Analiza starih kolokvijev]]: pride v 10 od 12 kolokvijev, 15–20 točk. Lani je bila to **4. naloga (teoretična)**: moč množice zaporedij, kjer je bilo treba zaporedja kodirati z decimalnim in dvojiškim zapisom ter uporabiti Cauchyjev pogoj. Zato je ta lekcija hkrati priprava na teoretični del. Vir: vaje *sklop 2* (naloge 13–20), domača naloga DN 5 in kolokviji 2011/12–2022/23 (2023/24, 2024/25 in 2025/26 so rezervirani za simulacijo).

**Teorija za kolokvij:** izreki s predavanj za to poglavje (T10–T14) so spodaj v teoriji, z dokazi. Najpomembnejša sta ⭐: $\mathbb Q$ je števna (števna unija števnih je števna) in $\mathbb R$ ni števna (diagonalni postopek). Pregled vse teorije: [[analiza/Izreki in dokazi|Izreki in dokazi]].

**Čas: ~3 h.**
1. Ponovitev (20 min, na koncu lekcije): ena enačba in ena skica iz lekcije 2. Ponovitev lekcije 1 (P1–P3 na koncu [[analiza/Lekcije/Lekcija 2 - Kompleksna števila|lekcije 2]]) reši pred tem, če je še nisi.
2. Teorija z izreki (30 min): pri vsakem izreku preberi dokaz, nato ga pokrij in napiši sam.
3. Naloge z ⭐ (~2 h), vključno s teoretičnimi nalogami v razdelku F.
4. Ostale naloge so za utrjevanje, če ostane čas.

Rešitve odpri šele, ko nalogo rešiš ali se zatakneš za več kot 10 min.

---

## Teorija

### Preslikave
Naj bo $f:A\to B$.
- **Injektivna:** $f(a)=f(a')\Rightarrow a=a'$ (različni elementi gredo v različne).
- **Surjektivna:** za vsak $b\in B$ obstaja $a\in A$ z $f(a)=b$ (zadene vse).
- **Bijektivna:** injektivna in surjektivna. Takrat obstaja inverz $f^{-1}:B\to A$.
- Kompozitum injekcij je injekcija, kompozitum bijekcij je bijekcija.
- Injektivnost dokažeš tako, da iz $f(a)=f(a')$ izpelješ $a=a'$. Če je $f$ podana po kosih, preveri še, da so **slike kosov disjunktne**.

### Moč
- $\lvert A\rvert=\lvert B\rvert$ (**ekvipolentni**, enako močni): obstaja bijekcija $A\to B$.
- $\lvert A\rvert\le\lvert B\rvert$: obstaja injekcija $A\to B$.
- $A$ je **končna**, če je $\lvert A\rvert=\lvert\{1,\dots,n\}\rvert$ za nek $n$ (ali $A=\emptyset$).
- $A$ je **števno neskončna**, če je $\lvert A\rvert=\lvert\mathbb N\rvert$: elemente lahko razvrstimo v zaporedje $a_1,a_2,a_3,\dots$, v katerem se vsak pojavi natanko enkrat.
- $A$ je **števna**, če je končna ali števno neskončna. Sicer je **neštevna**.
- $A$ ima **moč kontinuuma**, če je $\lvert A\rvert=\lvert\mathbb R\rvert$.

**Kaj je kaj** (uporabljaj brez dokaza, razen če naloga vpraša):
- Števno neskončne: $\mathbb N$, $\mathbb N_0$, $\mathbb Z$, $\mathbb Q$, $\mathbb N\times\mathbb N$, $\mathbb Z^n$, $\mathbb Q\times\mathbb Q$, vsaka neskončna podmnožica števne množice, števna unija števnih množic, končne podmnožice $\mathbb N$.
- Moč kontinuuma: $\mathbb R$, vsak interval (odprt, zaprt, polodprt, neomejen), $\mathbb R^2$, $\mathbb C$, iracionalna števila, $\{0,1\}^{\mathbb N}$ (zaporedja ničel in enic), $\mathcal P(\mathbb N)$.
- Večja od kontinuuma: $\mathcal P(\mathbb R)$.

**Izreki s predavanj** (teoretični del kolokvija: nauči se izjavo in dokaz)

#### Izrek T10: $\mathbb N\times\mathbb N$ je števna
**Dokaz.** $f(m,n)=2^{m-1}(2n-1)$ je bijekcija $\mathbb N\times\mathbb N\to\mathbb N$: vsako naravno število se na en sam način zapiše kot (potenca 2)·(liho število). ∎
(Ali: razvrstimo pare po diagonalah $m+n=2,3,4,\dots$, glej nalogo 2.)

#### Izrek T11 ⭐: $\mathbb Z$ in $\mathbb Q$ sta števni (števna unija števnih je števna)
**Na predavanjih:** $\mathbb Z=\{0,1,-1,2,-2,\dots\}$; ulomke $\frac mn$ zapišemo v tabelo (vrstica $n$, stolpec $m$) in jih štejemo po diagonalah, ponovitve izpustimo.
**Splošno.** Naj bo $A_m=\{a_{m1},a_{m2},\dots\}$ za $m\in\mathbb N$. Preslikava $\mathbb N\times\mathbb N\to\bigcup_m A_m$, $(m,n)\mapsto a_{mn}$, je surjektivna. Ko v zaporedju $f^{-1}(1),f^{-1}(2),\dots$ (po T10) izpustimo ponovitve, dobimo razvrstitev unije v zaporedje, torej je unija največ števna. $\mathbb Q=\bigcup_{q\in\mathbb N}\{\frac pq\mid p\in\mathbb Z\}$. ∎

#### Izrek T12 ⭐: $\mathbb R$ ni števna (Cantorjev diagonalni postopek)
**Dokaz.** Dovolj za $(0,1)$. Denimo, da so $x_1,x_2,\dots$ vsa števila v $(0,1)$, $x_n=0{,}d_{n1}d_{n2}d_{n3}\dots$ Definiraj $y=0{,}e_1e_2\dots$ z $e_n=5$, če $d_{nn}\ne5$, in $e_n=4$ sicer. Potem $y\in(0,1)$ in se od $x_n$ razlikuje na $n$-tem mestu (in nima dveh zapisov, ker nima cifer 0 in 9), torej $y\ne x_n$ za vse $n$. Protislovje. ∎

#### Izrek T13: Cantorjev izrek $\lvert A\rvert<\lvert\mathcal P(A)\rvert$ *(ni v zapiskih)*
**Dokaz.** $a\mapsto\{a\}$ je injekcija $A\to\mathcal P(A)$. Naj bo $f:A\to\mathcal P(A)$ poljubna in $D=\{a\in A\mid a\notin f(a)\}$. Če bi bil $D=f(d)$ za nek $d$, bi veljalo $d\in D\iff d\notin f(d)=D$. Protislovje, torej $f$ ni surjektivna. ∎
Posledica: $\mathcal P(\mathbb N)$ ni števna, $\mathcal P(\mathbb R)$ ni ekvipolentna $\mathbb R$.

#### Izrek T14: Cantor–Bernstein–Schröder (samo izjava) *(ni v zapiskih)*
Če je $\lvert A\rvert\le\lvert B\rvert$ in $\lvert B\rvert\le\lvert A\rvert$ (obstajata injekciji $A\to B$ in $B\to A$), potem je $\lvert A\rvert=\lvert B\rvert$.
Pri nalogah to pomeni: **namesto bijekcije poišči dve injekciji.** Kadar naloga zahteva bijekcijo (»konstruiraj bijektivno preslikavo«), CBS ne zadošča.

### Recepti

**1. Števnost ($\lvert A\rvert=\lvert\mathbb N\rvert$)**
- Razvrsti elemente v zaporedje (tabela: zgoraj $1,2,3,\dots$, spodaj elementi), nato iz tabele preberi predpis $f:\mathbb N\to A$. Za dve »veji« (npr. sodi in lihi $n$) piši predpis po kosih.
- Ali: injekcija $A\to\mathbb N$ (ali v $\mathbb Q$) in $A$ neskončna. Trik: različnim elementom priredi različne potence praštevil $2^{a_1}3^{a_2}\cdots$, dvojiški zapis ali izbrano racionalno število.
- Ali: $A$ zapiši kot števno unijo števnih množic (T11). Npr. $A=\bigcup_m A_m$, kjer je $A_m$ ekvipolentna $\mathbb N^m$.

**2. Neštevnost**
- Poišči injekcijo $\mathcal P(\mathbb N)\to A$ ali $\{0,1\}^{\mathbb N}\to A$ ali $\mathbb R\to A$ (iz podmnožice $S\subseteq\mathbb N$ naredi element $A$, ki »zapomni« $S$).
- Ali: če bi bila $A$ števna, bi bila števna tudi $\mathbb R$ (npr. $\mathbb R=\mathbb Q\cup A$).

**3. Moč kontinuuma ($\lvert A\rvert=\lvert\mathbb R\rvert$): dve injekciji + CBS**
- Injekcija $A\to$ interval in injekcija interval $\to A$ (intervali imajo vsi moč $\mathbb R$).
- Pri množicah iz več kosov: vsak kos z injekcijo pošlji v **svoj** interval, intervali naj bodo paroma disjunktni. Za števno mnogo kosov uporabi intervale $(n,n+1)$, $n\in\mathbb N$ (ali bijekcijo $\mathbb Z\to\mathbb N_0$ za kose, oštevilčene s $\mathbb Z$).

**4. Kodiranje zaporedij z zapisom števil (lani 4. naloga)**
- **Zaporedje $\to$ število:** zaporedje s členi iz končne množice (npr. $\{0,1\}$ ali $\{-1,0,1\}$) prevedi na števke $\{0,1,2,\dots\}$ in jih zapiši kot **desetiški** zapis $0{,}x_1x_2x_3\dots$ Ker ni števke 9, ni repa devetk, zato je zapis enoličen in preslikava injektivna.
- **Število $\to$ zaporedje:** $x\in[0,1)$ zapiši v **dvojiškem** zapisu $0{,}x_1x_2\dots$, ki se ne konča s samimi enicami (tak zapis je enoličen), in mu priredi zaporedje $(x_1,x_2,\dots)$ ali zaporedje, zgrajeno iz teh števk.
- Pazi: dvojiški zapis za smer zaporedje $\to$ število **ni** dober, ker $0{,}1000\ldots_2=0{,}0111\ldots_2$.

**5. Konkretne bijekcije**
- $(0,1)\to(a,b)$: $x\mapsto(b-a)x+a$
- $(0,1)\to\mathbb R$: $x\mapsto\tan(\pi x-\frac\pi2)$
- $(-\frac\pi2,\frac\pi2)\to\mathbb R$: $\tan x$, inverz $\arctan x$
- $(a,\infty)\to\mathbb R$: $x\mapsto\ln(x-a)$
- $\mathbb R\to(0,\infty)$: $x\mapsto e^x$
- $(0,1)\to(0,\infty)$: $x\mapsto\frac x{1-x}$
- $\mathbb Z\to\mathbb N_0$: $k\mapsto2k$ za $k\ge0$, $k\mapsto-2k-1$ za $k<0$
- Krožni lok $\{e^{it}\mid t\in I\}\to I$: $e^{it}\mapsto t$ (lok »zravnaš«)
- **Hotel (dodaj ali odstrani točko):** $[0,1]\to[0,1)$: $1\mapsto\frac12$, $\frac1n\mapsto\frac1{n+1}$ za $n\ge2$, ostale točke fiksne. V zaporedju $1,\frac12,\frac13,\dots$ vsak člen premakneš za eno mesto naprej, da naredimo prostor (ali zapolnimo luknjo).
- **Izreži števno podmnožico:** če je $A=C\cup S$ in $B=C\cup T$, kjer sta $S,T$ števno neskončni in disjunktni s $C$, je bijekcija $A\to B$: na $C$ identiteta, na $S$ bijekcija $S\to T$.

**6. Produkti:** če sta $f:A\to C$ in $g:B\to D$ bijekciji, je $(x,y)\mapsto(f(x),g(y))$ bijekcija $A\times B\to C\times D$. Npr. $[0,1]^2\to[0,1)^2$ s hotelom v vsaki koordinati.

**7. $\lvert\mathbb R^2\rvert=\lvert\mathbb R\rvert$** (zato $\lvert\mathbb C\rvert=\lvert\mathbb R\rvert$): $[0,1)^2\to[0,1)$, $(0{,}x_1x_2\ldots,\ 0{,}y_1y_2\ldots)\mapsto0{,}x_1y_1x_2y_2\ldots$ (desetiško, brez repa devetk) je injekcija, $x\mapsto(x,0)$ pa injekcija v drugo smer. CBS.

---

## A. Bijekcije in števnost (vaje)

**1. ⭐ (vaje 2.13)** Poišči bijekciji:
- a) $f:\mathbb N\to\mathbb N_0$,
- b) $f:\mathbb N\to(7\mathbb N_0+2)\cup(7\mathbb N_0+4)$.

**2. ⭐ (vaje 2.14)** Poišči bijekcijo $f:\mathbb N\times\mathbb N\to\mathbb N$.

**3. ⭐ (vaje 2.15)** Poišči bijekcije:
- a) $f:(0,1)\to(a,b)$,
- b) $f:(0,1)\to\mathbb R$,
- c) $f:(a,\infty)\to\mathbb R$.

**4. (vaje 2.16)** Definirajmo množico $A=\{(x_1,x_2,\dots,x_n,\dots)\mid x_j\in\{0,1\}\text{ za vse }j\in\mathbb N\}$. Poišči bijekcijo $f:A\to\mathcal P(\mathbb N)$.

**5. ⭐ (vaje 2.17)** Dokaži, da imajo intervali $(0,1)$, $[0,1)$ in $[0,1]$ isto moč. (Najprej z dvema injekcijama in CBS, nato poskusi še z eksplicitno bijekcijo $[0,1]\to(0,1)$ s hotelom.)

**6. ⭐ (vaje 2.18; tak tip je bil lani 4. naloga)** Določi moč naslednjih množic:
- a) $A=\{(x_1,x_2,\dots,x_n,\dots)\mid x_j\in\{0,1\}\text{ za vse }j\in\mathbb N\}$,
- b) $B=\{(x_1,x_2,\dots,x_n,\dots)\in A\mid x_j\le x_{j+1}\text{ za vse }j\in\mathbb N\}$.

**7. ⭐ (vaje 2.19)** Naj bo $A$ neskončna množica odprtih, paroma disjunktnih intervalov v $\mathbb R$. Pokaži, da je $A$ števno neskončna.

**8. ⭐ (vaje 2.20)** Pokaži, da je množica vseh končnih podmnožic množice $\mathbb N$ števno neskončna.

---

## B. Domača naloga 5

**9. ⭐ (DN 5.1)** Dokaži, da imata množici $\mathbb R$ in $\mathbb R\times\{0,1\}$ isto moč.

**10. (DN 5.2)** Dokaži, da imata množici $\mathbb R$ in $(\mathbb R\times\{0\})\cup(\mathbb Z\times[0,1])$ isto moč.

**11. ⭐ (DN 5.3)** Dokaži, da imata množici $[0,1]$ in $\{(x,y)\in\mathbb R^2\mid x^2+y^2=1\}$ isto moč.

**12. (DN 5.4)** Dokaži, da imata množici $[0,1]^2$ in $[0,1]\times[0,1)$ isto moč.

**13. (DN 5.5)** Dokaži, da imata množici $[0,1]^2$ in $[0,1)^2$ isto moč.

**14. ⭐ (DN 5.6)** Ali je katera izmed množic
$$X=\{(x_1,x_2,\dots)\mid x_n\in\mathbb Z\},\qquad Y_n=\{(x_1,x_2,\dots)\in X\mid x_i=0\text{ za }i>n\}\qquad\text{in}\qquad Y=\bigcup_{n=1}^\infty Y_n$$
števna?

**15. (DN 5.7)**
- a) Dokaži, da sta množici $K=(0,1)\times\{0,1\}\cup\{1\}\times[0,1]$ in $(0,1]$ ekvipolentni.
- b) Dokaži, da sta množici $L=\mathbb R\times\{0,1\}\cup\mathbb Z\times[0,1]$ in $\mathbb R$ ekvipolentni.

---

## C. Kolokviji: bijekcije in ekvipolentnost

Pri teh nalogah najprej **skiciraj množico**, nato jo razreži na kose in vsak kos pošlji v svoj del ciljne množice.

**16. ⭐ (kolokvij 2011/12, 4. naloga)** Dana je množica $K=([-1,1]\times[-1,1])\cup([-2,2]\times\{0\})\cup(\{0\}\times[-2,2])\subset\mathbb R^2$.
- a) Konstruiraj bijektivno preslikavo $F:K\to[-1,1]\times[-1,1]$.
- b) Dokaži, da imata množici $K$ in $\mathbb R^2$ enako moč.

**17. ⭐ (kolokvij 2013/14, 4. naloga)** Dana je množica
$$N=\{(x,y)\in\mathbb R^2\mid0\le x<2,\ 0\le y\le1\}\cup\{(x,y)\in\mathbb R^2\mid1\le y<2,\ x=2y\}.$$
- a) Konstruiraj bijektivno preslikavo $f:N\to[0,1)\times[0,1]$.
- b) Dokaži, da imata množici $N$ in $[-1,1]\times(-1,1)$ enako moč.

**18. ⭐ (kolokvij 2015/16, 5. naloga)** Množica $A\subset\mathbb R^2$ je unija premic $y=1$ in $y=-1$ ter vseh daljic, ki povezujejo točki $(2k,-1)$ in $(2k+2,1)$ za $k\in\mathbb Z$ (»cik-cak lestev«). Konstruiraj bijektivno preslikavo $f:A\to\mathbb R$.
*Namig:* najprej konstruiraj bijekcijo iz $A$ v $\mathbb R\setminus\mathbb Z$.

**19. ⭐ (kolokvij 2019/20, 5. naloga)** Skiciraj naslednji množici in pokaži, da sta ekvipolentni:
$$A=\{z\in\mathbb C\mid\operatorname{Re}(z)\cdot\operatorname{Im}(z)=0\},\qquad B=\left\{e^{it}\;\middle|\;t\in\left[0,\tfrac{3\pi}2\right]\right\}.$$

**20. (kolokvij 2012/13, 4. naloga)** Za realno število $x$ definiramo kompleksno število $f(x)=\dfrac{x+i}{x-i}$.
- a) Dokaži, da za vsak $x\in\mathbb R$ velja $\lvert f(x)\rvert=1$.
- b) Ali je funkcija $f:\mathbb R\to\mathbb C$ injektivna?
- c) Ali je funkcija $f:\mathbb R\to\{z\in\mathbb C\mid\lvert z\rvert=1\}$ surjektivna?

Iz lekcije 2 sodita sem še nalogi **38** (2017/18: $M=\{\operatorname{Re}(z^2)=0\}$ je ekvipolentna $\mathbb R$) in **39** (2018/19: injekcija v zgornjo polravnino). Če ju včeraj nisi rešil, ju reši zdaj.

---

## F. Teoretične naloge (teoretični del kolokvija)

Letošnji **teoretični nalogi** sta najverjetneje **dokazni nalogi** kot 4. in 5. naloga kolokvija 2025/26 (moč množice zaporedij s Cauchyjevim pogojem; dokaz z definicijo supremuma za nov pojem). Pri takih nalogah ni recepta: prebereš definicijo in dokažeš z izreki iz teorije. Za to poglavje so take naloge:
- iz te lekcije: 6 (zaporedja ničel in enic, **najbližje lanski 4. nalogi**), 7, 8, 14 (zaporedja celih števil);
- s kolokvijev: 21 in 22 spodaj.

Pri vsaki nalogi o moči napiši na koncu **en stavek sklepa** (npr. »Po CBS je $\lvert A\rvert=\lvert\mathbb R\rvert$.«) in pri vsaki preslikavi **utemelji injektivnost**: to so točke.

**21. ⭐ (kolokvij 2020/21, 4. naloga)** Preslikava $f:\mathbb N\to\mathbb N$ je *od nekje dalje konstantna*, če obstajata naravni števili $m$ in $k$, za kateri velja, da je $f(n)=k$ za vse $n\ge m$.
- a) Naj bo $A$ množica vseh preslikav $f:\mathbb N\to\mathbb N$, ki so od nekje dalje konstantne. Pokaži, da je $A$ števna.
- b) Ali enak sklep velja tudi za množico preslikav $f:\mathbb Z\to\mathbb Z$, ki so od nekje naprej konstantne? Svoj odgovor dobro utemelji.

**22. ⭐ (kolokvij 2022/23, 4. naloga)** Naj bo $A\subset(0,1)$ množica vseh realnih števil, katerih decimalni zapis je od nekje naprej periodičen, njegova perioda pa ne vsebuje cifer 0 in 9.
- a) Če obstajajo, poišči $\max A$, $\sup A$, $\min A$ in $\inf A$.
- b) Poišči ekspliciten predpis za injektivno preslikavo, ki preslika $A$ v množico $\mathbb N$. Ali obstaja tudi surjektivna preslikava med tema dvema množicama?

Vse odgovore dobro utemelji. (Točka a je dokaz s karakterizacijo supremuma z $\varepsilon$, izrek T2 iz lekcije 1.)

**23. Izreci in dokaži** (brez gledanja v teorijo, nato primerjaj):
- a) $\mathbb N\times\mathbb N$ je števna. (T10)
- b) $\mathbb Q$ je števna; števna unija števnih množic je števna. (T11)
- c) $\mathbb R$ ni števna. (T12)
- d) Cantorjev izrek: ne obstaja surjekcija $A\to\mathcal P(A)$. (T13)
- e) Izjava Cantor–Bernstein–Schröderjevega izreka in kako ga uporabiš. (T14)

**24. (P/N trditve s kolokvijev 2012/13–2021/22; za preverjanje definicij)** Ali je trditev pravilna (P) ali napačna (N)? Odgovor **utemelji**: dokaz ali protiprimer.
- a) (2012/13) Množici $\mathbb R$ in $[0,1]$ sta ekvipolentni.
- b) (2012/13) Če sta $f:A\to B$ in $g:B\to C$ injektivni, je tudi $g\circ f:A\to C$ injektivna.
- c) (2012/13) Preslikava $f:\mathbb R\to\mathbb R$, podana s predpisom $f(x)=e^{2x+1}$, je surjektivna.
- d) (2014/15) Obstaja taka podmnožica $A\subset\mathbb R$, da je $A\ne\mathbb R$, množica $\mathbb R\setminus A$ števna, množici $A$ in $\mathbb R$ pa imata enako moč.
- e) (2014/15) Če je $f:A\to B$ bijektivna preslikava, imata množici $A$ in $B$ enako moč.
- f) (2015/16) Množici $\mathbb R$ in $\mathbb R\times\mathbb N$ sta ekvipolentni.
- g) (2016/17) Obstaja bijekcija $f:[0,1]\to(0,1)$.
- h) (2016/17) Množica iracionalnih števil je števno neskončna.
- i) (2017/18) Množici $[0,1]$ in $(0,1)\cap\mathbb Q$ sta ekvipolentni.
- j) (2017/18) Vsaka neskončna podmnožica množice racionalnih števil je števno neskončna.
- k) (2018/19) Za vsako neskončno podmnožico $A\subset[0,1]$ obstaja surjektivna preslikava $f:A\to\mathbb N$.
- l) (2018/19) Množici racionalnih in iracionalnih števil sta ekvipolentni.
- m) (2019/20) Če je $A$ neskončna množica in $B\subset A$ neskončna podmnožica, obstaja injektivna preslikava $i:A\to B$.
- n) (2019/20) Množici $\mathbb C$ in $\mathbb R$ sta ekvipolentni.
- o) (2020/21) Potenčna množica množice naravnih števil je ekvipolentna množici realnih števil.
- p) (2020/21) Potenčna množica množice realnih števil je ekvipolentna množici realnih števil.
- q) (2020/21) Potenčna množica množice naravnih števil je ekvipolentna množici naravnih števil.
- r) (2021/22) Množici $\mathbb Z$ in $\mathbb Q\times\mathbb Q$ sta ekvipolentni.

*Kasneje:* kolokvij 2021/22, 4. naloga (moč množice divergentnih zaporedij, ki zadoščajo linearni rekurziji) je v [[analiza/Plan|lekciji 5]], ker potrebuje linearne rekurzije.

---

## Ponovitev lekcije 2

Brez gledanja v rešitve:

**P4. (L2, 15)** Reši v obsegu kompleksnih števil enačbo $z^2+2i\operatorname{Re}z=\lvert z\rvert$.

**P5. (L2, 6)** Izračunaj množico kompleksnih števil $z$, ki zadoščajo neenačbi $\sqrt{\lvert z\rvert^2-2}+\operatorname{Im}z>\operatorname{Re}z$. Množico rešitev nariši.

Rešitvi sta v [[analiza/_rešitve/Lekcija 2 - rešitve|rešitvah lekcije 2]].

---

## Po reševanju
- Napake mi pošlji (ali jih vpiši v [[analiza/Dnevnik napak|Dnevnik napak]]).
- Jutri ([[analiza/Plan|Plan]], dan 4): limite zaporedij + ponovitev: 1 bijekcija iz te lekcije in lekcija 1 po 3 dneh.
