---
predmet: Algebra 1
tags: [algebra, plonk-listek]
---
# Plonk listek (Algebra 1, 1. kolokvij)

← [[algebra/Algebra|Algebra]]

Gradi se sproti: vsaka lekcija doda svoje formule in recepte, napake iz [[algebra/Dnevnik napak|Dnevnika napak]] pa pravila. Če je na kolokviju listek dovoljen, iz tega naredimo A4 za tisk. Brez rešenih primerov z vaj in kolokvijev; samo formule, recepti in triki.

---

## Vektorji in točke
$\overrightarrow{AB}=\vec r_B-\vec r_A$
$T$ na premici $AB$: $\vec r_T=(1-t)\vec r_A+t\vec r_B$ (daljica: $t\in[0,1]$)
$AT:TB=m:n$: $\vec r_T=\dfrac{n\vec r_A+m\vec r_B}{m+n}$
Razpolovišče: $\dfrac{\vec r_A+\vec r_B}2$
Težišče trikotnika: $\dfrac{\vec r_A+\vec r_B+\vec r_C}3$ (deli težiščnice $2:1$ od oglišča)
Težišče tetraedra: $\dfrac{\vec r_A+\vec r_B+\vec r_C+\vec r_D}4$
$X$ v ravnini $EFG$: $\vec r_X=\alpha\vec r_E+\beta\vec r_F+\gamma\vec r_G$, $\alpha+\beta+\gamma=1$
Paralelogram $ABCD$: $\overrightarrow{AB}=\overrightarrow{DC}$
Pravilni šestkotnik ($\vec x=\overrightarrow{AB}$, $\vec y=\overrightarrow{BC}$): $\overrightarrow{CD}=\vec y-\vec x$, $\overrightarrow{AD}=2\vec y$

**Recept: razmerje presečišča.** Baza ($\vec a,\vec b$ ali $\vec a,\vec b,\vec c$) → presečišče na dva načina ($\lambda$, $\mu$) → primerjaj koeficiente (neodvisnost) → $AS:SX=\lambda:(1-\lambda)$.
**Recept: točka v ravnini v prostoru.** $\lambda\overrightarrow{AT}=\alpha\overrightarrow{AE}+\beta\overrightarrow{AF}+\gamma\overrightarrow{AG}$ → izrazi $\alpha,\beta,\gamma$ z $\lambda$ → $\alpha+\beta+\gamma=1$.
Razmerje ploščin v bazi $\vec a,\vec b$: $\dfrac{p_{PQR}}{p_{ABC}}=\left|\det\big(\overrightarrow{PQ},\overrightarrow{PR}\big)\right|$ (koordinate v bazi $\overrightarrow{AB},\overrightarrow{AC}$)
Prostornina piramide s skupnim vrhom $D$: $\dfrac{V_{EFGD}}{V_{ABCD}}=\dfrac{DE}{DA}\cdot\dfrac{DF}{DB}\cdot\dfrac{DG}{DC}$

## Produkti
$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$
$\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi$
$\vec a\perp\vec b\iff\vec a\cdot\vec b=0$
Projekcija $\vec b$ na $\vec a$: $\dfrac{\vec a\cdot\vec b}{\vec a\cdot\vec a}\,\vec a$
$\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$
$|\vec a\times\vec b|=|\vec a||\vec b|\sin\varphi$ = ploščina paralelograma
Ploščina trikotnika $ABC$: $\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$
$\vec a\times\vec b=\vec0\iff\vec a\parallel\vec b$
$[\vec a,\vec b,\vec c]=(\vec a\times\vec b)\cdot\vec c=\det(\vec a,\vec b,\vec c)$
$[\vec a,\vec b,\vec c]=[\vec b,\vec c,\vec a]=[\vec c,\vec a,\vec b]=-[\vec b,\vec a,\vec c]$
Paralelepiped: $V=|[\vec a,\vec b,\vec c]|$; tetraeder: $V=\frac16|[\vec a,\vec b,\vec c]|$
$[\vec a,\vec b,\vec c]=0\iff$ komplanarni (linearno odvisni)

## Identitete
$\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$ (»BAC − CAB«)
$(\vec a\times\vec b)\times\vec c=(\vec a\cdot\vec c)\vec b-(\vec b\cdot\vec c)\vec a$
$(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$
$|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$
$(\vec a\times\vec b)\times(\vec c\times\vec d)=[\vec a,\vec b,\vec d]\,\vec c-[\vec a,\vec b,\vec c]\,\vec d$
$\vec a\cdot(\vec a\times\vec x)=0$
$\vec a\times\vec a=\vec0$
Če $\vec a,\vec b$ nista vzporedna, je $\{\vec a,\vec b,\vec a\times\vec b\}$ baza $\mathbb R^3$.

## Vektorske enačbe
$\vec a\times(\vec a\times\vec x)=(\vec a\cdot\vec x)\vec a-|\vec a|^2\vec x$
$\vec a\times(\vec b\times\vec x)=(\vec a\cdot\vec x)\vec b-(\vec a\cdot\vec b)\vec x$
$(\vec a\times\vec x)\times\vec b=(\vec a\cdot\vec b)\vec x-(\vec x\cdot\vec b)\vec a$
$\vec a\times(\vec a\times\vec b)=(\vec a\cdot\vec b)\vec a-|\vec a|^2\vec b$
$\vec b\times(\vec a\times\vec b)=|\vec b|^2\vec a-(\vec a\cdot\vec b)\vec b$
$\vec x=\alpha\vec a+\beta\vec b+\gamma\,\vec a\times\vec b$:
$\vec x\cdot\vec a=\alpha|\vec a|^2+\beta\,\vec a\cdot\vec b$
$\vec x\cdot\vec b=\alpha\,\vec a\cdot\vec b+\beta|\vec b|^2$
$\vec x\cdot(\vec a\times\vec b)=\gamma|\vec a\times\vec b|^2$
$\vec a\times\vec x=\beta\,\vec a\times\vec b+\gamma\big((\vec a\cdot\vec b)\vec a-|\vec a|^2\vec b\big)$
$\vec b\times\vec x=-\alpha\,\vec a\times\vec b+\gamma\big(|\vec b|^2\vec a-(\vec a\cdot\vec b)\vec b\big)$
$\vec a\times\vec x=\vec b$ ($\vec a\ne\vec0$): rešljiva $\iff\vec a\cdot\vec b=0$; $\vec x=\dfrac{\vec b\times\vec a}{|\vec a|^2}+t\vec a$
$\vec x+\vec a\times\vec x=\vec b$: $\vec x=\dfrac{\vec b+(\vec a\cdot\vec b)\vec a-\vec a\times\vec b}{1+|\vec a|^2}$
$\vec u=\vec u\times\vec v\Rightarrow\vec u=\vec0$

**Recept: vektorska enačba.**
1. Pogoji: neničelna? enotska? kot → $\vec a\cdot\vec b$ in $|\vec a\times\vec b|^2$ takoj.
2. Triki: $\cdot\,\vec a$ ubije $\vec a\times\vec x$; $\cdot\,\vec x$ ubije $\vec x\times\vec v$; $\vec a\times$ + BAC−CAB; leva $\perp\vec a$ in desna $\parallel\vec a$ ⟹ obe $\vec0$.
3. $\vec a\nparallel\vec b$: nastavek $\alpha\vec a+\beta\vec b+\gamma\,\vec a\times\vec b$, primerjaj koeficiente, ne deli z izrazom, ki je lahko $0$.
4. $\vec a\parallel\vec b$ posebej: $\vec b=\lambda\vec a$, $\vec x=s\vec a+\vec u$, $\vec u\perp\vec a$.
5. Odgovor po primerih; homogena enačba ima vedno rešitev $\vec0$; preizkus z vstavljanjem.

## Analitična geometrija (dopolnim v L4–L5)
Ravnina: $(\vec r-\vec r_0)\cdot\vec n=0$, $ax+by+cz=d$, $\vec n=(a,b,c)$
Premica: $\vec r=\vec r_0+t\vec s$, $\dfrac{x-x_0}{s_1}=\dfrac{y-y_0}{s_2}=\dfrac{z-z_0}{s_3}$
Točka–ravnina: $d=\dfrac{|ax_T+by_T+cz_T-d|}{\sqrt{a^2+b^2+c^2}}$
Točka–premica: $d=\dfrac{|(\vec r_T-\vec r_0)\times\vec s|}{|\vec s|}$
Mimobežnici: $d=\dfrac{|[\vec r_2-\vec r_1,\vec s_1,\vec s_2]|}{|\vec s_1\times\vec s_2|}$
Pravokotna projekcija smeri $\vec s$ na ravnino z normalo $\vec n$: $\vec s-\dfrac{\vec s\cdot\vec n}{\vec n\cdot\vec n}\vec n$

## Algebrske strukture (dopolnim v L6–L7)
Podgrupa (kriterij): $H\ne\emptyset$, $a,b\in H\Rightarrow ab^{-1}\in H$
Homomorfizem: $f(ab)=f(a)f(b)$; $f(e)=e'$; $f(a^{-1})=f(a)^{-1}$
$f$ injektiven $\iff\ker f=\{e\}$
$(ab)^{-1}=b^{-1}a^{-1}$
Red permutacije = lcm dolžin disjunktnih ciklov
$\operatorname{sgn}$ $k$-cikla $=(-1)^{k-1}$
$\tau(a_1\dots a_k)\tau^{-1}=(\tau(a_1)\dots\tau(a_k))$
Trik za operacije: $a+b+ab=(1+a)(1+b)-1$ (prenesi na znano grupo)

## Vektorski prostori (dopolnim v L8)
Podprostor: $0\in W$ in $\alpha x+\beta y\in W$
$\dim(U+V)=\dim U+\dim V-\dim(U\cap V)$
