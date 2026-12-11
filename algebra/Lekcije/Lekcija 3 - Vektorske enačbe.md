---
predmet: Algebra 1
tags: [algebra, lekcija, tip-A, vektorske-enačbe]
datum: 2026-12-13
---
# Lekcija 3: Vektorske enačbe

← [[algebra/Plan|Plan]] · rešitve: [[algebra/_rešitve/Lekcija 3 - rešitve|Lekcija 3 - rešitve]]

**Tip A** iz [[algebra/Analiza starih kolokvijev|Analiza starih kolokvijev]]: **12 od 12** kolokvijev, 25 točk. To je edina naloga, ki pride *vsako* leto, in vedno po istem receptu, zato je to najbolj »zastonj« 25 točk kolokvija. Vir: vaje *Vektorji v $\mathbb R^3$* (3.5), vaje *Vektorski prostori* (4.8), domača naloga 1 (naloge 9–12) in kolokviji 2012/13–2022/23.

**Čas: ~3 h.**

### Kako delaš (hitra povratna informacija)
1. **Ponovitev L2** (začni z njo, 20 min, brez gledanja v rešitve): [[algebra/Lekcije/Lekcija 2 - Skalarni, vektorski in mešani produkt|lekcija 2]], naloga 4 in naloga 26 c).
2. **Teorija** (30 min): izreke 3.1–3.3 preberi, pokrij dokaz in ga napiši sam. Tabelo »Orodja« si prepiši na list, imej ga ob sebi.
3. **Ena naloga naenkrat:** reši, naredi **preizkus** (razdelek [[#Kako preveriš sam]]), v [[#Sledenje]] vpiši **zaupanje 1–3**, šele nato preveri v [[#Rezultati]]. Pri teh nalogah je rezultat seznam primerov: šteje samo, če imaš **vse** primere.
4. Narobe: 5 min sam išči napako, nato [[algebra/_rešitve/Lekcija 3 - rešitve|rešitev]]; takoj v [[algebra/Dnevnik napak|Dnevnik napak]]. Napaka z zaupanjem 3 je najpomembnejša.
5. **Po vsakem bloku (A, B, C)** mi pošlji fotografijo ali odgovore.
6. **⏱ Naloga na čas** (25 min, brez zapiskov, na koncu): naloga **7** (kolokvij 2022/23). Oceni se po rešitvi; primeri se točkujejo ločeno.

Prednost imajo naloge z ⭐.

---

## Teorija

Vse enačbe v tej lekciji so **linearne v $\vec x$** (razen sistema v nalogi 15): če sta $\vec x_1$ in $\vec x_2$ rešitvi homogene enačbe, je tudi $\alpha\vec x_1+\beta\vec x_2$. Zato je množica rešitev vedno ena od: $\{\vec 0\}$ (ali ena točka), premica, ravnina, ves $\mathbb R^3$ ali prazna množica. Ko dobiš kaj drugega, je napaka.

### Orodja (iz lekcije 2)
Za vsak $\vec v$:
- $\vec a\cdot(\vec a\times\vec v)=0$
- $\vec x\cdot(\vec x\times\vec v)=0$
- $\vec a\times(\vec b\times\vec x)=(\vec a\cdot\vec x)\vec b-(\vec a\cdot\vec b)\vec x$
- $(\vec a\times\vec x)\times\vec b=(\vec a\cdot\vec b)\vec x-(\vec x\cdot\vec b)\vec a$
- $\vec a\times(\vec a\times\vec x)=(\vec a\cdot\vec x)\vec a-|\vec a|^2\vec x$

**Tabela za bazo** $\{\vec a,\vec b,\vec c\}$, $\vec c=\vec a\times\vec b$, in $\vec x=\alpha\vec a+\beta\vec b+\gamma\vec c$:
- $\vec a\cdot\vec c=0$
- $\vec b\cdot\vec c=0$
- $\vec c\cdot\vec c=|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$
- $\vec a\times\vec c=(\vec a\cdot\vec b)\vec a-|\vec a|^2\vec b$
- $\vec b\times\vec c=|\vec b|^2\vec a-(\vec a\cdot\vec b)\vec b$
- $\vec x\cdot\vec a=\alpha|\vec a|^2+\beta(\vec a\cdot\vec b)$
- $\vec x\cdot\vec b=\alpha(\vec a\cdot\vec b)+\beta|\vec b|^2$
- $\vec x\cdot\vec c=\gamma|\vec c|^2$
- $\vec a\times\vec x=\beta\vec c+\gamma\big((\vec a\cdot\vec b)\vec a-|\vec a|^2\vec b\big)$
- $\vec b\times\vec x=-\alpha\vec c+\gamma\big(|\vec b|^2\vec a-(\vec a\cdot\vec b)\vec b\big)$
- $\vec x\times\vec a=-\vec a\times\vec x$
- $\vec x\times\vec b=-\vec b\times\vec x$

#### Izrek 3.1 ⭐: enačba $\vec a\times\vec x=\vec b$
Naj bo $\vec a\ne\vec0$. Enačba $\vec a\times\vec x=\vec b$ ima rešitev natanko tedaj, ko je $\vec a\cdot\vec b=0$. Tedaj so vse rešitve
$$\vec x=\frac{\vec b\times\vec a}{|\vec a|^2}+t\vec a,\quad t\in\mathbb R.$$
**Dokaz.** ($\Rightarrow$) $\vec b=\vec a\times\vec x$ je pravokoten na $\vec a$.
($\Leftarrow$) Naj bo $\vec x_0=\frac{\vec b\times\vec a}{|\vec a|^2}$. Po BAC−CAB: $\vec a\times(\vec b\times\vec a)=(\vec a\cdot\vec a)\vec b-(\vec a\cdot\vec b)\vec a=|\vec a|^2\vec b$, torej $\vec a\times\vec x_0=\vec b$.
Vse rešitve: $\vec a\times\vec x=\vec b=\vec a\times\vec x_0\iff\vec a\times(\vec x-\vec x_0)=\vec0\iff\vec x-\vec x_0=t\vec a$. ∎

#### Izrek 3.2 ⭐: razcep po bazi $\{\vec a,\vec b,\vec a\times\vec b\}$
Naj bosta $\vec a,\vec b$ nevzporedna. Potem je $\{\vec a,\vec b,\vec a\times\vec b\}$ baza $\mathbb R^3$: vsak $\vec x$ se **enolično** zapiše kot $\vec x=\alpha\vec a+\beta\vec b+\gamma(\vec a\times\vec b)$, pri čemer je
- $\gamma=\dfrac{\vec x\cdot(\vec a\times\vec b)}{|\vec a\times\vec b|^2}$
- $\alpha,\beta$ rešita sistem $\alpha|\vec a|^2+\beta(\vec a\cdot\vec b)=\vec x\cdot\vec a$, $\ \alpha(\vec a\cdot\vec b)+\beta|\vec b|^2=\vec x\cdot\vec b$.

**Dokaz.** $[\vec a,\vec b,\vec a\times\vec b]=(\vec a\times\vec b)\cdot(\vec a\times\vec b)=|\vec a\times\vec b|^2>0$, ker $\vec a\nparallel\vec b$. Po izreku 2.3 vektorji niso komplanarni, torej so linearno neodvisni in tvorijo bazo; zapis je enoličen.
Formule: pomnoži $\vec x=\alpha\vec a+\beta\vec b+\gamma\vec c$ skalarno s $\vec c$ (ostaneta $\gamma|\vec c|^2$), z $\vec a$ in z $\vec b$. Determinanta sistema za $\alpha,\beta$ je $|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2=|\vec a\times\vec b|^2\ne0$. ∎

**Posledica (primerjava koeficientov):** če je $A\vec a+B\vec b+C\vec c=A'\vec a+B'\vec b+C'\vec c$, je $A=A'$, $B=B'$, $C=C'$. To je jedro recepta spodaj.

#### Izrek 3.3: enačba $\vec x+\vec a\times\vec x=\vec b$
Za vsak $\vec a$ in $\vec b$ ima enačba natanko eno rešitev:
$$\vec x=\frac{\vec b+(\vec a\cdot\vec b)\vec a-\vec a\times\vec b}{1+|\vec a|^2}.$$
**Dokaz.** *Enoličnost:* če je $\vec x+\vec a\times\vec x=\vec0$, pomnoži skalarno z $\vec x$: $|\vec x|^2+0=0$, torej $\vec x=\vec0$; razlika dveh rešitev reši homogeno enačbo.
*Izpeljava:* skalarno z $\vec a$: $\vec a\cdot\vec x=\vec a\cdot\vec b$. Vektorsko z $\vec a$ z leve: $\vec a\times\vec x+(\vec a\cdot\vec x)\vec a-|\vec a|^2\vec x=\vec a\times\vec b$. Vstavi $\vec a\times\vec x=\vec b-\vec x$ in $\vec a\cdot\vec x=\vec a\cdot\vec b$: $\vec b-\vec x+(\vec a\cdot\vec b)\vec a-|\vec a|^2\vec x=\vec a\times\vec b$. Izrazi $\vec x$. ∎

### Recept za vektorsko enačbo (tip A)
**0. Preberi pogoje.** Sta $\vec a,\vec b$ neničelna? Enotska? Je dan kot ali dolžine (potem izračunaj $\vec a\cdot\vec b$, $|\vec a\times\vec b|^2$ takoj)?

**1. Hitri triki** (preden začneš z bazo, 2 min):
- Skalarno množi z $\vec a$: izgine vsak $\vec a\times\vec x$ in $\vec x\times\vec a$.
- Skalarno množi z $\vec x$: izgine vsak $\vec x\times\vec v$. Pogosto dobiš $(\dots)^2=0$ ali $|\vec x|^2=0$.
- Vektorsko množi z $\vec a$ in uporabi BAC−CAB, da se znebiš $\vec a\times\vec x$.
- Če je leva stran $\perp\vec a$, desna pa $\parallel\vec a$, sta **obe** enaki $\vec0$.
- Če je $\vec u=\vec u\times\vec v$, je $|\vec u|^2=\vec u\cdot(\vec u\times\vec v)=0$, torej $\vec u=\vec0$.

**2. Splošni primer $\vec a\nparallel\vec b$ (baza):**
- Nastavi $\vec x=\alpha\vec a+\beta\vec b+\gamma(\vec a\times\vec b)$.
- Vsak člen izračunaj s tabelo »Orodja«.
- Zberi koeficiente pri $\vec a$, $\vec b$, $\vec a\times\vec b$ na obeh straneh in jih izenači (izrek 3.2).
- Dobiš linearni sistem za $\alpha,\beta,\gamma$. Ko ga rešuješ, **nikoli ne deli z izrazom, ki je lahko $0$** (npr. $1+\vec a\cdot\vec b$, $\vec a\cdot\vec b$, $\vec a\cdot\vec b-2$). Tak izraz razdeli nalogo na podprimera.

**3. Vzporedni primer $\vec a\parallel\vec b$** (baze ni!):
- Zapiši $\vec b=\lambda\vec a$ (ali $\vec a=\mu\vec b$) in vstavi.
- Razcepi $\vec x=s\vec a+\vec u$, kjer je $\vec u\perp\vec a$; posebej primerjaj del vzdolž $\vec a$ in del, pravokoten na $\vec a$.
- Ali uporabi trik »leva $\perp$, desna $\parallel$«.

**4. Odgovor po primerih**, npr.:
- »$\vec a\nparallel\vec b$ in $\vec a\cdot\vec b\ne-1$: $\vec x=\vec0$«
- »$\vec a\nparallel\vec b$ in $\vec a\cdot\vec b=-1$: $\vec x=t(\dots)$, $t\in\mathbb R$«
- »$\vec a\parallel\vec b$: …«

Pogosto se formula iz splošnega primera izkaže za pravilno tudi v vzporednem primeru; to omeni, a vzporedni primer vseeno izpelji posebej.

**5. Preizkus** (spodaj).

### Kako preveriš sam
- **Vstavi nazaj.** Rešitev $\vec x=t(\dots)$ vstavi v enačbo in poenostavi z identitetami (2–3 min). To je najmočnejši preizkus.
- **Številski preizkus.** Izberi konkretna vektorja, ki izpolnjujeta pogoje (npr. $\vec a=(1,0,0)$, $\vec b=(0,1,0)$, ali za $\vec a\cdot\vec b=-1$: $\vec a=(1,0,0)$, $\vec b=(-1,1,0)$). Enačba postane sistem treh linearnih enačb za $x_1,x_2,x_3$. Reši ga in primerjaj s svojo formulo.
- **Homogena enačba** (brez člena, ki ne vsebuje $\vec x$): $\vec x=\vec0$ je *vedno* rešitev. Če tvoj odgovor $\vec0$ izključuje, je napaka.
- **Nehomogena:** rešitve = ena posebna rešitev + vse rešitve homogene enačbe.
- **Kontrolni seznam primerov:** $\vec a=\vec0$? $\vec b=\vec0$? $\vec a\parallel\vec b$? $\vec a\perp\vec b$? Vrednosti, pri katerih je koeficient v sistemu $0$?
- V posebnem primeru mora biti determinanta sistema za $\alpha,\beta,\gamma$ enaka $0$ (sicer bi bila edina rešitev $\vec 0$).

---

## A. Vaje in domača naloga

**1. ⭐ (vaje 3.5)** Naj bosta $\vec a,\vec b\in\mathbb R^3$ vektorja. Reši vektorsko enačbo
$$(\vec a\cdot\vec x)\,\vec b=\vec a\times\vec x.$$

**2. ⭐ (vaje *Vektorski prostori* 4.8)** Naj bosta $\vec a\in\mathbb R^3\setminus\{\vec0\}$ in $\vec b\in\mathbb R^3$. Pokaži, da ima enačba
$$(\vec x\cdot\vec a)\,\vec a+\vec x\times\vec a=\vec b$$
natanko eno rešitev. (Poišči jo.)

**3. ⭐ (DN 9)** Naj bosta $\vec a,\vec b\in\mathbb R^3$ dana nekolinearna vektorja. Reši enačbo
$$\vec x\times(\vec a+\vec b)+(\vec x\cdot\vec b)\,\vec a=(\vec x\cdot\vec a)\,\vec b.$$

**4. ⭐ (DN 10)** Naj bosta vektorja $\vec a$ in $\vec b$ linearno neodvisna. Reši enačbo
$$\vec a\times\vec x=\vec x+(\vec b\cdot\vec x)\,\vec a.$$

**5. (DN 11)** Naj bosta $\vec a$ in $\vec b$ enako dolga vektorja v prostoru $\mathbb R^3$, ki oklepata kot $60^\circ$. Reši vektorsko enačbo
$$(\vec a\cdot\vec x)\,\vec a+(\vec b\cdot\vec x)\,\vec b+\vec a\times\vec b=\vec a\times\vec x.$$

**6. ⭐ (DN 12)** Naj bosta $\vec a$ in $\vec b$ neničelna vektorja v prostoru, ki oklepata kot $30^\circ$, za njuni dolžini pa velja $|\vec b|=\sqrt3\,|\vec a|$. Reši vektorsko enačbo
$$\big(\vec x\cdot(\vec a+\vec b)\big)\,\vec a+\vec x\times\vec b=2\,\vec a\times\vec b+3|\vec a|^2\,\vec b.$$

---

## B. Naloge s kolokvijev

**7. ⭐ ⏱ (1. kol. 2022/23, 3. naloga; naloga na čas, 25 min)** Naj bosta $\vec a,\vec b\in\mathbb R^3$ neničelna vektorja. Določi vse $\vec x\in\mathbb R^3$, ki rešijo enačbo
$$\vec x\times\vec b=(\vec x\cdot\vec b)\,\vec a+\vec x.$$

**8. ⭐ (1. kol. 2021/22, 2. naloga)** Naj bo $\vec a$ enotski vektor, $\vec b$ pa neničeln vektor v $\mathbb R^3$. Poišči vse vektorje $\vec x\in\mathbb R^3$, ki rešijo enačbo
$$\vec x\times\vec a=(\vec a\cdot\vec x)\,\vec b-2\vec x.$$

**9. (1. kol. 2020/21, posk., 2. naloga)** Naj bosta $\vec a,\vec b\in\mathbb R^3$ neničelna vektorja. Poišči vse vektorje $\vec x\in\mathbb R^3$, ki rešijo enačbo
$$\vec x\times\vec a=(\vec a\cdot\vec x)\,\vec a-(\vec b\cdot\vec x)\,\vec b.$$

**10. ⭐ (1. kol. 2019/20, 2. naloga)** Naj bosta $\vec a,\vec b\in\mathbb R^3$ neničelna vektorja. Poišči vse vektorje $\vec x\in\mathbb R^3$, ki rešijo enačbo
$$\vec b\times\vec x=\big((\vec a-\vec b)\cdot\vec x\big)\,\vec a+(\vec a\cdot\vec x)\,\vec b.$$

**11. ⭐ (1. kol. 2017/18, 2. naloga)** Naj bosta $\vec a,\vec b\in\mathbb R^3$ vektorja, za katera velja $|\vec a|=2$, $|\vec b|=3$ in $\vec a\cdot\vec b=4$. Reši vektorsko enačbo
$$[\vec x,\vec a,\vec b]\,\vec a+(\vec x\cdot\vec b)\,\vec b=20\,\vec a+\vec b.$$

**12. (1. kol. 2015/16, 2. naloga)** Naj bosta $\vec a$ in $\vec b$ pravokotna neničelna vektorja. Poišči vse neničelne vektorje $\vec x$, ki so vzporedni vektorju
$$\vec a\times(\vec b\times\vec x)+\vec b\times(\vec a\times\vec x).$$

**13. (1. kol. 2013/14, 2. naloga)** Za dana neničelna vektorja $\vec a$ in $\vec b$ reši vektorsko enačbo
$$\vec a\times(\vec b\times\vec x)=(\vec a\times\vec x)\times\vec b.$$

**14. (1. kol. 2012/13, 4. naloga)** Dana sta vektorja $\vec a,\vec b\in\mathbb R^3$. Določi vse rešitve $\vec x\in\mathbb R^3$ vektorske enačbe
$$(\vec a\cdot\vec x)\,\vec a-2\,\vec b\times\vec x=\vec x\times\vec a.$$

**15. (1. kol. 2014/15, 1. naloga)** Naj bo $\vec a\in\mathbb R^3$ poljuben vektor. Reši sistem enačb
$$\vec a\times(\vec x+\vec y)=\vec y,\qquad\vec a\times(\vec x\times\vec y)=\vec y.$$

---

## C. Teoretične naloge (dokazi)

**16. ⭐** Izreci in dokaži izrek 3.1 (kdaj je $\vec a\times\vec x=\vec b$ rešljiva in katere so vse rešitve).

**17. ⭐** Dokaži: če $\vec a\nparallel\vec b$, je $\{\vec a,\vec b,\vec a\times\vec b\}$ baza $\mathbb R^3$. Izpelji formulo za koeficient $\gamma$ pri $\vec a\times\vec b$.

**18.** Pokaži, da ima $\vec x+\vec a\times\vec x=\vec b$ natanko eno rešitev, in jo izračunaj (izrek 3.3).

**19. ⭐** Pravilno ali napačno? Utemelji (dokaz ali protiprimer).
- a) Za vsak $\vec a\ne\vec0$ in vsak $\vec b$ ima enačba $\vec a\times\vec x=\vec b$ rešitev.
- b) Če je $\vec a\ne\vec0$, $\vec x\times\vec a=\vec0$ in $\vec x\cdot\vec a=0$, je $\vec x=\vec0$.
- c) Množica rešitev enačbe $(\vec a\cdot\vec x)\vec b=\vec a\times\vec x$ je za vse $\vec a,\vec b$ vektorski podprostor $\mathbb R^3$.
- d) Za neka $\vec a,\vec b$ ima enačba $\vec x+\vec a\times\vec x=\vec b$ neskončno rešitev.
- e) $\vec a\times(\vec b\times\vec c)=(\vec a\times\vec b)\times\vec c$ za vse $\vec a,\vec b,\vec c$.
- f) Če je $\vec u=\vec u\times\vec v$, je $\vec u=\vec0$.

---

## Sledenje
Zaupanje vpiši **pred** preverjanjem.

| Naloga | Zaupanje (1–3) | ✓/✗ | Opomba |
|---|---|---|---|
| L2: 4 (ponovitev) | | | |
| L2: 26 c) (ponovitev) | | | |
| 1 ⭐ | | | |
| 2 ⭐ | | | |
| 3 ⭐ | | | |
| 4 ⭐ | | | |
| 5 | | | |
| 6 ⭐ | | | |
| 7 ⭐ ⏱ | | | točke: /25 |
| 8 ⭐ | | | |
| 9 | | | |
| 10 ⭐ | | | |
| 11 ⭐ | | | |
| 12 | | | |
| 13 | | | |
| 14 | | | |
| 15 | | | |
| 16–18 (dokazi) | | | |
| 19 a–f | | | |

---

## Rezultati
Samo končni odgovori, $t,s\in\mathbb R$. Postopek: [[algebra/_rešitve/Lekcija 3 - rešitve|rešitve]].

1. $\vec a=\vec0$: vsi $\vec x$. $\vec a\ne\vec0$, $\vec a\cdot\vec b\ne0$: $\vec x=\vec0$. $\vec a\ne\vec0$, $\vec a\cdot\vec b=0$: $\vec x=t(\vec a-\vec a\times\vec b)$.
2. $\vec x=\dfrac{\vec a\times\vec b}{|\vec a|^2}+\dfrac{(\vec a\cdot\vec b)\,\vec a}{|\vec a|^4}$
3. $\vec x=t(\vec a+\vec b+\vec a\times\vec b)$
4. $\vec a\cdot\vec b\ne-1$: $\vec x=\vec0$. $\vec a\cdot\vec b=-1$: $\vec x=t\vec a$.
5. $\vec x=-\frac45\vec a+\vec b-\frac35\,\vec a\times\vec b$
6. $\vec x=2\vec a+\frac29\vec b+2\,\vec a\times\vec b$
7. $\vec a\cdot\vec b\ne-1$: $\vec x=\vec0$. $\vec a\cdot\vec b=-1$: $\vec x=t(\vec a-\vec b+\vec a\times\vec b)$ (pri $\vec a\parallel\vec b$ je to $t\vec a$).
8. $\vec a\cdot\vec b\ne2$: $\vec x=\vec0$. $\vec a\cdot\vec b=2$: $\vec x=t(\vec a+2\vec b+\vec a\times\vec b)$ (pri $\vec b=2\vec a$ je to $t\vec a$).
9. $\vec a\nparallel\vec b$: $\vec a\cdot\vec b=|\vec a|^2$: $\vec x=t(\vec a\times\vec b-\vec a)$; $\vec a\cdot\vec b=-|\vec a|^2$: $\vec x=t(\vec a\times\vec b+\vec a)$; sicer $\vec x=\vec0$. $\vec b=\pm\vec a$: $\vec x=t\vec a$. Ostali vzporedni: $\vec x=\vec0$.
10. $\vec a\perp\vec b$: $\vec x=t(\vec b-\vec a\times\vec b)$. Sicer $\vec x=\vec0$.
11. $\vec x=s\vec a+\frac{1-4s}9\vec b+\vec a\times\vec b$ (npr. $\frac14\vec a+\vec a\times\vec b+t(4\vec b-9\vec a)$); $|\vec a\times\vec b|^2=20$.
12. $\vec x=t\big(|\vec b|\,\vec a\pm|\vec a|\,\vec b\big)$, $t\ne0$; če štejemo $\vec0$ za vzporeden vsem vektorjem, še $\vec x=t(\vec a\times\vec b)$.
13. $\vec a\perp\vec b$: $\vec x=t(\vec a\times\vec b)$. $\vec a\parallel\vec b$: $\vec x=t\vec a$. Sicer $\vec x=\vec0$.
14. $\vec b=\frac12\vec a$: vsi $\vec x\perp\vec a$. $\vec b\ne\frac12\vec a$ in $|\vec a|^2=2\,\vec a\cdot\vec b$: $\vec x=t(\vec a-2\vec b)$. Sicer $\vec x=\vec0$.
15. $\vec a=\vec0$: $\vec y=\vec0$, $\vec x$ poljuben. $\vec a\ne\vec0$: (i) $\vec y=\vec0$, $\vec x=t\vec a$; ali (ii) $\vec x=-\frac{\vec a}{|\vec a|^2}+\vec u$, $\vec u\perp\vec a$ poljuben, $\vec y=\dfrac{\vec a\times\vec u-|\vec a|^2\vec u}{1+|\vec a|^2}$.
16.–18. Dokazi (glej Teorija).
19. a) N b) P c) P d) N e) N f) P
