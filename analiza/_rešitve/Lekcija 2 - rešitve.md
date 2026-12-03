---
predmet: Analiza 1
tags: [analiza, rešitve]
---
# Lekcija 2: rešitve

← [[analiza/Lekcije/Lekcija 2 - Kompleksna števila|Lekcija 2]]

Uradne rešitve vaj so tudi v `Gradivo/ana1_sklop_2.pdf`, rezultati DN v `DN/dn4.pdf`.

---

## A. Množice v $\mathbb C$

### 1. (vaje 2.1)
**a)** $\lvert z-(2-i)\rvert<1$: odprt krog s središčem $2-i$ in polmerom $1$ (rob ni vključen, riši črtkano).

**b)** Točke, enako oddaljene od $1$ in $i$: simetrala daljice med njima, to je premica $y=x$.
Računsko: $(x-1)^2+y^2=x^2+(y-1)^2\iff-2x=-2y\iff y=x$.

**c)** Vsota razdalj do $0$ in $3$ je $4$: elipsa z gorišči $0$ in $3$.
- Središče $\frac32$, velika polos $a=2$ (ker $2a=4$), linearna ekscentričnost $e=\frac32$.
- $b^2=a^2-e^2=4-\frac94=\frac74$.

$$\frac{(x-\frac32)^2}{4}+\frac{y^2}{\frac74}=1$$

### 2. (vaje 2.2)
$(x+1)^2+y^2=(2x-1)^2+4y^2$
$x^2+2x+1+y^2=4x^2-4x+1+4y^2$
$0=3x^2-6x+3y^2$
$(x-1)^2+y^2=1$

Krožnica s središčem $1$ in polmerom $1$. (Splošno: $\lvert z-a\rvert=k\lvert z-b\rvert$ s $k\ne1$ je vedno krožnica, Apolonijeva krožnica.)

### 3. (DN 4.3)
**a)** $2x^2+y<1\iff y<1-2x^2$: točke pod parabolo $y=1-2x^2$ (parabola odprta navzdol, teme v $i$, ničli $\pm\frac1{\sqrt2}$).

**b)** $\operatorname{Re}z^2=x^2-y^2$:
$x^2-y^2+4y=0$
$x^2-(y-2)^2+4=0$
$(y-2)^2-x^2=4$

Hiperbola s središčem $2i$, temeni $0$ in $4i$, asimptoti $y=2\pm x$.

### 4. (DN 4.4)
$\lvert1+ik\rvert^2=1+k^2$ in $\lvert1-\frac ik\rvert^2=1+\frac1{k^2}$.
$1+k^2<1+\frac1{k^2}\iff k^4<1\iff\lvert k\rvert<1$.

Rezultat: $k\in(-1,0)\cup(0,1)$.

### 5. (DN 4.7)
$\frac1z+\frac1{\bar z}=\frac{\bar z+z}{z\bar z}=\frac{2x}{x^2+y^2}$. Pogoj za $A$:
$\frac{2x}{x^2+y^2}\le2\iff x\le x^2+y^2\iff\left(x-\frac12\right)^2+y^2\ge\frac14$ (množili smo z $x^2+y^2>0$).

Pogoj za $B$: $\lvert z-\frac12\rvert^2\ge\frac14$, to je ista neenačba. Obe množici izločita $0$, torej $A=B$: zunanjost odprtega kroga s središčem $\frac12$ in polmerom $\frac12$, brez točke $0$.

### 6. (DN 4.6 c)
Območje: $x^2+y^2\ge2$. Neenačba: $\sqrt{x^2+y^2-2}>x-y$.
- $y>x$: desna stran je negativna, leva $\ge0$, neenačba velja povsod v območju.
- $y\le x$: obe strani $\ge0$, kvadriramo: $x^2+y^2-2>x^2-2xy+y^2\iff xy>1$. Območje je tu avtomatično izpolnjeno: $x^2+y^2\ge2xy>2$.

Rezultat: $\{y>x,\ x^2+y^2\ge2\}\cup\{y\le x,\ xy>1\}$.
Skica: nad premico $y=x$ vse zunaj odprtega kroga s polmerom $\sqrt2$ (krožnica je vključena); pod premico (in na njej) območji med premico $y=x$ in vejama hiperbole $xy=1$ (v 1. kvadrantu pod $y=x$ in nad $y=\frac1x$, v 3. kvadrantu pod $y=x$ in pod $y=\frac1x$), brez hiperbole.

### 7. (DN 4.19)
Naj bo $w=\frac{z-1-i}{iz+1}$, $z\ne i$. Velja: $w^2\in\mathbb R\iff w\in\mathbb R$ ali $w\in i\mathbb R$.

Z $z=x+iy$: števec $(x-1)+i(y-1)$, imenovalec $(1-y)+ix$. Pomnožimo s konjugiranim imenovalcem:
$w\cdot\lvert iz+1\rvert^2=[(x-1)+i(y-1)][(1-y)-ix]$
- realni del: $(x-1)(1-y)+x(y-1)=(1-y)(x-1-x)=y-1$
- imaginarni del: $-x(x-1)-(y-1)^2$

$w\in\mathbb R\iff x^2-x+(y-1)^2=0\iff(x-\frac12)^2+(y-1)^2=\frac14$.
$w\in i\mathbb R\iff y=1$.

Rezultat: (krožnica s središčem $\frac12+i$ in polmerom $\frac12$) $\cup$ (premica $\operatorname{Im}z=1$), brez točke $z=i$.

### 8. (kolokvij 2022/23, 2. naloga)
Razcep (izpostavimo $z\bar z$ iz prvih dveh členov):
$z^2\bar z-iz\bar z^2-z+i\bar z=z\bar z(z-i\bar z)-(z-i\bar z)=(\lvert z\rvert^2-1)(z-i\bar z)$.
- $\lvert z\rvert=1$: enotska krožnica.
- $z=i\bar z$: $x+iy=i(x-iy)=y+ix$, torej $x=y$, premica $y=x$.

$A$ = enotska krožnica $\cup$ premica $y=x$.

$B$: $z^2\in A$.
- $\lvert z^2\rvert=1\iff\lvert z\rvert=1$: enotska krožnica.
- $z^2$ na premici $y=x$: $z=0$ ali $\arg z^2\in\{\frac\pi4,\frac{5\pi}4\}$, torej $\arg z\in\{\frac\pi8,\frac{5\pi}8,\frac{9\pi}8,\frac{13\pi}8\}$.

$B$ = enotska krožnica $\cup$ dve pravokotni premici skozi $0$ pod kotoma $\frac\pi8$ in $\frac{5\pi}8$ (to sta $y=(\sqrt2-1)x$ in $y=-(\sqrt2+1)x$).

### 9. (DN 4.13\*)
- $4\lvert x-1\rvert>\lvert y\rvert$: točke med premicama $y=\pm4(x-1)$, ki vsebujejo realno os (»vodoravni« dvojni kot z vrhom v $1$, brez vrha in robov).
- $\operatorname{Re}z^2-\operatorname{Im}z^2=r^2(\cos2\varphi-\sin2\varphi)=\sqrt2\,r^2\cos(2\varphi+\frac\pi4)>0\iff\varphi\in(-\frac{3\pi}8,\frac\pi8)+k\pi$: dvojni kot z vrhom v $0$ med poltrakoma pod kotoma $-\frac{3\pi}8$ in $\frac\pi8$ ter nasprotnima, brez $0$.

Množica je presek obeh dvojnih kotov.

---

## B. Računanje in enačbe

### 10. (DN 4.1)
**a)** $(3+4i)(1+3i)=3+9i+4i-12=-9+13i$

**b)** $\frac{(7-3i)(1-i)}{2}=\frac{7-7i-3i-3}2=2-5i$

**c)** $1+i\sqrt3=2e^{i\pi/3}$, $(2e^{i\pi/3})^{10}=1024e^{i10\pi/3}=1024e^{i4\pi/3}=1024(-\frac12-\frac{\sqrt3}2i)=-512(1+i\sqrt3)$

### 11. (vaje 2.4)
**a)** $(2e^{i\pi/3})^{42}=2^{42}e^{14\pi i}=2^{42}$

**b)** $1+i=\sqrt2e^{i\pi/4}$, $(1+i)^8=16e^{2\pi i}=16$, torej $z=\frac1{16}$.

### 12. (vaje 2.5)
**a)** $z^6=1=e^{2k\pi i}$, $z_k=e^{ik\pi/3}$, $k=0,\dots,5$:
$1$, $\frac12+\frac{\sqrt3}2i$, $-\frac12+\frac{\sqrt3}2i$, $-1$, $-\frac12-\frac{\sqrt3}2i$, $\frac12-\frac{\sqrt3}2i$ (pravilni šestkotnik).

**b)** $-8+8\sqrt3i=16e^{i2\pi/3}$. $z_k=2e^{i(\frac\pi6+\frac{k\pi}2)}$, $k=0,1,2,3$:
$\sqrt3+i$, $-1+\sqrt3i$, $-\sqrt3-i$, $1-\sqrt3i$ (kvadrat).

### 13. (DN 4.2)
$-\sqrt3-i=2e^{i7\pi/6}$, $(-\sqrt3-i)^5=32e^{i35\pi/6}=32e^{i11\pi/6}$.
Sedmi koreni: $\sqrt[7]{32}\,e^{i\frac{11\pi/6+2k\pi}7}$, $k=0,\dots,6$.

Uradni zapis: $\sqrt[7]{32}\left(\cos(\frac{5\pi}6+\frac{2k\pi}7)+i\sin(\frac{5\pi}6+\frac{2k\pi}7)\right)$, $k=0,\dots,6$. To je ista množica (le z drugim začetnim $k$): $\frac{5\pi}6-\frac{11\pi}{42}=\frac{4\pi}7$.
Skica: oglišča pravilnega 7-kotnika na krožnici s polmerom $2^{5/7}$.

### 14. (vaje 2.6)
$D=(1-4i)^2+4(5+5i)=1-8i-16+20+20i=5+12i$.
$\sqrt{5+12i}$: $(u+iv)^2=5+12i$ ⟹ $u^2-v^2=5$, $uv=6$ ⟹ $u=3$, $v=2$. Torej $\pm(3+2i)$.
$z=\frac{1-4i\pm(3+2i)}2$: $z_1=2-i$, $z_2=-1-3i$.

Preizkus $z_1$: $(2-i)^2-(1-4i)(2-i)-5-5i=(3-4i)-(-2-9i)-5-5i=0$. ✓

### 15. (vaje 2.3)
$z=x+iy$: $x^2-y^2+2ixy+2ix=\sqrt{x^2+y^2}$.
- Im: $2x(y+1)=0$.
- Re: $x^2-y^2=\sqrt{x^2+y^2}$.

$x=0$: $-y^2=\lvert y\rvert$ ⟹ $y=0$, $z=0$.
$y=-1$: $x^2-1=\sqrt{x^2+1}$. S $t=x^2+1$: $t-2=\sqrt t$, $t\ge2$, $t^2-5t+4=0$, $t=4$ ($t=1$ odpade). $x=\pm\sqrt3$.

Rešitve: $z\in\{0,\ \sqrt3-i,\ -\sqrt3-i\}$.

### 16. (vaje 2.7)
$z=0$ je rešitev. Za $z\ne0$ pomnožimo z $z$: $z^{n+1}=z\bar z=\lvert z\rvert^2$.
- Absolutna vrednost: $\lvert z\rvert^{n+1}=\lvert z\rvert^2$ ⟹ $\lvert z\rvert=1$ (ker $n\ge2$).
- Torej $z^{n+1}=1$, $z=e^{\frac{2k\pi i}{n+1}}$, $k=0,\dots,n$.

Rešitve: $0$ in vsi $(n+1)$-vi koreni enote ($n+2$ rešitev).

### 17. (DN 4.6 a, b)
**a)** $-2+2i=2\sqrt2e^{i3\pi/4}$, $\sqrt[3]{2\sqrt2}=\sqrt2$.
$z_k=\sqrt2e^{i(\frac\pi4+\frac{2k\pi}3)}$, $k=0,1,2$ ($z_0=1+i$).

**b)** $t=z^4$: $t^2+t-12=(t+4)(t-3)=0$.
- $z^4=-4=4e^{i\pi}$: $z=\sqrt2e^{i(\frac\pi4+\frac{k\pi}2)}$, to je $z=\pm1\pm i$.
- $z^4=3$: $z=\pm\sqrt[4]3$, $\pm i\sqrt[4]3$.

### 18. (kolokvij 2014/15, 3. naloga)
Nastopajo samo $z^3$, $\bar z^3$ in $\lvert z\rvert^6=\lvert z^3\rvert^2$. Substitucija $w=z^3=x+iy$:
$\lvert w\rvert^2=\bar w+15w-64$
$x^2+y^2=16x-64+14iy$
- Im: $y=0$.
- Re: $x^2-16x+64=(x-8)^2=0$, $x=8$.

$w=8$, $z^3=8=8e^{2k\pi i}$: $z\in\{2,\ -1+i\sqrt3,\ -1-i\sqrt3\}$.

### 19. (kolokvij 2016/17, 3. naloga)
**a)** $z^5-z^4+z-1=z^4(z-1)+(z-1)=(z-1)(z^4+1)$.
$z=1$ ali $z^4=-1=e^{i\pi}$, $z=e^{i(\frac\pi4+\frac{k\pi}2)}$:
$z\in\left\{1,\ \frac{\sqrt2}2+\frac{\sqrt2}2i,\ -\frac{\sqrt2}2+\frac{\sqrt2}2i,\ -\frac{\sqrt2}2-\frac{\sqrt2}2i,\ \frac{\sqrt2}2-\frac{\sqrt2}2i\right\}$.

**b)** $\frac{i(z-1)}{z+1}$ je realno ⟺ enako svoji konjugiranki:
$\frac{i(z-1)}{z+1}=\frac{-i(\bar z-1)}{\bar z+1}$
$(z-1)(\bar z+1)=-(\bar z-1)(z+1)$
$z\bar z+z-\bar z-1=-z\bar z-\bar z+z+1$
$2z\bar z=2$

Torej $\lvert z\rvert=1$, kar je isto kot $\bar z=\frac1z$. (Pazi: $z\ne-1$, sicer izraz ni definiran.)

### 20. (kolokvij 2018/19, 3. naloga a)
$z^6-z^4+z^2-1=z^4(z^2-1)+(z^2-1)=(z^2-1)(z^4+1)$.
Rešitve: $\pm1$ in $e^{i(\frac\pi4+\frac{k\pi}2)}$, $k=0,1,2,3$ (6 rešitev).

Vsota kubov: rešitve so simetrične glede na $0$ (če je $z$ rešitev, je tudi $-z$), $(-z)^3=-z^3$, zato se kubi paroma odštejejo. Vsota je $0$.

### 21. (DN 4.10)
$a=e^{i\pi/3}$. $z^7+z^5a+z^3a^2+za^3=z(z^6+z^4a+z^2a^2+a^3)$.
- $z=0$.
- $t=z^2$: $t^3+t^2a+ta^2+a^3=\frac{t^4-a^4}{t-a}=0$, torej $t^4=a^4$ in $t\ne a$ ($t=a$ da $4a^3\ne0$).

$t=a\cdot i^m$, $m=1,2,3$: $t=e^{i(\frac\pi3+\frac{m\pi}2)}$.
$z=\pm e^{i(\frac\pi6+\frac{m\pi}4)}$, to je $z=e^{i(\frac\pi6+\frac{k\pi}4)}$ za $k\in\{1,2,3,5,6,7\}$ (minus doda $\pi=\frac{4\pi}4$).

Rešitve: $z=0$ in $z=e^{i(\frac\pi6+\frac{k\pi}4)}$, $k=1,2,3,5,6,7$.

### 22. (DN 4.11)
Uporabi $\alpha z+\bar\alpha\bar z=2\operatorname{Re}(\alpha z)$:
- $(2+i)z+(2-i)\bar z=2\operatorname{Re}((2+i)(x+iy))=2(2x-y)$
- $(1-i)z+(1+i)\bar z=2\operatorname{Re}((1-i)(x+iy))=2(x+y)$

Sistem: $x^2+y^2+4x-2y+4=0$ in $x+y=-2$.
Vstavimo $y=-2-x$: $2x^2+10x+12=0$, $x^2+5x+6=0$, $x\in\{-2,-3\}$.

Rešitve: $z=-2$, $z=-3+i$.

### 23. (DN 4.12)
$z^2+\bar z+1=(x^2-y^2+x+1)+i(2xy-y)=0$.
- Im: $y(2x-1)=0$.
- $y=0$: $x^2+x+1=0$ nima realnih rešitev.
- $x=\frac12$: $\frac14-y^2+\frac32=0$, $y=\pm\frac{\sqrt7}2$.

$\operatorname{Im}z^2=2xy=y\ge1$ ⟹ $y=\frac{\sqrt7}2$. Rešitev: $z=\frac12+\frac{\sqrt7}2i$.

### 24. (DN 4.16)
$\lvert z+w\rvert=\lvert3+4i\rvert=5=2+3=\lvert z\rvert+\lvert w\rvert$: v trikotniški neenakosti velja enakost, zato sta $z$ in $w$ pozitivna večkratnika istega števila, torej obe v smeri $3+4i$:
$z=\frac25(3+4i)$, $w=\frac35(3+4i)$ (edina rešitev).

### 25. (kolokvij 2015/16, 3. naloga b)
Iz prve enačbe $\bar w=\frac iz$. V drugo: $\frac{z^2}{i^2/z^2}=-z^4=1$, torej $z^4=-1$, $z=e^{i(\frac\pi4+\frac{k\pi}2)}$.
Ker $\lvert z\rvert=1$: $\bar w=i\bar z$, $w=-iz$.

Pari $(z,w)$:
- $\left(\frac{1+i}{\sqrt2},\frac{1-i}{\sqrt2}\right)$
- $\left(\frac{-1+i}{\sqrt2},\frac{1+i}{\sqrt2}\right)$
- $\left(\frac{-1-i}{\sqrt2},\frac{-1+i}{\sqrt2}\right)$
- $\left(\frac{1-i}{\sqrt2},\frac{-1-i}{\sqrt2}\right)$

Preizkus prvega: $z\bar w=\frac{(1+i)^2}2=i$, $z^2=\bar w^2=i$. ✓

---

## C. Geometrija

### 26. (vaje 2.9)
$a-s=3+2i$. Ostala oglišča: zavrtimo okoli $s$ za $90°$, $180°$, $270°$ (množenje z $i$, $-1$, $-i$):
- $b=s+i(3+2i)=1+i-2+3i=-1+4i$
- $c=s-(3+2i)=-2-i$
- $d=s-i(3+2i)=1+i+2-3i=3-2i$

### 27. (kolokvij 2019/20, 4. naloga)
**a)** $\omega=e^{2\pi i/3}=-\frac12+\frac{\sqrt3}2i$, $a-s=1+3i$.
$b=s+\omega(a-s)=1+i+(-\frac12+\frac{\sqrt3}2i)(1+3i)=\left(\frac12-\frac{3\sqrt3}2\right)+i\left(\frac{\sqrt3}2-\frac12\right)$
$c=s+\bar\omega(a-s)=1+i+(-\frac12-\frac{\sqrt3}2i)(1+3i)=\left(\frac12+\frac{3\sqrt3}2\right)-i\left(\frac12+\frac{\sqrt3}2\right)$
Preizkus: $a+b+c=3+3i=3s$. ✓

**b)** $s=0$: $b=\omega a$, $c=\omega^2a$, $abc=\omega^3a^3=a^3=8i=8e^{i\pi/2}$.
$a\in\{2e^{i\pi/6},2e^{i5\pi/6},2e^{i3\pi/2}\}=\{\sqrt3+i,\ -\sqrt3+i,\ -2i\}$.
Vsi trije koreni so oglišča istega trikotnika, zato je trikotnik **en sam**: oglišča $\sqrt3+i$, $-\sqrt3+i$, $-2i$.

### 28. (vaje 2.10)
Oglišča štirikotnika $a,b,c,d$ (v pozitivni smeri), kvadrati navzven. Središče kvadrata nad $ab$ je razpolovišče plus pravokotni premik za pol stranice:
- $A=\frac12[(a+b)+i(a-b)]$
- $B=\frac12[(b+c)+i(b-c)]$
- $C=\frac12[(c+d)+i(c-d)]$
- $D=\frac12[(d+a)+i(d-a)]$

$C-A=\frac12[(c+d-a-b)+i(c-d-a+b)]$
$D-B=\frac12[(d+a-b-c)+i(d-a-b+c)]$
$i(C-A)=\frac12[(a-b-c+d)+i(c+d-a-b)]=D-B$

Množenje z $i$ je rotacija za $90°$, zato $BD\perp AC$ in $\lvert BD\rvert=\lvert AC\rvert$.

### 29. (vaje 2.8)
$z=\lvert z\rvert e^{i\varphi}$, $\varphi=\arg z\in[0,2\pi)$. Dokazujemo $\lvert e^{i\varphi}-1\rvert\le\varphi$.
- Geometrijsko: levo je dolžina tetive med $1$ in $e^{i\varphi}$ na enotski krožnici, desno dolžina loka med njima. Tetiva je krajša od loka.
- Računsko: $\lvert e^{i\varphi}-1\rvert=2\lvert\sin\frac\varphi2\rvert\le2\cdot\frac\varphi2=\varphi$ (ker $\lvert\sin x\rvert\le\lvert x\rvert$).

### 30. (DN 4.5)
$z-2=\frac{3-2(2+e^{i\varphi})}{2+e^{i\varphi}}=\frac{-1-2e^{i\varphi}}{2+e^{i\varphi}}$.
- $\lvert1+2e^{i\varphi}\rvert^2=1+4\cos\varphi+4=5+4\cos\varphi$
- $\lvert2+e^{i\varphi}\rvert^2=4+4\cos\varphi+1=5+4\cos\varphi$

Torej $\lvert z-2\rvert=1$.

### 31. (DN 4.17\*)
$u=\frac zw\ne0$: $\frac{(z+w)^2}{zw}=\frac{(u+1)^2}u=u+2+\frac1u$. Realno ⟺ $u+\frac1u\in\mathbb R$.
$u=re^{i\theta}$: $\operatorname{Im}(u+\frac1u)=r\sin\theta-\frac1r\sin\theta=\sin\theta\,(r-\frac1r)=0$.
- $\sin\theta=0$: $\frac zw$ realno, $0,z,w$ ležijo na isti premici.
- $r=1$: $\lvert z\rvert=\lvert w\rvert$, trikotnik $0,z,w$ je enakokrak.

---

## D. Trigonometrija, vsote, dokazi

### 32. (vaje 2.11)
Pišimo $c=\cos\varphi$, $s=\sin\varphi$.
$(c+is)^3=c^3+3ic^2s-3cs^2-is^3$:
$\cos3\varphi=\cos^3\varphi-3\cos\varphi\sin^2\varphi$
$\sin3\varphi=3\cos^2\varphi\sin\varphi-\sin^3\varphi$

$(c+is)^4=c^4+4ic^3s-6c^2s^2-4ics^3+s^4$:
$\cos4\varphi=\cos^4\varphi-6\cos^2\varphi\sin^2\varphi+\sin^4\varphi$
$\sin4\varphi=4\cos^3\varphi\sin\varphi-4\cos\varphi\sin^3\varphi$

### 33. (vaje 2.12)
$x+iy=\sum_{k=0}^ne^{ik\varphi}=\frac{e^{i(n+1)\varphi}-1}{e^{i\varphi}-1}$ ($e^{i\varphi}\ne1$, ker $\varphi\in(0,2\pi)$).
Trik: $e^{i\alpha}-1=e^{i\alpha/2}\cdot2i\sin\frac\alpha2$. Torej
$\frac{e^{i(n+1)\varphi}-1}{e^{i\varphi}-1}=e^{in\varphi/2}\frac{\sin\frac{(n+1)\varphi}2}{\sin\frac\varphi2}$.

Realni in imaginarni del (po pretvorbi produktov v vsote):
$\sum_{k=0}^n\cos k\varphi=\frac12+\frac{\sin(n+\frac12)\varphi}{2\sin\frac\varphi2}$
$\sum_{k=0}^n\sin k\varphi=\frac12\operatorname{ctg}\frac\varphi2-\frac{\cos(n+\frac12)\varphi}{2\sin\frac\varphi2}$

Preizkus pri $n=0$: prva vsota $\frac12+\frac12=1$, druga $0$. ✓

### 34. (DN 4.8)
Ničle so $e^{2k\pi i/5}$. Realna $1$, ostale v konjugiranih parih: $(x-\zeta)(x-\bar\zeta)=x^2-2\operatorname{Re}\zeta\,x+1$.
$x^5-1=(x-1)\left(x^2-2\cos\frac{2\pi}5x+1\right)\left(x^2-2\cos\frac{4\pi}5x+1\right)$
$x^5-1=(x-1)\left(x^2-\frac{\sqrt5-1}2x+1\right)\left(x^2+\frac{\sqrt5+1}2x+1\right)$

Brez poznavanja $\cos72°$: nastavek $(x^2-\alpha x+1)(x^2+\beta x+1)=x^4+x^3+x^2+x+1$ da $\beta-\alpha=1$, $\alpha\beta=1$.

### 35. (DN 4.18\*)
$1+\cos\frac\pi n+i\sin\frac\pi n=2\cos^2\frac\pi{2n}+2i\sin\frac\pi{2n}\cos\frac\pi{2n}=2\cos\frac\pi{2n}\,e^{i\pi/(2n)}$.
Ker $\cos\frac\pi{2n}>0$, je $n$-ta potenca $2^n\cos^n\frac\pi{2n}\,e^{i\pi/2}=i\cdot(\text{pozitivno})$, torej imaginarno.

### 36. (DN 4.20)
**a)** $\lvert\bar zw\rvert=\lvert w\rvert\ne1$, zato imenovalec ni $0$. $\lvert1-\bar zw\rvert=\lvert z\bar z-\bar zw\rvert=\lvert\bar z\rvert\lvert z-w\rvert=\lvert z-w\rvert$.

**b)** $(z+w)(\bar z+\bar w)+(z-w)(\bar z-\bar w)=2z\bar z+2w\bar w$ (mešani členi se odštejejo).

**c)** Leva stran: $(1-\bar zw)(1-z\bar w)-(z-w)(\bar z-\bar w)=1+\lvert z\rvert^2\lvert w\rvert^2-\lvert z\rvert^2-\lvert w\rvert^2$.
Desna stran: $1+2\lvert zw\rvert+\lvert zw\rvert^2-\lvert z\rvert^2-2\lvert z\rvert\lvert w\rvert-\lvert w\rvert^2$, isto.

**d)** $\lvert z-w\rvert^2=\lvert z\rvert^2+\lvert w\rvert^2-2\operatorname{Re}(z\bar w)$ in $\lvert\bar z+w\rvert^2=\lvert z\rvert^2+\lvert w\rvert^2+2\operatorname{Re}(zw)$.
Dokazujemo $\operatorname{Re}(zw)+\operatorname{Re}(z\bar w)>0$: $\operatorname{Re}(z(w+\bar w))=2\operatorname{Re}w\operatorname{Re}z>0$. ✓ (Imenovalec ni $0$, ker $\operatorname{Re}(\bar z+w)>0$.)

### 37. (kolokvij 2021/22, 3. naloga)
**a)** $q(\frac1\alpha)=\sum a_k\alpha^{k-n}=\alpha^{-n}p(\alpha)$. Ker $\alpha^{-n}\ne0$: $p(\alpha)=0\iff q(\frac1\alpha)=0$.

**b)** Po a) in $p=q$: $p(\frac1\alpha)=q(\frac1\alpha)=0$. Ker ima $p$ realne koeficiente, je tudi $\overline{1/\alpha}=\frac1{\bar\alpha}$ ničla. Vzemi $\beta=\frac1{\bar\alpha}$: $\alpha\bar\beta=\alpha\cdot\frac1\alpha=1$ in $\beta\notin\mathbb R$, ker $\alpha\notin\mathbb R$.

**c)** $t=z^2$: $t^2+t+1=0$, $t=e^{\pm2\pi i/3}$, $z=\pm e^{\pm i\pi/3}$. Vse ničle imajo $\lvert z\rvert=1$, zato $\beta=\frac1{\bar\alpha}=\alpha$. Par: $\alpha=\beta=e^{i\pi/3}$ (enako za druge ničle).

---

## E. Predogled lekcije 3

### 38. (kolokvij 2017/18, 3. naloga)
**a)** $\operatorname{Re}z^2=x^2-y^2=0$: $M$ = premici $y=\pm x$.
$-iz^4\in M\iff\operatorname{Re}((-iz^4)^2)=\operatorname{Re}(-z^8)=0\iff\operatorname{Re}z^8=0$: $z=0$ ali $\cos8\varphi=0$, $\varphi=\frac\pi{16}+\frac{k\pi}8$.
$M'$ = 8 premic skozi $0$ pod koti $\frac\pi{16}+\frac{k\pi}8$, $k=0,\dots,7$.

**b)**
- $j:\mathbb R\to M$, $j(x)=x+ix$ (injektivna).
- $i:M\to\mathbb R$: $i(x+ix)=\arctan x\in(-\frac\pi2,\frac\pi2)$ in $i(x-ix)=\pi+\arctan x\in(\frac\pi2,\frac{3\pi}2)$ za $x\ne0$.

Na vsakem delu je $i$ injektivna, sliki sta disjunktni, torej je $i$ injektivna. Po Cantor–Bernsteinu $\lvert M\rvert=\lvert\mathbb R\rvert$.

### 39. (kolokvij 2018/19, 3. naloga b)
$M=\{\operatorname{Im}z>0,\ \lvert z\rvert>1\}\cup\{\operatorname{Im}z<0,\ \lvert z\rvert<1\}$: zgornja polravnina zunaj enotskega kroga in spodnji polkrog znotraj (brez robov).

$f(z)=z$ za $\operatorname{Im}z>0$, $f(z)=\bar z$ za $\operatorname{Im}z<0$.
Slika prvega dela je $\{\operatorname{Im}>0,\lvert z\rvert>1\}$, drugega $\{\operatorname{Im}>0,\lvert z\rvert<1\}$. Sliki sta disjunktni in $f$ je na vsakem delu injektivna, torej injektivna.

---

## F. Teoretične naloge

### 40. (kolokvij 2013/14, 2. naloga)
**a)** Naj bo $w=z-1-i$, torej $\lvert w\rvert=1$ in $z=1+i+w$. Potem $z-2-i=w-1$, $z-1=w+i$ ($w\ne-i$, ker $z\ne1$):
$f(z)=\frac{(1+i)(w-1)}{w+i}=\frac{(1+i)(w-1)(\bar w-i)}{\lvert w+i\rvert^2}$.
Z $w\bar w=1$: $(w-1)(\bar w-i)=1+i-iw-\bar w$, nato
$(1+i)(1+i-iw-\bar w)=2i-i(w+\bar w)+(w-\bar w)=2i\,(1-\operatorname{Re}w+\operatorname{Im}w)$.
Števec je čisto imaginaren, imenovalec realen, torej je $f(z)$ čisto imaginarno. ∎

**b)** $w=z^3$: $(1+i)(w-2-i)=2i(w-1)$
$w(1+i-2i)=(1+i)(2+i)-2i=1+i$
$w=\frac{1+i}{1-i}=i$
$z^3=i$: $z=e^{i(\frac\pi6+\frac{2k\pi}3)}$, torej $A=\left\{\frac{\sqrt3}2+\frac i2,\ -\frac{\sqrt3}2+\frac i2,\ -i\right\}$.

### 41. Izreci in dokaži
Primerjaj s teorijo v [[analiza/Lekcije/Lekcija 2 - Kompleksna števila|Lekciji 2]] (izreki T7, T8, T9, T29). Pri T9 ne pozabi pokazati, da so rešitve za $k=0,\dots,n-1$ **različne** in da drugih ni.

### 42. P/N trditve (uradni odgovori + utemeljitev)
- a) **N.** $\lvert z-2w\rvert\le\lvert z\rvert+2\lvert w\rvert=8<9$ (trikotniška neenakost, T7).
- b) **N.** Za $z_0=0$ je edina rešitev $z=0$. (Za $z_0\ne0$ trditev velja, T9.)
- c) **P.** $z^2(z^{2013}-1)=0$: $z=0$ ali eden od 2013 različnih korenov enote, skupaj 2014.
- d) **N.** $\bar z^3=\overline{z^3}=\bar i=-i\ne i$.
- e) **N.** $z=-1$: $-1-1+1=-1<0$. (Izraz je $2x+x^2+y^2$, realen, a ne nujno $\ge0$.)
- f) **P.** $z=1$, $w=i$: $1+i^2=0$.
- g) **P.** $\lvert2z+3w\rvert^2=16+36+12\operatorname{Re}(z\bar w)=52+48\cos\theta$, kjer je $\theta$ kot med $z$ in $w$. Za $\cos\theta=\frac14$ dobimo $64$, npr. $z=2$, $w=2e^{i\theta}$.
- h) **N.** Za realen $x$: $x(x^{2017}-1)=0$, torej samo $x\in\{0,1\}$.
- i) **P.** $\left(e^{i\pi/3}\right)^{2019}=e^{i673\pi}=-1$.
- j) **N.** Krožnici s središčema $1-2i$, $-2$ in polmeroma $2$, $1$: razdalja središč je $\lvert3-2i\rvert=\sqrt{13}>3=2+1$, zato se ne sekata.
- k) **P.** $zw=2e^{i(\pi/6+2\pi/3)}=2e^{i5\pi/6}$, $\operatorname{Im}(zw)=2\sin\frac{5\pi}6=1>0$.
- l) **P.** $\lvert z-4\rvert-\lvert z+4\rvert=6$: razlika razdalj do gorišč $\pm4$ je $6<8$, to je ena veja hiperbole (neskončno točk). Npr. $z=-3$: $7=1+6$.

---

## Ponovitev lekcije 1

### P1. (L1, 3 b)
$\lvert A\rvert<B\iff-B<A<B$: $-x^2<2x-3<x^2$.
- Desno: $x^2-2x+3>0$ vedno ($D<0$).
- Levo: $x^2+2x-3=(x+3)(x-1)>0\iff x<-3$ ali $x>1$.

Rešitev: $x\in(-\infty,-3)\cup(1,\infty)$.

### P2. (L1, 3 h)
Ničle: $x^2-x=0$ pri $0,1$; $x=0$.
- $x<0$: $x^2-x+x=x^2<8$, $x>-2\sqrt2$: $(-2\sqrt2,0)$.
- $0\le x\le1$: $(x-x^2)-x=-x^2<8$ vedno: $[0,1]$.
- $x>1$: $x^2-x-x<8$, $(x-4)(x+2)<0$, $x<4$: $(1,4)$.

Rešitev: $(-2\sqrt2,4)$.

### P3. (L1, 7 a, b)
Glej [[analiza/_rešitve/Lekcija 1 - rešitve|Lekcija 1 - rešitve]], naloga 7.
