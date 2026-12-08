---
predmet: Algebra 1
tags: [algebra, rešitve]
---
# Lekcija 1: rešitve

← [[algebra/Lekcije/Lekcija 1 - Vektorji, linearne kombinacije in razmerja|Lekcija 1]]

Uradni rezultati vaj so v `Vaje/01Vektorji_resitve.pdf`, postopki (rokopis) v `Vaje/Gradivo za ŠTUDENTE (ALG 1)/01 Vektorji.pdf`.

---

## A. Linearne kombinacije in razmerja

### 1. (vaje 1.1)
V pravilnem šestkotniku je $\overrightarrow{CD}=\vec y-\vec x$ (stranice se obračajo za $60^\circ$: $\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{BC}$), $\overrightarrow{DE}=-\vec x$, $\overrightarrow{EF}=-\vec y$, $\overrightarrow{FA}=\vec x-\vec y$.
- $\overrightarrow{AC}=\vec x+\vec y$
- $\overrightarrow{AD}=\vec x+\vec y+(\vec y-\vec x)=2\vec y$
- $\overrightarrow{BE}=\vec y+(\vec y-\vec x)-\vec x=2\vec y-2\vec x$
- $\overrightarrow{AE}=\overrightarrow{AD}+\overrightarrow{DE}=2\vec y-\vec x$
- $\overrightarrow{BF}=\overrightarrow{BA}+\overrightarrow{AF}=-\vec x+(\vec y-\vec x)=\vec y-2\vec x$
- $\overrightarrow{DF}=\overrightarrow{DE}+\overrightarrow{EF}=-\vec x-\vec y$

### 2. (vaje 1.2)
$\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AC}$. $\overrightarrow{AF}=\frac12(\vec a+\vec b)$, $\overrightarrow{AE}=\frac13\vec b$.
- Na $AF$: $\overrightarrow{AS}=\frac\lambda2\vec a+\frac\lambda2\vec b$
- Na $BE$: $\overrightarrow{AS}=\vec a+\mu(\tfrac13\vec b-\vec a)=(1-\mu)\vec a+\frac\mu3\vec b$

$\frac\lambda2=1-\mu$, $\frac\lambda2=\frac\mu3$ ⟹ $\frac\mu3=1-\mu$, $\mu=\frac34$, $\lambda=\frac12$.
**$AS:SF=1:1$.**

### 3. (vaje 1.3)
$\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AD}$, $\overrightarrow{AC}=\vec a+\vec b$.
- $DE$: $\overrightarrow{AE}=\frac12\vec a$, $\overrightarrow{DE}=\frac12\vec a-\vec b$. Presečišče: $s(\vec a+\vec b)=\vec b+t(\tfrac12\vec a-\vec b)$ ⟹ $s=\frac t2$, $s=1-t$ ⟹ $t=\frac23$, **$s=\frac13$**.
- $DF$: $\overrightarrow{AF}=\vec a+\frac12\vec b$, $\overrightarrow{DF}=\vec a-\frac12\vec b$. $s(\vec a+\vec b)=\vec b+t(\vec a-\tfrac12\vec b)$ ⟹ $s=t$, $s=1-\frac t2$ ⟹ **$s=\frac23$**.

Presečišči sta pri $\frac13$ in $\frac23$ diagonale, torej jo razdelita na tri enake kose. ∎

### 4. (vaje 1.4)
Z vektorji iz 1. naloge: $\overrightarrow{AE}=2\vec y-\vec x$, $\overrightarrow{AF}=\vec y-\vec x$, $\overrightarrow{AG}=\frac12(\overrightarrow{AE}+\overrightarrow{AF})=\frac32\vec y-\vec x$.
- Na $AC$: $\overrightarrow{AS}=\lambda(\vec x+\vec y)$
- Na $BG$: $\overrightarrow{AS}=\vec x+\mu(\overrightarrow{AG}-\vec x)=(1-2\mu)\vec x+\frac32\mu\,\vec y$

$\lambda=1-2\mu$, $\lambda=\frac32\mu$ ⟹ $\mu=\frac27$, $\lambda=\frac37$.
**$AS:SC=3:4$.**

### 5. (vaje 1.5)
Izhodišče $A$, $\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AD}$. Vzporednici določata števili $p,q\in(0,1)$:
$P=p\vec a$ (na $AB$), $R=p\vec a+\vec b$ (na $DC$), $Q=\vec a+q\vec b$ (na $BC$), $S=q\vec b$ (na $AD$).
- $AC\cap PQ$: $t(\vec a+\vec b)=p\vec a+u\big((1-p)\vec a+q\vec b\big)$ ⟹ $t=p+u(1-p)$, $t=uq$ ⟹ $u(p+q-1)=p$.
- $AC\cap RS$: $t(\vec a+\vec b)=p\vec a+\vec b+v(q\vec b-p\vec a-\vec b)$ ⟹ $t=p(1-v)$, $t=1+v(q-1)$ ⟹ $v(p+q-1)=p-1$.

Če $p+q\ne1$: $u=\frac p{p+q-1}$ in $t=uq=\frac{pq}{p+q-1}$; iz druge $1-v=\frac q{p+q-1}$ in $t=p(1-v)=\frac{pq}{p+q-1}$. **Isti $t$**, torej se vse tri premice sekajo v isti točki na $AC$.

Če $p+q=1$: smer $PQ$ je $(1-p)\vec a+q\vec b=q(\vec a+\vec b)\parallel\overrightarrow{AC}$, enako $RS$: $\overrightarrow{RS}=-p(\vec a+\vec b)$. **Vse tri so vzporedne.**
Geometrijsko: $p+q=1$ pomeni, da presečišče obeh vzporednic ($p\vec a+q\vec b$) leži na diagonali $BD$.

### 6. (vaje 1.6)
$BR$ in $DQ$ sta težiščnici trikotnika $BCD$, zato je $X$ njegovo težišče: $\vec r_X=\frac13(\vec r_B+\vec r_C+\vec r_D)$. Enako sta $BS$ in $DP$ težiščnici trikotnika $ABD$: $\vec r_Y=\frac13(\vec r_A+\vec r_B+\vec r_D)$.
- $\overrightarrow{BX}=\frac13(\vec r_C+\vec r_D-2\vec r_B)$
- $\overrightarrow{YD}=\frac13(2\vec r_D-\vec r_A-\vec r_B)$

Enakost da $\vec r_C-\vec r_B=\vec r_D-\vec r_A$, torej $\overrightarrow{BC}=\overrightarrow{AD}$, kar pomeni, da je $ABCD$ paralelogram. ∎

### 7. (vaje 1.7)
Razpolovišče spojnice razpolovišč robov $AB$ in $CD$ je $\frac12\big(\frac{\vec r_A+\vec r_B}2+\frac{\vec r_C+\vec r_D}2\big)=\frac14(\vec r_A+\vec r_B+\vec r_C+\vec r_D)$. Enak izraz dobiš za para $AC,BD$ in $AD,BC$. Vse tri spojnice gredo skozi to točko (težišče piramide) in se **razpolavljajo** ($1:1$).

### 8. (vaje 1.8)
$\vec r_C=3\vec r_T-\vec r_A-\vec r_B=(-3,6,3)-(1,0,-1)-(2,2,1)$. **$C(-6,4,3)$.**

### 9. (vaje 1.9)
Izhodišče $A$, $\vec b=\overrightarrow{AB}$, $\vec c=\overrightarrow{AC}$, $\vec d=\overrightarrow{AD}$.
$\overrightarrow{AE}=\frac12\vec d$, $\overrightarrow{AF}=\frac45\vec c$, $\overrightarrow{AG}=\frac23\vec b$, $\overrightarrow{AT}=\frac13(\vec b+\vec c+\vec d)$.
Presečišče $X$: $\overrightarrow{AX}=\lambda\overrightarrow{AT}$ in $\overrightarrow{AX}=\alpha\overrightarrow{AG}+\beta\overrightarrow{AF}+\gamma\overrightarrow{AE}$, $\alpha+\beta+\gamma=1$.
- pri $\vec b$: $\frac\lambda3=\frac23\alpha$ ⟹ $\alpha=\frac\lambda2$
- pri $\vec c$: $\frac\lambda3=\frac45\beta$ ⟹ $\beta=\frac{5\lambda}{12}$
- pri $\vec d$: $\frac\lambda3=\frac12\gamma$ ⟹ $\gamma=\frac{2\lambda}3$

Vsota: $\lambda\left(\frac6{12}+\frac5{12}+\frac8{12}\right)=\frac{19}{12}\lambda=1$, $\lambda=\frac{12}{19}$.
**$AX:XT=12:7$.**

---

## B. Domača naloga 1

### 10. (DN 1)
$\vec a=\overrightarrow{AB}$, $\vec d=\overrightarrow{AD}$, $\overrightarrow{DC}=\frac13\vec a$. $\overrightarrow{AC}=\vec d+\frac13\vec a$, $\overrightarrow{BD}=\vec d-\vec a$.
$\lambda(\vec d+\tfrac13\vec a)=\vec a+\mu(\vec d-\vec a)$ ⟹ $\lambda=\mu$, $\frac\lambda3=1-\mu$ ⟹ $\lambda=\mu=\frac34$.
**Diagonali se sekata v razmerju $3:1$** ($AS:SC=BS:SD=3:1$), kar se ujema s podobnostjo trikotnikov $ABS$ in $CDS$.

### 11. (DN 2)
Izhodišče $A$, $\vec b,\vec c,\vec d$ kot v nalogi 9. $\overrightarrow{AE}=\frac13(\vec b+\vec c+\vec d)$, $\overrightarrow{AF}=\frac12\vec c$, $\overrightarrow{AX}=(1-t)\tfrac12\vec c+t\vec d$ ($FX:XD=t:(1-t)$).
Točka na $BX$: $\vec b+u(\overrightarrow{AX}-\vec b)=(1-u)\vec b+\frac{u(1-t)}2\vec c+ut\,\vec d$. Na $AE$ mora biti $s\cdot\frac13(\vec b+\vec c+\vec d)$, torej so vsi trije koeficienti enaki:
$1-u=\frac{u(1-t)}2=ut$.
Iz druge enakosti ($u\ne0$): $\frac{1-t}2=t$, $t=\frac13$.
**$FX:XD=1:2$.**

### 12. (DN 3)
$\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AD}$, $\vec c=\overrightarrow{AA'}$. $E$ je središče ploskve $BCC'B'$: $\overrightarrow{AE}=\vec a+\frac12(\vec b+\vec c)$.
Ravnina $BB'D'D$: $\overrightarrow{AB}+s\overrightarrow{BD}+t\vec c=(1-s)\vec a+s\vec b+t\vec c$.
$\lambda\overrightarrow{AE}$ v ravnini: $\lambda=1-s$, $\frac\lambda2=s$, $\frac\lambda2=t$ ⟹ $\lambda=1-\frac\lambda2$, $\lambda=\frac23$.
**$AX:XE=2:1$.**

---

## C. Naloge s kolokvijev

### 13. (1. kol. 2021/22)
Izhodišče $D$: $\vec a=\overrightarrow{DA}$, $\vec b=\overrightarrow{DB}$, $\vec c=\overrightarrow{DC}$.
- $AE:ED=2:1$ ⟹ $\overrightarrow{DE}=\frac13\vec a$
- $BF:FD=1:2$ ⟹ $\overrightarrow{DF}=\frac23\vec b$
- $\overrightarrow{DG}=g\,\vec c$ (iščemo $g$)
- Razpolovišče $TD$: $\overrightarrow{DM}=\frac12\overrightarrow{DT}=\frac16(\vec a+\vec b+\vec c)$

$M$ v ravnini $EFG$: $\frac16(\vec a+\vec b+\vec c)=\alpha\cdot\frac13\vec a+\beta\cdot\frac23\vec b+\gamma g\,\vec c$, $\alpha+\beta+\gamma=1$.
$\alpha=\frac12$, $\beta=\frac14$, torej $\gamma=\frac14$ in $\frac14g=\frac16$, $g=\frac23$.
**$|CG|:|GD|=1:2$.**

Prostornina: $V_{EFGD}=\frac13\cdot\frac23\cdot\frac23\cdot27=$ **$4$**.

### 14. (1. kol. 2012/13)
**a)** Z vektorji iz 1. naloge ($\vec x=\overrightarrow{AB}$, $\vec y=\overrightarrow{BC}$): $\overrightarrow{AF}=\vec y-\vec x$, $\overrightarrow{AC}=\vec x+\vec y$, $\overrightarrow{AD}=2\vec y$, $\overrightarrow{AG}=\frac12(\vec x+3\vec y)$, $\overrightarrow{FB}=2\vec x-\vec y$.
- Na $AG$: $\overrightarrow{AS}=\frac\lambda2\vec x+\frac{3\lambda}2\vec y$
- Na $FB$: $\overrightarrow{AS}=(\vec y-\vec x)+\mu(2\vec x-\vec y)=(2\mu-1)\vec x+(1-\mu)\vec y$

$\frac\lambda2=2\mu-1$, $\frac{3\lambda}2=1-\mu$ ⟹ $\mu=\frac\lambda4+\frac12$, $\frac{3\lambda}2=\frac12-\frac\lambda4$ ⟹ $\lambda=\frac27$.
**$AS:SG=2:5$.**

**b)** $p_{BSG}=\frac{SG}{AG}\cdot p_{ABG}=\frac57p_{ABG}$ (ista višina iz $B$).
Ploščina $ABG$ z determinanto v bazi $\vec x,\vec y$: $\overrightarrow{AB}=(1,0)$, $\overrightarrow{AG}=(\frac12,\frac32)$, $\det=\frac32$.
Referenčni trikotnik $A,\ A+\vec x,\ A+\vec y$ ima ploščino $\frac12|\vec x\times\vec y|=\frac12\cdot2\cdot2\cdot\sin60^\circ=\sqrt3$.
Torej $p_{ABG}=\frac32\sqrt3$ in
**$p_{BSG}=\frac57\cdot\frac{3\sqrt3}2=\frac{15\sqrt3}{14}$.**

### 15. (1. kol. 2013/14)
Izhodišče $A$, $\vec b=\overrightarrow{AB}$, $\vec c=\overrightarrow{AC}$. $\overrightarrow{AP}=\frac13\vec b$, $\overrightarrow{AQ}=\frac23\vec b+\frac13\vec c$, $\overrightarrow{AR}=\frac23\vec c$.
- $D=AQ\cap CP$: $\lambda(\frac23\vec b+\frac13\vec c)=\vec c+\mu(\frac13\vec b-\vec c)$ ⟹ $\frac{2\lambda}3=\frac\mu3$, $\frac\lambda3=1-\mu$ ⟹ $\lambda=\frac37$. $D=(\frac27,\frac17)$ (koeficienta pri $\vec b,\vec c$).
- $E=AQ\cap BR$: $\lambda(\frac23\vec b+\frac13\vec c)=\vec b+\mu(\frac23\vec c-\vec b)$ ⟹ $\frac{2\lambda}3=1-\mu$, $\frac\lambda3=\frac{2\mu}3$ ⟹ $\lambda=\frac67$. $E=(\frac47,\frac27)$.
- $F=BR\cap CP$: po simetriji (ali enako) $F=(\frac17,\frac47)$.

$\overrightarrow{DE}=(\frac27,\frac17)$, $\overrightarrow{DF}=(-\frac17,\frac37)$, $\det=\frac{6}{49}+\frac1{49}=\frac17$.
**Trikotnik $DEF$ pokriva $\frac17$ ploščine $ABC$.**

### 16. (1. kol. 2019/20)
**a)** $\vec r_S=\frac13(\vec r_A+\vec r_B+\vec r_E)$, $\vec r_V=\frac13(\vec r_D+\vec r_A+\vec r_E)$, $\vec r_T=\frac13(\vec r_B+\vec r_C+\vec r_E)$, $\vec r_U=\frac13(\vec r_C+\vec r_D+\vec r_E)$.
$\overrightarrow{SV}=\frac13(\vec r_D-\vec r_B)=\overrightarrow{TU}$, zato je $STUV$ paralelogram (velja za vsak štirikotnik). Tudi $\overrightarrow{ST}=\overrightarrow{VU}=\frac13\overrightarrow{AC}$.

**b)** Diagonali paralelograma se sekata v razpolovišču $SU$: $\frac16(\vec r_A+\vec r_B+\vec r_C+\vec r_D+2\vec r_E)$. To je $E$ natanko tedaj, ko $\vec r_A+\vec r_B+\vec r_C+\vec r_D=4\vec r_E$.
Postavi izhodišče v $E$: $\vec r_A=-\alpha\vec r_C$, $\vec r_B=-\beta\vec r_D$ ($\alpha,\beta>0$, ker $E$ leži na diagonalah). Pogoj: $(1-\alpha)\vec r_C+(1-\beta)\vec r_D=\vec0$. Ker $\vec r_C,\vec r_D$ nista vzporedna, je $\alpha=\beta=1$: $E$ razpolavlja obe diagonali.
**Trapez mora biti paralelogram.**

### 17. (1. kol. 2015/16)
$\vec b=\overrightarrow{AB}$, $\vec c=\overrightarrow{AC}$, $\overrightarrow{AP}=p\vec b$, $\overrightarrow{AQ}=q\vec c$, $p,q\in(0,1]$.
Pogoj: $\frac{1-p}p+\frac{1-q}q=1\iff\frac1p+\frac1q=3$.
Težišče: $\overrightarrow{AT}=\frac13(\vec b+\vec c)$. Točka na $PQ$: $(1-t)p\vec b+tq\vec c$. Enačba: $(1-t)p=\frac13$, $tq=\frac13$, torej $t=\frac1{3q}$ in $1-t=\frac1{3p}$. To je mogoče natanko tedaj, ko $\frac1{3p}+\frac1{3q}=1$, kar je ravno pogoj. Ker sta oba člena pozitivna, je $t\in(0,1)$, torej $T$ leži na **daljici** $PQ$. ∎

---

## D. Teoretične naloge

### 18. (izrek 1.1)
(⟹) Naj bo $\alpha\vec a+\beta\vec b=\vec0$ in npr. $\alpha\ne0$. Potem $\vec a=-\frac\beta\alpha\vec b$.
(⟸) Če je $\vec a=\lambda\vec b$, je $1\cdot\vec a-\lambda\vec b=\vec0$ netrivialna kombinacija (koeficient $1\ne0$). ∎

### 19. (izrek 1.2)
(⟹) $\alpha\vec a+\beta\vec b+\gamma\vec c=\vec0$, npr. $\gamma\ne0$: $\vec c=-\frac\alpha\gamma\vec a-\frac\beta\gamma\vec b$, torej $\vec c$ leži v ravnini, ki jo razpenjata $\vec a$ in $\vec b$.
(⟸) Če je $\vec c=\lambda\vec a+\mu\vec b$, je $\lambda\vec a+\mu\vec b-1\cdot\vec c=\vec0$ netrivialna kombinacija. ∎
(Geometrijsko: če sta $\vec a,\vec b$ neodvisna, je ravnina, ki jo napenjata, natanko množica $\{\alpha\vec a+\beta\vec b\}$; dokaz na predavanjih z razstavljanjem $\vec v$ vzdolž $\vec a$ in $\vec b$ (paralelogram).)

### 20. (vaje 3.1)
(⟹) Naj bo $\alpha(\vec a-\vec b)+\beta(\vec a+\vec b)=\vec0$, torej $(\alpha+\beta)\vec a+(\beta-\alpha)\vec b=\vec0$. Iz neodvisnosti $\vec a,\vec b$: $\alpha+\beta=0$ in $\beta-\alpha=0$, zato $\alpha=\beta=0$.
(⟸) $\vec a=\frac12\big((\vec a-\vec b)+(\vec a+\vec b)\big)$, $\vec b=\frac12\big((\vec a+\vec b)-(\vec a-\vec b)\big)$. Če $\alpha\vec a+\beta\vec b=\vec0$, je $\frac{\alpha-\beta}2(\vec a-\vec b)+\frac{\alpha+\beta}2(\vec a+\vec b)=\vec0$, iz neodvisnosti $\alpha-\beta=\alpha+\beta=0$, torej $\alpha=\beta=0$. ∎

### 21. (težiščnice)
Naj bo $A'$ razpolovišče $BC$ in $T$ točka na $AA'$ z $AT:TA'=2:1$:
$\vec r_T=\frac{1\cdot\vec r_A+2\vec r_{A'}}3=\frac13\big(\vec r_A+\vec r_B+\vec r_C\big)$.
Izraz je simetričen v $A,B,C$, zato isto točko dobimo na težiščnicah iz $B$ in $C$ (z razmerjem $2:1$). Torej se vse tri težiščnice sekajo v $T$ in ta jih deli v razmerju $2:1$. ∎

### 22. (poskusni 1. kol. 2020/21)
**a)** $\overrightarrow{ST}=\vec r_T-\vec r_S=\frac13\big((\vec r_A+\vec r_C+\vec r_D)-(\vec r_A+\vec r_B+\vec r_C)\big)=\frac13\overrightarrow{BD}$. ∎

**b)** Naj bo $M$ razpolovišče $AC$. Potem $\vec r_S=\frac13(\vec r_B+2\vec r_M)$ (leži na $BM$, $BS:SM=2:1$) in $\vec r_T=\frac13(\vec r_D+2\vec r_M)$. Pokažemo, da je vsaka trditev ekvivalentna trditvi »$M$ leži na premici $BD$«.
- (i) $S\in BD$: ker $S\ne B$ leži na premici $BM$, je $S$ na premici $BD$ natanko tedaj, ko je $M$ na njej (sicer bi se premici $BM$ in $BD$ sekali v dveh točkah). Enako za $T$.
- (ii) $\overrightarrow{DA}+\overrightarrow{DC}=2\overrightarrow{DM}$, zato $\overrightarrow{DB}\parallel\overrightarrow{DA}+\overrightarrow{DC}\iff\overrightarrow{DB}\parallel\overrightarrow{DM}\iff M\in BD$.
- (iii) $ST$ gre skozi $M$: točke na premici $ST$ so $\vec r_S+u\overrightarrow{ST}=\frac13\big(2\vec r_M+\vec r_B+u(\vec r_D-\vec r_B)\big)$. To je $\vec r_M$ $\iff\vec r_M=\vec r_B+u(\vec r_D-\vec r_B)\iff M\in BD$. ∎

### 23. (1. kol. 2017/18)
$\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AC}$, težiščnica $\overrightarrow{AA'}=\frac12(\vec a+\vec b)$, $\overrightarrow{AD}=(1-t)\vec a+t\vec b$, $t\in[0,1]$.
Točke na vzporednici: $\overrightarrow{AD}+u(\vec a+\vec b)=(1-t+u)\vec a+(t+u)\vec b$.
- $F$ na premici $AB$: koeficient pri $\vec b$ je $0$, $u=-t$, $\overrightarrow{DF}=-t(\vec a+\vec b)$.
- $G$ na premici $AC$: koeficient pri $\vec a$ je $0$, $u=t-1$, $\overrightarrow{DG}=(t-1)(\vec a+\vec b)$.

$|DF|+|DG|=\big(t+(1-t)\big)|\vec a+\vec b|=|\vec a+\vec b|=2|AA'|$, neodvisno od $t$. ∎
