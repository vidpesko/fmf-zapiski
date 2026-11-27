---
predmet: Logika in množice
tags: [lmn, lekcija]
dan: 3
tip: B
učbenik: pogl. 2.5–2.6
---
# Lekcija 3: Izomorfizmi množic

**Cilj:** naloga »Dokažite $X\cong Y$ tako, da podate izomorfizem in dokažete, da je res izomorfizem« (tip B, 20–30 točk, 8 od 9 zadnjih kolokvijev). Po tej lekciji znaš to narediti po receptu.

Čas: ~3 h (45 min branje, 2 h naloge). Vir: `lmn.pdf`, pogl. 2.5–2.6. Rešitve: [[Lekcija 3 - rešitve]].
Predznanje: [[Lekcija 2 - Množice in preslikave]] ($A\times B$, $A+B$, $B^A$, ekstenzionalnost).

**Ponovitev (15 min, na začetku):** iz lekcije 2 reši 9. in 10. nalogo še enkrat. Iz lekcije 1 eno tabelo (6. naloga).

---

## 1. Definicija

Množici $A$ in $B$ sta **izomorfni**, $A\cong B$, če obstajata preslikavi
$$f: A\to B\quad\text{in}\quad g: B\to A,\qquad\text{da}\qquad g\circ f = \mathrm{id}_A\ \text{ in }\ f\circ g=\mathrm{id}_B.$$
$f$ je **izomorfizem**, $g$ njegov **inverz** ($f^{-1}$).

Intuicija: $f$ vsak element $A$ »preimenuje« v element $B$, $g$ to preimenovanje razveljavi. Nič se ne izgubi in nič ne ostane odveč.

**Zakaj je to »aritmetika«:** za končne množice $A\cong B$ pomeni, da imata enako elementov. Zakoni števil ($a\cdot b=b\cdot a$, $a^{b+c}=a^b\cdot a^c$, …) postanejo izomorfizmi množic (Izrek 2.15):

| Števila | Množice |
|---|---|
| $a+0=a$, $a\cdot1=a$ | $A+\emptyset\cong A$, $A\times1\cong A$ |
| $a+b=b+a$, $ab=ba$ | $A+B\cong B+A$, $A\times B\cong B\times A$ |
| $(a+b)c=ac+bc$ | $(A+B)\times C\cong A\times C+B\times C$ |
| $a^0=1$, $a^1=a$, $1^a=1$ | $A^\emptyset\cong1$, $A^1\cong A$, $1^A\cong1$ |
| $a^{b+c}=a^b a^c$ | $A^{B+C}\cong A^B\times A^C$ |
| $(ab)^c = a^c b^c$ | $(A\times B)^C\cong A^C\times B^C$ |
| $a^{bc}=(a^b)^c$ | $A^{B\times C}\cong (A^B)^C$ |
| $a\cdot 2 = a+a$, $a^2=a\cdot a$ | $A\times2\cong A+A$, $A^2\cong A\times A$ |

**Prvi trik pri kolokviju:** preveri na številih. Če je na kolokviju $(A+1)\times(B+1)\cong A\times B+A+B+1$, je to $(a+1)(b+1)=ab+a+b+1$. Ta račun ti pove tudi, **kako razstaviti** elemente.

---

## 2. Recept (zapomni si ga)

**Korak 1. Kakšne oblike so elementi?** Za obe strani napiši »splošni element«:
- $A\times B$: $(a,b)$
- $A+B$: $\mathrm{in}_1(a)$ **ali** $\mathrm{in}_2(b)$ (dva primera!)
- $B^A$: preslikava $h$; o njej veš samo vrednosti $h(x)$
- $1$: samo $()$ · $2$: $\top$ ali $\bot$

**Korak 2. Napiši $f: X\to Y$** s predpisom. Za vsak primer oblike elementa v $X$ svoja vrstica. Preveri, da je rezultat **res v $Y$**.

**Korak 3. Napiši $g: Y\to X$**, ki »razveljavi« $f$. Spet za vsak primer svoja vrstica.

**Korak 4. Dokaži $g\circ f=\mathrm{id}_X$.** »Naj bo $x\in X$.« Za vsak primer oblike izračunaj $g(f(x))$ in pridi do $x$.

**Korak 5. Dokaži $f\circ g=\mathrm{id}_Y$.** Enako.

Če so elementi **preslikave**, je enakost v koraku 4/5 enakost preslikav: dokažeš jo z **ekstenzionalnostjo** (vstaviš poljuben argument in primerjaš vrednosti).

Zapis na kolokviju: dve vrstici s predpisoma $f$ in $g$, nato dva bloka računov. Vsak račun je veriga enakosti z enim korakom na vrstico.

---

## 3. Rešeni zgledi

### Zgled 1: $A\times B\cong B\times A$ (samo zmnožki)
$f: A\times B\to B\times A$, $f(a,b):=(b,a)$. $g: B\times A\to A\times B$, $g(v,u):=(u,v)$.
- $g\circ f$: naj bosta $a\in A$, $b\in B$. $g(f(a,b))=g(b,a)=(a,b)$. ✓
- $f\circ g$: naj bosta $v\in B$, $u\in A$. $f(g(v,u))=f(u,v)=(v,u)$. ✓

### Zgled 2: $A\times(B+C)\cong A\times B+A\times C$ (vsota, primeri)
Elementi leve: $(a,\mathrm{in}_1 b)$ ali $(a,\mathrm{in}_2 c)$. Elementi desne: $\mathrm{in}_1(a,b)$ ali $\mathrm{in}_2(a,c)$.
$$f(a,\mathrm{in}_1(b)) := \mathrm{in}_1(a,b),\qquad f(a,\mathrm{in}_2(c)) := \mathrm{in}_2(a,c)$$
$$g(\mathrm{in}_1(a,b)) := (a,\mathrm{in}_1(b)),\qquad g(\mathrm{in}_2(a,c)) := (a,\mathrm{in}_2(c))$$
- $g\circ f$: naj bo $(a,u)\in A\times(B+C)$. **Primer** $u=\mathrm{in}_1(b)$: $g(f(a,\mathrm{in}_1 b))=g(\mathrm{in}_1(a,b))=(a,\mathrm{in}_1 b)$. ✓ **Primer** $u=\mathrm{in}_2(c)$: analogno. ✓
- $f\circ g$: naj bo $w\in A\times B+A\times C$. **Primer** $w=\mathrm{in}_1(a,b)$: $f(g(w))=f(a,\mathrm{in}_1 b)=\mathrm{in}_1(a,b)=w$. ✓ **Primer** $w=\mathrm{in}_2(a,c)$: analogno. ✓

### Zgled 3: $A^1\cong A$ (eksponent, ekstenzionalnost)
$f: A^1\to A$, $f(h) := h(())$. $g: A\to A^1$, $g(a) := (t\mapsto a)$.
- $f\circ g$: naj bo $a\in A$. $f(g(a)) = f(t\mapsto a) = (t\mapsto a)(()) = a$. ✓ (najprej razvij $g$, nato $f$ z $h=(t\mapsto a)$, nato izračunaj)
- $g\circ f$: naj bo $h\in A^1$. $g(f(h)) = g(h(())) = (t\mapsto h(()))$. Je to enako $h$? **Ekstenzionalnost:** $1$ ima en sam element $()$, in $(t\mapsto h(()))(()) = h(())$. Torej $g(f(h))=h$. ✓

### Zgled 4: $C^{A+B}\cong C^A\times C^B$ (najpomembnejši vzorec)
Preslikava iz vsote je **par preslikav**: kaj naredi na levem delu in kaj na desnem.
$$f(h) := \bigl(a\mapsto h(\mathrm{in}_1 a),\ b\mapsto h(\mathrm{in}_2 b)\bigr)$$
$$g(p,q) := \bigl(\mathrm{in}_1(a)\mapsto p(a),\ \mathrm{in}_2(b)\mapsto q(b)\bigr)$$
- $g\circ f$: naj bo $h\in C^{A+B}$. Preslikava $g(f(h))$ in $h$ imata domeno $A+B$, zato preverimo vrednosti v obeh primerih:
  $g(f(h))(\mathrm{in}_1 a) = (a'\mapsto h(\mathrm{in}_1 a'))(a) = h(\mathrm{in}_1 a)$ ✓, $g(f(h))(\mathrm{in}_2 b) = h(\mathrm{in}_2 b)$ ✓. Po ekstenzionalnosti $g(f(h))=h$.
- $f\circ g$: naj bo $(p,q)\in C^A\times C^B$. $f(g(p,q)) = \bigl(a\mapsto g(p,q)(\mathrm{in}_1 a),\ b\mapsto g(p,q)(\mathrm{in}_2 b)\bigr) = (a\mapsto p(a),\ b\mapsto q(b)) = (p,q)$. ✓

### Zgled 5: $A^2\cong A\times A$
$f(h):=(h(\top),h(\bot))$, $g(a,a') := (\top\mapsto a,\ \bot\mapsto a')$.
- $f(g(a,a')) = (a,a')$ ✓.
- $g(f(h)) = (\top\mapsto h(\top),\ \bot\mapsto h(\bot))$, kar se z $h$ ujema na $\top$ in na $\bot$, torej je $h$ ✓.

---

## 4. Kako najdem $f$, ko nimam ideje?

1. **Števila:** zapiši zakon za števila in ga »beri« kot navodilo. $(a+1)(b+1)=ab+a+b+1$ pove: par $(\mathrm{in}_1 a,\mathrm{in}_1 b)$ gre v del $A\times B$, par $(\mathrm{in}_1 a,\mathrm{in}_2())$ v del $A$, …
2. **Razbij po primerih** levo stran, dokler vsak primer ni »očiten« element desne.
3. **$1$ in $()$:** element $()$ ne nosi informacije. Ko se pojavi, ga preprosto izpusti; v obratni smeri ga dodaj.
4. **Preslikava iz vsote = par preslikav. Preslikava iz $1$ = en element. Preslikava iz $2$ = par elementov. Preslikava v zmnožek = par preslikav.**
5. **Podmnožice** ($X\setminus Y$, $Y\subseteq X$): razdeli primere po tem, ali je element v $Y$ ali ne. Pri vsaki vrstici preveri, da je rezultat res v ciljni množici.

### Pogoste napake (zapiši v dnevnik, če jo narediš)
- Manjka primer pri preslikavi iz vsote → ni celovita.
- $f$ ni v pravi množici (npr. vrne $(y,x)$ namesto $\mathrm{in}_2(\dots)$).
- Preveriš samo $g\circ f$ in pozabiš $f\circ g$.
- Pri eksponentih napišeš »$g(f(h))=h$« brez ekstenzionalnosti (vstavljanja argumenta).
- Ista vezana spremenljivka v $f$ in $g$ te zmede: v $g$ uporabi druga imena.

---

## Naloge (2 h)

Napake zapiši v [[Dnevnik napak]].

**Iz vaj 1** (rešitve v [[Lekcija 3 - rešitve]]):

1. *(vaje 1.8)* Preveri, da velja:
   - a) $\mathbb R\cong\mathbb R$; zapiši dva različna avtomorfizma (izomorfizma $\mathbb R\to\mathbb R$).
   - b) $\mathbb R\cong(0,1)$.
   - c) $1+\mathbb N\cong\mathbb N$.
   - d) $\mathbb N+\mathbb N\cong\mathbb Z$.
2. *(vaje 1.9)* Ali je dana preslikava izomorfizem? Odgovor utemelji.
   - a) $\mathbb R\to\mathbb R$, $x\mapsto x+x$
   - b) $\mathbb R\to\mathbb R$, $x\mapsto x-x$
   - c) $\mathbb R\times\mathbb R\to\mathbb R\times\mathbb R$, $(x,y)\mapsto(x+y,\ x-y)$
   - d) $\mathbb Z\times\mathbb Z\to\mathbb Z\times\mathbb Z$, $(x,y)\mapsto(x+y,\ x-y)$
3. *(vaje 1.10, težja, neobvezno)* Poišči izomorfizem med:
   - a) množico strogo naraščajočih zaporedij realnih števil in množico zaporedij pozitivnih realnih števil,
   - b) premico in krožnico brez ene točke.
4. *(vaje 1.11)* Naj bodo $A,B,C$ množice. Preveri (vsakič predpis $f$, predpis $g$, oba preizkusa):
   - a) $A+B\cong B+A$
   - b) $(A+B)+C\cong A+(B+C)$
   - c) $A\times(B+C)\cong A\times B+A\times C$ *(zgled 2: reši brez gledanja)*
   - d) $A^1\cong A$ *(zgled 3)*
   - e) $A^2\cong A\times A$, kjer je $2=\{\bot,\top\}$ *(zgled 5)*
   - f) $A^\emptyset\cong1$
   - g) $C^{A+B}\cong C^A\times C^B$ *(zgled 4)*
   - h) $(B\times C)^A\cong B^A\times C^A$
5. *(vaje 1.12)* Naj bo $f:A\to B$ izomorfizem. Preveri, da sta izomorfizma tudi preslikavi
   $$A^C\to B^C,\ g\mapsto f\circ g\qquad\text{in}\qquad C^B\to C^A,\ h\mapsto h\circ f.$$
   Namig: inverz $f^{-1}$ obstaja; uporabi asociativnost kompozicije.

**Stari kolokviji** (rešitve v [[Lekcija 3 - rešitve]]). Tako kot na kolokviju: predpis $f$, predpis $g$, oba preizkusa.

6. *(2017, n1)* $A^{1+B}\cong A^B\times A$.
7. *(2018, n1)* $A\times(A+1)\cong A^2+A$, kjer $2=\{\top,\bot\}$.
8. *(2019, n1)* Naj bo $s:\mathbb N\to\mathbb N$, $s(n)=n+1$, ter
   $f:\mathbb R^{\mathbb N}\to\mathbb R\times\mathbb R^{\mathbb N}$, $f(a) := (a(0),\ a\circ s)$,
   $g:\mathbb R\times\mathbb R^{\mathbb N}\to\mathbb R^{\mathbb N}$, $g(x,b) := \bigl(n\mapsto x$ če $n=0$, $b(n-1)$ če $n>0\bigr)$.
   Preveri, da je $f$ izomorfizem z inverzom $g$.
9. *(2022, n3, težja)* Naj bo $Y\subseteq X$. $(X+Y)\times(X\setminus Y)\cong(X\times X)\setminus(Y\times Y)$.
   Namig: pri $g$ razdeli primere po tem, ali je druga komponenta v $Y$.
