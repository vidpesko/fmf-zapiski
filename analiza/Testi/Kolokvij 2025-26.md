---
predmet: Analiza 1
tags: [analiza, kolokvij, simulacija]
datum: 2025-12-11
---
# Kolokvij 2025/26 (11. 12. 2025): simulacija

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Kolokvij 2025-26 - rešitve|Kolokvij 2025-26 - rešitve]]

> **Ne odpiraj pred ponedeljkom 7. 12.** To je lanski 1. kolokvij in je najbližji letošnjemu, zato je glavna simulacija.

## Kako ga rešuješ (pon 7. 12.)

Letos je oblika 3 računske + 2 teoretični nalogi. Lanski kolokvij se s tem ujema: naloge **1–3 so računske**, nalogi **4 in 5 pa teoretični (dokazni)**: moč množice zaporedij s Cauchyjevim pogojem in dokaz z definicijo supremuma.

1. **Na čas (100 min): vseh 5 nalog.** Dovoljen je tvoj A4 plonk listek.
2. Popravi po [[analiza/_rešitve/Kolokvij 2025-26 - rešitve|rešitvah]] (s točkovanjem) in vpiši napake v [[analiza/Dnevnik napak|Dnevnik napak]].
3. Če ostane čas: vprašanji T1 in T2 na koncu (ponovitev izrekov).

---

## 1. naloga (20 točk)

V kompleksni ravnini $\mathbb C$ je dan paralelogram z oglišči $a=1+i$, $b=3+2i$, $c=2+3i$ in $d=2i$. Na zunanji strani vsake izmed stranic paralelograma narišemo kvadrat. Središča tako dobljenih kvadratov nad stranicami $ab$, $bc$, $cd$ in $da$ zapored označimo z $e$, $f$, $g$ in $h$.
- a) Določi $e$, $f$, $g$ in $h$.
- b) Dokaži, da točke $e$, $f$, $g$ in $h$ tvorijo oglišča kvadrata v kompleksni ravnini.

## 2. naloga (20 točk)

Dani sta zaporedji
$$a_n=\sqrt{n^2+2n}-n\qquad\text{ter}\qquad b_n=\sqrt{2n^2+n}-n.$$
- a) Izračunaj limiti $\lim_{n\to\infty}a_n$ in $\lim_{n\to\infty}b_n$.
- b) Nato izračunaj še limito $\lim_{n\to\infty}a_n^{b_n}$.

## 3. naloga (20 točk)

Zaporedje $(a_n)_{n\in\mathbb N}$ je podano z rekurzivno zvezo
$$a_{n+1}=\sqrt{a_n^2-2a_n+2}$$
in začetnim členom $a_1=a$. Obravnavaj konvergenco zaporedja v odvisnosti od $a\in\mathbb R$.

## 4. naloga (20 točk; teoretična)

Naj bo $A$ množica vseh realnih zaporedij $(a_n)_{n\in\mathbb N_0}$, ki jih lahko konstruiramo na naslednji način. Začnemo z začetnim členom $a_0=1$. Vrednost $a_1$ dobimo tako, da členu $a_0$ prištejemo bodisi $0$, bodisi $\frac12$, bodisi $-\frac12$. Če smo za nek $n\in\mathbb N$ že določili vrednosti $a_0,a_1,\dots,a_{n-1}$, dobimo vrednost $a_n$ tako, da $a_{n-1}$ prištejemo bodisi $0$, bodisi $\frac1{2^n}$, bodisi $-\frac1{2^n}$.
- a) Določi moč množice $A$.
- b) Označimo z $B\subseteq A$ podmnožico vseh konvergentnih zaporedij in s $C\subseteq A$ podmnožico vseh naraščajočih zaporedij. Določi moči množic $B$ in $C$.

## 5. naloga (20 točk; program Matematika; teoretična)

Naj bo $\alpha\in(0,1)$ in $I\subset\mathbb R$ odprt interval. Funkcija $f:I\to\mathbb R$ je **$\alpha$-Hölderjeva**, če obstaja supremum
$$\lVert f\rVert_\alpha:=\sup\left\{\frac{\lvert f(x)-f(y)\rvert}{\lvert x-y\rvert^\alpha}\;\middle|\;x,y\in I,\ x\ne y\right\}\in[0,\infty).$$
- a) Funkcija $f:(0,\infty)\to\mathbb R$ je definirana s predpisom $f(x)=\sqrt x$. Dokaži, da je $f$ $\frac12$-Hölderjeva, in izračunaj $\lVert f\rVert_{\frac12}$.
- b) Naj bosta $\alpha,\beta\in(0,1)$. Denimo, da je funkcija $f:\mathbb R\to\mathbb R$ $\alpha$-Hölderjeva, funkcija $g:\mathbb R\to\mathbb R$ pa $\beta$-Hölderjeva. Dokaži, da je potem funkcija $g\circ f:\mathbb R\to\mathbb R$ $\alpha\beta$-Hölderjeva.

---

## Dodatno: ponovitev izrekov

**T1.** Izreci in dokaži izrek: monotono zaporedje je konvergentno natanko tedaj, ko je omejeno. (Izrek T19.)

**T2.** Izreci in dokaži karakterizacijo supremuma z $\varepsilon$ ter z njo dokaži Arhimedsko lastnost. (Izreka T2 in T3.)
