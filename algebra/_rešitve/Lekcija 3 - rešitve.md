---
predmet: Algebra 1
tags: [algebra, rešitve]
---
# Lekcija 3: rešitve

← [[algebra/Lekcije/Lekcija 3 - Vektorske enačbe|Lekcija 3]]

Oznake: $\vec c=\vec a\times\vec b$, $\vec x=\alpha\vec a+\beta\vec b+\gamma\vec c$ (kadar $\vec a\nparallel\vec b$), $t,s\in\mathbb R$. Vse člene računamo s tabelo »Orodja« iz lekcije. Vsi končni odgovori so bili preverjeni še številsko (konkretni vektorji, sistem treh enačb).

---

## A. Vaje in domača naloga

### 1. (vaje 3.5) $(\vec a\cdot\vec x)\vec b=\vec a\times\vec x$
- **$\vec a=\vec0$:** obe strani sta $\vec0$, rešitev je **vsak $\vec x$**.
- **$\vec a\ne\vec0$.** Skalarno z $\vec a$: $(\vec a\cdot\vec x)(\vec a\cdot\vec b)=0$.
  - **$\vec a\cdot\vec b\ne0$:** $\vec a\cdot\vec x=0$, zato $\vec a\times\vec x=\vec0$, torej $\vec x\parallel\vec a$ in $\vec x\perp\vec a$, **$\vec x=\vec0$**.
  - **$\vec a\cdot\vec b=0$, $\vec b=\vec0$:** $\vec a\times\vec x=\vec0$, $\vec x=t\vec a$.
  - **$\vec a\cdot\vec b=0$, $\vec b\ne\vec0$:** $\vec a\nparallel\vec b$, baza. $\vec a\cdot\vec x=\alpha|\vec a|^2$.
    Leva: $\alpha|\vec a|^2\vec b$. Desna: $\vec a\times\vec x=\beta\vec c+\gamma(0\cdot\vec a-|\vec a|^2\vec b)=\beta\vec c-\gamma|\vec a|^2\vec b$.
    Koeficienti: $\vec a$: $0=0$; $\vec b$: $\alpha|\vec a|^2=-\gamma|\vec a|^2\Rightarrow\gamma=-\alpha$; $\vec c$: $0=\beta$.
    **$\vec x=t(\vec a-\vec a\times\vec b)$.** (Pri $\vec b=\vec0$ je to $t\vec a$, torej formula velja za cel primer $\vec a\perp\vec b$.)

Preizkus: $\vec a\cdot\vec x=t|\vec a|^2$; $\vec a\times\vec x=-t\,\vec a\times(\vec a\times\vec b)=-t\big(0-|\vec a|^2\vec b\big)=t|\vec a|^2\vec b$ ✓.

### 2. (vaje VP 4.8) $(\vec x\cdot\vec a)\vec a+\vec x\times\vec a=\vec b$
Skalarno z $\vec a$: $(\vec x\cdot\vec a)|\vec a|^2=\vec a\cdot\vec b$, torej $\vec x\cdot\vec a=\dfrac{\vec a\cdot\vec b}{|\vec a|^2}$.
Vektorsko z $\vec a$ z leve: $\vec a\times(\vec x\times\vec a)=\vec a\times\vec b$ (prvi člen je vzporeden $\vec a$, zato izgine).
BAC−CAB: $\vec a\times(\vec x\times\vec a)=|\vec a|^2\vec x-(\vec a\cdot\vec x)\vec a$. Torej
$$|\vec a|^2\vec x=\vec a\times\vec b+\frac{\vec a\cdot\vec b}{|\vec a|^2}\vec a,\qquad\boxed{\vec x=\frac{\vec a\times\vec b}{|\vec a|^2}+\frac{(\vec a\cdot\vec b)\,\vec a}{|\vec a|^4}}.$$
**Natanko ena:** vsaka rešitev mora biti enaka temu $\vec x$ (izpeljali smo nujne pogoje), torej je rešitev največ ena. Da je res rešitev: $\vec x\cdot\vec a=\frac{\vec a\cdot\vec b}{|\vec a|^2}$, $\vec x\times\vec a=\frac{(\vec a\times\vec b)\times\vec a}{|\vec a|^2}=\frac{|\vec a|^2\vec b-(\vec a\cdot\vec b)\vec a}{|\vec a|^2}=\vec b-\frac{\vec a\cdot\vec b}{|\vec a|^2}\vec a$. Vsota je $\vec b$ ✓.
(Pogled z vektorskimi prostori: preslikava $\vec x\mapsto(\vec x\cdot\vec a)\vec a+\vec x\times\vec a$ je linearna in ima jedro $\{\vec0\}$: iz $=\vec0$ skalarno z $\vec a$ dobiš $\vec x\cdot\vec a=0$, nato $\vec x\times\vec a=\vec0$, torej $\vec x=\vec0$. Injektivna linearna preslikava $\mathbb R^3\to\mathbb R^3$ je bijektivna.)

### 3. (DN 9) $\vec x\times(\vec a+\vec b)+(\vec x\cdot\vec b)\vec a=(\vec x\cdot\vec a)\vec b$
$\vec x\times(\vec a+\vec b)=-(\vec a\times\vec x+\vec b\times\vec x)$, kjer je
- $\vec a\times\vec x=\beta\vec c+\gamma\big((\vec a\cdot\vec b)\vec a-|\vec a|^2\vec b\big)$
- $\vec b\times\vec x=-\alpha\vec c+\gamma\big(|\vec b|^2\vec a-(\vec a\cdot\vec b)\vec b\big)$

Torej $\vec x\times(\vec a+\vec b)=(\alpha-\beta)\vec c-\gamma(\vec a\cdot\vec b+|\vec b|^2)\vec a+\gamma(|\vec a|^2+\vec a\cdot\vec b)\vec b$.
Še $\vec x\cdot\vec b=\alpha\,\vec a\cdot\vec b+\beta|\vec b|^2$, $\vec x\cdot\vec a=\alpha|\vec a|^2+\beta\,\vec a\cdot\vec b$.
Koeficienti:
- $\vec c$: $\alpha-\beta=0$
- $\vec a$: $-\gamma(\vec a\cdot\vec b+|\vec b|^2)+\alpha\,\vec a\cdot\vec b+\beta|\vec b|^2=0\ \Rightarrow\ (\alpha-\gamma)(\vec a\cdot\vec b+|\vec b|^2)=0$
- $\vec b$: $\gamma(|\vec a|^2+\vec a\cdot\vec b)-\alpha|\vec a|^2-\beta\,\vec a\cdot\vec b=0\ \Rightarrow\ (\gamma-\alpha)(|\vec a|^2+\vec a\cdot\vec b)=0$

Oba oklepaja hkrati ne moreta biti $0$: sicer $\vec a\cdot\vec b=-|\vec a|^2=-|\vec b|^2$, torej $|\vec a\cdot\vec b|=|\vec a||\vec b|$ in $\vec a\parallel\vec b$, protislovje. Zato $\alpha=\gamma=\beta$:
**$\vec x=t(\vec a+\vec b+\vec a\times\vec b)$.**

### 4. (DN 10) $\vec a\times\vec x=\vec x+(\vec b\cdot\vec x)\vec a$
Leva: $\beta\vec c+\gamma(\vec a\cdot\vec b)\vec a-\gamma|\vec a|^2\vec b$. Desna: $\big(\alpha+\alpha\,\vec a\cdot\vec b+\beta|\vec b|^2\big)\vec a+\beta\vec b+\gamma\vec c$.
- $\vec c$: $\beta=\gamma$
- $\vec b$: $-\gamma|\vec a|^2=\beta\Rightarrow\gamma(1+|\vec a|^2)=0\Rightarrow\gamma=\beta=0$
- $\vec a$: $0=\alpha(1+\vec a\cdot\vec b)$

**$\vec a\cdot\vec b\ne-1$: $\vec x=\vec0$. $\vec a\cdot\vec b=-1$: $\vec x=t\vec a$.**
Preizkus: $\vec x=t\vec a$: leva $\vec0$, desna $t\vec a+t(\vec a\cdot\vec b)\vec a=t(1+\vec a\cdot\vec b)\vec a=\vec0$ ✓.

### 5. (DN 11)
$|\vec a|=|\vec b|=k$, $\vec a\cdot\vec b=\frac{k^2}2$. Ker $\vec a\nparallel\vec b$, nastavimo bazo.
$\vec a\cdot\vec x=k^2(\alpha+\frac\beta2)$, $\vec b\cdot\vec x=k^2(\frac\alpha2+\beta)$, $\vec a\times\vec x=\beta\vec c+\gamma\big(\frac{k^2}2\vec a-k^2\vec b\big)$.
- $\vec c$: $1=\beta$
- $\vec a$: $k^2(\alpha+\frac\beta2)=\gamma\frac{k^2}2\Rightarrow2\alpha+\beta=\gamma$
- $\vec b$: $k^2(\frac\alpha2+\beta)=-\gamma k^2\Rightarrow\alpha+2\beta=-2\gamma$

$\beta=1$: $\gamma=2\alpha+1$, $\alpha+2=-4\alpha-2$, $\alpha=-\frac45$, $\gamma=-\frac35$.
**$\vec x=-\frac45\vec a+\vec b-\frac35\,\vec a\times\vec b$.**

### 6. (DN 12)
$|\vec a|=k$, $|\vec b|=\sqrt3k$, $\vec a\cdot\vec b=k\cdot\sqrt3k\cdot\frac{\sqrt3}2=\frac32k^2$.
$\vec x\cdot(\vec a+\vec b)=\alpha(k^2+\frac32k^2)+\beta(\frac32k^2+3k^2)=\frac52\alpha k^2+\frac92\beta k^2$.
$\vec x\times\vec b=-\vec b\times\vec x=\alpha\vec c-\gamma\big(3k^2\vec a-\frac32k^2\vec b\big)$.
- $\vec c$: $\alpha=2$
- $\vec b$: $\frac32k^2\gamma=3k^2\Rightarrow\gamma=2$
- $\vec a$: $\frac52\alpha k^2+\frac92\beta k^2-3k^2\gamma=0\Rightarrow5\alpha+9\beta-6\gamma=0\Rightarrow\beta=\frac29$

**$\vec x=2\vec a+\frac29\vec b+2\,\vec a\times\vec b$.**

---

## B. Naloge s kolokvijev

### 7. (2022/23, 3.) $\vec x\times\vec b=(\vec x\cdot\vec b)\vec a+\vec x$
**Primer $\vec a\nparallel\vec b$.** $\vec x\times\vec b=-\vec b\times\vec x=\alpha\vec c-\gamma|\vec b|^2\vec a+\gamma(\vec a\cdot\vec b)\vec b$.
Desna: $\big(\alpha\,\vec a\cdot\vec b+\beta|\vec b|^2+\alpha\big)\vec a+\beta\vec b+\gamma\vec c$.
- $\vec c$: $\alpha=\gamma$
- $\vec b$: $\gamma\,\vec a\cdot\vec b=\beta$
- $\vec a$: $-\gamma|\vec b|^2=\gamma\,\vec a\cdot\vec b+\beta|\vec b|^2+\gamma$

Vstavi $\beta$: $\gamma\big(|\vec b|^2+\vec a\cdot\vec b+(\vec a\cdot\vec b)|\vec b|^2+1\big)=0$, tj. $\gamma(1+\vec a\cdot\vec b)(1+|\vec b|^2)=0$.
- $\vec a\cdot\vec b\ne-1$: $\gamma=0=\alpha=\beta$, **$\vec x=\vec0$**.
- $\vec a\cdot\vec b=-1$: $\alpha=\gamma$, $\beta=-\gamma$, **$\vec x=t(\vec a-\vec b+\vec a\times\vec b)$**.

**Primer $\vec a\parallel\vec b$**, $\vec a=\mu\vec b$, $\vec a\cdot\vec b=\mu|\vec b|^2$. Skalarno z $\vec b$: $0=(\vec x\cdot\vec b)(\vec a\cdot\vec b)+\vec x\cdot\vec b=(\vec x\cdot\vec b)(1+\vec a\cdot\vec b)$.
- $\vec a\cdot\vec b\ne-1$: $\vec x\cdot\vec b=0$, enačba je $\vec x\times\vec b=\vec x$, torej $|\vec x|^2=\vec x\cdot(\vec x\times\vec b)=0$, **$\vec x=\vec0$**.
- $\vec a\cdot\vec b=-1$: $\vec x=s\vec b+\vec u$, $\vec u\perp\vec b$. Leva: $\vec u\times\vec b$. Desna: $s|\vec b|^2\mu\vec b+s\vec b+\vec u=s(\vec a\cdot\vec b+1)\vec b+\vec u=\vec u$. Iz $\vec u\times\vec b=\vec u$ sledi $\vec u=\vec0$. **$\vec x=t\vec a$** (vsi $\vec x\parallel\vec a$).

Opomba: pri $\vec a\parallel\vec b$ je $\vec a-\vec b+\vec a\times\vec b=(\mu-1)\vec b\ne\vec0$, zato formula $t(\vec a-\vec b+\vec a\times\vec b)$ velja v obeh primerih.
**Točkovanje (uradna rešitev):** točke so razdeljene med primere ($\vec a\parallel\vec b$ s podprimeroma, nastavek z bazo, sistem, podprimera $\vec a\cdot\vec b=-1$ in $\ne-1$), zato izpuščen primer stane točke, tudi če je ostalo pravilno.

### 8. (2021/22, 2.) $\vec x\times\vec a=(\vec a\cdot\vec x)\vec b-2\vec x$, $|\vec a|=1$
**Primer $\vec a\nparallel\vec b$.** $\vec x\times\vec a=-\vec a\times\vec x=-\beta\vec c-\gamma(\vec a\cdot\vec b)\vec a+\gamma\vec b$ (ker $|\vec a|^2=1$).
Desna: $(\alpha+\beta\,\vec a\cdot\vec b)\vec b-2\alpha\vec a-2\beta\vec b-2\gamma\vec c$.
- $\vec c$: $-\beta=-2\gamma\Rightarrow\beta=2\gamma$
- $\vec a$: $-\gamma\,\vec a\cdot\vec b=-2\alpha\Rightarrow\alpha=\frac{\gamma\,\vec a\cdot\vec b}2$
- $\vec b$: $\gamma=\alpha+\beta\,\vec a\cdot\vec b-2\beta=\frac52\gamma\,\vec a\cdot\vec b-4\gamma\Rightarrow\frac52\gamma(\vec a\cdot\vec b-2)=0$

- $\vec a\cdot\vec b\ne2$: **$\vec x=\vec0$**.
- $\vec a\cdot\vec b=2$: $\alpha=\gamma$, $\beta=2\gamma$, **$\vec x=t(\vec a+2\vec b+\vec a\times\vec b)$**.

**Primer $\vec b=\lambda\vec a$** ($\lambda=\vec a\cdot\vec b\ne0$). $\vec x=s\vec a+\vec u$, $\vec u\perp\vec a$: leva $\vec u\times\vec a$ (pravokotna na $\vec a$ in $\vec u$), desna $(\lambda-2)s\,\vec a-2\vec u$.
Del vzdolž $\vec a$: $(\lambda-2)s=0$. Del $\perp\vec a$: $\vec u\times\vec a=-2\vec u$; skalarno z $\vec u$: $0=-2|\vec u|^2$, $\vec u=\vec0$.
- $\lambda\ne2$: **$\vec x=\vec0$**. $\lambda=2$ ($\vec b=2\vec a$): **$\vec x=t\vec a$**. (To je spet $t(\vec a+2\vec b+\vec a\times\vec b)=5t\vec a$.)

### 9. (2020/21 posk., 2.) $\vec x\times\vec a=(\vec a\cdot\vec x)\vec a-(\vec b\cdot\vec x)\vec b$
**Primer $\vec a\nparallel\vec b$.** Leva: $-\beta\vec c-\gamma(\vec a\cdot\vec b)\vec a+\gamma|\vec a|^2\vec b$. Desna: $(\alpha|\vec a|^2+\beta\,\vec a\cdot\vec b)\vec a-(\alpha\,\vec a\cdot\vec b+\beta|\vec b|^2)\vec b$.
- $\vec c$: $\beta=0$
- $\vec a$: $-\gamma\,\vec a\cdot\vec b=\alpha|\vec a|^2$
- $\vec b$: $\gamma|\vec a|^2=-\alpha\,\vec a\cdot\vec b$

Iz prve $\alpha=-\gamma\frac{\vec a\cdot\vec b}{|\vec a|^2}$, vstavi v drugo: $\gamma\big(|\vec a|^4-(\vec a\cdot\vec b)^2\big)=0$.
- $\vec a\cdot\vec b=|\vec a|^2$: $\alpha=-\gamma$, **$\vec x=t(\vec a\times\vec b-\vec a)$**.
- $\vec a\cdot\vec b=-|\vec a|^2$: $\alpha=\gamma$, **$\vec x=t(\vec a\times\vec b+\vec a)$**.
- sicer **$\vec x=\vec0$**.

**Primer $\vec b=\lambda\vec a$.** Desna: $(1-\lambda^2)(\vec a\cdot\vec x)\vec a\parallel\vec a$, leva $\perp\vec a$, zato obe $\vec0$: $\vec x\times\vec a=\vec0\Rightarrow\vec x=s\vec a$ in $(1-\lambda^2)s|\vec a|^2=0$.
- $\lambda=\pm1$: **$\vec x=t\vec a$**. Sicer **$\vec x=\vec0$**.

### 10. (2019/20, 2.) $\vec b\times\vec x=\big((\vec a-\vec b)\cdot\vec x\big)\vec a+(\vec a\cdot\vec x)\vec b$
**Primer $\vec a\nparallel\vec b$.** Leva: $-\alpha\vec c+\gamma|\vec b|^2\vec a-\gamma(\vec a\cdot\vec b)\vec b$.
$(\vec a-\vec b)\cdot\vec x=\alpha|\vec a|^2+\beta\,\vec a\cdot\vec b-\alpha\,\vec a\cdot\vec b-\beta|\vec b|^2$, $\vec a\cdot\vec x=\alpha|\vec a|^2+\beta\,\vec a\cdot\vec b$.
- $\vec c$: $\alpha=0$
- $\vec a$: $\gamma|\vec b|^2=\beta(\vec a\cdot\vec b-|\vec b|^2)$
- $\vec b$: $-\gamma\,\vec a\cdot\vec b=\beta\,\vec a\cdot\vec b\Rightarrow(\vec a\cdot\vec b)(\beta+\gamma)=0$

- $\vec a\cdot\vec b=0$: druga da $\gamma=-\beta$, **$\vec x=t(\vec b-\vec a\times\vec b)$**.
- $\vec a\cdot\vec b\ne0$: $\gamma=-\beta$, vstavi v drugo: $-\beta|\vec b|^2=\beta\,\vec a\cdot\vec b-\beta|\vec b|^2\Rightarrow\beta=0$, **$\vec x=\vec0$**.

**Primer $\vec a=\mu\vec b$** ($\mu\ne0$, zato $\vec a\not\perp\vec b$). Desna: $(\mu-1)\mu(\vec b\cdot\vec x)\vec b+\mu(\vec b\cdot\vec x)\vec b=\mu^2(\vec b\cdot\vec x)\vec b\parallel\vec b$, leva $\perp\vec b$. Obe $\vec0$: $\vec x\parallel\vec b$ in $\vec b\cdot\vec x=0$, **$\vec x=\vec0$**.
Skupaj: **$\vec a\perp\vec b$: $\vec x=t(\vec b-\vec a\times\vec b)$; sicer $\vec x=\vec0$** (uradni rezultat).

### 11. (2017/18, 2.) $[\vec x,\vec a,\vec b]\vec a+(\vec x\cdot\vec b)\vec b=20\vec a+\vec b$
$\cos\varphi=\frac4{2\cdot3}=\frac23\ne\pm1$, zato $\vec a\nparallel\vec b$. $|\vec a\times\vec b|^2=4\cdot9-16=20$.
$[\vec x,\vec a,\vec b]=\vec x\cdot(\vec a\times\vec b)=\gamma|\vec c|^2=20\gamma$, $\vec x\cdot\vec b=4\alpha+9\beta$.
Enačba: $20\gamma\vec a+(4\alpha+9\beta)\vec b=20\vec a+\vec b$, torej $\gamma=1$, $4\alpha+9\beta=1$.
**$\vec x=s\vec a+\frac{1-4s}9\vec b+\vec a\times\vec b$, $s\in\mathbb R$** (premica). Npr. $s=\frac14$: $\vec x=\frac14\vec a+\vec a\times\vec b+t(4\vec b-9\vec a)$.

### 12. (2015/16, 2.) $\vec x\parallel\vec y$, $\vec y=\vec a\times(\vec b\times\vec x)+\vec b\times(\vec a\times\vec x)$, $\vec a\perp\vec b$
BAC−CAB: $\vec y=(\vec a\cdot\vec x)\vec b-(\vec a\cdot\vec b)\vec x+(\vec b\cdot\vec x)\vec a-(\vec a\cdot\vec b)\vec x=(\vec a\cdot\vec x)\vec b+(\vec b\cdot\vec x)\vec a$.
Baza (ker $\vec a\perp\vec b$, sta nevzporedna): $\vec a\cdot\vec x=\alpha|\vec a|^2$, $\vec b\cdot\vec x=\beta|\vec b|^2$, torej $\vec y=\beta|\vec b|^2\vec a+\alpha|\vec a|^2\vec b$.
Vzporednost $\vec y=\lambda\vec x$:
- $\vec c$: $\lambda\gamma=0$
- $\vec a$: $\beta|\vec b|^2=\lambda\alpha$
- $\vec b$: $\alpha|\vec a|^2=\lambda\beta$

$\lambda\ne0$: $\gamma=0$. Če $\alpha=0$, je $\beta=0$ in $\vec x=\vec0$ (izključeno). Torej $\alpha,\beta\ne0$; zmnožek enačb da $\lambda^2=|\vec a|^2|\vec b|^2$, $\lambda=\pm|\vec a||\vec b|$, $\beta=\pm\alpha\frac{|\vec a|}{|\vec b|}$.
**$\vec x=t\big(|\vec b|\vec a\pm|\vec a|\vec b\big)$, $t\ne0$.**
$\lambda=0$ ($\vec y=\vec0$): $\alpha=\beta=0$, $\vec x=t\,\vec a\times\vec b$. To so rešitve le, če ničelni vektor štejemo za vzporednega vsakemu vektorju; na kolokviju to omeni.

### 13. (2013/14, 2.) $\vec a\times(\vec b\times\vec x)=(\vec a\times\vec x)\times\vec b$
Leva: $(\vec a\cdot\vec x)\vec b-(\vec a\cdot\vec b)\vec x$. Desna: $(\vec a\cdot\vec b)\vec x-(\vec x\cdot\vec b)\vec a$.
Enačba: $(\vec a\cdot\vec x)\vec b+(\vec b\cdot\vec x)\vec a=2(\vec a\cdot\vec b)\vec x$.
**Primer $\vec a\nparallel\vec b$:**
- $\vec c$: $2(\vec a\cdot\vec b)\gamma=0$
- $\vec a$: $\alpha\,\vec a\cdot\vec b+\beta|\vec b|^2=2(\vec a\cdot\vec b)\alpha\Rightarrow\beta|\vec b|^2=\alpha\,\vec a\cdot\vec b$
- $\vec b$: $\alpha|\vec a|^2+\beta\,\vec a\cdot\vec b=2(\vec a\cdot\vec b)\beta\Rightarrow\alpha|\vec a|^2=\beta\,\vec a\cdot\vec b$

- $\vec a\cdot\vec b=0$: $\alpha=\beta=0$, $\gamma$ poljuben: **$\vec x=t(\vec a\times\vec b)$**.
- $\vec a\cdot\vec b\ne0$: $\gamma=0$, $\beta=\alpha\frac{\vec a\cdot\vec b}{|\vec b|^2}$, $\alpha\big(|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2\big)=0\Rightarrow\alpha=0$: **$\vec x=\vec0$**.

**Primer $\vec b=\lambda\vec a$** ($\lambda\ne0$): $2\lambda(\vec a\cdot\vec x)\vec a=2\lambda|\vec a|^2\vec x$, torej $\vec x=\frac{\vec a\cdot\vec x}{|\vec a|^2}\vec a$: **$\vec x=t\vec a$** (vsak tak je rešitev).

### 14. (2012/13, 4.) $(\vec a\cdot\vec x)\vec a-2\,\vec b\times\vec x=\vec x\times\vec a$
Preuredi: $(\vec a\cdot\vec x)\vec a=\vec x\times\vec a+2\,\vec b\times\vec x=\vec x\times\vec a-2\,\vec x\times\vec b=\vec x\times\vec d$, kjer $\vec d=\vec a-2\vec b$.
Skalarno z $\vec x$: $(\vec a\cdot\vec x)^2=0$, torej $\vec a\cdot\vec x=0$ in nato $\vec x\times\vec d=\vec0$.
Rešitve so torej natanko $\vec x$ z $\vec x\perp\vec a$ in $\vec x\parallel\vec d$:
- **$\vec d=\vec0$** ($\vec b=\frac12\vec a$): **vsi $\vec x\perp\vec a$** (ravnina; pri $\vec a=\vec0$ ves $\mathbb R^3$).
- **$\vec d\ne\vec0$:** $\vec x=t\vec d$, pogoj $t\,\vec a\cdot\vec d=0$.
  - $\vec a\cdot\vec d=|\vec a|^2-2\,\vec a\cdot\vec b=0$: **$\vec x=t(\vec a-2\vec b)$**.
  - sicer **$\vec x=\vec0$**.

(Pri $\vec a=\vec0$, $\vec b\ne\vec0$ to da $\vec x=t\vec b$.)

### 15. (2014/15, 1.) $\vec a\times(\vec x+\vec y)=\vec y$, $\vec a\times(\vec x\times\vec y)=\vec y$
**$\vec a=\vec0$:** prva da $\vec y=\vec0$, druga je tedaj izpolnjena. **$\vec y=\vec0$, $\vec x$ poljuben.**
**$\vec a\ne\vec0$.** Iz prve je $\vec y\perp\vec a$. Druga po BAC−CAB: $(\vec a\cdot\vec y)\vec x-(\vec a\cdot\vec x)\vec y=\vec y$, torej $\vec y(1+\vec a\cdot\vec x)=\vec0$.
- **$\vec y=\vec0$:** prva da $\vec a\times\vec x=\vec0$, **$\vec x=t\vec a$**.
- **$\vec a\cdot\vec x=-1$:** $\vec x=-\frac{\vec a}{|\vec a|^2}+\vec u$, $\vec u\perp\vec a$ poljuben. Prva enačba: $\vec y-\vec a\times\vec y=\vec a\times\vec x$, to je izrek 3.3 z $-\vec a$ in desno stranjo $\vec w=\vec a\times\vec x=\vec a\times\vec u$:
  $\vec y=\dfrac{\vec w+(\vec a\cdot\vec w)\vec a+\vec a\times\vec w}{1+|\vec a|^2}$, kjer $\vec a\cdot\vec w=0$ in $\vec a\times\vec w=\vec a\times(\vec a\times\vec u)=-|\vec a|^2\vec u$.
  **$\vec y=\dfrac{\vec a\times\vec u-|\vec a|^2\vec u}{1+|\vec a|^2}$.** Preizkus: $\vec a\cdot\vec y=0$ ✓, druga enačba velja, ker $\vec a\cdot\vec y=0$ in $\vec a\cdot\vec x=-1$ ✓.

---

## C. Teoretične naloge

**16.–18.** Glej izreke 3.1–3.3 v lekciji.

**19.**
- a) **N.** $\vec a=\vec b=(1,0,0)$: $\vec a\times\vec x\perp\vec a$, ne more biti $\vec a$. Pogoj je $\vec a\cdot\vec b=0$.
- b) **P.** $\vec x\times\vec a=\vec0$ da $\vec x=t\vec a$, nato $t|\vec a|^2=0$.
- c) **P.** Enačba je homogena in linearna v $\vec x$: vsota in večkratnik rešitev sta rešitev, $\vec0$ je rešitev.
- d) **N.** Izrek 3.3: rešitev je vedno natanko ena.
- e) **N.** $\vec i\times(\vec i\times\vec j)=-\vec j$, $(\vec i\times\vec i)\times\vec j=\vec0$.
- f) **P.** $|\vec u|^2=\vec u\cdot(\vec u\times\vec v)=0$.
