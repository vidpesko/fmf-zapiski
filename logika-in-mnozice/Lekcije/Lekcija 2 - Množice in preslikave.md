---
predmet: Logika in množice
tags: [lmn, lekcija]
dan: 2
učbenik: pogl. 1, 2.1–2.4
---
# Lekcija 2: Množice in preslikave

**Cilj:** razumeti gradnike, iz katerih so sestavljene skoraj vse kolokvijske naloge: $A\times B$, $A+B$, $B^A$, $1$, $2$ in preslikave med njimi. Brez tega ne gre ne izomorfizmov (lekcija 3) ne dokazov (lekcija 5).

Čas: ~2,5 h (60 min branje, 90 min naloge). Vir: učbenik `lmn.pdf`, pogl. 1 in 2.1–2.4. Rešitve: [[Lekcija 2 - rešitve]] in uradne `LMN-vaje-1-rešitve.pdf`.

**Ponovitev iz lekcije 1 (15 min, na začetku):** reši 3. in 5. nalogo iz [[Lekcija 1 - Izjavni račun in resničnostne tabele]] še enkrat, brez pogleda v rešitve.

---

## 1. Množice

- **Ekstenzionalnost**: množici sta enaki, če imata iste elemente. Zato $\{1,2\}=\{2,1,1\}$: vrstni red in ponavljanje nista pomembna.
- $x\in A$ pomeni »$x$ je element $A$«. $A\subseteq B$ pomeni »vsak element $A$ je tudi v $B$«. Ne zamenjuj: $1\in\{1,2\}$, a $\{1\}\subseteq\{1,2\}$.
- **Prazna množica** $\emptyset$ nima elementov.
- **Standardni enojec** $1=\{()\}$: ima natanko en element, ki ga pišemo $()$ (»prazna terica«).
- **Standardni dvojec** $2=\{\top,\bot\}$: resnica in neresnica.
- **Unija** $A\cup B$: elementi, ki so v $A$ ali v $B$ (skupni štejejo enkrat).

---

## 2. Preslikave

Preslikava $f: A\to B$ ima tri sestavine:
1. **domeno** $A$,
2. **kodomeno** $B$,
3. **prirejanje**, ki je
   - **celovito**: vsak $x\in A$ dobi vrednost,
   - **enolično**: vsak $x\in A$ dobi **natanko eno** vrednost $f(x)\in B$.

»**Dobro definirana**« pomeni, da so vsi trije pogoji izpolnjeni.

**Zgled.** »Številu $n\in\mathbb N$ priredi njegov največji delitelj.« Pri LMN je $0\in\mathbb N$. Vsako število deli $0$, zato $0$ nima največjega delitelja: prirejanje ni celovito, $f$ **ni dobro definirana**. (vaje 1.2)

### Funkcijski predpis
Preslikavo pišemo z $\mapsto$:
$$f:\mathbb R\to\mathbb R,\quad f(x) := x^2 \qquad\text{ali brez imena:}\qquad (x\mapsto x^2).$$
Spremenljivka $x$ je **vezana**: $(x\mapsto x^2)$ in $(t\mapsto t^2)$ sta ista preslikava.

**Uporaba** (vstavljanje): $(x\mapsto x^2)(3) = 3^2 = 9$. Zamenjaš vsak $x$ na desni z argumentom.

**Kosoma podan predpis** mora biti celovit (primeri pokrijejo vse) in enoličen (kjer se primeri prekrivajo, dajo isto vrednost). Npr. $\min(x,y) = x$, če $x\le y$, in $y$, če $y\le x$: pri $x=y$ oba primera data isto, zato je v redu.

### Ekstenzionalnost preslikav
$f,g: A\to B$ sta **enaki**, če $f(x)=g(x)$ za **vsak** $x\in A$. To je glavno orodje pri izomorfizmih: »Naj bo $x\in A$. Izračunajmo $f(x)$ in $g(x)$ …«

### Posebne preslikave
- **Identiteta** $\mathrm{id}_A: A\to A$, $x\mapsto x$.
- **Konstantna** $\mathrm{k}_b: A\to B$, $x\mapsto b$.
- **Kompozicija** $g\circ f: A\to C$ za $f:A\to B$, $g:B\to C$: $(g\circ f)(x) = g(f(x))$. **Najprej $f$, potem $g$** (bere se od desne).

---

## 3. Zmnožek $A\times B$

Elementi so **urejeni pari** $(a,b)$ z $a\in A$, $b\in B$. Velja $(a,b)=(a',b') \iff a=a'$ in $b=b'$.
- Projekciji: $\mathrm{pr}_1(a,b)=a$, $\mathrm{pr}_2(a,b)=b$.
- Preslikavo iz zmnožka pišemo kar $(x,y)\mapsto\dots$
- Pozor: $((1,2),3)\in(\mathbb N\times\mathbb N)\times\mathbb N$, $(1,(2,3))\in\mathbb N\times(\mathbb N\times\mathbb N)$, $(1,2,3)\in\mathbb N\times\mathbb N\times\mathbb N$ so **trije različni** elementi treh različnih množic.

## 4. Vsota $A+B$

Kot unija, a elementi se **nikoli ne prekrivajo**, ker jih označimo:
- $\mathrm{in}_1(a)$ za $a\in A$ (»prišel iz leve«),
- $\mathrm{in}_2(b)$ za $b\in B$ (»prišel iz desne«).

$\mathrm{in}_1(a)\ne\mathrm{in}_2(b)$ vedno, tudi če $a=b$.
**Zgled.** $\{a,b\}+\{a,c\} = \{\mathrm{in}_1 a,\ \mathrm{in}_1 b,\ \mathrm{in}_2 a,\ \mathrm{in}_2 c\}$ (4 elementi), medtem ko $\{a,b\}\cup\{a,c\}=\{a,b,c\}$ (3 elementi).

**Preslikava iz vsote se vedno poda po dveh primerih:**
$$h: A+B\to C,\qquad h(\mathrm{in}_1(x)) := \dots,\qquad h(\mathrm{in}_2(y)) := \dots$$
Če manjka en primer, $h$ ni celovita. To je najpogostejša napaka pri izomorfizmih.

**Posebni primeri:** $A+1$ je »$A$ in še en dodaten element $\mathrm{in}_2(())$«. To se pojavi v kolokvijih 2018, 2019, 2021, 2023.

## 5. Eksponent $B^A$

$B^A$ je **množica vseh preslikav** $A\to B$. Torej $f\in B^A$ pomeni isto kot $f:A\to B$.

**Zgled.** $\{a,b\}^{\{1,2\}}$ ima 4 elemente: $(1\mapsto a, 2\mapsto a)$, $(1\mapsto a,2\mapsto b)$, $(1\mapsto b,2\mapsto a)$, $(1\mapsto b,2\mapsto b)$.

Robni primeri (pomembni!):
- $A^\emptyset$ ima **en** element: prazno preslikavo (nič ni treba prirediti).
- $\emptyset^A$ je prazna, če $A\ne\emptyset$ (ni kam slikati).
- $1^A$ ima **en** element: $x\mapsto()$.
- $A^1$ ima toliko elementov kot $A$: preslikava $1\to A$ je določena z eno vrednostjo $h(())$.
- $2^A$: preslikava $A\to2$ vsakemu $x$ pove »da« ali »ne«, kar je isto kot izbrati podmnožico $A$.

### Zakaj »aritmetika«
Množice $A\times B$, $A+B$, $B^A$, $1$, $2$ so poimenovane po računskih operacijah, ker se **število elementov** obnaša natanko tako. Za končne množice ($|A|$ = število elementov):

| množica | število elementov | zakaj |
|---|---|---|
| $A\times B$ | $\lvert A\rvert\cdot\lvert B\rvert$ | za vsak $a$ (izbir $\lvert A\rvert$) izberemo še $b$ (izbir $\lvert B\rvert$) |
| $A+B$ | $\lvert A\rvert+\lvert B\rvert$ | elementi $\mathrm{in}_1(a)$ in $\mathrm{in}_2(b)$ se nikoli ne prekrivajo |
| $B^A$ | $\lvert B\rvert^{\lvert A\rvert}$ | preslikava za **vsak** element $A$ izbere eno vrednost iz $B$ |
| $1$, $2$, $\emptyset$ | $1$, $2$, $0$ | |

**Zgled.** $A=\{a,b,c\}$, $B=\{x,y\}$.
- $A\times B$: $(a,x),(a,y),(b,x),(b,y),(c,x),(c,y)$, torej $3\cdot2=6$.
- $A+B$: $\mathrm{in}_1(a),\mathrm{in}_1(b),\mathrm{in}_1(c),\mathrm{in}_2(x),\mathrm{in}_2(y)$, torej $3+2=5$.
- $B^A$: preslikava $f:A\to B$ je določena s trojico $(f(a),f(b),f(c))$, vsaka komponenta je $x$ ali $y$: $2\cdot2\cdot2=2^3=8$.
- $A^B$: preslikava $B\to A$ je določena s parom $(f(x),f(y))$: $3^2=9$.

Pozor: v $B^A$ je **domena $A$ v eksponentu**. Število je (velikost kodomene)$^{\text{(velikost domene)}}$.

**Zakaj vsota potrebuje oznaki $\mathrm{in}_1,\mathrm{in}_2$:** pri uniji bi se skupni elementi šteli enkrat ($\{x\}\cup\{x\}=\{x\}$ ima 1 element). V vsoti pa $\{x\}+\{x\}=\{\mathrm{in}_1(x),\mathrm{in}_2(x)\}$ ima 2. Zato vedno $|A+B|=|A|+|B|$.

**Robni primeri** (dobro preveriti, pridejo v dokazih):
- $|1^A|=1^{|A|}=1$: v $1$ gre **ena sama** preslikava, $x\mapsto()$.
- $|A^\emptyset|=|A|^0=1$: iz $\emptyset$ gre ena sama preslikava (prazna).
- $|\emptyset^A|=0^{|A|}=0$, če $A\ne\emptyset$: nimamo kam poslati elementov $A$.
- $|2^A|=2^{|A|}$: preslikava $A\to2$ za vsak element pove »da/ne«, torej je to **podmnožica** $A$.

**Računska pravila postanejo izomorfizmi.** Vsako pravilo iz srednje šole ima »množično« različico:

| aritmetika | množice (lekcija 3) |
|---|---|
| $a\cdot b=b\cdot a$ | $A\times B\cong B\times A$ |
| $a\cdot1=a$ | $A\times1\cong A$ |
| $a\cdot(b+c)=a\cdot b+a\cdot c$ | $A\times(B+C)\cong A\times B+A\times C$ |
| $a^2=a\cdot a$ | $A^2\cong A\times A$ |
| $c^{a+b}=c^a\cdot c^b$ | $C^{A+B}\cong C^A\times C^B$ |
| $(c^b)^a=c^{a\cdot b}$ | $(C^B)^A\cong C^{A\times B}$ |

Enako število elementov **ni dokaz** izomorfizma (za neskončne množice štetje ne pomaga, na kolokviju pa zahtevajo predpis $f$ in $g$). Je pa odlična **kontrola**: preden začneš z nalogo tipa B, preštej obe strani za majhne množice (npr. $|A|=2$, $|B|=3$). Če se števili ne ujemata, si narobe prebral nalogo. Štetje ti pogosto tudi namigne, kako mora izgledati $f$ (npr. $3^2$ elementov = par vrednosti).

---

## 6. Preslikave višjega reda

Preslikava lahko sprejme ali vrne preslikavo. **Gnezdeni predpis:**
$$\mathrm{k}: B\to B^A,\qquad b\mapsto (a\mapsto b)$$
sprejme $b$ in vrne konstantno preslikavo.
$$\mathrm{ev}_\pi: \mathbb R^{\mathbb R}\to\mathbb R,\qquad f\mapsto f(\pi)$$
sprejme preslikavo in vrne število.

**Računanje:** vstavljaj korak za korak in **preimenuj vezane spremenljivke**, da se ne pomešajo.
$$(f\mapsto f(0)+f(1))\,(x\mapsto 3-2x) = (x\mapsto 3-2x)(0) + (x\mapsto3-2x)(1) = 3+1=4.$$

**Kam spada element?** Vprašaj se »kaj sprejme, kaj vrne«:
- $(x\mapsto x^2)$ sprejme realno, vrne realno: $\in\mathbb R^{\mathbb R}$.
- $(f\mapsto f(\pi))$ sprejme $f\in\mathbb R^{\mathbb R}$, vrne realno: $\in\mathbb R^{(\mathbb R^{\mathbb R})}$.
- $(x\mapsto(y\mapsto x\cdot y))$ sprejme realno, vrne preslikavo $\mathbb R\to\mathbb R$: $\in(\mathbb R^{\mathbb R})^{\mathbb R}$.

---

## Naloge (90 min)

Najprej poskusi brez pomoči. Napake zapiši v [[Dnevnik napak]].

**Iz vaj 1** (rešitve v [[Lekcija 2 - rešitve]]):

1. *(vaje 1.1)* Naj bo $A=\{1,2,3\}$, $B=\{\heartsuit,\diamondsuit\}$, $C=\{\star\}$. Zapiši kakšen element vsake od množic:
   - a) $B$
   - b) $1\times B$
   - c) $(A\times B)\times C$
   - d) $A\times(B\times C)$
   - e) $A\times B\times C$
   - f) $A\times(B+C)$
   - g) $A\times B+A\times C$
   - h) $A^B$
   - i) $A^\emptyset$
   - j) $(A+C)^B$
   - k) $C^{A+B}$
2. *(vaje 1.2)* Preslikava $f$ ima domeno $\mathbb N$, kodomeno $\mathbb N$ in prirejanje »številu priredimo njegov največji delitelj«. Koliko je $f(666)$? Ali je $f$ dobro definirana? (Pri LMN je $0\in\mathbb N$.)
3. *(vaje 1.3)* Naj bo $\min:\mathbb R\times\mathbb R\to\mathbb R$, $\min(x,y) = x$, če $x\le y$, in $\min(x,y)=y$, če $y\le x$. Vstavi argument $(\pi,\sqrt[3]{31})$ in izračunaj rezultat.
4. *(vaje 1.4)* Naj bo $F:\mathbb R^{\mathbb R}\to\mathbb R$, $F: f\mapsto\min\bigl(f(0),f(1)\bigr)$. Vstavi argument $(x\mapsto 3-2x)$ in izračunaj rezultat.
5. *(vaje 1.5)* Naj bosta $\psi,\theta:\mathbb N^{\mathbb N}\to\mathbb N^{\mathbb N}$:
   $$\psi: f\mapsto\bigl(n\mapsto f(n)+f(f(n))\bigr),\qquad \theta: g\mapsto\bigl(k\mapsto g(k^2)\bigr).$$
   Izračunaj $\theta\bigl(\psi(x\mapsto 2x+1)\bigr)(7)$ in $\psi\bigl(\theta(x\mapsto 2x+1)\bigr)(7)$.
6. *(vaje 1.6)* Naj bo $A$ množica.
   - a) Koliko je preslikav $A\to 1$?
   - b) Koliko je preslikav $1\to A$?
7. *(vaje 1.7)* Zapiši kak funkcijski predpis za funkcijo z dano domeno in kodomeno ($A,B,C$ so poljubne množice):
   - a) $A\times A\to A\times A\times A$
   - b) $C^A\to C^{A\times B}$
   - c) Zapiši tri predpise $A^A\to A^A$. Ali določajo različne preslikave?

**Dodatne** (rešitve v [[Lekcija 2 - rešitve]]):

8. Koliko elementov ima: $2\times 2\times 2$, $2+2+2$, $2^3$ (kjer $3=\{0,1,2\}$), $3^2$, $1^{\mathbb N}$, $\emptyset^\emptyset$, $(1+1)^{\emptyset}$?
9. Ali je predpis dobro definiran? Če ni, zakaj ne?
   - a) $f:\mathbb Q\to\mathbb Z$, $f(\tfrac{m}{n}) := m$.
   - b) $g: \mathbb N+\mathbb N\to\mathbb N$, $g(\mathrm{in}_1(n)) := 2n$, $g(\mathrm{in}_2(n)) := 2n+1$.
   - c) $h: \mathbb R\to\mathbb R$, $h(x):=1$, če $x\ge0$, in $h(x):=-1$, če $x\le0$.
   - d) $k: A\times(B+C)\to A\times B$, $k(a,\mathrm{in}_1(b)) := (a,b)$.
10. Vsakemu elementu pripiši množico, ki ji pripada: $\mathbb R$, $\mathbb R\times\mathbb R$, $\mathbb R+\mathbb R$, $\mathbb R^{\mathbb R}$, $\mathbb R^{\mathbb R+\mathbb R}$, $\mathbb R^{(\mathbb R^{\mathbb R})}$, $(\mathbb R^{\mathbb R})^{\mathbb R}$.
   $\pi$ · $(x\mapsto\pi)$ · $(\pi,e)$ · $(x\mapsto e^x)(\pi)$ · $(f\mapsto f(\pi))$ · $(f\mapsto f(\pi))(x\mapsto\pi)$ · $\mathrm{in}_2(\pi)$ · $\bigl(\mathrm{in}_1(x)\mapsto\pi,\ \mathrm{in}_2(y)\mapsto e\bigr)$ · $x\mapsto(y\mapsto x+y)$
11. Izračunaj $\bigl((g,f)\mapsto g\circ f\bigr)\bigl(x\mapsto x+1,\ y\mapsto 2y\bigr)(5)$.
12. Zapiši vse elemente množice $2^{\{a,b\}}$ in ob vsakem napiši, kateri podmnožici $\{a,b\}$ ustreza.
