---
predmet: Analiza 1
tags: [analiza, lekcija, tip-B]
datum: 2026-12-07
---
# Lekcija 4: Limite zaporedij, stekališča, lim sup

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Lekcija 4 - rešitve|Lekcija 4 - rešitve]]

**Tip B** iz [[analiza/Analiza starih kolokvijev|Analiza starih kolokvijev]]: pride v 10 od 12 kolokvijev, 15–20 točk. Lani je bila to 2. naloga (konjugirani izraz in limita tipa $1^\infty$). Skupaj z rekurzijami (lekcija 5) so zaporedja vsako leto **40 točk**. Vir: vaje *sklop 3* (naloge 5, 6, 9–12, 14, 15), domače naloge DN 6–8 in kolokviji 2011/12–2022/23 (2023/24, 2024/25 in 2025/26 so rezervirani za simulacijo).

**Teorija za kolokvij:** izreki s predavanj za to poglavje (T15–T18, T20, T24, T31–T35) so spodaj, z dokazi. Najpomembnejši ⭐: enoličnost limite, konvergentno je omejeno, računska pravila, sendvič, Bolzano–Weierstrass, stekališče ⟺ podzaporedje. Štirje izreki o konvergenci (monotono + omejeno, vloženi intervali, Cauchy, eno stekališče) so v [[analiza/Lekcije/Lekcija 5 - Rekurzivna zaporedja in izreki o konvergenci|lekciji 5]]. Pregled vse teorije: [[analiza/Izreki in dokazi|Izreki in dokazi]].

**Čas: ~3 h.**
1. Teorija in recepti (30 min): definicije in izreke preberi, dokaze ⭐ pokrij in napiši sam.
2. Naloge z ⭐ (~2 h): najprej A, nato C (kolokviji), nato F (teoretične).
3. Ostale naloge so za utrjevanje, če ostane čas.

Rešitve odpri šele, ko nalogo rešiš ali se zatakneš za več kot 10 min.

---

## Teorija

### Definicije
- **Zaporedje** je preslikava $a:\mathbb N\to\mathbb R$, $n\mapsto a_n$.
- $(a_n)$ je **navzgor omejeno**, če obstaja $M$ z $a_n\le M$ za vse $n$; **navzdol omejeno**, če obstaja $m$ z $a_n\ge m$; **omejeno**, če je oboje (ekvivalentno: $\lvert a_n\rvert\le M$ za vse $n$).
- $(a_n)$ je **naraščajoče**, če $a_{n+1}\ge a_n$ za vse $n$ (strogo: $>$), **padajoče**, če $a_{n+1}\le a_n$. **Monotono** = naraščajoče ali padajoče.
- **Limita:** $\lim\limits_{n\to\infty}a_n=a$, če
  $\forall\varepsilon>0\ \exists N\in\mathbb N\ \forall n\ge N:\ \lvert a_n-a\rvert<\varepsilon$.
  Z besedami: v vsaki okolici $(a-\varepsilon,a+\varepsilon)$ ležijo vsi členi razen končno mnogo. Zaporedje z limito je **konvergentno**, sicer **divergentno**.
- $\lim a_n=\infty$, če $\forall M\ \exists N\ \forall n\ge N:\ a_n>M$. (Tako zaporedje je divergentno.)
- **Podzaporedje:** $(a_{n_k})_k$, kjer je $n_1<n_2<n_3<\dots$ (strogo naraščajoči indeksi, zato $n_k\ge k$).
- **Stekališče:** $s$ je stekališče $(a_n)$, če je v vsaki okolici $(s-\varepsilon,s+\varepsilon)$ **neskončno mnogo** členov.
  Razlika z limito: pri limiti so zunaj okolice le končno mnogi členi, pri stekališču so v okolici neskončno mnogi (zunaj jih je lahko tudi neskončno).
- $\limsup a_n$ = največje stekališče, $\liminf a_n$ = najmanjše stekališče (za omejeno zaporedje).

**Zanikanje limite** (za dokaz, da $a$ *ni* limita): $\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ \lvert a_n-a\rvert\ge\varepsilon$, torej je zunaj neke okolice neskončno členov.

### Izreki

#### Izrek T15 ⭐: Limita je enolična
**Dokaz.** Naj $a_n\to a$ in $a_n\to b$, $a\ne b$, $\varepsilon=\frac{\lvert a-b\rvert}{2}$. Za dovolj velik $n$ je $\lvert a_n-a\rvert<\varepsilon$ in $\lvert a_n-b\rvert<\varepsilon$, torej $\lvert a-b\rvert\le\lvert a-a_n\rvert+\lvert a_n-b\rvert<2\varepsilon=\lvert a-b\rvert$. Protislovje. ∎

#### Izrek T16 ⭐: Konvergentno zaporedje je omejeno
**Dokaz.** Za $\varepsilon=1$ obstaja $N$, da je $\lvert a_n-a\rvert<1$ za $n\ge N$, torej $\lvert a_n\rvert<\lvert a\rvert+1$. Potem $\lvert a_n\rvert\le\max\{\lvert a_1\rvert,\dots,\lvert a_{N-1}\rvert,\lvert a\rvert+1\}$ za vse $n$. ∎
(Obrat ne velja: $(-1)^n$.)

#### Izrek T17 ⭐: Računska pravila
Če $a_n\to a$ in $b_n\to b$, potem $a_n\pm b_n\to a\pm b$, $a_nb_n\to ab$, in $\frac{a_n}{b_n}\to\frac ab$, če $b_n\ne0$, $b\ne0$.
**Dokaz (vsota).** Za $\varepsilon>0$ izberi $N$, da je $\lvert a_n-a\rvert<\frac\varepsilon2$ in $\lvert b_n-b\rvert<\frac\varepsilon2$ za $n\ge N$. Potem $\lvert a_n+b_n-a-b\rvert<\varepsilon$.
**(produkt)** $\lvert a_nb_n-ab\rvert\le\lvert a_n\rvert\lvert b_n-b\rvert+\lvert b\rvert\lvert a_n-a\rvert\le M\lvert b_n-b\rvert+\lvert b\rvert\lvert a_n-a\rvert\to0$, kjer je $M$ meja za $\lvert a_n\rvert$ (T16). **(1/a_n)** Ker $a\ne0$, so od nekod naprej vsi $\lvert a_n\rvert>\frac{\lvert a\rvert}2$; naj bo $\eta=\min\{\frac{\lvert a\rvert}2,\lvert a_1\rvert,\dots,\lvert a_M\rvert\}>0$. Potem $\left\lvert\frac1a-\frac1{a_n}\right\rvert=\frac{\lvert a_n-a\rvert}{\lvert a\rvert\lvert a_n\rvert}\le\frac{\lvert a_n-a\rvert}{\lvert a\rvert\eta}\to0$. ∎

#### Izrek T18 ⭐: Izrek o sendviču
Če $a_n\le c_n\le b_n$ (od nekod naprej) in $a_n\to L$, $b_n\to L$, potem $c_n\to L$.
**Dokaz.** Za $\varepsilon>0$ je za velike $n$: $L-\varepsilon<a_n\le c_n\le b_n<L+\varepsilon$. ∎

#### Izrek T31: Podzaporedje konvergentnega zaporedja konvergira k isti limiti
**Dokaz.** Za $\varepsilon>0$ obstaja $M$ z $\lvert x_n-x\rvert<\varepsilon$ za $n\ge M$. Ker $n_i\ge i$, je $\lvert x_{n_i}-x\rvert<\varepsilon$ za $i\ge M$. ∎
*Posledica:* rep zaporedja ima isto limito. Če ima zaporedje dve podzaporedji z različnima limitama, divergira.

#### Izrek T32: Če $a_n\le b_n$ za vse $n$, je $\lim a_n\le\lim b_n$
**Dokaz.** Če $a=\lim a_n>b=\lim b_n$, vzemi $\varepsilon=\frac{a-b}2$: za velike $n$ je $b_n<b+\varepsilon=a-\varepsilon<a_n$. Protislovje. ∎

#### Izrek T24 ⭐: Stekališče in podzaporedja
$s$ je stekališče $(a_n)$ (v vsaki okolici $s$ je neskončno členov) ⟺ obstaja podzaporedje $a_{n_k}\to s$.
**Dokaz.** (⇐) V vsaki okolici so vsi $a_{n_k}$ od nekod naprej. (⇒) Izberi $n_1$ z $\lvert a_{n_1}-s\rvert<1$, nato $n_2>n_1$ z $\lvert a_{n_2}-s\rvert<\frac12$, …, $n_k>n_{k-1}$ z $\lvert a_{n_k}-s\rvert<\frac1k$ (mogoče, ker je členov neskončno). ∎
$\limsup a_n$ = največje stekališče, $\liminf a_n$ = najmanjše.

#### Izrek T20 ⭐: Vsako omejeno zaporedje ima stekališče (Bolzano–Weierstrass)
**Dokaz (s predavanj).** Naj bo $m$ spodnja meja, $M$ zgornja. $U=\{u\in\mathbb R\mid a_n<u$ za največ končno mnogo $n\}$. $m\in U$, torej $U\ne\emptyset$; $M+1\notin U$ (vsi členi so manjši od $M+1$) in če $u\in U$, so v $U$ tudi vsa manjša števila, zato je $U$ navzgor omejena z $M+1$. Naj bo $a=\sup U$ (T25). Za $\varepsilon>0$: $a-\frac\varepsilon2\in U$ (če $b\in U$, so v $U$ vsa manjša števila), $a+\frac\varepsilon2\notin U$. Torej je levo od $a+\frac\varepsilon2$ neskončno členov, levo od $a-\frac\varepsilon2$ pa končno. V $(a-\varepsilon,a+\varepsilon)$ je neskončno členov: $a$ je stekališče. ∎
*Posledica (s T24):* vsako omejeno zaporedje ima konvergentno podzaporedje.
(Drug dokaz: bisekcija intervala, kjer vsakič izberemo polovico z neskončno členi.)

#### Izrek T33: Posebne limite (s predavanj)
- $\lvert a\rvert<1\Rightarrow a^n\to0$; $a>1\Rightarrow a^n\to\infty$. *Dokaz:* za $a\in(0,1)$ je $a^n$ padajoče in omejeno z $0$, limita $L$ zadošča $L=aL$, torej $L=0$; za negativne $a$ sendvič $-\lvert a\rvert^n\le a^n\le\lvert a\rvert^n$. Za $a>1$: naraščajoče, če bi bilo omejeno, bi bila limita $L=aL$, $L=0$, nemogoče.
- $\sqrt[n]a\to1$ za $a>0$. *Dokaz ($a>1$):* $\sqrt[n]a$ pada in je $\ge1$, limita $L\ge1$; če $L>1$, je $a\ge L^n\to\infty$ za vse $n$, protislovje.
- $\sqrt[n]n\to1$. *Dokaz:* $n=(1+(\sqrt[n]n-1))^n\ge\binom n2(\sqrt[n]n-1)^2$, torej $0\le\sqrt[n]n-1\le\sqrt{\frac2{n-1}}\to0$, sendvič.
- $\frac{n^\alpha}{q^n}\to0$ za $q>1$. *Dokaz:* $a_{n+1}=\left(1+\frac1n\right)^\alpha\frac1q\,a_n$ in $\left(1+\frac1n\right)^\alpha\frac1q<1$ od nekod naprej; od tam pada in je $\ge0$, limita $L=\frac1qL$, torej $L=0$.

#### Izrek T34: $\limsup$ in $\liminf$
Za omejeno $(a_n)$ je $J$ množica stekališč, $\limsup a_n=\sup J$, $\liminf a_n=\inf J$ (in sta tudi stekališči, torej max/min $J$).
**Karakterizacija:** $s=\limsup a_n$ ⟺ za vsak $\varepsilon>0$: (1) $a_n>s+\varepsilon$ za kvečjemu končno mnogo $n$ in (2) $a_n>s-\varepsilon$ za neskončno mnogo $n$.
Tudi: $\limsup a_n=\inf_n\left(\sup_{k\ge n}a_k\right)=\lim_n\left(\sup_{k\ge n}a_k\right)$ ($\sup_{k\ge n}a_k$ pada, T19).
Če $a_n\le b_n$, je $\limsup a_n\le\limsup b_n$ in $\liminf a_n\le\liminf b_n$.

#### Izrek T35: Zaporedja kompleksnih števil
$z_n\to z$ ⟺ $\operatorname{Re}z_n\to\operatorname{Re}z$ in $\operatorname{Im}z_n\to\operatorname{Im}z$. Posledično: računska pravila in Cauchyjev pogoj veljajo tudi v $\mathbb C$.
**Dokaz.** (⇒) $\lvert\operatorname{Re}z_n-\operatorname{Re}z\rvert\le\lvert z_n-z\rvert<\varepsilon$, enako za $\operatorname{Im}$. (⇐) $\lvert z_n-z\rvert=\sqrt{(\operatorname{Re}z_n-\operatorname{Re}z)^2+(\operatorname{Im}z_n-\operatorname{Im}z)^2}<\sqrt2\,\varepsilon$. ∎

### Recepti

**1. Limita po definiciji** (vaje 3.5, DN 6.2, DN 8.1)
1. Izračunaj in poenostavi $\lvert a_n-a\rvert$ (skupni imenovalec).
2. Oceni navzgor z nečim preprostim: števec navzgor ($\lvert\cos\rvert\le1$), imenovalec navzdol. Npr. $\lvert a_n-a\rvert\le\frac{C}{2n-1}$.
3. Reši $\frac C{2n-1}<\varepsilon$ na $n$: $n>\frac12\left(\frac C\varepsilon+1\right)$.
4. Zapiši: *Naj bo $\varepsilon>0$ poljuben. Izberimo $N\in\mathbb N$, $N>\dots$ (obstaja po Arhimedu). Za $n\ge N$ velja $\lvert a_n-a\rvert\le\dots<\varepsilon$.*

**2. Racionalni izraz:** deli števec in imenovalec z **najvišjo potenco** $n$ v imenovalcu. Npr. $\frac{2n^3+6n-3}{7n-3n^3+2}=\frac{2+6/n^2-3/n^3}{7/n^2-3+2/n^3}\to-\frac23$.

**3. Razlika korenov ($\infty-\infty$): konjugirani izraz.**
$\sqrt{A}-\sqrt{B}=\dfrac{A-B}{\sqrt A+\sqrt B}$. Npr. $\sqrt{n+1}-\sqrt n=\frac1{\sqrt{n+1}+\sqrt n}\to0$, $n(\sqrt{n^2+4}-n)=\frac{4n}{\sqrt{n^2+4}+n}\to2$.

**4. Limite tipa $1^\infty$** (lani 2. naloga, 2022/23 1. naloga):
$\lim\left(1+\frac xn\right)^n=e^x$ in splošneje:
če $a_n\to1$ in $b_n\to\infty$, je $\lim a_n^{b_n}=e^{\lim(a_n-1)b_n}$.
Npr. $\left(1+\frac2n\right)^{2n+3}\to e^{\lim\frac2n(2n+3)}=e^4$, $\left(\frac n{n+1}\right)^n=\frac1{(1+\frac1n)^n}\to\frac1e$.
Pozor: če osnova **ne** gre proti 1, ni tipa $1^\infty$: $\left(\frac{2n-1}{n+2}\right)^n\to\infty$, ker gre osnova proti $2>1$.

**5. Vsota $n$ členov (sendvič):** (število členov) × (najmanjši člen) $\le$ vsota $\le$ (število členov) × (največji člen).
Npr. $\frac n{\sqrt{n^2+n}}\le\frac1{\sqrt{n^2+1}}+\dots+\frac1{\sqrt{n^2+n}}\le\frac n{\sqrt{n^2+1}}$, obe meji gresta proti 1. **Najprej preštej člene!**

**6. $n$-ti koren vsote:** izpostavi največji člen. $M\le\sqrt[n]{a_1^n+\dots+a_k^n}\le\sqrt[n]k\,M$, kjer je $M=\max a_i$, in $\sqrt[n]k\to1$. Npr. $\sqrt[n]{1^n+2^n+\dots+2022^n}\to2022$.

**7. Kvocient $\frac{a_{n+1}}{a_n}$:** če $\frac{a_{n+1}}{a_n}\le q<1$ od nekod naprej in $a_n>0$, zaporedje od tam pada in je omejeno z 0; limita $L$ zadošča $L=(\lim\frac{a_{n+1}}{a_n})L$, torej $L=0$. Npr. $\frac{1000^n}{n!}\to0$, $\frac{(2n)!}{2^{3n}(n!)^2}\to0$.
Tudi (vaje 3.11): če $\frac{a_{n+1}}{a_n}\to a>0$, je $\sqrt[n]{a_n}\to a$.

**8. Hitrost rasti:** $\ln n\ll n^\alpha\ll q^n\ll n!\ll n^n$ ($\alpha>0$, $q>1$); kvocient levega in desnega gre proti 0. Posebne limite: $\sqrt[n]a\to1$, $\sqrt[n]n\to1$, $q^n\to0$ za $\lvert q\rvert<1$ (T33).

**9. Logaritem:** $\log$ je zvezen, zato $\lim\log a_n=\log\lim a_n$. Npr. $n\log_2\left(1-\frac1{2n}\right)=\log_2\left(1-\frac1{2n}\right)^n\to\log_2e^{-1/2}$.

**10. Stekališča:** razdeli indekse po ostankih glede na periodo ($n$ sod/lih, $n\bmod3$, $n\bmod4$, …), na vsakem podzaporedju izračunaj limito. Stekališča so točno te limite (če jih je končno mnogo podzaporedij, ki pokrijejo vse indekse). $\limsup$ = največja, $\liminf$ = najmanjša. Pri vsakem stekališču **napiši podzaporedje**, ki k njemu konvergira (npr. $a_{4k}$).
Če je eno podzaporedje neomejeno, je zaporedje neomejeno; njegovi členi ne dajo realnega stekališča.

**11. Dokaz, da zaporedje divergira:** dve podzaporedji z različnima limitama (T31) ali neomejenost (T16).

---

## A. Limite (vaje, sklop 3)

**1. ⭐ (vaje 3.5)** Po definiciji dokaži, da je limita zaporedja s splošnim členom
$$a_n=\frac{6n-5\cos\frac{n\pi}2}{2n-1}$$
enaka 3.

**2. ⭐ (vaje 3.6)** Izračunaj limite zaporedij:
- a) $\lim\limits_{n\to\infty}\dfrac{2n^3+6n-3}{7n-3n^3+2}$
- b) $\lim\limits_{n\to\infty}\left(\sqrt{n+1}-\sqrt n\right)$
- c) $\lim\limits_{n\to\infty}\left(n^2\sqrt{n^2+1}-n^3\right)$
- d) $\lim\limits_{n\to\infty}\left(1+\frac2n\right)^{2n+3}$
- e) $\lim\limits_{n\to\infty}\left(\frac n{n+1}\right)^n$
- f) $\lim\limits_{n\to\infty}n\left(\log_2(2n-1)-\log_2n-1\right)$

**3. ⭐ (vaje 3.9)** Izračunaj limito zaporedja $a_n=\dfrac{1000^n}{n!}$.

**4. (vaje 3.10)**
- a) Naj bo zaporedje $(x_n)$ konvergentno z limito $x$. Dokaži, da potem tudi zaporedje $\left(\frac{x_1+x_2+\dots+x_n}n\right)$ konvergira proti $x$.
- b) Naj bo zaporedje $(x_n)$, $x_n>0$, konvergentno z limito $x>0$. Dokaži, da potem tudi zaporedje $\left(\sqrt[n]{x_1x_2\cdots x_n}\right)$ konvergira proti $x$.

**5. ⭐ (vaje 3.11)** Naj za zaporedje $(a_n)$, $a_n>0$, obstaja limita $\lim\limits_{n\to\infty}\frac{a_{n+1}}{a_n}=a>0$. Pokaži, da potem velja $\lim\limits_{n\to\infty}\sqrt[n]{a_n}=a$. S primerom pokaži, da obratno ne velja. Nato izračunaj limite:
- a) $a_n=\sqrt[n]n$
- b) $a_n=\dfrac n{\sqrt[n]{n!}}$
- c) $a_n=\dfrac{\ln n}n$

(Če dokaza ne znaš, najprej reši nalogo 4b in uporabi $x_1=a_1$, $x_k=\frac{a_k}{a_{k-1}}$. Limite a)–c) reši v vsakem primeru.)

**6. ⭐ (vaje 3.12)** Izračunaj limito zaporedja
$$a_n=\frac1{\sqrt{n^2+1}}+\frac1{\sqrt{n^2+2}}+\dots+\frac1{\sqrt{n^2+n}}.$$

**7. ⭐ (vaje 3.14)** Določi vsa stekališča danega zaporedja in za vsako stekališče poišči podzaporedje, ki k temu stekališču konvergira:
- a) $a_n=(-1)^n-1$
- b) $b_n=1+\frac n{n+1}\cos\frac{n\pi}2$

**8. ⭐ (vaje 3.15)** Določi $\limsup a_n$ in $\liminf a_n$ za zaporedje
$$a_n=\frac1n-\frac2n+\frac3n-\frac4n+\dots+(-1)^{n-1}\frac nn.$$

*Vaje 3.1–3.4, 3.7, 3.8 in 3.13 so v lekciji 5 (monotonost, rekurzije, Cauchy).*

---

## B. Domače naloge 6–8

**9. (DN 6.1)** Naj bo $a_n=\frac2{3n+7}$. Napiši nekaj členov. Ugotovi, ali je zaporedje navzgor omejeno, navzdol omejeno, naraščajoče, padajoče in ali je konvergentno. Če konvergira, izračunaj limito.

**10. ⭐ (DN 6.2)** Po definiciji dokaži, da je $\lim\limits_{n\to\infty}\dfrac{3n+1}{2n-1}=\dfrac32$.

**11. (DN 8.1)** Po definiciji dokaži, da je $\lim\limits_{n\to\infty}\dfrac{1+3ni}{n(1+i)}=\dfrac{3+3i}2$.

**12. ⭐ (DN 7.1)** Naj bo $a_n=\dfrac1{\sqrt{n^4+1}}+\dfrac1{\sqrt{n^4+2}}+\dots+\dfrac1{\sqrt{n^4+3n^2}}$. Dokaži, da je zaporedje konvergentno, in izračunaj limito.

**13. (DN 7.2)** Poišči primere zaporedij z lastnostmi:
- a) divergentno zaporedje z enim samim stekališčem,
- b) omejeno divergentno zaporedje,
- c) zaporedje z natanko dvema stekališčema,
- d) zaporedje, ki ima neskončno mnogo stekališč.

**14. ⭐ (DN 7.3)** Določi vsa stekališča in za vsako poišči podzaporedje, ki k njemu konvergira:
- a) $a_n=\dfrac n{\sqrt{n^2+1}}+\operatorname{arctg}\left((-1)^n\sqrt n\right)$
- b) $b_n=\left(\dfrac n{n-1}\right)^n\cos\left(n(n+1)\dfrac\pi3\right)$

**15. (DN 7.4)** Če obstajajo, izračunaj limite zaporedij:
- a) $\frac12,\frac32,\frac34,\frac54,\frac56,\dots$
- b) $0{,}2;\ 0{,}21;\ 0{,}212;\ 0{,}2121;\ \dots$

**16. (DN 7.5)** Izračunaj limite:
- a) $\lim\frac{n-3}{n+2}$  b) $\lim\frac1{n+4}$  c) $\lim\frac{n^2-1}{n+5}$
- d) ⭐ $\lim\left(n\sqrt{n^2+4}-n^2\right)$  e) ⭐ $\lim\dfrac{2^{n+1}+3^{n+1}}{2^n+3^n}$  f) $\lim\dfrac{n+(-1)^n}{n-(-1)^n}$

**17. ⭐ (DN 7.6)** Izračunaj limite:
- a) $\lim\left(1+\frac3n\right)^n$
- b) $\lim\left(\frac{2n-1}{n+2}\right)^n$
- c) $\lim\left(\frac{n^2+1}{n^2-2}\right)^{n^2}$

**18. (DN 6.10\*)** Pokaži, da je zaporedje $a_n=\dfrac1{n+1}+\dfrac1{\sqrt[2]{n+2}}+\dots+\dfrac1{\sqrt[n]{2n}}$ divergentno.

---

## C. Kolokviji: limite in stekališča

**19. ⭐ (kolokvij 2022/23, 1. naloga)** Izračunaj limiti:
- a) $\lim\limits_{n\to\infty}\left(\frac{n+1}n\right)^{\sqrt{n^2-1}-\sqrt{n+1}}$
- b) $\lim\limits_{n\to\infty}\sqrt[n]{1^n+2^n+\dots+2022^n}$

**20. ⭐ (kolokvij 2011/12, 3. naloga)** Dokaži, da je zaporedje
$$a_n=\frac1{n\sqrt[3]{n^6+1}}+\frac1{n\sqrt[3]{n^6+2}}+\dots+\frac1{n\sqrt[3]{n^6+2011n^3}}$$
konvergentno, in določi njegovo limito.

**21. ⭐ (kolokvij 2014/15, 5. naloga)** Zaporedje je podano s predpisom $a_n=\frac1n+\frac1{n+1}+\dots+\frac1{2n}$.
- a) Dokaži, da je zaporedje $(a_n)$ konvergentno.
- b) Ugotovi, ali je zaporedje $(a_n^n)$ konvergentno. Če je, izračunaj njegovo limito.

**22. ⭐ (kolokvij 2012/13, 3. naloga)** Dano je zaporedje
$$a_n=\left(\frac{n+2}{n+1}\right)^n\operatorname{tg}\frac{2n\pi}3+n^{1-(-1)^n}.$$
- a) Ali je zaporedje omejeno?
- b) Določi vsa njegova (realna) stekališča.

**23. ⭐ (kolokvij 2021/22, 2. naloga)** Pokaži, da je število $\sqrt[n]{2^n-1}$, $n\ge2$, iracionalno, in izračunaj $\lim\limits_{n\to\infty}\sqrt[n]{2^n-1}$.

**24. (kolokvij 2017/18, 5. naloga)**
- a) Pokaži, da je zaporedje $a_n=\dfrac{(2n)!}{2^{3n}(n!)^2}$ omejeno.
- b) Pokaži, da je zaporedje konvergentno, in izračunaj njegovo limito.

**25. (kolokvij 2018/19, 5. naloga)**
- a) Ali obstaja zaporedje pozitivnih realnih števil, katerega stekališča so natanko elementi množice $A=\{0\}\cup\{\frac1n\mid n\in\mathbb N\}$? Odgovor dobro utemelji.
- b) Pokaži, da je zaporedje $a_k=\frac k{2^k}$ monotono. Nato pokaži, da je zaporedje $b_n=\dfrac{a_1^n+a_2^n+\dots+a_n^n}n$ konvergentno, in izračunaj njegovo limito.

---

## F. Teoretične naloge (teoretični del kolokvija)

Dokazne naloge z limitami: na kolokviju je treba **natančno uporabiti definicijo** (limita, stekališče, $\limsup$) in ne le računati.

**26. ⭐ (kolokvij 2021/22, 5. naloga)** Naj bosta $(a_n)$ in $(b_n)$ omejeni zaporedji. Dokaži, da velja
$$\liminf a_n+\limsup b_n\le\limsup(a_n+b_n)\le\limsup a_n+\limsup b_n.$$
Poišči primer dveh zaporedij, za kateri v zgornji zvezi veljata stroga neenačaja.
*Namig:* za desno neenakost uporabi karakterizacijo $\limsup$ iz T34 ali podzaporedja (T24, T31). Levo dobiš iz desne z $A_n=a_n+b_n$, $B_n=-a_n$ in $\limsup(-a_n)=-\liminf a_n$.

**27. ⭐ (kolokvij 2020/21, 5. a; DN 6.11)** Naj bo $(a_n)$ konvergentno zaporedje z limito $a$ in $\sigma:\mathbb N\to\mathbb N$ injektivna preslikava.
- a) Pokaži, da zaporedje $d_n=a_{\sigma(n)}$ konvergira k $a$, in izračunaj limito zaporedja $b_n=a_{\sigma(n)}^2$.
- b) Poišči primer konvergentnega zaporedja $(a_n)$ in preslikave $\sigma$, ki ni injektivna, pri kateri $(a_{\sigma(n)})$ ni konvergentno.

**28. (DN 8.4\*)** Naj za zaporedje $(a_n)$ velja $\lim\limits_{n\to\infty}(a_{n+1}-a_n)=0$. Pokaži, da je vsako število $a\in(\liminf a_n,\limsup a_n)$ stekališče zaporedja.

**29. ⭐ Izreci in dokaži** (brez gledanja v teorijo, nato primerjaj):
- a) Limita zaporedja je enolična (T15).
- b) Konvergentno zaporedje je omejeno (T16). Ali velja obrat?
- c) Če $a_n\to a$ in $b_n\to b$, potem $a_n+b_n\to a+b$ in $a_nb_n\to ab$ (T17).
- d) Izrek o sendviču (T18).
- e) $s$ je stekališče $(a_n)$ natanko tedaj, ko obstaja podzaporedje, ki konvergira k $s$ (T24).
- f) Vsako omejeno zaporedje ima stekališče (T20, ideja dokaza z bisekcijo ali z množico $U$).
- g) $\sqrt[n]n\to1$ (T33).

**30. ⭐ (P/N trditve s kolokvijev 2012/13–2021/22)** Ali je trditev pravilna (P) ali napačna (N)? Odgovor **utemelji**: dokaz ali protiprimer.
- a) Če zaporedje ni konvergentno, je neomejeno.
- b) Če konvergentnemu zaporedju spremenimo prvih 2012 členov, se lahko spremeni njegova limita.
- c) Število $a$ je limita zaporedja $(a_k)$, če za vsak $\varepsilon>0$ velja $\lvert a_k-a\rvert\ge\varepsilon$ le za končno mnogo $k\in\mathbb N$.
- d) Če ima zaporedje $(a_n)$ eno samo realno stekališče $s$, velja $s=\lim a_n$.
- e) Navzgor neomejeno zaporedje premore podzaporedje $(a_{n_k})$ z $\lim a_{n_k}=\infty$.
- f) Vsako navzdol omejeno zaporedje ima realno stekališče.
- g) Vsako omejeno zaporedje realnih števil je konvergentno.
- h) Limita zaporedja s pozitivnimi členi ne more biti negativno število.
- i) Če členi zaporedja zadoščajo $\sqrt[n]2\le a_n\le\sqrt[n]n$ za vsak $n\ge2015$, je $\lim a_n=1$.
- j) Obstaja konvergentno podzaporedje zaporedja $a_n=\sin\frac{n\pi}2$.
- k) Če za zaporedje velja $\lvert a_n\rvert<\frac1{2^n}$, je zaporedje konvergentno.
- l) Vsako konvergentno zaporedje realnih števil je monotono in omejeno.
- m) Vsako omejeno zaporedje realnih števil ima konvergentno podzaporedje.
- n) Če je zaporedje $(\lvert a_n\rvert)$ monotono in omejeno, je zaporedje $(a_n)$ konvergentno.
- o) Obstaja zaporedje realnih števil, ki ima za stekališča natanko vsa naravna števila.
- p) Obstaja zaporedje realnih števil, ki ima za stekališča natanko vsa racionalna števila.
- q) Obstaja zaporedje realnih števil, ki ima za stekališča natanko vsa realna števila.
- r) Če za vsak $N\in\mathbb N$ obstaja $\varepsilon>0$, da za vsak $n\ge N$ velja $\lvert a_n-1\rvert<\varepsilon$, je zaporedje konvergentno.
- s) Če za vsak $\varepsilon>0$ obstaja $N\in\mathbb N$, da za vsak $n\ge N$ velja $\lvert a_n-1\rvert<\varepsilon$, je zaporedje konvergentno.
- t) Zaporedje $a_n=\sqrt[n]{n^{2020}}$ je omejeno.
- u) Zaporedje $a_n=\left(1-\frac2n\right)^{2n}$ konvergira k 4.
- v) Če ima zaporedje kompleksnih števil eno samo stekališče, je konvergentno.
- w) Če obstaja $\lim a_{2n}$, obstaja tudi $\lim a_n$.

---

## Ponovitev

Brez gledanja v rešitve (po ~3 dneh):

**P1. (L3, 5)** Dokaži, da imajo intervali $(0,1)$, $[0,1)$ in $[0,1]$ isto moč (z eksplicitno bijekcijo $[0,1]\to(0,1)$ s hotelom).

**P2. (L2, 16)** Reši enačbo $z^n=\bar z$, $n\ge2$. (Rešil si jo v nedeljo: jo znaš napisati v 5 minutah?)

Rešitvi sta v rešitvah [[analiza/_rešitve/Lekcija 3 - rešitve|lekcije 3]] in [[analiza/_rešitve/Lekcija 2 - rešitve|lekcije 2]].

---

## Po reševanju
- Napake mi pošlji (ali jih vpiši v [[analiza/Dnevnik napak|Dnevnik napak]]).
- Naprej: [[analiza/Lekcije/Lekcija 5 - Rekurzivna zaporedja in izreki o konvergenci|Lekcija 5]] (rekurzije in štirje izreki o konvergenci).
