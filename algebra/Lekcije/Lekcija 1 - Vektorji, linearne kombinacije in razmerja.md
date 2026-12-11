---
predmet: Algebra 1
tags: [algebra, lekcija, tip-B]
datum: 2026-12-11
---
# Lekcija 1: Vektorji, linearne kombinacije in razmerja

← [[algebra/Plan|Plan]] · rešitve: [[algebra/_rešitve/Lekcija 1 - rešitve|Lekcija 1 - rešitve]]

**Tip B** iz [[algebra/Analiza starih kolokvijev|Analiza starih kolokvijev]]: 9 od 12 kolokvijev, 25 točk (zadnja leta tudi kot del drugih nalog). Recept iz te lekcije (»izrazi točko na dva načina in primerjaj koeficiente«) potrebuješ tudi v analitični geometriji in pri vektorskih prostorih. Vir: vaje *Vektorji v $\mathbb R^3$*, razdelek 1 (naloge 1.1–1.9), domača naloga 1 (naloge 1–3) in kolokviji 2012/13–2021/22.

**Čas: ~2.5 h** (danes najprej diagnostika, 75 min).

### Kako delaš (hitra povratna informacija)
Cilj: vsako napako opaziš **takoj**, ko še veš, kaj si mislil, ne šele na koncu lekcije.
1. **Teorija** (25 min): pri vsakem izreku preberi dokaz, nato ga pokrij in napiši sam. Primerjaj takoj.
2. **Ena naloga naenkrat:** reši jo, nato v tabelo [[#Sledenje]] **najprej** vpiši zaupanje (1 = ugibam, 2 = verjetno prav, 3 = prepričan), **šele nato** preveri rezultat v [[#Rezultati]] na dnu (samo končni odgovori, brez postopka). Pred tem naredi **preizkus** (razdelek »Kako preveriš sam«).
3. Če je narobe: najprej sam poišči napako (5 min), šele nato odpri [[algebra/_rešitve/Lekcija 1 - rešitve|rešitev]]. Napako takoj vpiši v [[algebra/Dnevnik napak|Dnevnik napak]] (zakaj + pravilo). **Napaka z zaupanjem 3 je najpomembnejša:** pomeni, da je občutek zavajal.
4. **Po vsakem bloku (A, B, C, D)** mi pošlji fotografijo ali odgovore; pregledam sproti (samo namigi).
5. **⏱ Naloga na čas** (na koncu dneva, 25 min, brez zapiskov): naloga **15**. Oceni se po rešitvi, kot bi jo ocenil asistent (25 točk).

Prednost imajo naloge z ⭐. Ostale so za utrjevanje, če ostane čas. Uradni rezultati vaj so tudi v `Vaje/01Vektorji_resitve.pdf`, rešene na roko pa v `Vaje/Gradivo za ŠTUDENTE (ALG 1)/01 Vektorji.pdf`.

---

## Teorija

### Vektorji in operacije
- Vektor je razred usmerjenih daljic z isto dolžino in smerjo. Vsaki točki $T$ pripada **krajevni vektor** $\vec r_T=\overrightarrow{OT}$.
- $\overrightarrow{AB}=\vec r_B-\vec r_A$
- $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ (pravilo trikotnika)
- Seštevanje in množenje s skalarjem v komponentah: $(x_1,y_1,z_1)+(x_2,y_2,z_2)=(x_1+x_2,y_1+y_2,z_1+z_2)$, $\alpha(x,y,z)=(\alpha x,\alpha y,\alpha z)$.
- Lastnosti (aksiomi vektorskega prostora): $(\vec a+\vec b)+\vec c=\vec a+(\vec b+\vec c)$, $\vec a+\vec b=\vec b+\vec a$, $\vec a+\vec0=\vec a$, $\vec a+(-\vec a)=\vec0$, $\alpha(\vec a+\vec b)=\alpha\vec a+\alpha\vec b$, $(\alpha+\beta)\vec a=\alpha\vec a+\beta\vec a$, $\alpha(\beta\vec a)=(\alpha\beta)\vec a$, $1\cdot\vec a=\vec a$.

### Linearna kombinacija in neodvisnost
- **Linearna kombinacija** vektorjev $\vec a_1,\dots,\vec a_n$: $\alpha_1\vec a_1+\dots+\alpha_n\vec a_n$.
- $\vec a_1,\dots,\vec a_n$ so **linearno neodvisni**, če iz $\alpha_1\vec a_1+\dots+\alpha_n\vec a_n=\vec0$ sledi $\alpha_1=\dots=\alpha_n=0$. Sicer so **linearno odvisni** (eden je linearna kombinacija ostalih).
- En vektor $\vec a$ je linearno neodvisen $\iff\vec a\ne\vec0$.
- **Baza** $\mathbb R^3$: trije linearno neodvisni vektorji. Standardna baza $\vec i=(1,0,0)$, $\vec j=(0,1,0)$, $\vec k=(0,0,1)$.

**Izreki s predavanj** (nauči se izjavo in dokaz; dokazi so v razdelku D kot naloge, rešitve v rešitvah)

#### Izrek 1.1 ⭐: Dva vektorja
$\vec a,\vec b$ sta linearno odvisna $\iff$ sta vzporedna (eden je večkratnik drugega, $\vec b=\lambda\vec a$ ali $\vec a=\vec0$).

#### Izrek 1.2 ⭐: Trije vektorji
$\vec a,\vec b,\vec c$ so linearno odvisni $\iff$ ležijo v isti ravnini (so komplanarni).

#### Izrek 1.3: Baza $\mathbb R^3$
Če $\vec a,\vec b,\vec c$ niso komplanarni, lahko vsak $\vec v\in\mathbb R^3$ **enolično** zapišemo kot $\vec v=\alpha\vec a+\beta\vec b+\gamma\vec c$. Vsaki štirje vektorji v $\mathbb R^3$ so linearno odvisni.

#### Posledica ⭐ (ključ za vse naloge z razmerji)
Če sta $\vec a,\vec b$ linearno neodvisna in $\alpha\vec a+\beta\vec b=\alpha'\vec a+\beta'\vec b$, potem $\alpha=\alpha'$ in $\beta=\beta'$.
*Dokaz:* $(\alpha-\alpha')\vec a+(\beta-\beta')\vec b=\vec0$, iz neodvisnosti sta oba koeficienta $0$. Enako za tri nekomplanarne vektorje.

### Formule za točke
- Točka $T$ leži na premici $AB$ $\iff\vec r_T=(1-t)\vec r_A+t\vec r_B$ za nek $t\in\mathbb R$ (na **daljici** $AB$: $t\in[0,1]$).
- $T$ deli daljico $AB$ v razmerju $AT:TB=m:n$:
$$\vec r_T=\frac{n\,\vec r_A+m\,\vec r_B}{m+n}$$
- Razpolovišče: $\vec r_M=\frac{\vec r_A+\vec r_B}2$
- Težišče trikotnika: $\vec r_T=\frac{\vec r_A+\vec r_B+\vec r_C}3$ (težiščnice se sekajo v razmerju $2:1$ od oglišča)
- Težišče tetraedra: $\vec r_T=\frac{\vec r_A+\vec r_B+\vec r_C+\vec r_D}4$
- Točka $X$ leži v ravnini $EFG$ $\iff\vec r_X=\alpha\vec r_E+\beta\vec r_F+\gamma\vec r_G$ z $\alpha+\beta+\gamma=1$.
- $ABCD$ je paralelogram $\iff\overrightarrow{AB}=\overrightarrow{DC}$.
- Vzporednost: $\overrightarrow{PQ}\parallel\overrightarrow{RS}\iff\overrightarrow{PQ}=\lambda\overrightarrow{RS}$.

### Recept ⭐: razmerje, v katerem se sekata daljici
1. Izberi **izhodišče** (oglišče) in **bazo**: v ravnini 2 neodvisna vektorja ($\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AC}$ ali $\overrightarrow{AD}$), v prostoru 3.
2. Vse točke izrazi z bazo (formule zgoraj).
3. Presečišče $S$ izrazi **na dva načina**: $\overrightarrow{AS}=\lambda\overrightarrow{AX}$ (na prvi daljici) in $\overrightarrow{AS}=\overrightarrow{AY}+\mu\overrightarrow{YZ}$ (na drugi).
4. Primerjaj koeficiente pri baznih vektorjih (posledica zgoraj) → sistem za $\lambda,\mu$.
5. Razmerje odčitaš: $\lambda$ je delež prve daljice od izhodišča, torej $AS:SX=\lambda:(1-\lambda)$.

Pri **ravnini v prostoru** (npr. »trikotnik $EFG$ odreže daljico $AT$«): $\overrightarrow{AX}=\lambda\overrightarrow{AT}$ in $\overrightarrow{AX}=\alpha\overrightarrow{AE}+\beta\overrightarrow{AF}+\gamma\overrightarrow{AG}$, $\alpha+\beta+\gamma=1$. Primerjaj koeficiente pri treh baznih vektorjih, nato uporabi vsoto $1$.

### Razmerje ploščin (brez vektorskega produkta)
Če so $P,Q,R$ v ravnini z bazo $\vec a,\vec b$ (izhodišče $A$) in $\overrightarrow{AP}=p_1\vec a+p_2\vec b$ itd., potem
$$\frac{p_{PQR}}{p_{A,\,A+\vec a,\,A+\vec b}}=\left|\det\begin{pmatrix}q_1-p_1&r_1-p_1\\q_2-p_2&r_2-p_2\end{pmatrix}\right|.$$
Če je $\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AC}$, je imenovalec kar ploščina $ABC$. (Zakaj to velja, vidiš v lekciji 2: $\overrightarrow{PQ}\times\overrightarrow{PR}=\det(\dots)\,\vec a\times\vec b$.) Podobno za prostornine s $3\times3$ determinanto.

### Kako preveriš sam (preizkus pred pogledom v rezultate)
- **Parametra v mejah:** presečišče daljic mora imeti $\lambda,\mu\in(0,1)$. Če dobiš $\lambda=\frac32$, je napaka (ali pa se sekata nosilki, ne daljici).
- **Obe enačbi:** dobljena $\lambda,\mu$ vstavi v **obe** enačbi za koeficienta, ne samo v tisto, iz katere si ju izrazil.
- **Konkreten primer:** postavi lik v koordinate (npr. $A(0,0)$, $B(1,0)$, $C(0,1)$ ali kvadrat), izračunaj presečišče s premicama in preveri razmerje. Razmerja so pri afinih preslikavah enaka, zato za trikotnik in paralelogram vedno smeš vzeti »najlepšega«.
- **Smiselnost:** razmerje ploščin mora biti med $0$ in $1$; težišče deli v $2:1$.

---

## A. Linearne kombinacije in razmerja (vaje, razdelek 1)

**1. (vaje 1.1)** V pravilnem šestkotniku $ABCDEF$ označimo $\vec x=\overrightarrow{AB}$ in $\vec y=\overrightarrow{BC}$. Izrazi vektorje $\overrightarrow{AC}$, $\overrightarrow{AD}$, $\overrightarrow{BE}$, $\overrightarrow{AE}$, $\overrightarrow{BF}$ in $\overrightarrow{DF}$ kot linearne kombinacije vektorjev $\vec x$ in $\vec y$.

**2. ⭐ (vaje 1.2)** V trikotniku $ABC$ je točka $F$ razpolovišče stranice $BC$, točka $E$ pa deli stranico $AC$ v razmerju $AE:EC=1:2$. Točka $S$ je presečišče daljic $AF$ in $BE$. Določi razmerje $AS:SF$.

**3. (vaje 1.3)** V paralelogramu $ABCD$ je točka $E$ razpolovišče stranice $AB$, točka $F$ pa razpolovišče stranice $BC$. Pokaži, da daljici $DE$ in $DF$ razdelita diagonalo $AC$ na tri enake kose.

**4. ⭐ (vaje 1.4)** V pravilnem šestkotniku $ABCDEF$ je točka $G$ razpolovišče stranice $EF$ in točka $S$ presečišče daljic $GB$ in $AC$. Določi razmerje $AS:SC$.

**5. ⭐ (vaje 1.5)** V paralelogramu $ABCD$ potegnemo vzporednico k $AB$, ki seka $BC$ v točki $Q$, $AD$ pa v $S$, in vzporednico k $BC$, ki seka $AB$ v $P$ in $DC$ v $R$. Pokaži, da se nosilke daljic $AC$, $PQ$ in $RS$ bodisi sekajo v eni točki bodisi so vzporedne. Kdaj so vzporedne?

**6. ⭐ (vaje 1.6)** V štirikotniku $ABCD$ naj bodo $P$, $Q$, $R$ in $S$ zaporedoma razpolovišča stranic $AB$, $BC$, $CD$ in $DA$. Naj bo $X$ presečišče $BR$ in $DQ$, $Y$ pa presečišče $BS$ in $DP$. Če je $\overrightarrow{BX}=\overrightarrow{YD}$, pokaži, da je $ABCD$ paralelogram.

**7. (vaje 1.7)** Pokaži, da se v tristrani piramidi spojnice razpolovišč mimobežnih robov sekajo v isti točki. V kakšnem razmerju razdelijo ena drugo?

**8. (vaje 1.8)** Trikotnik $ABC$ ima oglišči $A(1,0,-1)$ in $B(2,2,1)$ ter težišče $T(-1,2,1)$. Določi oglišče $C$.

**9. ⭐ (vaje 1.9)** V tristrani piramidi $ABCD$ točka $E$ deli rob $AD$ v razmerju $AE:ED=1:1$, točka $F$ rob $AC$ v razmerju $AF:FC=4:1$ in točka $G$ rob $AB$ v razmerju $AG:GB=2:1$. Točka $T$ je težišče ploskve $BCD$. V kakšnem razmerju odreže trikotnik $EFG$ daljico $AT$?

---

## B. Domača naloga 1 (naloge 1–3)

**10. ⭐ (DN 1)** V trapezu $ABCD$ sta stranici $AB$ in $CD$ vzporedni. V kakšnem razmerju se sekata diagonali, če velja $|AB|=3|CD|$?

**11. ⭐ (DN 2)** V tristrani piramidi $ABCD$ z osnovno ploskvijo $ABC$ je točka $E$ težišče ploskve $BCD$, točka $F$ pa razpolovišče stranice $AC$. Točka $X$ leži na daljici $FD$ tako, da se daljici $BX$ in $AE$ sekata. V kakšnem razmerju deli točka $X$ daljico $FD$?

**12. (DN 3)** Paralelepiped $ABCDA'B'C'D'$ ima za osnovno ploskev paralelogram $ABCD$, točke $A'$, $B'$, $C'$ in $D'$ pa zaporedoma ležijo nad točkami $A$, $B$, $C$ in $D$. Točka $E$ je presek diagonal ploskve $BCC'B'$. V kakšnem razmerju odreže paralelogram $BB'D'D$ daljico $AE$?

---

## C. Naloge s kolokvijev (tip B)

**13. ⭐ (1. kol. 2021/22, 1. naloga, del)** Naj bo $ABCD$ tristrana piramida s prostornino $27$ in $T$ težišče ploskve $ABC$. Na robovih $AD$, $BD$ in $CD$ ležijo zapored take točke $E$, $F$ in $G$, da je $|AE|:|ED|=2:1$ in $|BF|:|FD|=1:2$. Določi razmerje $|CG|:|GD|$, če veš, da trikotnik $EFG$ razpolavlja daljico $TD$. Nato izračunaj še prostornino piramide $EFGD$.
*Namig za prostornino:* piramidi $EFGD$ in $ABCD$ imata skupno oglišče $D$ in robove na istih poltrakih; $V_{EFGD}=\frac{|DE|}{|DA|}\cdot\frac{|DF|}{|DB|}\cdot\frac{|DG|}{|DC|}\cdot V_{ABCD}$ (dokaz z mešanim produktom v lekciji 2).

**14. ⭐ (1. kol. 2012/13, 1. naloga)** Dan je pravilni šestkotnik $ABCDEF$ s stranico dolžine $2$. Naj bo $G$ razpolovišče stranice $CD$ in $S$ presečišče daljic $FB$ in $AG$.
- a) V kakšnem razmerju točka $S$ razdeli daljico $AG$?
- b) Določi ploščino trikotnika $BSG$.

**15. ⭐ ⏱ (1. kol. 2013/14, 1. naloga; naloga na čas, 25 min)** V trikotniku $ABC$ točke $P$, $Q$ in $R$ delijo stranice $AB$, $BC$ in $CA$ v razmerju $1:2$. Daljici $AQ$ in $CP$ se sekata v točki $D$, daljici $AQ$ in $BR$ v točki $E$, daljici $BR$ in $CP$ pa v točki $F$. Kolikšen del ploščine trikotnika $ABC$ pokriva trikotnik $DEF$?

**16. (1. kol. 2019/20, 1. naloga)** Naj bo $E$ presečišče diagonal v trapezu $ABCD$, točke $S$, $T$, $U$ in $V$ pa naj bodo zaporedoma težišča trikotnikov $ABE$, $BCE$, $CDE$ in $DAE$.
- a) Dokaži, da je štirikotnik $STUV$ paralelogram.
- b) Kakšen mora biti trapez $ABCD$, da se diagonali paralelograma $STUV$ sekata v točki $E$?

**17. ⭐ (1. kol. 2015/16, 1. naloga)** Točki $P$ in $Q$ ležita na stranicah $AB$ in $AC$ trikotnika $ABC$, tako da velja $\frac{|PB|}{|AP|}+\frac{|QC|}{|AQ|}=1$. Pokaži, da težišče tega trikotnika leži na daljici $PQ$.

---

## D. Teoretične naloge (dokazi)

**18. ⭐ (izrek 1.1)** Dokaži: vektorja $\vec a,\vec b\in\mathbb R^3$ sta linearno odvisna natanko tedaj, ko je eden od njiju večkratnik drugega.

**19. ⭐ (izrek 1.2)** Dokaži: vektorji $\vec a,\vec b,\vec c\in\mathbb R^3$ so linearno odvisni natanko tedaj, ko je eden od njih linearna kombinacija ostalih dveh (geometrijsko: ležijo v isti ravnini).

**20. (vaje 3.1)** Pokaži, da sta vektorja $\vec a$ in $\vec b$ linearno neodvisna natanko tedaj, ko sta linearno neodvisna vektorja $\vec a-\vec b$ in $\vec a+\vec b$.

**21. ⭐ (težiščnice)** Dokaži, da se težiščnice trikotnika $ABC$ sekajo v eni točki $T$, da jih $T$ deli v razmerju $2:1$ (od oglišča), in da je $\vec r_T=\frac13(\vec r_A+\vec r_B+\vec r_C)$.

**22. ⭐ (poskusni 1. kol. 2020/21, 1. naloga)** Naj bo $ABCD$ štirikotnik, točki $S$ in $T$ pa naj bosta zaporedoma težišči trikotnikov $ABC$ in $ACD$.
- a) Dokaži, da je daljica $ST$ vzporedna diagonali $BD$.
- b) Dokaži, da so naslednje trditve ekvivalentne:
  - točki $S$ in $T$ ležita na diagonali $BD$;
  - vektorja $\overrightarrow{DB}$ in $\overrightarrow{DA}+\overrightarrow{DC}$ sta vzporedna;
  - daljica $ST$ razpolavlja diagonalo $AC$.

**23. (1. kol. 2017/18, 1. naloga)** Naj bo $D$ točka na stranici $BC$ trikotnika $ABC$. $F$ in $G$ naj bosta točki, kjer vzporednica težiščnici iz $A$ skozi točko $D$ seka premici $AB$ in $AC$. Pokaži, da je vsota dolžin daljic $DF$ in $DG$ konstantna, to je, neodvisna od lege točke $D$ na $BC$.

---

## Sledenje
Zaupanje vpiši **pred** preverjanjem. ✓/✗ po preverjanju. Če je ✗, v opombo napiši, kje je šlo narobe (in v dnevnik napak).

| Naloga | Zaupanje (1–3) | ✓/✗ | Opomba |
|---|---|---|---|
| 1 | | | |
| 2 ⭐ | | | |
| 3 | | | |
| 4 ⭐ | | | |
| 5 ⭐ | | | |
| 6 ⭐ | | | |
| 7 | | | |
| 8 | | | |
| 9 ⭐ | | | |
| 10 ⭐ | | | |
| 11 ⭐ | | | |
| 12 | | | |
| 13 ⭐ | | | |
| 14 ⭐ | | | |
| 15 ⭐ ⏱ | | | točke: /25 |
| 16 | | | |
| 17 ⭐ | | | |
| 18–23 (dokazi) | | | |

---

## Rezultati
Samo končni odgovori, da preveriš v 10 sekundah. Postopek je v [[algebra/_rešitve/Lekcija 1 - rešitve|rešitvah]].

1. $\overrightarrow{AC}=\vec x+\vec y$, $\overrightarrow{AD}=2\vec y$, $\overrightarrow{BE}=2\vec y-2\vec x$, $\overrightarrow{AE}=2\vec y-\vec x$, $\overrightarrow{BF}=\vec y-2\vec x$, $\overrightarrow{DF}=-\vec x-\vec y$
2. $AS:SF=1:1$
3. Dokaz: presečišči sta pri $\frac13$ in $\frac23$ diagonale $AC$.
4. $AS:SC=3:4$
5. Sekajo se v eni točki na $AC$; vzporedne so natanko tedaj, ko $AP:PB=DS:SA$ (presečišče vzporednic leži na $BD$).
6. Dokaz ($X$, $Y$ sta težišči trikotnikov $BCD$, $ABD$).
7. Sekajo se v težišču piramide in se razpolavljajo ($1:1$).
8. $C(-6,4,3)$
9. $12:7$
10. $3:1$
11. $FX:XD=1:2$
12. $2:1$
13. $|CG|:|GD|=1:2$, $V_{EFGD}=4$
14. a) $AS:SG=2:5$ b) $p_{BSG}=\frac{15\sqrt3}{14}$
15. $\frac17$
16. a) dokaz b) trapez mora biti paralelogram
17.–23. Dokazi (preveri po rešitvah, ali si uporabil vse predpostavke).
