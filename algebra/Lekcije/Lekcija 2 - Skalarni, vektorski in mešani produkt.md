---
predmet: Algebra 1
tags: [algebra, lekcija, produkti]
datum: 2026-12-12
---
# Lekcija 2: Skalarni, vektorski in mešani produkt

← [[algebra/Plan|Plan]] · rešitve: [[algebra/_rešitve/Lekcija 2 - rešitve|Lekcija 2 - rešitve]]

Produkti so orodje za **vse** ostale naloge kolokvija: vektorske enačbe (tip A, lekcija 3), razdalje, ploščine in prostornine v analitični geometriji (tip C), dokazi s skalarnim produktom (tip B, npr. 2022/23: množica točk je krožnica). Vir: vaje *Vektorji v $\mathbb R^3$*, razdelki 2–4, domača naloga 1 (naloge 4–8) in kolokvij 2022/23.

**Čas: ~2.5–3 h.**

### Kako delaš (hitra povratna informacija)
1. **Teorija** (35 min): pri vsakem izreku preberi dokaz, pokrij ga in napiši sam. Primerjaj takoj.
2. **Ena naloga naenkrat:** reši, naredi **preizkus** (razdelek »Kako preveriš sam«), v [[#Sledenje]] vpiši **zaupanje 1–3**, šele nato preveri v [[#Rezultati]].
3. Narobe: 5 min sam išči napako, nato [[algebra/_rešitve/Lekcija 2 - rešitve|rešitev]]; takoj v [[algebra/Dnevnik napak|Dnevnik napak]]. Napaka z zaupanjem 3 je najpomembnejša.
4. **Po vsakem bloku (A, B, C, D)** mi pošlji fotografijo ali odgovore.
5. **⏱ Naloga na čas** (25 min, brez zapiskov): naloga **19** (kolokvij 2022/23).
6. **Ponovitev L1** (začni z njo, 20 min): naloge 9 in 14 iz [[algebra/Lekcije/Lekcija 1 - Vektorji, linearne kombinacije in razmerja|lekcije 1]], brez gledanja v staro rešitev.

Prednost imajo naloge z ⭐.

---

## Teorija

### Skalarni produkt
- $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$ (rezultat je **število**)
- Lastnosti: $\vec a\cdot\vec b=\vec b\cdot\vec a$, $(\alpha\vec a+\beta\vec b)\cdot\vec c=\alpha\,\vec a\cdot\vec c+\beta\,\vec b\cdot\vec c$, $\vec a\cdot\vec a=|\vec a|^2\ge0$ in $=0\iff\vec a=\vec0$.
- $|\vec a|=\sqrt{\vec a\cdot\vec a}$, $|\vec a+\vec b|^2=|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2$

#### Izrek 2.1 ⭐: $\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi$
**Dokaz.** Vektorji $\vec a$, $\vec b$, $\vec a-\vec b$ tvorijo trikotnik. Kosinusni izrek: $|\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\varphi$. Po lastnostih skalarnega produkta je $|\vec a-\vec b|^2=(\vec a-\vec b)\cdot(\vec a-\vec b)=|\vec a|^2-2\,\vec a\cdot\vec b+|\vec b|^2$. Primerjamo. ∎

Posledice:
- $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$
- $\cos\varphi=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$; kot je top $\iff\vec a\cdot\vec b<0$
- Cauchy–Schwarz: $|\vec a\cdot\vec b|\le|\vec a||\vec b|$, enakost $\iff\vec a\parallel\vec b$
- **Pravokotna projekcija** $\vec b$ na $\vec a$: $\vec b_{\parallel}=\dfrac{\vec a\cdot\vec b}{\vec a\cdot\vec a}\vec a$, pravokotni del $\vec b_\perp=\vec b-\vec b_\parallel$

### Vektorski produkt
$$\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)=\begin{vmatrix}\vec i&\vec j&\vec k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$$
- $\vec a\times\vec b\perp\vec a$ in $\perp\vec b$
- $|\vec a\times\vec b|=|\vec a||\vec b|\sin\varphi$ = ploščina paralelograma z robovoma $\vec a,\vec b$
- $(\vec a,\vec b,\vec a\times\vec b)$ je pozitivno orientirana trojica (pravilo desne roke)
- $\vec b\times\vec a=-\vec a\times\vec b$, $\vec a\times\vec a=\vec0$, linearen v vsakem faktorju
- $\vec a\times\vec b=\vec0\iff\vec a\parallel\vec b$ (ali je eden $\vec0$)
- **Ni asociativen:** $(\vec i\times\vec i)\times\vec j=\vec0$, $\vec i\times(\vec i\times\vec j)=-\vec j$.

#### Izrek 2.2 ⭐: lastnosti vektorskega produkta
a) $\vec a\cdot(\vec a\times\vec b)=0=\vec b\cdot(\vec a\times\vec b)$.
b) $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$, torej $|\vec a\times\vec b|=|\vec a||\vec b|\sin\varphi$.
**Dokaz.** a) $\vec a\cdot(\vec a\times\vec b)=a_1(a_2b_3-a_3b_2)+a_2(a_3b_1-a_1b_3)+a_3(a_1b_2-a_2b_1)=0$ (členi se paroma odštejejo); enako za $\vec b$.
b) Razpiši obe strani v komponentah (ali posledica Lagrangeve identitete, izrek 2.5). Nato $|\vec a|^2|\vec b|^2-|\vec a|^2|\vec b|^2\cos^2\varphi=|\vec a|^2|\vec b|^2\sin^2\varphi$ in $\sin\varphi\ge0$ za $\varphi\in[0,\pi]$. ∎

### Mešani produkt
$$[\vec a,\vec b,\vec c]=(\vec a\times\vec b)\cdot\vec c=\det\begin{pmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{pmatrix}$$
- $|[\vec a,\vec b,\vec c]|$ = prostornina paralelepipeda; tetraeder (tristrana piramida): $V=\frac16|[\vec a,\vec b,\vec c]|$
- Ciklično: $[\vec a,\vec b,\vec c]=[\vec b,\vec c,\vec a]=[\vec c,\vec a,\vec b]$; zamenjava dveh spremeni predznak
- $(\vec a\times\vec b)\cdot\vec c=\vec a\cdot(\vec b\times\vec c)$ (zamenjaš $\cdot$ in $\times$)
- **Izrek 2.3 ⭐:** $[\vec a,\vec b,\vec c]=0\iff\vec a,\vec b,\vec c$ so komplanarni (linearno odvisni). *Dokaz:* prostornina paralelepipeda je $0$ natanko tedaj, ko je ploščat; algebraično: $\vec c\cdot(\vec a\times\vec b)=0\iff\vec c$ leži v ravnini, pravokotni na $\vec a\times\vec b$, to je v ravnini $\vec a,\vec b$ (če $\vec a\nparallel\vec b$).
- Če $\vec a\nparallel\vec b$, je $\{\vec a,\vec b,\vec a\times\vec b\}$ baza $\mathbb R^3$, ker $[\vec a,\vec b,\vec a\times\vec b]=|\vec a\times\vec b|^2>0$.

### Dvojni vektorski produkt in identitete
#### Izrek 2.4 ⭐: $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$
Pomnilo »**BAC − CAB**«: $\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$. Rezultat leži v ravnini **notranjih** vektorjev $\vec b,\vec c$.
Druga oblika: $(\vec a\times\vec b)\times\vec c=(\vec a\cdot\vec c)\vec b-(\vec b\cdot\vec c)\vec a$ (leži v ravnini $\vec a,\vec b$).
**Dokaz** (prva komponenta, ostali dve enako s ciklično zamenjavo indeksov):
$[\vec a\times(\vec b\times\vec c)]_1=a_2(b_1c_2-b_2c_1)-a_3(b_3c_1-b_1c_3)$
$=b_1(a_2c_2+a_3c_3)-c_1(a_2b_2+a_3b_3)$
$=b_1(\vec a\cdot\vec c-a_1c_1)-c_1(\vec a\cdot\vec b-a_1b_1)=b_1(\vec a\cdot\vec c)-c_1(\vec a\cdot\vec b)$. ∎
Druga oblika: $(\vec a\times\vec b)\times\vec c=-\vec c\times(\vec a\times\vec b)=-(\vec c\cdot\vec b)\vec a+(\vec c\cdot\vec a)\vec b$.

**Najpogostejša posebna primera** (rabiš ju v lekciji 3):
$\vec a\times(\vec a\times\vec x)=(\vec a\cdot\vec x)\vec a-|\vec a|^2\vec x$
$(\vec a\times\vec b)\times\vec a=|\vec a|^2\vec b-(\vec a\cdot\vec b)\vec a$
$(\vec a\times\vec b)\times\vec b=(\vec a\cdot\vec b)\vec b-|\vec b|^2\vec a$

#### Izrek 2.5: Lagrangeva identiteta
$(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$. Dokaz je naloga 26 a).

### Recepti
- **Kot** med vektorjema: $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$. Če poznaš le zveze (npr. $\vec a+2\vec b\perp5\vec a-4\vec b$), jih razpiši v $|\vec a|^2$, $|\vec b|^2$, $\vec a\cdot\vec b$ in reši za ta tri števila.
- **Ploščina trikotnika** $ABC$: $\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$. **Prostornina tetraedra** $ABCD$: $\frac16|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]|$.
- **Nožišče višine** iz $D$ na ravnino $ABC$: $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$, $\vec r_N=\vec r_D-\frac{(\vec r_D-\vec r_A)\cdot\vec n}{\vec n\cdot\vec n}\vec n$.
- **Nožišče višine** iz $C$ na premico $AB$: $\vec r_F=\vec r_A+\frac{\overrightarrow{AC}\cdot\overrightarrow{AB}}{\overrightarrow{AB}\cdot\overrightarrow{AB}}\overrightarrow{AB}$.
- **Ali je $\vec v$ v ravnini $\vec a,\vec b$:** $[\vec v,\vec a,\vec b]=0$.
- **Zrcaljenje** točke $B$ čez premico $AC$: $\vec r_D=2\vec r_F-\vec r_B$, $F$ = nožišče pravokotnice.
- **Višinska točka** $H$ trikotnika: $H=A+s\overrightarrow{AB}+t\overrightarrow{AC}$, pogoja $\overrightarrow{AH}\cdot\overrightarrow{BC}=0$, $\overrightarrow{BH}\cdot\overrightarrow{AC}=0$.
- **Središče očrtanega kroga** $O$: v ravnini trikotnika in $|OA|=|OB|=|OC|$; ali $R=\frac{abc}{4p}$. **Včrtanega:** $\vec r_I=\frac{a\vec r_A+b\vec r_B+c\vec r_C}{a+b+c}$ ($a=|BC|$ itd.).
- **Dokaz s skalarnim produktom:** izhodišče postavi v eno oglišče (ali poljubno točko), vse izrazi z nekaj vektorji, razpiši kvadrate in skalarne produkte. Pravokotnost dokažeš z $\cdot=0$, enakost dolžin s $|\cdot|^2$.

### Kako preveriš sam
- $\vec a\times\vec b$ preveri tako, da izračunaš $(\vec a\times\vec b)\cdot\vec a=0$ in $(\vec a\times\vec b)\cdot\vec b=0$ (10 sekund, ujame skoraj vsako napako v predznaku).
- $|\vec a\times\vec b|^2+(\vec a\cdot\vec b)^2=|\vec a|^2|\vec b|^2$.
- Koti trikotnika: vsota $\pi$; nasproti daljše stranice je večji kot.
- Nožišče/projekcija: dobljeni vektor $\overrightarrow{FC}$ mora biti pravokoten na premico (skalarni produkt $0$).
- $\cos\varphi\in[-1,1]$; če dobiš $\frac32$, je napaka.
- Pri mešanem produktu je predznak odvisen od vrstnega reda; prostornina je absolutna vrednost.

---

## A. Skalarni produkt (vaje, razdelek 2)

**1. (vaje 2.1)**
- a) Izračunaj kot med vektorjema $(2,1,2)$ in $(2,2,-1)$.
- b) Zapiši vektor $(3,0,3)$ kot vsoto vektorja, vzporednega vektorju $\vec a=(4,4,2)$, in vektorja, pravokotnega na $\vec a$.

**2. ⭐ (vaje 2.2)** Naj bosta $\vec a$ in $\vec b$ enotska vektorja, za katera velja, da sta vektorja $\vec a+2\vec b$ in $5\vec a-4\vec b$ pravokotna. Določi kot med $\vec a$ in $\vec b$.

**3. ⭐ (vaje 2.3)** Naj bosta $\vec a+2\vec b$ in $\vec a-\vec b$ pravokotna enotska vektorja. Določi kot med $\vec a$ in $\vec b$.

**4. ⭐ (vaje 2.4)** Naj bo $|\vec a|=5$, $|\vec b|=6$, $|\vec c|=7$ in $\vec a+\vec b+\vec c=\vec 0$. Izračunaj vsoto $\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a$.

**5. (vaje 2.5)** Izračunaj kote in dolžine stranic trikotnika $ABC$ z oglišči $A(0,3,4)$, $B(3,2,3)$ in $C(1,4,1)$.

**6. ⭐ (vaje 2.6)** Trikotnik $ABC$ ima oglišča $A(3,1,2)$, $B(0,-5,-1)$ in $C(-1,-1,4)$. Določi koordinate presečišča višine na stranico $AB$ in težiščnice iz $A$.

**7. ⭐ (vaje 2.12)** Določi os stožca, ki ima vrh v izhodišču, na njegovem plašču pa ležijo točke $A(1,-2,2)$, $B(2,-1,2)$ in $C(2,-4,-4)$.

**8. (vaje 2.13)** V deltoidu $ABCD$, ki je simetričen glede na diagonalo $AC$, poznamo koordinate točk $A(-5,6,-4)$, $B(-4,-1,2)$ in $C(-1,-2,4)$. Določi koordinate točke $D$.

**9. ⭐ (DN 4)** Vektor $2\vec a-\vec b$ je pravokoten na vektor $\vec a+\vec b$, vektor $\vec a-2\vec b$ pa je pravokoten na vektor $2\vec a+\vec b$. Določi kot med vektorjema $\vec a$ in $\vec b$.

**10. (DN 5)** Določi kot med vektorjema $\vec m$ in $\vec n$, če veš, da je vektor $\vec a=\vec m+3\vec n$ pravokoten na vektor $\vec b=7\vec m-5\vec n$ in je vektor $\vec c=\vec m-4\vec n$ pravokoten na vektor $\vec d=7\vec m-2\vec n$.

---

## B. Vektorski in mešani produkt (vaje, razdelka 3 in 4)

**11. ⭐ (vaje 3.2)** Točke $A(3,1,1)$, $B(1,3,4)$, $C(-1,-1,1)$ in $D(3,-2,7)$ so oglišča tristrane piramide. Določi nožišče višine iz $D$.

**12. ⭐ (vaje 3.3)** Kvadrat ima za presečišče diagonal točko $S(2,1,-2)$ in je pravokoten na premico skozi izhodišče in $S$. Eno od oglišč kvadrata ima vse tri koordinate enake. Določi vsa oglišča kvadrata.

**13. (vaje 4.1)**
- a) Ali je vektor $(8,2,-14)$ linearna kombinacija vektorjev $(3,1,-5)$ in $(-2,0,4)$?
- b) Ali je vektor $(3,-7,-3)$ linearna kombinacija vektorjev $(1,0,-2)$, $(-4,3,8)$ in $(2,5,-4)$?
- c) Za katere $x$ leži vektor $(x,-3,-5)$ v ravnini vektorjev $(1,0,-2)$ in $(-2,1,7)$?

**14. ⭐ (vaje 4.2)** Trikotnik $ABC$ je podan z oglišči $A(1,2,1)$, $B(0,4,-1)$ in $C(2,4,-1)$. Določi:
- a) njegov obseg in ploščino,
- b) središče očrtanega kroga,
- c) središče včrtanega kroga.

**15. ⭐ (vaje 4.3)** Določi višinsko točko trikotnika z oglišči $A(2,1,3)$, $B(3,4,2)$ in $C(2,2,2)$.

**16. ⭐ (vaje 4.5)** Denimo, da vektorji $\vec a$, $\vec b$ in $\vec c$ določajo tetraeder s prostornino $3$. Izračunaj prostornino tetraedra, določenega z vektorji $\vec a\times\vec b$, $\vec b\times\vec c$ in $\vec c\times\vec a$.

**17. ⭐ (DN 8)** Vektorji $\vec a$, $\vec b$ in $\vec c$ so paroma pravokotni in zanje velja $|\vec a|=|\vec b|=1$, $|\vec c|=2$. Izračunaj volumen paralelepipeda z robovi $\vec a+2\vec b$, $\vec c-\vec a$ in $2\vec b-\vec c$.

**18. (vaje 3.6)** Poišči vektorsko enačbo plašča valja s polmerom $a>0$ in osjo, ki poteka skozi izhodišče in ima smer enotskega vektorja $\vec e$.

---

## C. Naloga s kolokvija

**19. ⭐ ⏱ (1. kol. 2022/23, 1. naloga; naloga na čas, 25 min)** Naj bosta $A$ in $B$ dani točki v ravnini ter $\vec a=\frac13\overrightarrow{AB}$. Točke $T$ v ravnini, ki zadoščajo pogoju $d(T,A)=2\,d(T,B)$, tvorijo množico $k$.
- a) Za točko $T\in k$ naj bo $\vec x=\overrightarrow{BT}$. Določi razmerje $|\vec x+3\vec a|^2:|\vec x|^2$.
- b) Naj bo $S$ točka, za katero je $\overrightarrow{BS}=\vec a$. Dokaži, da je $k$ krožnica s središčem $S$.

---

## D. Teoretične naloge (dokazi)

**20. ⭐ (vaje 2.7)** Naj bodo $A$, $B$, $C$ in $D$ poljubne točke v prostoru. Dokaži, da velja $\overrightarrow{BC}\cdot\overrightarrow{AD}+\overrightarrow{CA}\cdot\overrightarrow{BD}+\overrightarrow{AB}\cdot\overrightarrow{CD}=0$.

**21. ⭐ (vaje 2.8)** Dokaži, da se nosilke višin poljubnega trikotnika sekajo v skupni točki, tj. višinski točki.

**22. (vaje 2.9)** Naj bo $S$ središče trikotniku $ABC$ očrtanega kroga. Pokaži, da je z vektorjem $\overrightarrow{SH}=\overrightarrow{SA}+\overrightarrow{SB}+\overrightarrow{SC}$ določena višinska točka $H$ tega trikotnika.

**23. (vaje 2.10)** Dan je štirikotnik s stranicami $a$, $b$, $c$, $d$ in diagonalama $e$, $f$. Dokaži enakost $a^2+b^2+c^2+d^2=e^2+f^2+4m^2$, kjer je $m$ razdalja med razpoloviščema diagonal. Kaj dobimo, če je dani štirikotnik paralelogram?

**24. (vaje 2.11)** Dokaži: če se v tetraedru $ABCD$ sekata višini iz oglišč $A$ in $D$, sta stranici $AD$ in $BC$ pravokotni.

**25. ⭐ (vaje 3.4)** Naj bodo vektorji $\vec a$, $\vec b$ in $\vec c$ paroma nevzporedni. Dokaži: $\vec a+\vec b+\vec c=\vec0\iff\vec a\times\vec b=\vec b\times\vec c=\vec c\times\vec a$.

**26. ⭐ (vaje 4.4)** Dani so vektorji $\vec a$, $\vec b$, $\vec c$ in $\vec d$ v prostoru. Dokaži:
- a) $(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$
- b) $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$
- c) $(\vec a\times\vec b)\times(\vec c\times\vec d)=[\vec a,\vec c,\vec d]\,\vec b-[\vec b,\vec c,\vec d]\,\vec a$
- d) Za nekomplanarne vektorje $\vec a$, $\vec b$, $\vec c$ in poljuben vektor $\vec d$ velja
$$\vec d=\frac{[\vec d,\vec b,\vec c]}{[\vec a,\vec b,\vec c]}\vec a+\frac{[\vec a,\vec d,\vec c]}{[\vec a,\vec b,\vec c]}\vec b+\frac{[\vec a,\vec b,\vec d]}{[\vec a,\vec b,\vec c]}\vec c.$$

**27. (DN 6)** Pokaži: $\big((\vec a+\vec b)\times(\vec b+\vec c)\big)\cdot(\vec c+\vec a)=2(\vec a\times\vec b)\cdot\vec c$.

**28. (DN 7)** Pokaži: $(\vec a\times\vec b)\times(\vec c\times\vec d)=\big((\vec a\times\vec c)\cdot\vec d\big)\vec b-\big((\vec b\times\vec c)\cdot\vec d\big)\vec a=\big((\vec a\times\vec b)\cdot\vec d\big)\vec c-\big((\vec a\times\vec b)\cdot\vec c\big)\vec d$.

**29. (vaje 4.6)** Naj bodo $\vec a_1$, $\vec a_2$ in $\vec a_3$ nekomplanarni vektorji. Dokaži, da obstajajo natanko določeni vektorji $\vec b_1$, $\vec b_2$ in $\vec b_3$, za katere velja $\vec a_i\cdot\vec b_j=1$, če $i=j$, in $\vec a_i\cdot\vec b_j=0$, če $i\ne j$. Dokaži, da so tudi vektorji $\vec b_1$, $\vec b_2$ in $\vec b_3$ nekomplanarni.

**30. ⭐ (izreka 2.1 in 2.4)** Brez gledanja zapiši in dokaži: $\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi$ ter formulo za $\vec a\times(\vec b\times\vec c)$.

---

## Sledenje
Zaupanje vpiši **pred** preverjanjem.

| Naloga | Zaupanje (1–3) | ✓/✗ | Opomba |
|---|---|---|---|
| L1: 9 (ponovitev) | | | |
| L1: 14 (ponovitev) | | | |
| 1 | | | |
| 2 ⭐ | | | |
| 3 ⭐ | | | |
| 4 ⭐ | | | |
| 5 | | | |
| 6 ⭐ | | | |
| 7 ⭐ | | | |
| 8 | | | |
| 9 ⭐ | | | |
| 10 | | | |
| 11 ⭐ | | | |
| 12 ⭐ | | | |
| 13 | | | |
| 14 ⭐ | | | |
| 15 ⭐ | | | |
| 16 ⭐ | | | |
| 17 ⭐ | | | |
| 18 | | | |
| 19 ⭐ ⏱ | | | točke: /25 |
| 20–30 (dokazi) | | | |

---

## Rezultati
Samo končni odgovori. Postopek: [[algebra/_rešitve/Lekcija 2 - rešitve|rešitve]].

1. a) $\cos\varphi=\frac49$, $\varphi=\arccos\frac49\approx63{,}6^\circ$ b) $(3,0,3)=(2,2,1)+(1,-2,2)$
2. $\frac\pi3$
3. $\cos\varphi=-\frac1{\sqrt{10}}$, $\varphi=\pi-\arccos\frac1{\sqrt{10}}\approx108{,}4^\circ$
4. $-55$
5. $|AB|=|AC|=\sqrt{11}$, $|BC|=2\sqrt3$; $\alpha=\arccos\frac5{11}$, $\beta=\gamma=\arccos\frac{\sqrt{33}}{11}$
6. $\left(\frac54,-1,\frac74\right)$
7. premica $t(1,-1,0)$, $t\in\mathbb R$
8. $D(0,1,2)$
9. $\cos\varphi=-\frac1{\sqrt{10}}$ (kot $\approx108{,}4^\circ$)
10. $\frac\pi3$
11. $(1,2,3)$
12. $(9,9,9)$, $(-5,-7,-13)$, $(11,-11,1)$, $(-7,13,-5)$
13. a) da: $(8,2,-14)=2(3,1,-5)-(-2,0,4)$ b) ne c) $x=-2$
14. a) $o=8$, $p=2\sqrt2$ b) $\left(1,\frac{25}8,-\frac18\right)$ c) $\left(1,\frac72,-\frac12\right)$
15. $H\left(\frac23,\frac53,-\frac13\right)$
16. $54$
17. $8$
18. $|\vec r\times\vec e|=a$
19. a) $4:1$ b) dokaz; polmer $2|\vec a|=\frac23|AB|$
20.–30. Dokazi.
