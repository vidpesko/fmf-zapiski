---
predmet: Algebra 1
tags: [algebra, rešitve]
---
# Lekcija 2: rešitve

← [[algebra/Lekcije/Lekcija 2 - Skalarni, vektorski in mešani produkt|Lekcija 2]]

Uradni rezultati vaj: `Vaje/01Vektorji_resitve.pdf`; postopki (rokopis): `Vaje/Gradivo za ŠTUDENTE (ALG 1)/01 Vektorji.pdf`.

---

## A. Skalarni produkt

### 1. (vaje 2.1)
**a)** $(2,1,2)\cdot(2,2,-1)=4+2-2=4$, obe dolžini sta $3$.
$\cos\varphi=\frac49$, **$\varphi=\arccos\frac49$**.

**b)** Projekcija na $\vec a$: $\frac{(3,0,3)\cdot(4,4,2)}{(4,4,2)\cdot(4,4,2)}(4,4,2)=\frac{18}{36}(4,4,2)=(2,2,1)$.
Ostanek: $(3,0,3)-(2,2,1)=(1,-2,2)$. Preizkus: $(1,-2,2)\cdot(4,4,2)=4-8+4=0$ ✓.
**$(3,0,3)=(2,2,1)+(1,-2,2)$.**

### 2. (vaje 2.2)
$(\vec a+2\vec b)\cdot(5\vec a-4\vec b)=5|\vec a|^2-4\,\vec a\cdot\vec b+10\,\vec a\cdot\vec b-8|\vec b|^2=5+6\,\vec a\cdot\vec b-8=0$.
$\vec a\cdot\vec b=\frac12=\cos\varphi$, **$\varphi=\frac\pi3$**.

### 3. (vaje 2.3)
Označi $\vec u=\vec a+2\vec b$, $\vec v=\vec a-\vec b$: $|\vec u|=|\vec v|=1$, $\vec u\cdot\vec v=0$.
Izrazi nazaj: $\vec u+2\vec v=3\vec a$, $\vec u-\vec v=3\vec b$, torej $\vec a=\frac13(\vec u+2\vec v)$, $\vec b=\frac13(\vec u-\vec v)$.
- $|\vec a|^2=\frac19(1+4)=\frac59$
- $|\vec b|^2=\frac19(1+1)=\frac29$
- $\vec a\cdot\vec b=\frac19(\vec u+2\vec v)\cdot(\vec u-\vec v)=\frac19(1-2)=-\frac19$

$\cos\varphi=\frac{-1/9}{\frac{\sqrt5}3\cdot\frac{\sqrt2}3}=-\frac1{\sqrt{10}}$, **$\varphi=\pi-\arccos\frac1{\sqrt{10}}\approx108{,}4^\circ$**.

### 4. (vaje 2.4)
$0=|\vec a+\vec b+\vec c|^2=|\vec a|^2+|\vec b|^2+|\vec c|^2+2(\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a)=110+2S$.
**$S=-55$.**

### 5. (vaje 2.5)
$\overrightarrow{AB}=(3,-1,-1)$, $\overrightarrow{AC}=(1,1,-3)$, $\overrightarrow{BC}=(-2,2,-2)$.
Dolžine: $|AB|=|AC|=\sqrt{11}$, $|BC|=2\sqrt3$ (enakokrak).
$\cos\alpha=\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{11}=\frac{3-1+3}{11}=\frac5{11}$.
$\cos\beta=\frac{\overrightarrow{BA}\cdot\overrightarrow{BC}}{\sqrt{11}\cdot2\sqrt3}=\frac{(-3,1,1)\cdot(-2,2,-2)}{2\sqrt{33}}=\frac{6}{2\sqrt{33}}=\frac{\sqrt{33}}{11}$, $\gamma=\beta$.

### 6. (vaje 2.6)
Smer $AB$: $\overrightarrow{AB}=(-3,-6,-3)\parallel\vec s=(1,2,1)$.
Nožišče $F$ višine iz $C$: $\vec r_F=\vec r_A+\frac{\overrightarrow{AC}\cdot\vec s}{\vec s\cdot\vec s}\vec s$, $\overrightarrow{AC}=(-4,-2,2)$, $\overrightarrow{AC}\cdot\vec s=-6$, torej $F=A-\vec s=(2,-1,1)$.
Višina: $C+u(F-C)=(-1,-1,4)+u(3,0,-3)$.
Težiščnica: razpolovišče $BC$ je $M(-\frac12,-3,\frac32)$; $A+v(M-A)=(3,1,2)+v(-\frac72,-4,-\frac12)$.
Druga komponenta: $-1=1-4v$, $v=\frac12$; točka $(3-\frac74,\,-1,\,2-\frac14)$. Preizkus s prvo/tretjo: $u=\frac34$ ✓.
**$\left(\frac54,-1,\frac74\right)$.**

### 7. (vaje 2.12)
Os skozi vrh $O$ s smerjo $\vec e$ oklepa z vsemi tremi krajevnimi vektorji **isti kot**, zato so skalarni produkti $\vec e$ z **enotskimi** vektorji enaki.
$|\vec r_A|=3$, $|\vec r_B|=3$, $|\vec r_C|=6$; enotski: $\frac13(1,-2,2)$, $\frac13(2,-1,2)$, $\frac13(1,-2,-2)$.
- $\vec e\cdot\big((1,-2,2)-(2,-1,2)\big)=\vec e\cdot(-1,-1,0)=0$
- $\vec e\cdot\big((1,-2,2)-(1,-2,-2)\big)=\vec e\cdot(0,0,4)=0$

$\vec e\perp(-1,-1,0)$ in $\vec e\perp(0,0,1)$: $\vec e\parallel(-1,-1,0)\times(0,0,1)=(-1,1,0)$.
**Os: $t(1,-1,0)$, $t\in\mathbb R$.** (Pazi: enotski vektorji, ne $\vec r_A$, $\vec r_B$, $\vec r_C$ sami, ker so različno dolgi.)

### 8. (vaje 2.13)
$D$ je zrcalna slika $B$ čez premico $AC$. $\overrightarrow{AC}=(4,-8,8)\parallel(1,-2,2)$, $\overrightarrow{AB}=(1,-7,6)$.
Nožišče: $F=A+\frac{(1,-7,6)\cdot(1,-2,2)}9(1,-2,2)=A+3(1,-2,2)=(-2,0,2)$.
$\vec r_D=2\vec r_F-\vec r_B=(-4,0,4)-(-4,-1,2)$. **$D(0,1,2)$.**

### 9. (DN 4)
- $(2\vec a-\vec b)\cdot(\vec a+\vec b)=2|\vec a|^2+\vec a\cdot\vec b-|\vec b|^2=0$
- $(\vec a-2\vec b)\cdot(2\vec a+\vec b)=2|\vec a|^2-3\,\vec a\cdot\vec b-2|\vec b|^2=0$

Odštej: $4\,\vec a\cdot\vec b+|\vec b|^2=0$, torej $\vec a\cdot\vec b=-\frac{|\vec b|^2}4$.
V prvo: $2|\vec a|^2=\frac54|\vec b|^2$, $|\vec a|^2=\frac58|\vec b|^2$.
$\cos\varphi=\frac{-\frac14|\vec b|^2}{\sqrt{\frac58}|\vec b|^2}=-\frac1{\sqrt{10}}$. **$\varphi\approx108{,}4^\circ$.**

### 10. (DN 5)
- $(\vec m+3\vec n)\cdot(7\vec m-5\vec n)=7|\vec m|^2+16\,\vec m\cdot\vec n-15|\vec n|^2=0$
- $(\vec m-4\vec n)\cdot(7\vec m-2\vec n)=7|\vec m|^2-30\,\vec m\cdot\vec n+8|\vec n|^2=0$

Odštej: $46\,\vec m\cdot\vec n-23|\vec n|^2=0$, $\vec m\cdot\vec n=\frac12|\vec n|^2$. V prvo: $|\vec m|^2=|\vec n|^2$.
$\cos\varphi=\frac12$, **$\varphi=\frac\pi3$**.

---

## B. Vektorski in mešani produkt

### 11. (vaje 3.2)
$\overrightarrow{AB}=(-2,2,3)$, $\overrightarrow{AC}=(-4,-2,0)$, $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}=(6,-12,12)\parallel(1,-2,2)$.
Preizkus: $(1,-2,2)\cdot(-2,2,3)=0$ ✓, $(1,-2,2)\cdot(-4,-2,0)=0$ ✓.
$\overrightarrow{AD}=(0,-3,6)$, $\frac{\overrightarrow{AD}\cdot\vec n}{\vec n\cdot\vec n}=\frac{18}9=2$.
Nožišče: $\vec r_D-2(1,-2,2)=(3,-2,7)-(2,-4,4)$. **$(1,2,3)$.**

### 12. (vaje 3.3)
Kvadrat leži v ravnini skozi $S$, pravokotni na $\vec r_S=(2,1,-2)$ ($|\vec r_S|=3$).
Oglišče $V_1(u,u,u)$: $(V_1-S)\cdot\vec r_S=2(u-2)+(u-1)-2(u+2)=u-9=0$, $u=9$, **$V_1(9,9,9)$**.
$\vec w=\overrightarrow{SV_1}=(7,8,11)$, $|\vec w|^2=234$. Nasprotno oglišče $V_3=S-\vec w=(-5,-7,-13)$.
Ostali dve: $S\pm\vec w'$, kjer je $\vec w'\perp\vec r_S$, $\vec w'\perp\vec w$, $|\vec w'|=|\vec w|$.
$\vec r_S\times\vec w=(27,-36,9)=9(3,-4,1)$, $|(3,-4,1)|^2=26$, $234=9\cdot26$, torej $\vec w'=3(3,-4,1)=(9,-12,3)$.
**Oglišča: $(9,9,9)$, $(11,-11,1)$, $(-5,-7,-13)$, $(-7,13,-5)$.**

### 13. (vaje 4.1)
**a)** $(8,2,-14)=\alpha(3,1,-5)+\beta(-2,0,4)$: druga komponenta $\alpha=2$, prva $6-2\beta=8$, $\beta=-1$, tretja $-10-4=-14$ ✓. **Da.**

**b)** $\det\begin{pmatrix}1&0&-2\\-4&3&8\\2&5&-4\end{pmatrix}=0$: trije vektorji ležijo v ravnini z normalo $(1,0,-2)\times(-4,3,8)=(6,0,3)$. $(3,-7,-3)\cdot(6,0,3)=9\ne0$, zato vektor ni v tej ravnini. **Ne.**

**c)** $[(x,-3,-5),(1,0,-2),(-2,1,7)]=x\cdot2+3\cdot3-5\cdot1=2x+4=0$. **$x=-2$**: $(-2,-3,-5)=-8(1,0,-2)-3(-2,1,7)$.
(Normala ravnine: $(1,0,-2)\times(-2,1,7)=(2,-3,1)$; pogoj $(x,-3,-5)\cdot(2,-3,1)=2x+9-5=0$.)

### 14. (vaje 4.2)
$\overrightarrow{AB}=(-1,2,-2)$, $\overrightarrow{AC}=(1,2,-2)$, $\overrightarrow{BC}=(2,0,0)$; $|AB|=|AC|=3$, $|BC|=2$.
**a)** $o=8$. $\overrightarrow{AB}\times\overrightarrow{AC}=(0,-4,-4)$, $p=\frac12\cdot4\sqrt2=$ **$2\sqrt2$**.
**b)** Enakokrak z vrhom $A$: središče leži na višini $AM$, $M=(1,4,-1)$ razpolovišče $BC$, $\overrightarrow{AM}=(0,2,-2)$, $|AM|=2\sqrt2$.
$R=\frac{abc}{4p}=\frac{3\cdot3\cdot2}{8\sqrt2}=\frac9{4\sqrt2}$; $O=A+\frac{R}{|AM|}\overrightarrow{AM}=A+\frac9{16}(0,2,-2)$. **$O\left(1,\frac{25}8,-\frac18\right)$.**
Preizkus: $|OA|^2=\left(\frac98\right)^2\cdot2=\frac{81}{32}$, $|OB|^2=1+\frac{49}{64}+\frac{49}{64}=\frac{162}{64}=\frac{81}{32}$ ✓.
**c)** $a=|BC|=2$, $b=|CA|=3$, $c=|AB|=3$: $\vec r_I=\frac{2(1,2,1)+3(0,4,-1)+3(2,4,-1)}8=\frac{(8,28,-4)}8$. **$I\left(1,\frac72,-\frac12\right)$.**

### 15. (vaje 4.3)
$H=A+s\overrightarrow{AB}+t\overrightarrow{AC}$, $\overrightarrow{AB}=(1,3,-1)$, $\overrightarrow{AC}=(0,1,-1)$, $\overrightarrow{BC}=(-1,-2,0)$.
- $\overrightarrow{AH}\cdot\overrightarrow{BC}=s(-7)+t(-2)=0$
- $\overrightarrow{BH}\cdot\overrightarrow{AC}=\big((s-1)\overrightarrow{AB}+t\overrightarrow{AC}\big)\cdot\overrightarrow{AC}=4(s-1)+2t=0$

$t=-\frac72s$, $4s-4-7s=0$, $s=-\frac43$, $t=\frac{14}3$.
$H=(2,1,3)-\frac43(1,3,-1)+\frac{14}3(0,1,-1)$. **$H\left(\frac23,\frac53,-\frac13\right)$.**

### 16. (vaje 4.5)
Trditev: $[\vec a\times\vec b,\vec b\times\vec c,\vec c\times\vec a]=[\vec a,\vec b,\vec c]^2$.
Po nalogi 26 c) (oblika $(\vec u\times\vec v)\times(\vec w\times\vec z)=[\vec u,\vec v,\vec z]\vec w-[\vec u,\vec v,\vec w]\vec z$):
$(\vec b\times\vec c)\times(\vec c\times\vec a)=[\vec b,\vec c,\vec a]\,\vec c-[\vec b,\vec c,\vec c]\,\vec a=[\vec a,\vec b,\vec c]\,\vec c$.
Torej $[\vec a\times\vec b,\vec b\times\vec c,\vec c\times\vec a]=(\vec a\times\vec b)\cdot[\vec a,\vec b,\vec c]\vec c=[\vec a,\vec b,\vec c]^2$.
$\frac16|[\vec a,\vec b,\vec c]|=3$, torej $|[\vec a,\vec b,\vec c]|=18$ in $V'=\frac{18^2}6=$ **$54$**.

### 17. (DN 8)
Ker so paroma pravokotni, smemo vzeti $\vec a=(1,0,0)$, $\vec b=(0,1,0)$, $\vec c=(0,0,2)$ (absolutna vrednost ni odvisna od orientacije).
$\det\begin{pmatrix}1&2&0\\-1&0&2\\0&2&-2\end{pmatrix}=1\cdot(0-4)-2\cdot(2-0)+0=-8$. **$V=8$.**
(Brez koordinat: razpiši po linearnosti, ostane $[\vec a+2\vec b,\vec c-\vec a,2\vec b-\vec c]=-4[\vec a,\vec b,\vec c]$ in $|[\vec a,\vec b,\vec c]|=1\cdot1\cdot2$.)

### 18. (vaje 3.6)
Razdalja točke $\vec r$ do osi $\{t\vec e\}$ je $\frac{|\vec r\times\vec e|}{|\vec e|}=|\vec r\times\vec e|$ (višina paralelograma). Plašč valja: **$|\vec r\times\vec e|=a$** (ekvivalentno $|\vec r|^2-(\vec r\cdot\vec e)^2=a^2$).

---

## C. Naloga s kolokvija

### 19. (1. kol. 2022/23, 1. naloga)
Točkovanje kot na kolokviju: a) 10, b) 15.
**a)** $\overrightarrow{AT}=\overrightarrow{AB}+\overrightarrow{BT}=3\vec a+\vec x$. Pogoj $|AT|=2|BT|$ da $|\vec x+3\vec a|=2|\vec x|$, torej **$|\vec x+3\vec a|^2:|\vec x|^2=4:1$**.

**b)** Razpišemo: $|\vec x|^2+6\,\vec a\cdot\vec x+9|\vec a|^2=4|\vec x|^2$, torej $3|\vec x|^2-6\,\vec a\cdot\vec x-9|\vec a|^2=0$ in
$|\vec x|^2-2\,\vec a\cdot\vec x-3|\vec a|^2=0$.
$\overrightarrow{ST}=\overrightarrow{BT}-\overrightarrow{BS}=\vec x-\vec a$, $|\vec x-\vec a|^2=|\vec x|^2-2\,\vec a\cdot\vec x+|\vec a|^2=3|\vec a|^2+|\vec a|^2=4|\vec a|^2$.
Torej $|ST|=2|\vec a|$ za vsak $T\in k$. Obratno: vsak korak je ekvivalenca, zato vsaka točka s $|ST|=2|\vec a|$ leži v $k$. **$k$ je krožnica s središčem $S$ in polmerom $2|\vec a|=\frac23|AB|$.** ∎
(Na kolokviju je obrat »vsaka točka krožnice je v $k$« pogosto vreden točko; napiši, da so koraki ekvivalence.)

---

## D. Teoretične naloge

### 20. (vaje 2.7)
Izhodišče v $D$: $\vec a=\vec r_A$, $\vec b=\vec r_B$, $\vec c=\vec r_C$, $\vec r_D=\vec0$.
$\overrightarrow{BC}\cdot\overrightarrow{AD}+\overrightarrow{CA}\cdot\overrightarrow{BD}+\overrightarrow{AB}\cdot\overrightarrow{CD}=-(\vec c-\vec b)\cdot\vec a-(\vec a-\vec c)\cdot\vec b-(\vec b-\vec a)\cdot\vec c$
$=-\vec a\cdot\vec c+\vec a\cdot\vec b-\vec a\cdot\vec b+\vec b\cdot\vec c-\vec b\cdot\vec c+\vec a\cdot\vec c=0$. ∎

### 21. (vaje 2.8)
Višini iz $A$ in $B$ nista vzporedni (sta pravokotni na nevzporedni stranici $BC$, $CA$), zato se sekata v točki $H$: $\overrightarrow{AH}\cdot\overrightarrow{BC}=0$, $\overrightarrow{BH}\cdot\overrightarrow{CA}=0$.
Nalogo 20 uporabi za $D=H$: $\overrightarrow{BC}\cdot\overrightarrow{AH}+\overrightarrow{CA}\cdot\overrightarrow{BH}+\overrightarrow{AB}\cdot\overrightarrow{CH}=0$, prva dva člena sta $0$, torej $\overrightarrow{AB}\cdot\overrightarrow{CH}=0$: $H$ leži tudi na višini iz $C$. ∎

### 22. (vaje 2.9)
$|SA|=|SB|=|SC|=R$. $\overrightarrow{AH}=\overrightarrow{SH}-\overrightarrow{SA}=\overrightarrow{SB}+\overrightarrow{SC}$, $\overrightarrow{BC}=\overrightarrow{SC}-\overrightarrow{SB}$.
$\overrightarrow{AH}\cdot\overrightarrow{BC}=|\overrightarrow{SC}|^2-|\overrightarrow{SB}|^2=R^2-R^2=0$.
Enako $\overrightarrow{BH}\cdot\overrightarrow{CA}=0$. $H$ leži na dveh višinah, torej je višinska točka. ∎

### 23. (vaje 2.10)
Izhodišče v $A$, stranice kot vektorji $\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{BC}$, $\vec c=\overrightarrow{CD}$, $\vec d=\overrightarrow{DA}=-(\vec a+\vec b+\vec c)$. Diagonali $\vec e=\vec a+\vec b$, $\vec f=\vec b+\vec c$.
Razpolovišči diagonal: $\frac12\vec r_C=\frac12(\vec a+\vec b)$ in $\frac12(\vec r_B+\vec r_D)=\frac12(2\vec a+\vec b+\vec c)$; razlika $\frac12(\vec a+\vec c)$, torej $4m^2=|\vec a+\vec c|^2$.
Levo: $|\vec a|^2+|\vec b|^2+|\vec c|^2+|\vec a+\vec b+\vec c|^2=2(|\vec a|^2+|\vec b|^2+|\vec c|^2+\vec a\cdot\vec b+\vec b\cdot\vec c+\vec a\cdot\vec c)$.
Desno: $|\vec a+\vec b|^2+|\vec b+\vec c|^2+|\vec a+\vec c|^2$ = isto. ∎
Paralelogram: $m=0$, **paralelogramsko pravilo** $2a^2+2b^2=e^2+f^2$.

### 24. (vaje 2.11)
Višini iz $A$ in $D$ se sekata v $P$. Višina iz $A$ je pravokotna na ploskev $BCD$, zato $\overrightarrow{AP}\perp\overrightarrow{BC}$. Višina iz $D$ je pravokotna na $ABC$, zato $\overrightarrow{DP}\perp\overrightarrow{BC}$.
$\overrightarrow{AD}=\overrightarrow{AP}-\overrightarrow{DP}$, torej $\overrightarrow{AD}\cdot\overrightarrow{BC}=0$. ∎

### 25. (vaje 3.4)
(⟹) $\vec c=-\vec a-\vec b$: $\vec b\times\vec c=-\vec b\times\vec a=\vec a\times\vec b$ in $\vec c\times\vec a=-\vec b\times\vec a=\vec a\times\vec b$.
(⟸) Iz $\vec b\times\vec c=\vec c\times\vec a$: $(\vec a+\vec b)\times\vec c=\vec0$, torej $\vec a+\vec b=\lambda\vec c$. Iz $\vec a\times\vec b=\vec c\times\vec a$: $\vec a\times(\vec b+\vec c)=\vec0$, torej $\vec b+\vec c=\mu\vec a$.
Potem $\vec a+\vec b+\vec c=(\lambda+1)\vec c=(\mu+1)\vec a$. Ker $\vec a\nparallel\vec c$, sta oba koeficienta $0$, torej $\vec a+\vec b+\vec c=\vec0$. ∎

### 26. (vaje 4.4)
**a)** $(\vec a\times\vec b)\cdot\vec w=\vec a\cdot(\vec b\times\vec w)$ (cikličnost mešanega produkta), z $\vec w=\vec c\times\vec d$ in izrekom 2.4:
$\vec a\cdot\big(\vec b\times(\vec c\times\vec d)\big)=\vec a\cdot\big((\vec b\cdot\vec d)\vec c-(\vec b\cdot\vec c)\vec d\big)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$. ∎
**b)** a) z $\vec c=\vec a$, $\vec d=\vec b$. ∎
**c)** $(\vec a\times\vec b)\times\vec w=(\vec a\cdot\vec w)\vec b-(\vec b\cdot\vec w)\vec a$ z $\vec w=\vec c\times\vec d$: $\vec a\cdot(\vec c\times\vec d)=[\vec a,\vec c,\vec d]$, $\vec b\cdot(\vec c\times\vec d)=[\vec b,\vec c,\vec d]$. ∎
**d)** Ker so $\vec a,\vec b,\vec c$ baza, $\vec d=\alpha\vec a+\beta\vec b+\gamma\vec c$. Mešani produkt z $\vec b,\vec c$: $[\vec d,\vec b,\vec c]=\alpha[\vec a,\vec b,\vec c]$ (člena z $\vec b$ in $\vec c$ odpadeta, ker $[\vec b,\vec b,\vec c]=[\vec c,\vec b,\vec c]=0$). Enako za $\beta$, $\gamma$. ∎ (To je Cramerjevo pravilo.)

### 27. (DN 6)
$(\vec a+\vec b)\times(\vec b+\vec c)=\vec a\times\vec b+\vec a\times\vec c+\vec b\times\vec c$ ($\vec b\times\vec b=\vec0$).
Skalarno s $\vec c+\vec a$: preživita le člena, kjer so vsi trije vektorji različni: $(\vec a\times\vec b)\cdot\vec c+(\vec b\times\vec c)\cdot\vec a=[\vec a,\vec b,\vec c]+[\vec b,\vec c,\vec a]=2[\vec a,\vec b,\vec c]$. ∎

### 28. (DN 7)
Prva enakost je 26 c) ($[\vec a,\vec c,\vec d]=(\vec a\times\vec c)\cdot\vec d$). Druga: $\vec u\times(\vec c\times\vec d)$ z $\vec u=\vec a\times\vec b$ po izreku 2.4 $=(\vec u\cdot\vec d)\vec c-(\vec u\cdot\vec c)\vec d$. ∎

### 29. (vaje 4.6)
Naj bo $V=[\vec a_1,\vec a_2,\vec a_3]\ne0$. $\vec b_1$ mora biti pravokoten na $\vec a_2$ in $\vec a_3$, zato $\vec b_1=\lambda(\vec a_2\times\vec a_3)$; iz $\vec a_1\cdot\vec b_1=1$ sledi $\lambda=\frac1V$. Torej natanko
$\vec b_1=\frac{\vec a_2\times\vec a_3}V$, $\vec b_2=\frac{\vec a_3\times\vec a_1}V$, $\vec b_3=\frac{\vec a_1\times\vec a_2}V$ (te očitno ustrezajo).
$[\vec b_1,\vec b_2,\vec b_3]=\frac1{V^3}[\vec a_2\times\vec a_3,\vec a_3\times\vec a_1,\vec a_1\times\vec a_2]=\frac{V^2}{V^3}=\frac1V\ne0$ (identiteta iz naloge 16). ∎

### 30.
Izreka 2.1 in 2.4 v teoriji lekcije.
