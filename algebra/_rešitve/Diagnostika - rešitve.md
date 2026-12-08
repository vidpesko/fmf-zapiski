---
predmet: Algebra 1
tags: [algebra, rešitve]
---
# Diagnostika: rešitve

← [[algebra/Diagnostika|Diagnostika]]

---

### 1. (tip B)
Baza: $\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AC}$ (linearno neodvisna).
- $\overrightarrow{AD}=\vec a+\tfrac13(\vec b-\vec a)=\tfrac23\vec a+\tfrac13\vec b$
- $\overrightarrow{AE}=\tfrac12\vec b$

$S$ na $AD$: $\overrightarrow{AS}=\lambda\overrightarrow{AD}=\tfrac{2\lambda}3\vec a+\tfrac\lambda3\vec b$.
$S$ na $BE$: $\overrightarrow{AS}=\overrightarrow{AB}+\mu\overrightarrow{BE}=\vec a+\mu(\tfrac12\vec b-\vec a)=(1-\mu)\vec a+\tfrac\mu2\vec b$.

Ker sta $\vec a,\vec b$ linearno neodvisna, se koeficienta ujemata:
$\tfrac{2\lambda}3=1-\mu$
$\tfrac\lambda3=\tfrac\mu2$

Iz druge $\mu=\tfrac{2\lambda}3$, v prvo: $\tfrac{4\lambda}3=1$, torej $\lambda=\tfrac34$, $\mu=\tfrac12$.

**$AS:SD=3:1$, $BS:SE=1:1$.**

---

### 2.
$\overrightarrow{AB}=(1,1,2)$, $\overrightarrow{AC}=(-1,2,1)$, $\overrightarrow{AD}=(0,1,-1)$.

**a)** $\overrightarrow{AB}\cdot\overrightarrow{AC}=-1+2+2=3$, $|\overrightarrow{AB}|=|\overrightarrow{AC}|=\sqrt6$.
$\cos\alpha=\frac{3}{6}=\frac12$, **$\alpha=60^\circ$**.

**b)** $\overrightarrow{AB}\times\overrightarrow{AC}=(1\cdot1-2\cdot2,\ 2\cdot(-1)-1\cdot1,\ 1\cdot2-1\cdot(-1))=(-3,-3,3)$, dolžina $3\sqrt3$.
**$p=\tfrac12\cdot3\sqrt3=\tfrac{3\sqrt3}2$.**

**c)** $[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]=(-3,-3,3)\cdot(0,1,-1)=-6$.
**$V=\tfrac16\lvert-6\rvert=1$.**

---

### 3. (tip A)
**Recept:** enačbo pomnoži skalarno z $\vec a$ (dobiš $\vec a\cdot\vec x$), nato vektorsko z $\vec a$ (dobiš $\vec a\times\vec x$), in vstavi nazaj.

1. Skalarno z $\vec a$: $\vec a\cdot\vec x+\underbrace{\vec a\cdot(\vec a\times\vec x)}_{=0}=\vec a\cdot\vec b$, torej $\vec a\cdot\vec x=\vec a\cdot\vec b$.
2. Vektorsko z $\vec a$ (z leve): $\vec a\times\vec x+\vec a\times(\vec a\times\vec x)=\vec a\times\vec b$.
   Dvojni produkt: $\vec a\times(\vec a\times\vec x)=(\vec a\cdot\vec x)\vec a-(\vec a\cdot\vec a)\vec x=(\vec a\cdot\vec b)\vec a-\vec x$.
   Torej $\vec a\times\vec x=\vec a\times\vec b-(\vec a\cdot\vec b)\vec a+\vec x$.
3. Iz prvotne enačbe je $\vec a\times\vec x=\vec b-\vec x$. Izenačimo:
   $\vec b-\vec x=\vec a\times\vec b-(\vec a\cdot\vec b)\vec a+\vec x$

$$\vec x=\tfrac12\big(\vec b+(\vec a\cdot\vec b)\vec a-\vec a\times\vec b\big)$$

To je edina možna rešitev (izpeljali smo jo iz enačbe). **Preizkus** (nujen, ker smo izpeljali le nujni pogoj): vstavimo, upoštevamo $\vec a\times\vec a=0$ in $\vec a\times(\vec a\times\vec b)=(\vec a\cdot\vec b)\vec a-\vec b$:
$\vec a\times\vec x=\tfrac12\big(\vec a\times\vec b-(\vec a\cdot\vec b)\vec a+\vec b\big)$, in $\vec x+\vec a\times\vec x=\tfrac12(2\vec b)=\vec b$ ✓.

Rešitev je natanko ena.

---

### 4. (tip C)
$p$: točka $(1,-1,0)$, smer $\vec s=(2,1,1)$. $\Sigma$: normala $\vec n=(1,1,-1)$.

**a)** $(1+2t,\,-1+t,\,t)$ vstavimo v $\Sigma$: $1+2t-1+t-t=2t=3$, $t=\tfrac32$.
**$P=(4,\tfrac12,\tfrac32)$.**

**b)** Projekcija gre skozi $P$ (ker $p$ seka $\Sigma$), smer je projekcija $\vec s$ na ravnino:
$\vec s'=\vec s-\frac{\vec s\cdot\vec n}{\vec n\cdot\vec n}\vec n=(2,1,1)-\tfrac23(1,1,-1)=\tfrac13(4,1,5)$.
**$p':\ \frac{x-4}{4}=\frac{y-\frac12}{1}=\frac{z-\frac32}{5}$.** Preveri: $(4,1,5)\cdot\vec n=4+1-5=0$ ✓.

(Drug način: ravnina $\Pi$ skozi $p$, pravokotna na $\Sigma$, ima normalo $\vec s\times\vec n$; $p'=\Pi\cap\Sigma$.)

**c)** $\vec r_T-\vec r_0=(0,3,3)$, $(0,3,3)\times(2,1,1)=(0,6,-6)$, dolžina $6\sqrt2$; $|\vec s|=\sqrt6$.
**$d=\frac{6\sqrt2}{\sqrt6}=2\sqrt3$.**

---

### 5. (tip E)
Trik: $a\circ b=(1+a)(1+b)-1$.

**a)** $a\circ b=-1\iff(1+a)(1+b)=0\iff a=-1$ ali $b=-1$. Za $a,b\in G$ to ni res, torej $a\circ b\in G$.

**b)** Da.
- Asociativnost: $(a\circ b)\circ c=(1+a)(1+b)(1+c)-1=a\circ(b\circ c)$.
- Enota: $e=0$ ($a\circ0=a$).
- Inverz: $(1+a)(1+a')=1\Rightarrow a'=\frac1{1+a}-1=-\frac a{1+a}\in G$ (ker $\frac1{1+a}\ne0$).
- Komutativna: $a\circ b=b\circ a$ (simetrično).

**c)** $f$ je bijekcija $G\to\mathbb R\setminus\{0\}$ (inverz $y\mapsto y-1$) in
$f(a\circ b)=(1+a)(1+b)=f(a)f(b)$. Torej izomorfizem. (S tem dobiš b) zastonj: $(G,\circ)$ je »prenesena« grupa $(\mathbb R\setminus\{0\},\cdot)$.)

---

### 6. (tip E)
**a)** $1\to4\to3\to1$, $2\to6\to2$, $5\to7\to5$:
**$\sigma=(1\,4\,3)(2\,6)(5\,7)$.** Red $=\operatorname{lcm}(3,2,2)=6$. Parnost: 3-cikel je sod (2 transpoziciji), dve transpoziciji sta sodi, skupaj **soda**.

**b)** $\sigma^{-1}=(1\,3\,4)(2\,6)(5\,7)$ (cikle obrneš).
$\sigma^{100}$: disjunktni cikli komutirajo, $(1\,4\,3)^{100}=(1\,4\,3)^{1}$ (ker $100\equiv1\pmod3$), $(2\,6)^{100}=(5\,7)^{100}=\mathrm{id}$.
**$\sigma^{100}=(1\,4\,3)$.**

**c)** Pravilo: $\tau(a_1\,a_2\dots a_k)\tau^{-1}=(\tau(a_1)\,\tau(a_2)\dots\tau(a_k))$. Cikle zapišeš enega pod drugega:
$(1\,4\,3)(2\,6)(5\,7)$
$(1\,2\,3)(4\,5)(6\,7)$
Torej $\tau$: $1\mapsto1$, $4\mapsto2$, $3\mapsto3$, $2\mapsto4$, $6\mapsto5$, $5\mapsto6$, $7\mapsto7$:
**$\tau=(2\,4)(5\,6)$.** (Rešitev ni enolična.)

---

### 7. (tip D)
Za $a,b\in G$: $(ab)^2=e$, zato $ab=(ab)^{-1}=b^{-1}a^{-1}$. Ker je $a^2=e$, je $a^{-1}=a$, in enako $b^{-1}=b$. Torej $ab=ba$. ∎

---

### 8. (teorija)
**a)** $\emptyset\ne H\subseteq G$ je **podgrupa**, če je $H$ zaprta za operacijo ($a,b\in H\Rightarrow ab\in H$) in za inverze ($a\in H\Rightarrow a^{-1}\in H$). Ekvivalentno (kriterij): $H\ne\emptyset$ in $a,b\in H\Rightarrow ab^{-1}\in H$.

**b)** $f:(G,\cdot)\to(H,*)$ je **homomorfizem**, če $f(ab)=f(a)*f(b)$ za vse $a,b\in G$. **Jedro** $\ker f=\{a\in G\mid f(a)=e_H\}$. (Izrek: $f$ injektiven $\iff\ker f=\{e_G\}$.)

---

### 9. (tip F)
**a)** $U$: prosta $x_1,x_2$; $x_3=x_1+x_2$, $x_4=x_2$. Baza $\{(1,0,1,0),(0,1,1,1)\}$, $\dim U=2$.
$V$: $(1,2,1,1)=(1,1,0,0)+(0,1,1,1)$, prva dva sta neodvisna. Baza $\{(1,1,0,0),(0,1,1,1)\}$, $\dim V=2$.

**b)** Splošen element $V$: $\alpha(1,1,0,0)+\beta(0,1,1,1)=(\alpha,\alpha+\beta,\beta,\beta)$. Pogoja $U$:
$\alpha+(\alpha+\beta)-\beta=2\alpha=0$ in $(\alpha+\beta)-\beta=\alpha=0$.
Torej $\alpha=0$: **$U\cap V=\operatorname{Lin}\{(0,1,1,1)\}$**, dimenzija 1. (Potem $\dim(U+V)=2+2-1=3$.)
