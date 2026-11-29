---
predmet: Logika in množice
tags: [lmn, lekcija]
dan: 7
tip: D
učbenik: pogl. 6 + vaje 3
---
# Lekcija 6: Podmnožice, potenčne množice in družine

**Cilj:** naloge tipa D (zadnja naloga na kolokviju, 20–25 točk).
- Dokaži enakost množic (npr. $\bigcup\mathcal P(A)=A$).
- Reši enačbo z množicami (poišči vse $X$).
- Izračunaj unijo ali presek družine.
- Dokaži izomorfizem, v katerem nastopa $\mathcal P$ ali družina.

Čas: ~1,5 h (isti dan kot [[Lekcija 5 - Dokazi s pravili sklepanja]], ki ima prednost). Vir: `lmn.pdf`, pogl. 6; `LMN-vaje-3.pdf`; vaje 2.9. Rešitve: [[Lekcija 6 - rešitve]].
Predznanje: pravila sklepanja iz lekcije 5, resničnostne tabele iz [[Lekcija 1 - Izjavni račun in resničnostne tabele]], izomorfizmi iz [[Lekcija 3 - Izomorfizmi množic]].

**Ponovitev:** ta dan je v lekciji 5.

> Družin ($\bigcup_{i\in I}$, $\sum$, $\prod$) v učbeniku ni, so le na vajah 3 (20. 11.). Spodnje definicije so standardne. Če imaš v zapiskih predavanj drugačen zapis, uporabljaj tistega.

---

## 1. Podmnožice in potenčna množica

$S\subseteq T$ pomeni $\forall x\in S.\ x\in T$.

**Enakost množic** (ekstenzionalnost):

$S=T\iff S\subseteq T\wedge T\subseteq S$

Podmnožico podamo z lastnostjo: $\{x\in A\mid\phi(x)\}$. Velja:

$a\in\{x\in A\mid\phi(x)\}\iff a\in A\wedge\phi(a)$

**Potenčna množica** $\mathcal P(A)$ ima za elemente vse podmnožice $A$:

$S\in\mathcal P(A)\iff S\subseteq A$

Primeri:
- $\mathcal P(\emptyset)=\{\emptyset\}$ (en element!)
- $\mathcal P(\{a\})=\{\emptyset,\{a\}\}$
- $\mathcal P(\{a,b\})=\{\emptyset,\{a\},\{b\},\{a,b\}\}$

Če ima $A$ $n$ elementov, ima $\mathcal P(A)$ $2^n$ elementov.

**$\mathcal P(A)\cong 2^A$** (izrek 6.14). Podmnožica je isto kot karakteristična preslikava $A\to2$ (»je element / ni element«):
- $F:\mathcal P(A)\to2^A$, $F(S)(x):=(x\in S)$
- $G:2^A\to\mathcal P(A)$, $G(f):=\{x\in A\mid f(x)=\top\}$

To pogosto uporabiš pri izomorfizmih: namesto $\mathcal P(A)$ pišeš $2^A$ in računaš z zakoni iz lekcije 3.

---

## 2. Operacije in recept »po elementih«

Za $S,T\subseteq A$:
- $x\in S\cap T\iff x\in S\wedge x\in T$
- $x\in S\cup T\iff x\in S\vee x\in T$
- $x\in S\setminus T\iff x\in S\wedge\neg(x\in T)$
- $x\in S^c\iff\neg(x\in S)$ (komplement v $A$)
- $x\in S\oplus T\iff x\in S\veebar x\in T$ (simetrična razlika: v natanko eni)

Množične operacije so logični vezniki: $\cap\leftrightarrow\wedge$, $\cup\leftrightarrow\vee$, ${}^c\leftrightarrow\neg$, $\oplus\leftrightarrow\veebar$, $\subseteq\leftrightarrow\Rightarrow$. Vsako vprašanje o $\cap,\cup,\setminus$ prevedeš na izjavni račun **za en element $x$**.

### Recept: dokaži enakost $L=D$
1. Naj bo $x$ poljuben.
2. Prevedi $x\in L$ v formulo (z zgornjimi pravili in definicijami $\bigcup$, $\mathcal P$ …).
3. Pokaži $x\in L\iff x\in D$:
   - z verigo ekvivalenc (pravila Boolove algebre), ali
   - z dvema smerema ($\subseteq$ in $\supseteq$), vsako kot dokaz iz lekcije 5.

Pri dveh smereh: »Naj bo $x\in L$. Dokažimo $x\in D$.« in obratno.

### Recept: reši enačbo (sistem enačb) za neznano $X$
Za element $x$ označi $a:=(x\in A)$, $b:=(x\in B)$, …, $\chi:=(x\in X)$. Enačbo prevedi v izjavo o $a,b,\chi$.
1. Za $\chi=\top$ ugotovi, kdaj enačba velja. Dobiš pogoj $N$: **$x$ sme biti v $X$**.
2. Za $\chi=\bot$ ugotovi, kdaj enačba velja. Kjer ne velja, **$x$ mora biti v $X$**. Te elemente označi z $M$.
3. Rešitve so natanko množice $X$ z $M\subseteq X\subseteq N$.
4. Rešitev obstaja natanko tedaj, ko $M\subseteq N$. To pomeni, da ni elementa, ki ne sme biti ne v $X$ ne zunaj $X$.

Pri sistemu morata za izbrano vrednost $\chi$ veljati **obe** enačbi.

Uradna rešitev vaj 2.9 isto naredi algebraično: enačbo zapiše kot $(X\cap P)\cup(X^c\cap Q)=\emptyset$, rešitve so $Q\subseteq X\subseteq P^c$. Zgornji recept je isti postopek, le po elementih, in je hitrejši za račun na roko.

---

## 3. Družine množic

**Družina** je preslikava $A:I\to\mathsf{Set}$, ki vsakemu indeksu $i\in I$ priredi množico $A_i$. Na primer:
- $I=\mathbb N$, $A_n=(n,\infty)$
- $I=(0,1)$, $A_t=[0,t]$

**Unija in presek družine:**
- $x\in\bigcup_{i\in I}A_i\iff\exists i\in I.\ x\in A_i$ (v **vsaj eni**)
- $x\in\bigcap_{i\in I}A_i\iff\forall i\in I.\ x\in A_i$ (v **vseh**)

**Unija in presek množice množic** $\mathcal A$ (indeks je kar množica sama):
- $x\in\bigcup\mathcal A\iff\exists S\in\mathcal A.\ x\in S$
- $x\in\bigcap\mathcal A\iff\forall S\in\mathcal A.\ x\in S$

Pozor: $\bigcap\emptyset$ ima smisel le znotraj dane univerzalne množice $X$, in takrat je $\bigcap\emptyset=X$ (pogoj $\forall S\in\emptyset$ je vedno resničen).

**Vsota in produkt družine** (posplošitev $A+B$ in $A\times B$):
- $\sum_{i\in I}A_i=\{(i,x)\mid i\in I,\ x\in A_i\}$: pari »indeks, element te množice«.
- $\prod_{i\in I}A_i$: preslikave $c$ z domeno $I$, za katere je $c(i)\in A_i$ za vsak $i$. Takšni preslikavi rečemo **funkcija izbire**: iz vsake množice $A_i$ izbere en element.

Posebni primeri (če so vse $A_i=B$):
- $\sum_{i\in I}B=I\times B$
- $\prod_{i\in I}B=B^I$

Za $I=2$:
- $\sum_{i\in2}A_i\cong A_\bot+A_\top$
- $\prod_{i\in2}A_i\cong A_\bot\times A_\top$

### Recept: izračunaj $\bigcup$ ali $\bigcap$ družine intervalov
1. Nariši nekaj množic družine (npr. za $t=\frac12,\frac14,\frac1{10}$).
2. Ugani rezultat. Unija je največja, presek najmanjši; poglej, kaj se zgodi na robu ($t\to0$, $t\to1$, $n\to\infty$).
3. Preveri **obe smeri** po definiciji:
   - za unijo: za $x$ iz rezultata **najdi** indeks $i$ z $x\in A_i$; za $x\in A_i$ pokaži, da je v rezultatu;
   - za presek: za $x$ zunaj rezultata **najdi** indeks $i$ z $x\notin A_i$.
4. Posebej preveri krajišča (odprto/zaprto).

V $\mathbb N$ je tudi $0$ (učbenik).

---

## 4. Rešeni zgledi

### Zgled 1: enakost po elementih
Dokaži $\bigcup_{i\in I}(A_i\cap B)=\bigl(\bigcup_{i\in I}A_i\bigr)\cap B$.

Naj bo $x$ poljuben.

$x\in\bigcup_{i\in I}(A_i\cap B)$

$\iff\exists i\in I.\ (x\in A_i\wedge x\in B)$

$\iff(\exists i\in I.\ x\in A_i)\wedge x\in B$ *($x\in B$ ni odvisen od $i$)*

$\iff x\in\bigl(\bigcup_{i\in I}A_i\bigr)\cap B$

Po ekstenzionalnosti sta množici enaki.

### Zgled 2: enačba z množicami
Poišči vse $X\subseteq U$, za katere velja $X\setminus A=B$.

Za element $x$: $\chi\wedge\neg a\iff b$.
- $\chi=\top$: $\neg a\iff b$, torej $a\ne b$. Smemo dati $x$ v $X$, ko $x\in A\oplus B$. Torej $N=A\oplus B$.
- $\chi=\bot$: $\bot\iff b$, torej $b=\bot$. Zunaj $X$ je $x$ lahko le, ko $x\notin B$. Torej $M=B$.

Rešitve: $B\subseteq X\subseteq A\oplus B$.
Rešljivo, ko $B\subseteq A\oplus B$, tj. ko $A\cap B=\emptyset$.
Takrat je $A\oplus B=A\cup B$. Rešitve so torej $X=B\cup S$ za poljuben $S\subseteq A$.

Preizkus z $U=\{1,2,3\}$, $A=\{1\}$, $B=\{2\}$: rešitvi sta $\{2\}$ in $\{1,2\}$. Res: $\{1,2\}\setminus\{1\}=\{2\}$.

### Zgled 3: unija in presek družine
**a)** $\bigcup_{n\in\mathbb N}\bigl[0,\tfrac{n}{n+1}\bigr]=[0,1)$
- $\subseteq$: če je $0\le x\le\frac n{n+1}<1$, je $x\in[0,1)$.
- $\supseteq$: naj bo $0\le x<1$. Iščemo $n$ z $x\le\frac n{n+1}=1-\frac1{n+1}$, tj. $\frac1{n+1}\le1-x$. Tak $n$ obstaja, ker je $1-x>0$ (vzemi $n\ge\frac1{1-x}$).
- $1$ ni v uniji, ker je $\frac n{n+1}<1$ za vsak $n$.

**b)** $\bigcap_{n\ge1}\bigl(-\tfrac1n,\tfrac1n\bigr)=\{0\}$
- $0$ je v vsakem intervalu.
- Če je $x\ne0$, vzemi $n>\frac1{|x|}$. Potem je $|x|>\frac1n$, torej $x\notin(-\frac1n,\frac1n)$.

### Zgled 4: vsota, produkt in funkcija izbire
$I=\{1,2\}$, $A_1=\{a,b\}$, $A_2=\{c\}$.
- $\sum_{i\in I}A_i=\{(1,a),(1,b),(2,c)\}$, 3 elementi ($=2+1$).
- $\prod_{i\in I}A_i$ ima 2 elementa ($=2\cdot1$): funkciji izbire $(1\mapsto a,\ 2\mapsto c)$ in $(1\mapsto b,\ 2\mapsto c)$.

Če bi bila katera $A_i$ prazna, bi bil produkt prazen, ker iz nje ne moremo izbrati elementa.

---

## Pogoste napake
- **$\mathcal P(\emptyset)=\emptyset$.** Napačno: $\mathcal P(\emptyset)=\{\emptyset\}$ ima en element.
- **Mešanje $\in$ in $\subseteq$.** $S\in\mathcal P(A)$, ampak $S\subseteq A$. Element $\{x\}\in\mathcal P(A)$, ne $x\in\mathcal P(A)$.
- **Presek, kjer odprto krajišče izgine.** $\bigcap_{t\in(0,1)}(0,t)$ ni $\{0\}$, ker $0\notin(0,t)$.
- **Pri enačbah pozabljen pogoj rešljivosti.** Vedno napiši, kdaj rešitev obstaja.
- **Pri $\bigcup$ dokazana le ena smer.** Enakost množic sta dve inkluziji.
- **Pri $\prod$ zapisan par namesto preslikave.** Element $\prod_{i\in I}A_i$ je preslikava z domeno $I$.

---

## Naloge (1,5 h)

Najprej poskusi brez pomoči, nato preveri v [[Lekcija 6 - rešitve]]. Napake zapiši v [[Dnevnik napak]].

**Če je časa malo, naredi najprej:** 1 (b, c, e), 4 (a, d), 6, 7, 10. Ostalo, če ostane čas.

**Iz vaj:**

1. *(vaje 3.1)* Izračunaj dane unije in preseke. $A$ je množica, $(a,b)$ in $[a,b]$ sta odprti in zaprti interval.
   - a) $\bigcup_{S\subseteq A}S$
   - b) $\bigcap_{t\in(0,1)}[0,t]$
   - c) $\bigcap_{t\in(0,1)}(0,t)$
   - d) $\bigcap_{n\in\mathbb N}(n,\infty)$
   - e) $\bigcup_{t\in(0,1)}[-t,t]$
   - f) $\bigcup_{k\in\{0,\dots,n-1\}}\bigl[\frac kn,\frac{k+1}n\bigr]$, kjer je $n\in\mathbb N$ in $n\ge1$.
   - g) Naj bo $L:=\{x\in\mathbb R\mid x^3<2\}$ in $D:=\{x\in\mathbb R\mid 2<x^3\}$. Določi $\bigcap_{\ell\in L}\bigcap_{d\in D}[\ell,d]$.
2. *(vaje 3.2)* Naj bo $S:=\{(x,y)\in\mathbb R\times\mathbb R\mid 0<x<y\}$ in $I:S\to\mathsf{Set}$ družina vseh zaprtih intervalov s pozitivnima krajiščema:
   $$I(x,y):=[x,y]=\{z\in\mathbb R\mid x\le z\le y\}.$$
   - a) Zapiši kako funkcijo izbire za družino $I$.
   - b) Zapiši kako funkcijo izbire za družino $I$, ki izbira **racionalna** števila.
   - c) Zapiši kako funkcijo izbire za družino $I$, ki izbira **iracionalna** števila.
3. *(vaje 3.3)* Naj bosta $I$ in $J$ množici ter $A:I\times J\to\mathsf{Set}$ družina. Dokaži
   $$\prod_{i\in I}\sum_{j\in J}A_{i,j}\ \cong\ \sum_{f\in J^I}\prod_{i\in I}A_{i,f(i)}.$$
4. *(vaje 2.9)* Dana je množica $U$ in podmnožice $A,B,C\subseteq U$. Za vsak sistem enačb poišči vse rešitve za neznano množico $X\subseteq U$:
   - a) $X\cup A=B$
   - b) $A\setminus X=B$ in $X\setminus A=C$
   - c) $A\cap X=B$ in $A\cup X=C$
   - d) $A\cup X=B$ in $B\cap X=A$
   - e) $A\setminus X=X\setminus B$ in $X\setminus A=C\setminus X$
5. *(vaje 3.4, neobvezno: ni tip kolokvija)* Cantorjevo množico $C\subseteq[0,1]$ dobimo kot presek $C:=\bigcap_{n\in\mathbb N}C_n$ množic
   - $C_0:=[0,1]$
   - $C_1:=[0,\frac13]\cup[\frac23,1]$
   - $C_2:=[0,\frac19]\cup[\frac29,\frac13]\cup[\frac23,\frac79]\cup[\frac89,1]$
   - …

   Naslednjo stopnjo dobimo tako, da iz vsakega intervala prejšnje stopnje izrežemo srednjo tretjino. Intervali, ki ostanejo, so vedno zaprti.
   - a) Kako iz trojiškega zapisa realnega števila ugotovimo, ali je element $C_n$?
   - b) Kako iz trojiškega zapisa realnega števila ugotovimo, ali je element $C$?
   - c) Zapiši $C_n$ kot unijo $2^n$ zaprtih intervalov oblike $C_n=\bigcup_{r\in\{0,2\}^n}\bigl[\ell(n,r),d(n,r)\bigr]$. Določi $\ell(n,r)$ in $d(n,r)$; tu je $r=(r_0,r_1,\dots,r_{n-1})$ urejena $n$-terica ničel in dvojk.
   - d) Dokaži, da je $C$ izomorfna $2^{\mathbb N}$.

**Stari kolokviji** (na čas: 25 min na nalogo):

6. *(2020, n4)* Dokaži, da za vsako množico $A$ veljata enakosti:
   - a) $\bigcup\mathcal P(A)=A$
   - b) $\bigcup\bigcup(A\times A)=A$

   Spomnimo: $A\times A=\{(x,y)\mid x\in A\wedge y\in A\}$, kjer je $(x,y)=\{\{x\},\{x,y\}\}$.
7. *(2017, n4)* Naj bo $U$ množica in $A,B\subseteq U$. Poišči vse množice $X\subseteq U$, ki rešijo enačbo $A\cap X=B\setminus X$.
8. *(2015, n4)*
   - a) Dokaži, da za poljubne množice $X,Y,Z$ velja: $X\cap Y\subseteq X^c\cup Z\implies X\cap Y\subseteq Z$.
   - b) Dokaži, da za poljubne množice $A,B,C$ velja: $A\oplus B\subseteq A\oplus C\iff(A\cap C\subseteq A\cap B)\wedge(B\setminus(A\cup C)=\emptyset)$.
9. *(2016, n3)* Naj bosta $A$ in $B$ dani množici. Poišči vse množice $X$, ki zadoščajo sistemu enačb
   $$X\cup(A\cap B)=A,\qquad B\setminus X=B\setminus A.$$
10. *(2021, n4)* Dokaži $\bigcup_{n\in\mathbb N}\bigl(\{k\in\mathbb N\mid k\le n\}\times\{j\in\mathbb N\mid j\ge n\}\bigr)\cong\mathbb N\times\mathbb N$.
11. *(2009, n4)* Dokaži, da za vsaki množici $A$ in $B$ velja $\mathcal P(A)^B\cong\mathcal P(B)^A$.
12. *(2022, n4, smer Matematika)* Naj bo $A$ množica. Dokaži, da je $A$ enojec natanko tedaj, ko velja
    $$\neg\forall f\in A^{\mathbb N}.\ \exists g\in A^{\mathbb N}.\ \exists n\in\mathbb N.\ f(n)\ne g(n).$$
13. *(2018, n4, težja)* Naj bo $X$ množica. Za $\mathcal A\subseteq\mathcal P(X)$ rečemo:
    - $\mathcal A$ je **gornja množica**, kadar za vse $S,T\subseteq X$ velja: če $S\in\mathcal A$ in $S\subseteq T$, potem tudi $T\in\mathcal A$;
    - $\mathcal A$ je **zaprta za vse preseke**, kadar za vsak $\mathcal B\subseteq\mathcal A$ velja $\bigcap\mathcal B\in\mathcal A$. (Pri tem kot običajno $\bigcap\mathcal B$ označuje množico $\{x\in X\mid\forall S\in\mathcal B.\ x\in S\}$.)

    Označimo $\Phi:=\{\mathcal A\in\mathcal P(\mathcal P(X))\mid\mathcal A$ je gornja množica in zaprta za vse preseke$\}$. Za vsak $S\subseteq X$ označimo še ${\uparrow}S:=\{T\in\mathcal P(X)\mid S\subseteq T\}$.
    - a) Dokaži, da za vsak $S\subseteq X$ velja ${\uparrow}S\in\Phi$.
    - b) Dokaži, da velja $\Phi\cong\mathcal P(X)$.
