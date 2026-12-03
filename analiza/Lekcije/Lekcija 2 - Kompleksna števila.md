---
predmet: Analiza 1
tags: [analiza, lekcija, tip-A]
datum: 2026-12-03
---
# Lekcija 2: Kompleksna števila

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Lekcija 2 - rešitve|Lekcija 2 - rešitve]]

**Tip A** iz [[analiza/Analiza starih kolokvijev|Analiza starih kolokvijev]]: pride v 10 od 11 kolokvijev, 20 točk. Na letošnjem kolokviju je to ena od treh računskih nalog. Vir: vaje *sklop 2* (naloge 1–12), domača naloga DN 4 in kolokviji 2014/15–2022/23 (2023/24 in 2024/25 sta rezervirana za simulacijo).

**Teorija za kolokvij:** izreki s predavanj za to poglavje (T7–T9, T29) so spodaj v teoriji, z dokazi. Najpomembnejša sta ⭐: lastnosti absolutne vrednosti (trikotniška neenakost) ter množenje v polarni obliki in de Moivre. Pregled vse teorije: [[analiza/Izreki in dokazi|Izreki in dokazi]].

**Čas: ~3 h.**
1. Teorija z izreki (30 min): pri vsakem izreku preberi dokaz, nato ga pokrij in napiši sam.
2. Naloge z ⭐ (~2 h), vključno s teoretičnimi nalogami v razdelku F.
3. Ostale naloge so za utrjevanje, če ostane čas.
4. Ponovitev lekcije 1 (na koncu lekcije): reši jo jutri pred lekcijo 3, ker lekciji 1 in 2 delaš isti dan.

Rešitve odpri šele, ko nalogo rešiš ali se zatakneš za več kot 10 min.

---

## Teorija

### Oblike zapisa
- Algebrska: $z=x+iy$, $x=\operatorname{Re}z$, $y=\operatorname{Im}z$.
- Polarna: $z=r(\cos\varphi+i\sin\varphi)=re^{i\varphi}$, kjer je $r=\lvert z\rvert$ in $\varphi=\arg z$.
- Prehod: $r=\sqrt{x^2+y^2}$, $\tan\varphi=\frac yx$ (**pazi na kvadrant**: nariši točko).

Uporabni koti:
- $1+i=\sqrt2\,e^{i\pi/4}$
- $1+i\sqrt3=2e^{i\pi/3}$
- $\sqrt3+i=2e^{i\pi/6}$
- $-1=e^{i\pi}$, $i=e^{i\pi/2}$, $-i=e^{-i\pi/2}$

### Konjugacija in absolutna vrednost
- $\bar z=x-iy$
- $z\bar z=\lvert z\rvert^2$
- $\operatorname{Re}z=\frac{z+\bar z}2$, $\operatorname{Im}z=\frac{z-\bar z}{2i}$
- $z\in\mathbb R\iff z=\bar z$
- $z$ je čisto imaginarno $\iff z=-\bar z$
- $\overline{z+w}=\bar z+\bar w$, $\overline{zw}=\bar z\,\bar w$
- $\lvert zw\rvert=\lvert z\rvert\lvert w\rvert$
- $\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$, enakost natanko tedaj, ko sta $z,w$ v isti smeri ($z\bar w\ge0$)
- $\lvert z\rvert=1\iff\bar z=\frac1z$
- $\alpha z+\bar\alpha\bar z=2\operatorname{Re}(\alpha z)$
- Deljenje: $\frac zw=\frac{z\bar w}{\lvert w\rvert^2}$

**Izreki s predavanj** (teoretični del kolokvija: nauči se izjavo in dokaz)

#### Izrek T29: $\mathbb C$ je obseg; lastnosti konjugacije
$(a,b)+(c,d)=(a+c,b+d)$, $(a,b)(c,d)=(ac-bd,ad+bc)$. Inverz $\alpha=(a,b)\ne0$: $\alpha^{-1}=\left(\frac{a}{a^2+b^2},\frac{-b}{a^2+b^2}\right)$ (preveri $\alpha\alpha^{-1}=(1,0)$).
$\overline{\alpha+\beta}=\bar\alpha+\bar\beta$, $\overline{\alpha\beta}=\bar\alpha\bar\beta$, $\operatorname{Re}\alpha=\frac{\alpha+\bar\alpha}2$, $\operatorname{Im}\alpha=\frac{\alpha-\bar\alpha}{2i}$, $\alpha\bar\alpha=\lvert\alpha\rvert^2$. Dokaz: izračun v komponentah.
$\mathbb C$ ni mogoče urediti ($i^2=-1<0$ bi bilo v protislovju z $x^2\ge0$).

#### Izrek T7 ⭐: Lastnosti absolutne vrednosti
$\lvert zw\rvert=\lvert z\rvert\lvert w\rvert$ in $\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$.
**Dokaz.** $\lvert zw\rvert^2=zw\overline{zw}=z\bar z\,w\bar w=\lvert z\rvert^2\lvert w\rvert^2$.
$\lvert z+w\rvert^2=(z+w)(\bar z+\bar w)=\lvert z\rvert^2+\lvert w\rvert^2+2\operatorname{Re}(z\bar w)\le\lvert z\rvert^2+\lvert w\rvert^2+2\lvert z\rvert\lvert w\rvert=(\lvert z\rvert+\lvert w\rvert)^2$, ker $\operatorname{Re}u\le\lvert u\rvert$. ∎

### Polarna oblika, de Moivre, koreni
- $r_1e^{i\varphi_1}\cdot r_2e^{i\varphi_2}=r_1r_2e^{i(\varphi_1+\varphi_2)}$: absolutni vrednosti se množita, argumenta seštejeta.
- **De Moivre:** $(re^{i\varphi})^n=r^ne^{in\varphi}$
- **Koreni:** $z^n=Re^{i\theta}$ ima natanko $n$ rešitev $z_k=\sqrt[n]R\,e^{i\frac{\theta+2k\pi}n}$, $k=0,\dots,n-1$. Ležijo v ogliščih pravilnega $n$-kotnika na krožnici s polmerom $\sqrt[n]R$.
- **Kvadratna enačba** $az^2+bz+c=0$: formula velja tudi v $\mathbb C$. Koren diskriminante $\sqrt{D}$ dobiš iz $(u+iv)^2=D$ (primerjaj realni in imaginarni del) ali polarno.
- Polinom z **realnimi** koeficienti: ničle nastopajo v konjugiranih parih.

**Izreki s predavanj** (teoretični del kolokvija: nauči se izjavo in dokaz)

#### Izrek T8 ⭐: Množenje v polarni obliki in de Moivre
$r(\cos\alpha+i\sin\alpha)\cdot s(\cos\beta+i\sin\beta)=rs(\cos(\alpha+\beta)+i\sin(\alpha+\beta))$, zato $(\cos\varphi+i\sin\varphi)^n=\cos n\varphi+i\sin n\varphi$.
**Dokaz.** Zmnožimo: realni del $\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$, imaginarni $\sin\alpha\cos\beta+\cos\alpha\sin\beta=\sin(\alpha+\beta)$ (adicijska izreka). De Moivre z indukcijo po $n$. ∎

#### Izrek T9: $n$-ti koreni
Za $w=Re^{i\theta}\ne0$ ima $z^n=w$ natanko $n$ rešitev $z_k=\sqrt[n]R\,e^{i(\theta+2k\pi)/n}$, $k=0,\dots,n-1$.
**Dokaz.** $z=re^{i\varphi}$: $r^ne^{in\varphi}=Re^{i\theta}$ ⟺ $r=\sqrt[n]R$ in $n\varphi=\theta+2k\pi$. Za $k$ in $k+n$ dobimo isti $z$, za $k=0,\dots,n-1$ pa različne argumente v $[\frac\theta n,\frac\theta n+2\pi)$. ∎

### Recept za enačbe z $\bar z$ in $\lvert z\rvert$
1. **Algebrsko:** $z=x+iy$, primerjaj realni in imaginarni del (dobiš 2 realni enačbi). Najprej reši preprostejšo (pogosto razcep, npr. $2x(y+1)=0$).
2. **Polarno:** $z=re^{i\varphi}$, primerjaj absolutni vrednosti in argumente (do $2k\pi$ natančno). Dobro, ko so v enačbi potence.
3. **Pomnoži z $z$:** $z^n=\bar z$ ⟹ $z^{n+1}=\lvert z\rvert^2$ (prej loči primer $z=0$).
4. **Substitucija** $w=z^k$, če nastopajo le potence $z^k$ in $\lvert z\rvert^{2k}=w\bar w$.
5. **Razcep** polinoma: $z^5-z^4+z-1=(z-1)(z^4+1)$.
6. Ne pozabi na $z=0$ in na izločene točke (imenovalec).

### Množice v $\mathbb C$ (skice)
- $\lvert z-a\rvert=r$: krožnica s središčem $a$ in polmerom $r$ ($<$: odprt krog).
- $\lvert z-a\rvert=\lvert z-b\rvert$: simetrala daljice $ab$.
- $\lvert z-a\rvert+\lvert z-b\rvert=2c$: elipsa z gorišči $a,b$ (velika polos $c$).
- $\lvert z-a\rvert-\lvert z-b\rvert=\pm2c$: veja hiperbole.
- $\arg z=\alpha$: poltrak iz $0$.
- $z^n\in$ premica skozi $0$ ⟹ $z$ leži na $n$ premicah skozi $0$ (argument deliš z $n$).
- $w^2\in\mathbb R\iff w\in\mathbb R$ ali $w\in i\mathbb R$.
- Če ne prepoznaš: $z=x+iy$ in poenostavi (dopolni do popolnega kvadrata).

### Geometrija
- Razdalja med $a$ in $b$: $\lvert a-b\rvert$.
- **Rotacija** okoli $s$ za kot $\alpha$: $z\mapsto s+e^{i\alpha}(z-s)$.
- Kvadrat s središčem $s$ in ogliščem $a$: ostala oglišča $s+i^k(a-s)$, $k=1,2,3$.
- Enakostranični trikotnik s težiščem $s$: $b=s+\omega(a-s)$, $c=s+\omega^2(a-s)$, kjer je $\omega=e^{2\pi i/3}=-\frac12+\frac{\sqrt3}2i$.
- $1+\omega+\omega^2=0$, $\omega^3=1$.
- $\frac{c-a}{b-a}$: absolutna vrednost je razmerje dolžin, argument je kot pri $a$. Pravokotnost: $\frac{c-a}{b-a}\in i\mathbb R$.

### Trigonometrija s pomočjo $e^{i\varphi}$
- $(\cos\varphi+i\sin\varphi)^n=\cos n\varphi+i\sin n\varphi$: razvij levo stran z binomsko formulo in primerjaj dele.
- $\sum_{k=0}^n e^{ik\varphi}=\frac{e^{i(n+1)\varphi}-1}{e^{i\varphi}-1}$ (geometrijska vrsta), nato vzami realni oz. imaginarni del.
- $\lvert e^{i\varphi}-1\rvert=2\lvert\sin\frac\varphi2\rvert$
- $1+e^{i\varphi}=2\cos\frac\varphi2\,e^{i\varphi/2}$

---

## A. Množice v $\mathbb C$ (skice)

**1. ⭐ (vaje 2.1)** Skiciraj naslednje podmnožice kompleksnih števil. Nalogo poskusi rešiti brez računanja.
- a) $\{z\in\mathbb C\mid\lvert z-2+i\rvert<1\}$
- b) $\{z\in\mathbb C\mid\lvert z-1\rvert=\lvert z-i\rvert\}$
- c) $\{z\in\mathbb C\mid\lvert z\rvert+\lvert z-3\rvert=4\}$

**2. ⭐ (vaje 2.2)** Reši v obsegu kompleksnih števil enačbo $\lvert z+1\rvert=\lvert2z-1\rvert$.

**3. (DN 4.3)** Skiciraj naslednje podmnožice kompleksnih števil.
- a) $\{z\in\mathbb C\mid2(\operatorname{Re}z)^2+\operatorname{Im}z<1\}$
- b) ⭐ $\{z\in\mathbb C\mid\operatorname{Re}z^2+4\operatorname{Im}z=0\}$

**4. (DN 4.4)** Naj bo $k\ne0$ realno število. Za katere $k$ je $1+ik$ bliže izhodišču kot $1-\frac ik$?

**5. (DN 4.7)** Pokaži, da sta množici kompleksnih števil $A$ in $B$ enaki:
$$A=\left\{z\in\mathbb C-\{0\}\;\middle|\;\frac1z+\frac1{\bar z}\le2\right\},\qquad B=\left\{z\in\mathbb C-\{0\}\;\middle|\;\left\lvert z-\frac12\right\rvert\ge\frac12\right\}.$$

**6. ⭐ (DN 4.6 c)** Izračunaj množico kompleksnih števil $z$, ki zadoščajo neenačbi $\sqrt{\lvert z\rvert^2-2}+\operatorname{Im}z>\operatorname{Re}z$. Množico rešitev nariši.

**7. (DN 4.19)** Poišči vsa kompleksna števila $z$, za katera je $\left(\dfrac{z-i-1}{iz+1}\right)^2$ realno število.

**8. ⭐ (kolokvij 2022/23, 2. naloga)** Določi in skiciraj množici
$$A=\{z\in\mathbb C\mid z^2\bar z-iz\bar z^2-z+i\bar z=0\}\quad\text{in}\quad B=\{z\in\mathbb C\mid z^2\in A\}.$$

**9. (DN 4.13\*)** Čim bolj natančno nariši množico točk v kompleksni ravnini, ki jo določa sistem neenačb
$$4\lvert\operatorname{Re}(z-1)\rvert>\lvert\operatorname{Im}z\rvert,\qquad\operatorname{Re}(z^2)>\operatorname{Im}(z^2).$$

---

## B. Računanje in enačbe

**10. (DN 4.1)** Poenostavi naslednje izraze:
- a) $(3+4i)\overline{(1-3i)}$
- b) $\dfrac{7-3i}{1+i}$
- c) $(1+i\sqrt3)^{10}$

**11. ⭐ (vaje 2.4)** Z uporabo de Moivrove formule izračunaj naslednji kompleksni števili:
- a) $z=(1+i\sqrt3)^{42}$
- b) $z=\dfrac1{(1+i)^8}$

**12. ⭐ (vaje 2.5)** Reši v obsegu kompleksnih števil enačbi:
- a) $z^6=1$
- b) $z^4=-8+8\sqrt3\,i$

**13. (DN 4.2)** Zapiši vse vrednosti izraza $\sqrt[7]{(-\sqrt3-i)^5}$ in jih nariši.

**14. ⭐ (vaje 2.6)** Reši v obsegu kompleksnih števil enačbo $z^2-(1-4i)z-5-5i=0$.

**15. ⭐ (vaje 2.3)** Reši v obsegu kompleksnih števil enačbo $z^2+2i\operatorname{Re}z=\lvert z\rvert$.

**16. ⭐ (vaje 2.7)** Reši v obsegu kompleksnih števil enačbo $z^n=\bar z$ za $n\ge2$.

**17. ⭐ (DN 4.6 a, b)** Izračunaj množice kompleksnih števil $z$, ki zadoščajo enačbam. Množice rešitev nariši.
- a) $z^3=-2+2i$
- b) $z^8+z^4-12=0$

**18. ⭐ (kolokvij 2014/15, 3. naloga)** Poišči vsa kompleksna števila $z$, ki rešijo enačbo $\lvert z\rvert^6=\bar z^3+15z^3-64$.

**19. ⭐ (kolokvij 2016/17, 3. naloga)**
- a) Poišči vse kompleksne rešitve enačbe $z^5-z^4+z-1=0$. Rešitve zapiši v obliki $z_k=x_k+iy_k$.
- b) Naj bo $z\in\mathbb C$ takšno število, da je število $\dfrac{iz-i}{z+1}$ realno. Pokaži, da je potem $\bar z=\dfrac1z$.

**20. ⭐ (kolokvij 2018/19, 3. naloga a)** Poišči vse kompleksne rešitve $z_1,z_2,\dots,z_k$ enačbe $z^6-z^4+z^2-1=0$. Nato izračunaj vrednost izraza $z_1^3+z_2^3+\dots+z_k^3$.

**21. (DN 4.10)** Naj bo $a=\frac12+i\frac{\sqrt3}2$. Poišči vse rešitve enačbe $z^7+z^5a+z^3a^2+za^3=0$ v polarni obliki.

**22. ⭐ (DN 4.11)** Poišči vsa kompleksna števila $z$, ki izpolnjujejo enačbi
$$\lvert z\rvert^2+(2+i)z+(2-i)\bar z+4=0,\qquad(1-i)z+(1+i)\bar z+4=0.$$

**23. (DN 4.12)** Poišči vsa kompleksna števila $z$, ki ustrezajo pogojema $z^2+\bar z+1=0$ in $\operatorname{Im}(z^2)\ge1$.

**24. (DN 4.16)** Poišči vsa kompleksna števila $z$ in $w$, ki zadoščajo enačbam $z+w=3+4i$, $\lvert z\rvert=2$, $\lvert w\rvert=3$. (Nasvet: trikotniška neenakost.)

**25. (kolokvij 2015/16, 3. naloga b)** Poišči vse pare kompleksnih števil $(z,w)\in\mathbb C^2$, ki zadoščajo sistemu enačb $z\bar w=i$, $\dfrac{z^2}{\bar w^2}=1$. Rešitve zapiši v obliki $(z_k,w_k)=(x_k+iy_k,\,a_k+ib_k)$.

---

## C. Geometrija

**26. ⭐ (vaje 2.9)** Poišči oglišča kvadrata v $\mathbb C$, ki ima središče v točki $s=1+i$, eno izmed oglišč pa v točki $a=4+3i$.

**27. ⭐ (kolokvij 2019/20, 4. naloga)** Naj bodo $a,b,c\in\mathbb C$ oglišča enakostraničnega trikotnika v kompleksni ravnini in $s$ njegovo težišče.
- a) Izračunaj koordinate oglišč $b$ in $c$, če je $s=1+i$ in $a=2+4i$.
- b) Poišči vse enakostranične trikotnike, za katere je $s=0$ in $abc=8i$.

**28. ⭐ (vaje 2.10; skoraj enaka naloga je bila 1. naloga kolokvija 2025/26)** Vzemimo poljuben štirikotnik v $\mathbb C$ in nad vsako njegovo stranico narišimo kvadrat. Središča dobljenih kvadratov označimo z $A$, $B$, $C$ in $D$. Dokaži, da je daljica $AC$ pravokotna na daljico $BD$ in da sta obe daljici enako dolgi.

**29. (vaje 2.8)** Dokaži, da za vsa neničelna kompleksna števila $z$ velja $\left\lvert\dfrac z{\lvert z\rvert}-1\right\rvert\le\arg z$ (z $\arg z\in[0,2\pi)$). Nalogo poskusi rešiti geometrijsko.

**30. (DN 4.5)** Pokaži, da je množica kompleksnih števil $\left\{z=\dfrac3{2+\cos\varphi+i\sin\varphi}\;\middle|\;\varphi\in\mathbb R\right\}$ podmnožica krožnice s središčem $a=2$ in polmerom $1$.

**31. (DN 4.17\*)** Naj bosta $z,w$ neničelni kompleksni števili, za kateri je $\dfrac{(z+w)^2}{zw}$ realno število. Pokaži, da točke $0$, $z$ in $w$ ležijo na isti premici ali pa so oglišča enakokrakega trikotnika.

---

## D. Trigonometrija, vsote, dokazi

**32. ⭐ (vaje 2.11)** Izpelji adicijska izreka za $\cos n\varphi$ in $\sin n\varphi$ za $n=3$ in $n=4$.

**33. (vaje 2.12)** Za poljuben $\varphi\in(0,2\pi)$ in poljuben $n\in\mathbb N$ izračunaj vsoti:
- $\sum_{k=0}^n\cos k\varphi=1+\cos\varphi+\cos2\varphi+\dots+\cos n\varphi$
- $\sum_{k=0}^n\sin k\varphi=\sin\varphi+\sin2\varphi+\dots+\sin n\varphi$

**34. (DN 4.8)** Zapiši $x^5-1$ kot produkt realnih polinomov stopnje največ dve.

**35. (DN 4.18\*)** Naj bo $n\in\mathbb N$, $n\ge2$. Pokaži, da je $\left(1+\cos\frac\pi n+i\sin\frac\pi n\right)^n$ imaginarno število. (Nasvet: izračunaj argument.)

**36. (DN 4.20)** Naj bosta $z,w$ kompleksni števili. Pokaži:
- a) Če je $\lvert z\rvert=1$ in $\lvert w\rvert\ne1$, potem je $\left\lvert\dfrac{z-w}{1-\bar zw}\right\rvert=1$.
- b) Paralelogramska enakost: $\lvert z+w\rvert^2+\lvert z-w\rvert^2=2(\lvert z\rvert^2+\lvert w\rvert^2)$.
- c) $\lvert1-\bar zw\rvert^2-\lvert z-w\rvert^2=(1+\lvert zw\rvert)^2-(\lvert z\rvert+\lvert w\rvert)^2$.
- d) Če velja $\operatorname{Re}z,\operatorname{Re}w>0$, potem je $\left\lvert\dfrac{z-w}{\bar z+w}\right\rvert<1$.

**37. (kolokvij 2021/22, 3. naloga)** Podana sta polinoma z realnimi koeficienti
$$p(z)=\sum_{k=0}^na_kz^k\quad\text{in}\quad q(z)=\sum_{k=0}^na_kz^{n-k},$$
kjer je $a_n=a_0=1$.
- a) Pokaži, da za $\alpha\in\mathbb C\setminus\{0\}$ velja $p(\alpha)=0$ natanko tedaj, ko je $q\left(\frac1\alpha\right)=0$.
- b) Naj bo $p=q$ in naj za $\alpha\in\mathbb C\setminus\mathbb R$ velja $p(\alpha)=0$. Dokaži, da obstaja $\beta\in\mathbb C\setminus\mathbb R$ z lastnostma $p(\beta)=0$ in $\alpha\cdot\bar\beta=1$.
- c) Poišči par ničel iz točke b) za polinom $p(z)=z^4+z^2+1$.

---

## E. Predogled lekcije 3: kompleksna števila + bijekcije

Na kolokvijih se naloga s kompleksnimi števili pogosto konča z injekcijo ali bijekcijo. Če ti ostane čas, reši zdaj, sicer jutri.

**38. (kolokvij 2017/18, 3. naloga)** Dani sta množici
$$M=\{z\in\mathbb C\mid\operatorname{Re}(z^2)=0\},\qquad M'=\{z\in\mathbb C\mid-iz^4\in M\}.$$
- a) Skiciraj množici $M$ in $M'$.
- b) Pokaži, da je $M$ ekvipolentna $\mathbb R$ tako, da konstruiraš injektivni preslikavi $i:M\to\mathbb R$ in $j:\mathbb R\to M$.

**39. (kolokvij 2018/19, 3. naloga b)** Skiciraj množico $M=\{z\in\mathbb C\mid\operatorname{Im}(z)\cdot(\lvert z\rvert-1)>0\}$. Nato zapiši predpis za injektivno preslikavo iz množice $M$ v zgornjo polravnino $H=\{z\in\mathbb C\mid\operatorname{Im}(z)>0\}$.

## F. Teoretične naloge (teoretični del kolokvija)

Letošnji **teoretični nalogi** sta najverjetneje **dokazni nalogi** kot 4. in 5. naloga kolokvija 2025/26 (moč množice zaporedij s Cauchyjevim pogojem; dokaz z definicijo supremuma za nov pojem). Pri takih nalogah ni recepta: prebereš definicijo in dokažeš z izreki iz teorije. Za to poglavje so take naloge:
- iz te lekcije: 19 b, 28 (kvadrati nad stranicami, lani 1. naloga), 29, 31, 36, 37;
- s kolokvijev: 40 spodaj.

**40. ⭐ (kolokvij 2013/14, 2. naloga)** Dan je izraz $f(z)=\dfrac{(1+i)(z-2-i)}{z-1}$.
- a) Naj bo $z\ne1$ kompleksno število, za katero velja $\lvert z-i-1\rvert=1$. Dokaži, da je $f(z)$ čisto imaginarno kompleksno število.
- b) Določi množico $A=\{z\mid f(z^3)=2i\}$.

**41. Izreci in dokaži** (brez gledanja v teorijo, nato primerjaj):
- a) $\lvert zw\rvert=\lvert z\rvert\lvert w\rvert$ in trikotniška neenakost $\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$. (T7)
- b) Množenje v polarni obliki in de Moivrova formula. (T8)
- c) Enačba $z^n=w$, $w\ne0$, ima natanko $n$ rešitev. (T9)
- d) Inverz kompleksnega števila $(a,b)\ne0$ in pravila za konjugacijo. (T29)

**42. (P/N trditve s kolokvijev 2014/15–2020/21; za preverjanje definicij)** Ali je trditev pravilna (P) ali napačna (N)? Odgovor **utemelji**: dokaz ali protiprimer.
- a) (2014/15) Obstajata taki kompleksni števili $z,w\in\mathbb C$, da je $\lvert z\rvert=2$, $\lvert w\rvert=3$ in $\lvert z-2w\rvert=9$.
- b) (2014/15) Enačba $z^n=z_0$, kjer je $n$ naravno število, ima $n$ različnih kompleksnih rešitev za vsako kompleksno število $z_0$.
- c) (2015/16) Enačba $z^{2015}=z^2$ ima 2014 različnih kompleksnih rešitev.
- d) (2016/17) Če je $z\in\mathbb C$ rešitev enačbe $z^3=i$, je tudi $\bar z$ rešitev te enačbe.
- e) (2017/18) Za poljubno kompleksno število $z$ je število $z+\bar z+z\bar z$ nenegativno realno število.
- f) (2017/18) Obstajata neničelni kompleksni števili $z$ in $w$, da je $z^2+w^2=0$.
- g) (2018/19) Obstajata kompleksni števili $z$ in $w$, za kateri velja $\lvert z\rvert=\lvert w\rvert=2$ in $\lvert2z+3w\rvert=8$.
- h) (2018/19) Enačba $z^{2018}=z$ ima 2018 različnih realnih rešitev.
- i) (2019/20) Število $\left(\frac12+i\frac{\sqrt3}2\right)^{2019}$ je realno.
- j) (2019/20) Obstaja kompleksno število $z$, za katerega velja $\lvert z-1+2i\rvert=2$ in $\lvert z+2\rvert=1$.
- k) (2020/21) Naj bo $z=2(\cos\frac\pi6+i\sin\frac\pi6)$ in $w=\cos\frac{2\pi}3+i\sin\frac{2\pi}3$. Potem je $\operatorname{Im}(zw)>0$.
- l) (2020/21) Enačba $\lvert z-4\rvert=\lvert z+4\rvert+6$ ima neskončno različnih kompleksnih rešitev.

---

## Ponovitev lekcije 1 (jutri, pred lekcijo 3)

Brez gledanja v rešitve včerajšnje lekcije:

**P1. (L1, 3 b)** Reši neenačbo $\lvert2x-3\rvert<x^2$.

**P2. (L1, 3 h)** Reši neenačbo $\lvert x^2-x\rvert-\lvert x\rvert<8$.

**P3. (L1, 7 a, b)** Naj bosta $A,B\subset\mathbb R$ neprazni in omejeni. Dokaži $\inf(A+B)=\inf A+\inf B$ in $\sup(A+B)=\sup A+\sup B$. (Uporabi karakterizacijo supremuma z $\varepsilon$, izrek T2.)

---

## Po reševanju
- Napake mi pošlji (ali jih vpiši v [[analiza/Dnevnik napak|Dnevnik napak]]).
- Jutri ([[analiza/Plan|Plan]], dan 3): moč množic + ponovitev: 1 enačba in 1 skica iz te lekcije.
