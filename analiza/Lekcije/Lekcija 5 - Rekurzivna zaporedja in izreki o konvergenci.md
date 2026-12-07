---
predmet: Analiza 1
tags: [analiza, lekcija, tip-E, tip-G]
datum: 2026-12-07
---
# Lekcija 5: Rekurzivna zaporedja in izreki o konvergenci

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Lekcija 5 - rešitve|Lekcija 5 - rešitve]]

**Tipa E in G** iz [[analiza/Analiza starih kolokvijev|Analiza starih kolokvijev]]: rekurzivno zaporedje $a_{n+1}=f(a_n)$ pride v 8 od 12 kolokvijev (20 točk), linearne rekurzije v vseh od 2019 naprej. Lani je bila to 3. naloga, točkovana **8 + 8 + 4**: sama pajkova skica ne zadošča, omejenost in monotonost je treba **dokazati z indukcijo**. Vir: vaje *sklop 3* (naloge 1–4, 7, 8, 13), DN 6, DN 8.2 in kolokviji 2011/12–2022/23.

**Teorija za kolokvij:** **štirje izreki, ki povejo, *da* zaporedje konvergira** (ne pa h čemu): monotono + omejeno (T19), vloženi intervali (T30), Cauchyjev pogoj (T21), omejeno z enim stekališčem (T22), in število $e$ (T23). Vsi so spodaj z dokazi. Predavatelj je rekel, da pridejo »izreki, ki povejo, da zaporedje konvergira«, zato so ti dokazi ⭐. Pregled vse teorije: [[analiza/Izreki in dokazi|Izreki in dokazi]].

**Čas: ~3 h.**
1. Teorija in recepti (30 min): štiri izreke z dokazi preberi, pokrij in napiši sam.
2. Naloge z ⭐ (~2 h): najprej A (vaje 3.7, 3.2–3.4), nato C (kolokviji), nato F.
3. Ostale naloge so za utrjevanje, če ostane čas.

Rešitve odpri šele, ko nalogo rešiš ali se zatakneš za več kot 10 min.

---

## Teorija

### Definicije
- **Rekurzivno zaporedje:** $a_1$ je dan, $a_{n+1}=f(a_n)$. **Kandidat za limito** je rešitev $L=f(L)$ (negibna točka $f$, presečišče $y=f(x)$ in $y=x$). To velja le, *če* zaporedje konvergira in je $f$ zvezna.
- **Linearna rekurzija 2. reda:** $a_{n+2}=p\,a_{n+1}+q\,a_n$. **Karakteristična enačba:** $\lambda^2=p\lambda+q$.
- **Cauchyjevo zaporedje:** $\forall\varepsilon>0\ \exists N\ \forall m,n\ge N:\ \lvert a_m-a_n\rvert<\varepsilon$. (Členi so od nekod naprej poljubno blizu **drug drugemu**; limite ni treba poznati.)
  Zanikanje: $\exists\varepsilon>0\ \forall N\ \exists m,n\ge N:\ \lvert a_m-a_n\rvert\ge\varepsilon$.

### Štirje izreki o konvergenci

#### Izrek T19 ⭐: Monotono zaporedje je konvergentno ⟺ je omejeno
Če $a_n$ narašča in je navzgor omejeno, je $\lim a_n=\sup a_n$; če pada in je navzdol omejeno, je $\lim a_n=\inf a_n$.
**Dokaz.** (⇒) T16. (⇐) Naj $(a_n)$ narašča, $a=\sup a_n$ (obstaja, T25). Za $\varepsilon>0$ po T2 obstaja $M$ z $a_M>a-\varepsilon$. Ker zaporedje narašča, za $n\ge M$: $a-\varepsilon<a_M\le a_n\le a$, torej $\lvert a_n-a\rvert<\varepsilon$. ∎
*Primer s predavanj:* $b_n=\frac1{\sqrt n}$ pada, $b_n>0$, torej konvergira; limita $c\ge0$ zadošča $c\le\frac1{\sqrt n}$ za vse $n$, torej $c^2\le\frac1n$ in $c=0$ (Arhimed).

#### Izrek T30 ⭐: Izrek o vloženih intervalih
Naj bodo $I_n=[a_n,b_n]$ zaprti intervali z $I_{n+1}\subseteq I_n$ in $\lim(b_n-a_n)=0$. Potem obstaja natanko eno število $c$, ki leži v vseh $I_n$: $\{c\}=\bigcap_n I_n$.
**Dokaz.** $(a_n)$ narašča in je navzgor omejeno z $b_1$, $(b_n)$ pada in je navzdol omejeno z $a_1$; po T19 obe konvergirata. $0=\lim(b_n-a_n)=\lim b_n-\lim a_n$, torej imata isto limito $c$. Ker $a_n\le c=\sup a_k$ in $c=\inf b_k\le b_n$, je $c\in I_n$ za vse $n$. Enoličnost: če $c,c'\in I_n$ za vse $n$, je $\lvert c-c'\rvert\le b_n-a_n\to0$. ∎

#### Izrek T21 ⭐: Cauchyjev pogoj: zaporedje konvergira ⟺ je Cauchyjevo
Cauchyjevo: $\forall\varepsilon>0\ \exists M\ \forall m,n\ge M:\ \lvert a_m-a_n\rvert<\varepsilon$.
**Dokaz (s predavanj).** (⇒) $\lvert a_m-a_n\rvert\le\lvert a_m-a\rvert+\lvert a-a_n\rvert<2\varepsilon$.
(⇐) *Omejeno:* za $\varepsilon=1$ obstaja $M$ z $\lvert a_n-a_M\rvert<1$ za $n\ge M$; vsi členi razen $a_1,\dots,a_{M-1}$ ležijo v $(a_M-1,a_M+1)$. Po T20 ima stekališče $s$. *$s$ je limita:* sicer bi za nek $\varepsilon$ zunaj $(s-\varepsilon,s+\varepsilon)$ ležalo neskončno členov; to omejeno podzaporedje ima stekališče $t$ z $\lvert t-s\rvert\ge\varepsilon$, ki je tudi stekališče $(a_n)$. Cauchyjevo zaporedje pa ne more imeti dveh stekališč: v $(s-\frac\varepsilon3,s+\frac\varepsilon3)$ in v $(t-\frac\varepsilon3,t+\frac\varepsilon3)$ je neskončno členov, torej obstajata $m,n\ge M$ z $\lvert a_m-a_n\rvert\ge\frac\varepsilon3$. Protislovje. ∎

#### Izrek T22: Omejeno zaporedje z enim samim stekališčem je konvergentno
**Dokaz.** Drugi del dokaza T21: če bi bilo zunaj $(s-\varepsilon,s+\varepsilon)$ neskončno členov, bi imelo to podzaporedje (T20) še eno stekališče $t\ne s$. ∎
*Opomba:* omejenost je potrebna: $1,1,1,2,1,3,1,4,\dots$ ima eno stekališče in divergira.

#### Izrek T23 ⭐: Zaporedje $\left(1+\frac1n\right)^n$ konvergira (število $e$)
**Dokaz (s predavanj).** Po binomski formuli
$a_n=\sum_{k=0}^n\binom nk\frac1{n^k}=1+1+\frac1{2!}\left(1-\frac1n\right)+\frac1{3!}\left(1-\frac1n\right)\left(1-\frac2n\right)+\dots+\frac1{n!}\left(1-\frac1n\right)\cdots\left(1-\frac{n-1}n\right)$,
ker $\binom nk\frac1{n^k}=\frac1{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}=\frac1{k!}\left(1-\frac1n\right)\cdots\left(1-\frac{k-1}n\right)$.
- **Narašča:** v $a_{n+1}$ je vsak oklepaj $\left(1-\frac j{n+1}\right)>\left(1-\frac jn\right)$, poleg tega ima $a_{n+1}$ en pozitiven člen več. Torej $a_n<a_{n+1}$.
- **Omejeno:** vsak oklepaj je $\le1$, zato $a_n\le1+1+\frac1{2!}+\dots+\frac1{n!}\le1+1+\frac12+\frac1{2^2}+\dots+\frac1{2^{n-1}}<1+\frac{1}{1-\frac12}=3$.

Po T19 konvergira; limito označimo z $e$. ∎

**Kdaj kateri izrek:**
- **Monotono + omejeno (T19):** rekurzije $a_{n+1}=f(a_n)$, vsote s pozitivnimi členi, produkti, $\frac{a_{n+1}}{a_n}<1$. Najpogostejši.
- **Vloženi intervali (T30):** dve zaporedji $a_n\le b_n$, $(a_n)$ narašča, $(b_n)$ pada, $b_n-a_n\to0$ (aritmetično-geometrična sredina, DN 6.7).
- **Cauchy (T21):** vsote z »mešanimi« predznaki ($\sum\frac{\sin k}{2^k}$), ocene $\lvert a_{n+1}-a_n\rvert\le Cq^n$, dokazne naloge (lani 4. naloga).
- **Omejeno z enim stekališčem (T22):** ko znaš določiti stekališča (podzaporedja).

### Recepti

**1. Rekurzivno zaporedje $a_{n+1}=f(a_n)$ (predloga za kolokvij, 20 točk)**
1. **Kandidati:** reši $L=f(L)$. Faktoriziraj $f(x)-x$: njegov predznak pove, kje zaporedje raste ($f(x)>x$) in kje pada.
2. **Pajkova skica:** nariši $y=f(x)$ in $y=x$. Iz $a_1$ navpično do grafa, vodoravno do premice, spet navpično … Iz skice preberi domnevo: narašča/pada, med katerima mejama.
3. **Omejenost z indukcijo:** npr. $a_n\in(m,L)$. Baza: $a_1$. Korak: iz $a_n<L$ sledi $a_{n+1}=f(a_n)<f(L)=L$, **če $f$ narašča** na tem intervalu (ali neposredno z neenačbo).
4. **Monotonost:** $a_{n+1}-a_n=f(a_n)-a_n$ in uporabi predznak iz koraka 1 na intervalu iz koraka 3.
   Drugače, če $f$ narašča: iz $a_2>a_1$ z indukcijo $a_{n+2}=f(a_{n+1})>f(a_n)=a_{n+1}$.
5. **Sklep:** monotono in omejeno ⇒ konvergentno (T19).
6. **Limita:** v rekurziji pošlji $n\to\infty$: $L=f(L)$. Izberi kandidata, ki ustreza mejam (npr. narašča od $a_1=1$ in je $<2$, torej $L\in[1,2]$).
7. **Drug začetni člen:** negibne točke razdelijo os na intervale. Na vsakem intervalu, ki ga $f$ preslika vase, ponovi 3–6. Če zaporedje narašča in je nad največjo negibno točko, **divergira**: če bi konvergiralo, bi bila limita $\ge a_1$, a takega kandidata ni.

**2. Če $f$ pada:** zaporedje skače okoli limite (pajkova skica je »spirala«). Uporabi podzaporedji $b_k=a_{2k-1}$ in $c_k=a_{2k}$, ki zadoščata $b_{k+1}=g(b_k)$, $g=f\circ f$ ($g$ narašča). Pokaži, da obe konvergirata k istemu $L$; potem $a_n\to L$ (kolokvij 2017/18).

**3. Linearna rekurzija $a_{n+2}=p\,a_{n+1}+q\,a_n$**
1. Karakteristična enačba $\lambda^2=p\lambda+q$.
2. Dve različni realni rešitvi: $a_n=C_1\lambda_1^n+C_2\lambda_2^n$.
   Dvojna rešitev $\lambda$: $a_n=(C_1+C_2n)\lambda^n$.
   Kompleksni $\lambda=re^{\pm i\varphi}$: $a_n=r^n(C_1\cos n\varphi+C_2\sin n\varphi)$.
3. $C_1,C_2$ iz začetnih členov (sistem dveh enačb). **Preveri** $a_0$ in $a_1$ (ali $a_1$, $a_2$; pazi, kje se indeksi začnejo).
4. **Konvergenca:** $\lambda^n\to0$ za $\lvert\lambda\rvert<1$, $\to1$ za $\lambda=1$, divergira za $\lvert\lambda\rvert>1$ in za $\lambda=-1$. Zaporedje konvergira natanko tedaj, ko je koeficient pri vsakem »slabem« $\lambda$ enak 0 (kolokvij 2019/20).
5. **Trik z invarianto** (DN 6.9): pri $a_{n+2}=\frac13a_n+\frac23a_{n+1}$ je $a_{n+2}+\frac13a_{n+1}=a_{n+1}+\frac13a_n$ konstantno.

**4. Kombinatorično štetje** (vaje 3.4, kolokvij 2023/24): $t_n$ = število načinov za dolžino $n$. Glej **zadnjo** ploščo: če je dolžine 1, ostane $t_{n-1}$ načinov, če je dolžine 2, ostane $t_{n-2}$. Dobiš $t_n=(\text{št. barv 1}\times1)\,t_{n-1}+(\text{št. barv 2}\times1)\,t_{n-2}$, $t_0=1$, $t_1$ = število plošč dolžine 1. Nato recept 3.

**5. Cauchyjeva ocena:** za $m>n$
$\lvert a_m-a_n\rvert\le\lvert a_{n+1}-a_n\rvert+\lvert a_{n+2}-a_{n+1}\rvert+\dots+\lvert a_m-a_{m-1}\rvert$ (teleskop + trikotniška neenakost). Če je $\lvert a_{k+1}-a_k\rvert\le\frac C{2^k}$, je vsota $<\frac C{2^{n-1}}\to0$.

---

## A. Rekurzije in monotonost (vaje, sklop 3)

**1. ⭐ (vaje 3.7)** Zaporedje je podano z $a_1=1$ in $a_{n+1}=1+\frac14a_n^2$, $n\in\mathbb N$. Dokaži, da je zaporedje konvergentno, in izračunaj njegovo limito. Kaj pa, če vzamemo drug začetni člen $a_1$?

**2. ⭐ (vaje 3.8)** Izračunaj limiti zaporedij:
- a) $a_n=\underbrace{\sqrt{2+\sqrt{2+\dots+\sqrt2}}}_{n\text{ korenov}}$
- b) $b_n=\underbrace{\sin(\sin(\dots(\sin1)))}_{n\text{ sinusov}}$

**3. (vaje 3.1)** Ugotovi, ali sta zaporedji monotoni oziroma omejeni:
- a) $a_n=\frac1{n+1}+\frac1{n+2}+\dots+\frac1{2n}$
- b) $a_n=\frac1{\sqrt n}+\frac1{\sqrt{n+1}}+\dots+\frac1{\sqrt{2n}}$

**4. ⭐ (vaje 3.2)** Fibonaccijevo zaporedje je podano z $a_0=0$, $a_1=1$ in $a_{n+2}=a_{n+1}+a_n$ za $n\in\mathbb N_0$. Določi splošni člen.

**5. ⭐ (vaje 3.3)** Zaporedje je podano z $a_0=a_1=1$ in $a_{n+2}=a_{n+1}-\frac14a_n$ za $n\in\mathbb N_0$. Določi splošni člen.

**6. ⭐ (vaje 3.4)** Hodnik dimenzije $n\times1$ bi radi pokrili s ploščami 9 različnih barv, pri čemer so 4 plošče dimenzije $1\times1$, 5 plošč pa dimenzije $2\times1$. Na koliko različnih načinov lahko pokrijemo hodnik?

**7. (vaje 3.13)** Pokaži, da je zaporedje $a_n=\frac{\sin1}2+\frac{\sin2}4+\dots+\frac{\sin n}{2^n}$ konvergentno.

---

## B. Domače naloge (DN 6, DN 8.2)

**8. ⭐ (DN 6.3)** Naj bo $a_1=1$ in $a_{n+1}=\frac16\left(a_n^2+a_n+6\right)$. Pokaži, da je zaporedje naraščajoče in navzgor omejeno. Utemelji, da je konvergentno, in izračunaj limito. Kaj pa, če vzamemo drug začetni člen $a_1>0$?

**9. (DN 6.4)** Naj bo $x_1=3$ in $x_{n+1}=3+\dfrac4{3+\frac4{x_n}}$. Pokaži, da je zaporedje monotono in omejeno (pomagaj si s kandidatom za limito). Utemelji, da je konvergentno, in določi limito.

**10. ⭐ (DN 6.5)** Zaporedje je podano z $a_1=5$ in $a_{n+1}=\sqrt{4a_n-3}$. Dokaži, da je konvergentno, in izračunaj limito.

**11. ⭐ (DN 6.7)** Naj bosta $a,b>0$. Zaporedji sta podani z $a_1=a$, $b_1=b$, $a_{n+1}=\sqrt{a_nb_n}$ in $b_{n+1}=\frac{a_n+b_n}2$. Pokaži, da velja $a_n\le b_n$ za $n>1$, da je $(a_n)$ naraščajoče, $(b_n)$ padajoče, in da je $\lim a_n=\lim b_n$ (aritmetično-geometrična sredina).

**12. (DN 6.8)** Zaporedje je podano s splošnim členom $a_n=\sqrt{a+\sqrt{a+\dots+\sqrt a}}$ ($n$ korenov), $a\ge0$. Ugotovi, ali je konvergentno. Če je, izračunaj limito.

**13. ⭐ (DN 6.9)** Izračunaj limito zaporedja, podanega z $a_1=1$, $a_2=b$ in $a_{n+2}=\frac13a_n+\frac23a_{n+1}$.

**14. ⭐ (DN 8.2)** Naj za realno zaporedje velja
$\lvert a_m-a_{m+1}\rvert+\lvert a_{m+1}-a_{m+2}\rvert+\dots+\lvert a_{n-1}-a_n\rvert\le1$ za vsaka $n>m$.
- a) Pokaži, da je zaporedje $b_n=\lvert a_1-a_2\rvert+\lvert a_2-a_3\rvert+\dots+\lvert a_n-a_{n+1}\rvert$ konvergentno.
- b) Dokaži, da je zaporedje $(a_n)$ konvergentno. (Nasvet: s pomočjo a) pokaži, da je $(a_n)$ Cauchyjevo.)

---

## C. Kolokviji: rekurzivna zaporedja in linearne rekurzije

**15. ⭐ (kolokvij 2014/15, 4. naloga)** Zaporedje je podano z $a_1=2$ in $a_{n+1}=\dfrac{5a_n-3}{a_n+1}$ za $n\ge1$. Pokaži, da je konvergentno, in izračunaj limito. Ali lahko izberemo začetni člen $a_1>1$ tako, da bo zaporedje divergentno?

**16. ⭐ (kolokvij 2015/16, 4. naloga)** Dano je zaporedje z $a_1=\frac{2015}{2016}$ in $a_{n+1}=-\frac{a_n^2}3+2a_n$. Dokaži, da je konvergentno, in določi limito.

**17. ⭐ (kolokvij 2016/17, 4. naloga)** Zaporedje $(a_n)_{n\in\mathbb N_0}$ ustreza rekurzivni formuli $a_{n+1}=\frac{a_n^2}2+a_n$.
- a) Določi limito, če je $a_0=-1$. Vse korake natančno računsko utemelji.
- b) S pomočjo skice obravnavaj konvergenco za $a_0=0$ in $a_0>0$.

**18. ⭐ (kolokvij 2017/18, 4. naloga)** Podano je zaporedje $a_{n+1}=1+\frac2{a_n}$, $a_1=1$.
- a) Grafično ponazori njegovo obnašanje.
- b) Dokaži, da je konvergentno, in določi limito.

*Nasvet: zaporedje razbij na dve monotoni, rekurzivno podani podzaporedji.*

**19. ⭐ (kolokvij 2019/20, 6. naloga)** Zaporedje $(a_n)_{n\in\mathbb N_0}$ je podano z $a_{n+2}=\frac52a_{n+1}-a_n$ in $a_0=1$. Za katere vrednosti $a_1\in\mathbb R$ je zaporedje konvergentno?

**20. (kolokvij 2018/19, 4. naloga)** Zaporedje je podano z $a_{n+1}=\dfrac{a_n}{2(1+a_n^2)^2}$.
- a) Pokaži, da za vsak $a_0\in\mathbb R$ velja $\lim a_n=0$.
- b) Poišči začetno vrednost $a_0\in\mathbb C$, pri kateri je kompleksno zaporedje definirano za vse $n$ in ne konvergira proti 0.

**21. (kolokvij 2011/12, 2. naloga)** Dano je zaporedje z $a_1=\sqrt2$ in $a_{n+1}=\frac{a_n+1}2$.
- a) Dokaži, da je konvergentno, in izračunaj limito.
- b) Pokaži, da so vsi členi iracionalna števila.

**22. (kolokvij 2013/14, 3. naloga)** Zaporedje ustreza zvezi $a_{n+1}=\frac{2a_n-1}{a_n}$. Dokaži, da konvergira, in določi limito, če je $a_1=2$.

**23. (kolokvij 2022/23, 5. naloga, Pedagoška)** Zaporedje je podano z $a_n=\left(\sqrt2\right)^{a_{n-1}}$, $n\in\mathbb N$, $a_0=1$.
- a) Zapiši prve 4 člene.
- b) Dokaži, da je zaporedje konvergentno.
- c) Določi limito. (Brez dokaza smeš uporabiti, da ima enačba $x=(\sqrt2)^x$ natanko dve realni rešitvi. Ugani ju.)

---

## F. Teoretične naloge (teoretični del kolokvija)

**24. ⭐ (kolokvij 2021/22, 4. naloga)** Naj bo $\mathcal A$ množica vseh divergentnih zaporedij $(a_n)_{n\in\mathbb N}$, ki zadoščajo rekurzivni zvezi $a_{n+2}=\frac72a_{n+1}-\frac32a_n$. Konstruiraj injektivni preslikavi $f:\mathcal A\to\mathbb R^2$ in $g:\mathbb R^2\to\mathcal A$ ter s tem pokaži, da gre za ekvipolentni množici.
*(Zelo podobno lanski 4. nalogi: moč množice zaporedij.)*

**25. ⭐ (kolokvij 2022/23, 5. naloga, Matematika)** Hofstadterjevo zaporedje $(G_n)$ je podano z $G_n=n-G_{G_{n-1}}$, $n\in\mathbb N$, in $G_0=0$.
- a) Dokaži, da zveza res podaja zaporedje (pokaži z indukcijo, da je $0\le G_n\le n$, zato je $G_{G_{n-1}}$ že definiran).
- b) Dokaži, da je $(G_n)$ naraščajoče in neomejeno.

**26. ⭐ (kolokvij 2019/20, 7. naloga)**
- a) Dokaži, da obstaja $\lim\limits_{n\to\infty}\left(\left(1+\frac12\right)\left(1+\frac1{2^2}\right)\cdots\left(1+\frac1{2^n}\right)\right)$. *Pomoč:* za $x>0$ velja $\ln(1+x)<x$.
- b) Naj bo $(a_n)$ zaporedje pozitivnih števil, ki za vsak $n$ zadošča $\dfrac{a_{n+1}}{a_n}\le1+\dfrac1{2^n}$, in za katerega $\left(\frac{a_{n+1}}{a_n}\right)$ ne konvergira k 1. Dokaži, da je $\lim a_n=0$.

**27. ⭐ (kolokvij 2020/21, 5. b)** Naj bo $(c_n)$ zaporedje realnih števil, za katerega velja $\lim\limits_{n\to\infty}(c_{2n}-c_n)=0$. Ali je $(c_n)$ nujno Cauchyjevo? Odgovor dobro utemelji.

**28. ⭐ Izreci in dokaži** (brez gledanja v teorijo, nato primerjaj):
- a) Monotono zaporedje je konvergentno natanko tedaj, ko je omejeno (T19).
- b) Izrek o vloženih intervalih (T30).
- c) Zaporedje je konvergentno natanko tedaj, ko je Cauchyjevo (T21). Najprej (⇒), nato (⇐) v treh korakih: omejeno → stekališče → stekališče je limita.
- d) Omejeno zaporedje z enim samim stekališčem je konvergentno (T22). Zakaj je omejenost potrebna?
- e) Zaporedje $\left(1+\frac1n\right)^n$ je naraščajoče in omejeno s 3 (T23).

**29. ⭐ (P/N trditve s kolokvijev 2012/13–2021/22)** Ali je trditev pravilna (P) ali napačna (N)? Odgovor **utemelji**.
- a) Zaporedje je konvergentno natanko tedaj, ko zadošča Cauchyjevemu pogoju.
- b) Če je zaporedje naraščajoče in omejeno, je konvergentno.
- c) Vsako padajoče zaporedje pozitivnih realnih števil je konvergentno.
- d) Če naraščajoče zaporedje zadošča $a_n\le2016$ za vsak $n$, je konvergentno.
- e) Zaporedje $(a_n)$ je Cauchyjevo, če za vsak $\varepsilon>0$ obstajata različni naravni števili $m$ in $n$, da je $\lvert a_m-a_n\rvert<\varepsilon$.
- f) Če za vsak $\varepsilon>0$ obstaja $N\in\mathbb N$, da za vse $m,n>N$ velja $\lvert a_m-a_n\rvert<\varepsilon$, je zaporedje konvergentno.
- g) Zaporedje $a_n=\left(\frac{n+2}{n+1}\right)^n$ je Cauchyjevo.
- h) Zaporedje $a_n=\sqrt n$ je Cauchyjevo.
- i) Zaporedje $a_n=\sqrt[n]n$ je Cauchyjevo.
- j) Vsako Cauchyjevo zaporedje realnih števil je omejeno.
- k) Zaporedje $a_n=\frac{1+\cos n}{n^2}$ je Cauchyjevo.
- l) Če ima omejeno zaporedje natanko eno stekališče, je konvergentno.
- m) Če ima zaporedje realnih števil natanko eno stekališče, je konvergentno.
- n) Naraščajoče zaporedje, ki ima konvergentno podzaporedje, je konvergentno.
- o) Če je $\lvert a_{n+1}-a_n\rvert<\frac1n$ za vse $n$, je zaporedje Cauchyjevo.
- p) Če je $\lvert a_{n+1}-a_n\rvert\le\frac1{2^n}$ za vse $n$, je zaporedje konvergentno.

---

## Ponovitev

Brez gledanja v rešitve:

**P1. (L4, 2d)** $\lim\left(1+\frac2n\right)^{2n+3}$.

**P2. (L4, 7b)** Stekališča zaporedja $b_n=1+\frac n{n+1}\cos\frac{n\pi}2$ s podzaporedji.

**P3. (L3, 9)** Dokaži, da imata množici $\mathbb R$ in $\mathbb R\times\{0,1\}$ isto moč.

Rešitve so v rešitvah [[analiza/_rešitve/Lekcija 4 - rešitve|lekcije 4]] in [[analiza/_rešitve/Lekcija 3 - rešitve|lekcije 3]].

---

## Po reševanju
- Napake mi pošlji (ali jih vpiši v [[analiza/Dnevnik napak|Dnevnik napak]]).
- Naprej: skupaj naredimo [[analiza/Plonk listek|plonk listek]], nato simulacija [[analiza/Testi/Kolokvij 2025-26|Kolokvij 2025-26]].
