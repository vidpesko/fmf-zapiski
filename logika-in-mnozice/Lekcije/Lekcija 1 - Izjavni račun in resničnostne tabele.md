---
predmet: Logika in množice
tags: [lmn, lekcija]
dan: 1
tip: A
---
# Lekcija 1: Izjavni račun in resničnostne tabele

**Cilj:** naloga 1 na kolokviju (25 točk), ki pride skoraj vsako leto. Po tej lekciji znaš:
1. sestaviti resničnostno tabelo,
2. iz tabele dobiti formulo z **dvema veznikoma**,
3. preveriti, ali je izjava tavtologija.

Čas: ~2 h (40 min branje, 80 min naloge). Rešitve: [[Lekcija 1 - rešitve]].

---

## 1. Izjave in vezniki

**Izjava** je trditev, ki je resnična ($\top$) ali neresnična ($\bot$). Izjavne spremenljivke $p, q, r$ so izjave, katerih vrednost ne poznamo, zato preverimo vse možnosti.

| $p$ | $q$ | $\neg p$ | $p\wedge q$ | $p\vee q$ | $p\Rightarrow q$ | $p\Leftrightarrow q$ |
|---|---|---|---|---|---|---|
| ⊤ | ⊤ | ⊥ | ⊤ | ⊤ | ⊤ | ⊤ |
| ⊤ | ⊥ | ⊥ | ⊥ | ⊤ | **⊥** | ⊥ |
| ⊥ | ⊤ | ⊤ | ⊥ | ⊤ | ⊤ | ⊥ |
| ⊥ | ⊥ | ⊤ | ⊥ | ⊥ | ⊤ | ⊤ |

Kar si zapomni:
- $\wedge$ (in): ⊤ samo, ko sta **oba** ⊤.
- $\vee$ (ali): ⊥ samo, ko sta **oba** ⊥.
- $\Rightarrow$ (če … potem): ⊥ **samo v primeru ⊤ ⇒ ⊥**. Iz neresnice sledi karkoli ($\bot\Rightarrow q$ je vedno ⊤).
- $\Leftrightarrow$ (natanko tedaj, ko): ⊤, ko imata **enako** vrednost.

### Prioriteta (kaj se izračuna prej)
$\neg$ najprej, potem $\wedge$, potem $\vee$, potem $\Rightarrow$, nazadnje $\Leftrightarrow$. Implikacija združuje **desno**.
- $\neg p\vee q\Rightarrow r$ pomeni $((\neg p)\vee q)\Rightarrow r$
- $p\Rightarrow q\Rightarrow r$ pomeni $p\Rightarrow(q\Rightarrow r)$
- $p\wedge\neg q\wedge(\neg r\vee\neg p)\Rightarrow\neg r$ pomeni $\bigl(p\wedge\neg q\wedge(\neg r\vee\neg p)\bigr)\Rightarrow\neg r$

**Nasvet:** ko dobiš izraz, najprej **dopiši vse oklepaje**. Pol napak na kolokviju je napačno prebran izraz.

---

## 2. Resničnostna tabela

Pri treh spremenljivkah je $2^3=8$ vrstic, **vedno v tem vrstnem redu** (kot na kolokviju):
$p$: ⊤⊤⊤⊤⊥⊥⊥⊥ · $q$: ⊤⊤⊥⊥⊤⊤⊥⊥ · $r$: ⊤⊥⊤⊥⊤⊥⊤⊥

Postopek: za vsak podizraz svoj stolpec, od znotraj navzven.

**Zgled.** $V(p,q,r) = (p\Rightarrow q)\Rightarrow r$

| $p$ | $q$ | $r$ | $p\Rightarrow q$ | $V$ |
|---|---|---|---|---|
| ⊤ | ⊤ | ⊤ | ⊤ | ⊤ |
| ⊤ | ⊤ | ⊥ | ⊤ | ⊥ |
| ⊤ | ⊥ | ⊤ | ⊥ | ⊤ |
| ⊤ | ⊥ | ⊥ | ⊥ | ⊤ |
| ⊥ | ⊤ | ⊤ | ⊤ | ⊤ |
| ⊥ | ⊤ | ⊥ | ⊤ | ⊥ |
| ⊥ | ⊥ | ⊤ | ⊤ | ⊤ |
| ⊥ | ⊥ | ⊥ | ⊤ | ⊥ |

---

## 3. Iz tabele v formulo

### 3a. Normalni obliki (vedno delujeta, a sta dolgi)
- **DNO** (disjunktivna): vzemi vrstice z **⊤**. Vsaka vrstica postane konjunkcija: $p$, če je $p=\top$, sicer $\neg p$. Vse poveži z $\vee$.
- **KNO** (konjunktivna): vzemi vrstice z **⊥**. Vsaka vrstica postane disjunkcija **nasprotnih** literalov: $\neg p$, če je $p=\top$, sicer $p$. Vse poveži z $\wedge$.

**Zakaj deluje DNO:** konjunkcija za eno vrstico je ⊤ **natanko v tej vrstici** (npr. $p\wedge\neg q$ je ⊤ le pri $p=\top,q=\bot$). Disjunkcija vseh takih je torej ⊤ natanko v vrsticah z ⊤.

**Zgled DNO (2 spremenljivki).**

| $p$ | $q$ | $V$ |
|---|---|---|
| ⊤ | ⊤ | **⊤** |
| ⊤ | ⊥ | ⊥ |
| ⊥ | ⊤ | ⊥ |
| ⊥ | ⊥ | **⊤** |

Vrstica 1 → $p\wedge q$, vrstica 4 → $\neg p\wedge\neg q$. DNO: $(p\wedge q)\vee(\neg p\wedge\neg q)$ (to je $p\Leftrightarrow q$).

**Zgled DNO (tabela zgoraj, $V=(p\Rightarrow q)\Rightarrow r$):** vrstice z ⊤ so 1, 3, 4, 5, 7:
$(p\wedge q\wedge r)\vee(p\wedge\neg q\wedge r)\vee(p\wedge\neg q\wedge\neg r)\vee(\neg p\wedge q\wedge r)\vee(\neg p\wedge\neg q\wedge r)$.

**Zgled KNO** (ista tabela): vrstice z ⊥ so $(\top,\top,\bot)$, $(\bot,\top,\bot)$, $(\bot,\bot,\bot)$.
KNO: $(\neg p\vee\neg q\vee r)\wedge(p\vee\neg q\vee r)\wedge(p\vee q\vee r)$.

Izberi obliko z **manj vrsticami** (tu KNO: 3 oklepaji namesto 5). Za »2 veznika« ne pomaga nobena, uporabi trik 3b.

Zakaj deluje KNO: disjunkcija $\neg p\vee\neg q\vee r$ je ⊥ **natanko** v vrstici $p=\top,q=\top,r=\bot$. Konjunkcija vseh takih je torej ⊥ natanko v vrsticah z ⊥.

### 3b. Trik za 2 veznika: razdeli tabelo po eni spremenljivki
Zgornje 4 vrstice imajo $p=\top$, spodnje 4 $p=\bot$. Vsaka polovica je funkcija samo od $q,r$. Prepoznaj jo s to tabelo (vrstice $qr$ = ⊤⊤, ⊤⊥, ⊥⊤, ⊥⊥):

| stolpec | funkcija | stolpec | funkcija |
|---|---|---|---|
| ⊤⊤⊤⊤ | $\top$ | ⊥⊥⊥⊥ | $\bot$ |
| ⊤⊥⊥⊥ | $q\wedge r$ | ⊤⊤⊤⊥ | $q\vee r$ |
| ⊤⊥⊥⊤ | $q\Leftrightarrow r$ | ⊤⊥⊤⊤ | $q\Rightarrow r$ |
| ⊤⊤⊥⊤ | $r\Rightarrow q$ | ⊤⊤⊥⊥ | $q$ |
| ⊤⊥⊤⊥ | $r$ | ⊥⊥⊤⊤ | $\neg q$ |

Potem sestavi obe polovici:

| zgoraj ($p=\top$) | spodaj ($p=\bot$) | formula |
|---|---|---|
| $X$ | $\top$ | $p\Rightarrow X$ |
| $\top$ | $X$ | $p\vee X$ |
| $X$ | $\bot$ | $p\wedge X$ |
| $X\wedge Y$ | $Y$ | $Y\wedge(p\Rightarrow X)$ |

Zakaj: $p\Rightarrow X$ je pri $p=\top$ enako $X$, pri $p=\bot$ pa $\top$. Enako preveriš ostale.

**Zgled.** Tabela ⊤⊤⊤⊥ ⊥⊥⊥⊥. Zgoraj ⊤⊤⊤⊥ = $q\vee r$, spodaj vse ⊥. Torej $V=p\wedge(q\vee r)$: dva veznika. ✓

**Če po $p$ ne gre**, razdeli po $q$ (vrstice 1,2,5,6 imajo $q=\top$; vrstice 3,4,7,8 imajo $q=\bot$) ali po $r$ (lihe vrstice $r=\top$, sode $r=\bot$). **Na koncu vedno preveri vseh 8 vrstic.**

---

## 4. Tavtologije

**Tavtologija** je izjava, ki je ⊤ v **vsaki** vrstici. Tri metode:

1. **Tabela**: zanesljiva, a počasna (8 vrstic).
2. **Iskanje protiprimera** (najhitrejše za implikacije): predpostavi, da je izjava ⊥, in sklepaj nazaj. Implikacija $A\Rightarrow B$ je ⊥ le, če $A=\top$ in $B=\bot$. Če prideš do protislovja, je tavtologija. Če ne, imaš protiprimer.
3. **Poenostavljanje** s pravili ([[Plonk listek#Pravila Boolove algebre]]): $p\Rightarrow q=\neg p\vee q$, De Morgan, …

**Zgled (metoda 2).** Ali je $p\wedge(p\Rightarrow q)\Rightarrow q$ tavtologija?
Recimo, da je ⊥. Potem $q=\bot$ in $p\wedge(p\Rightarrow q)=\top$, torej $p=\top$ in $p\Rightarrow q=\top$. Ampak $\top\Rightarrow\bot=\bot$. Protislovje, torej **je tavtologija**.

**Metoda 3 se konča na enega od dveh načinov:**
- dobiš $\top$ → **tavtologija**;
- obtičiš pri nečem, kar ni $\top$ → poišči vrstico, kjer je to ⊥ → **protiprimer, ni tavtologija**.

**Zgled (metoda 3, ni tavtologija).** Ali je $\neg p\Rightarrow q\vee r$ tavtologija?
1. Oklepaji: $\neg p\Rightarrow(q\vee r)$.
2. $X\Rightarrow Y=\neg X\vee Y$: $\ \neg\neg p\vee(q\vee r)$.
3. $\neg\neg p = p$: $\ p\vee q\vee r$.
4. To ni $\top$. Disjunkcija je ⊥ le, ko so vsi deli ⊥: $p=q=r=\bot$.
5. Preverimo v prvotni izjavi: $\neg\bot\Rightarrow(\bot\vee\bot) = \top\Rightarrow\bot=\bot$. ✓

**Ni tavtologija**, protiprimer je $p=q=r=\bot$.

**Zgled (metoda 3, tavtologija).** Ista izjava kot pri metodi 2, $p\wedge(p\Rightarrow q)\Rightarrow q$:
1. $X\Rightarrow Y = \neg X\vee Y$: $\ \neg\bigl(p\wedge(\neg p\vee q)\bigr)\vee q$
2. distributivnost: $p\wedge(\neg p\vee q) = (p\wedge\neg p)\vee(p\wedge q) = \bot\vee(p\wedge q) = p\wedge q$, torej $\neg(p\wedge q)\vee q$
3. De Morgan: $\neg p\vee\neg q\vee q$
4. $\neg q\vee q=\top$, torej $\neg p\vee\top = \top$. **Tavtologija.** ∎

**Ekvivalenca $A\Leftrightarrow B$:** poenostavi $A$ in $B$ **vsako posebej**. Če dobiš isto formulo, imata v vsaki vrstici isto vrednost, zato je $A\Leftrightarrow B$ tavtologija. Npr. pri 8. nalogi: $\neg p\Rightarrow q\vee r$ se poenostavi v $p\vee q\vee r$ (zgled zgoraj).

---

## 5. Polni nabori

Na kolokvijih po 2017 le enkrat (2020, 10 točk), v starejših pogosto. Učbenik: pogl. 5.4.

**Nabor** je izbor veznikov. Nabor je **poln**, če z njim sestaviš **vsako** resničnostno tabelo.

**Zakaj je $\{\neg,\wedge,\vee\}$ poln:** DNO (razdelek 3a) sestavi vsako tabelo samo z $\neg,\wedge,\vee$. (Tabela samih ⊥: $p\wedge\neg p$.)

**Manjši polni nabori** (en veznik izrazimo z ostalimi):
- $\{\neg,\wedge\}$, ker $p\vee q=\neg(\neg p\wedge\neg q)$
- $\{\neg,\vee\}$, ker $p\wedge q=\neg(\neg p\vee\neg q)$
- $\{\neg,\Rightarrow\}$, ker $p\vee q=\neg p\Rightarrow q$
- $\{\uparrow\}$ (NAND), ker $\neg p=p\uparrow p$ in $p\wedge q=(p\uparrow q)\uparrow(p\uparrow q)$

**Dokaz, da nabor JE poln:** z njegovimi vezniki izrazi $\neg$ in še enega od $\wedge,\vee,\Rightarrow$. Potem imaš znan poln nabor.
Triki: vstavi isto spremenljivko večkrat ($V(p,p,p)$, $V(p,q,q)$); najprej sestavi konstanto $\top$ ali $\bot$ in jo vstavi.

**Dokaz, da nabor NI poln:** najdi lastnost, ki jo ohranjajo vsi vezniki nabora, $\neg$ pa ne.
- **Ohranja $\top$**: $V(\top,\dots,\top)=\top$. Imajo jo $\wedge,\vee,\Rightarrow,\Leftrightarrow$. Vsaka formula iz takih veznikov je ⊤, ko so vse spremenljivke ⊤. Ker je $\neg\top=\bot$, $\neg$ ni izrazljiva. Torej $\{\wedge,\vee\}$, $\{\Rightarrow\}$, $\{\wedge,\vee,\Rightarrow,\Leftrightarrow\}$ niso polni.
- **Ohranja $\bot$**: $V(\bot,\dots,\bot)=\bot$. Imata jo npr. $\wedge,\vee$.

**Zgled (kolokvij 2015, n3).** $I(p,q,r)=(p\Rightarrow q)\vee(p\Rightarrow r)=\neg p\vee q\vee r$.
- $\{I,\neg\}$: $I(p,q,q)=\neg p\vee q=p\Rightarrow q$. Imamo $\Rightarrow$ in $\neg$: **poln**.
- $\{I,\bot\}$: $I(p,\bot,\bot)=\neg p$ in $I(p,q,q)=p\Rightarrow q$: **poln**.
- $\{I\}$: $I(\top,\top,\top)=\top$, torej $I$ ohranja ⊤ in $\neg$ ni izrazljiva: **ni poln**.

---

## Naloge (80 min)

Najprej poskusi brez pomoči, nato preveri v [[Lekcija 1 - rešitve]]. Vsako napako zapiši v [[Dnevnik napak]].

1. Sestavi resničnostno tabelo za $V(p,q,r)=\neg p\vee(p\Leftrightarrow q)\Rightarrow r$. Nato zapiši KNO. *(kolokvij 2018, n2 a–b)*
2. Za $V$ iz 1. naloge: ali je $V(u,v,u\Rightarrow v)$ tavtologija? Namig: najprej poenostavi $\neg p\vee(p\Leftrightarrow q)$. *(2018, n2 c)*
3. Tabela $V$: ⊤⊥⊥⊤ ⊤⊤⊤⊤ (vrstice v običajnem vrstnem redu). Izrazi z dvema veznikoma. *(2020, n1 a)*
4. Za $V$ iz 3. naloge dokaži, da je $\{V,\neg\}$ poln nabor. Ali je $\{V\}$ poln? *(2020, n1 b)*
5. Tabela $V$: ⊤⊥⊥⊥ ⊤⊥⊤⊥. Izrazi z dvema veznikoma in pokaži $V(p,q,q)\Leftrightarrow q$. *(2021, n1)*
6. Tabela $V$: ⊤⊥⊤⊤ ⊥⊥⊤⊤. Izrazi čim krajše. Namig: po $p$ ne gre lepo, poskusi po $q$. *(vaje 2.8)*
7. Ali je $(p\Leftrightarrow\neg q)\Leftrightarrow\neg(p\Leftrightarrow q)$ tavtologija? *(2017, n2)*
8. Ali je $(\neg p\Rightarrow q\vee r)\Leftrightarrow(\neg q\Rightarrow(\neg r\Rightarrow p))$ tavtologija? *(2022, n1)*
9. Zdaj reši **[[Diagnostika]] 1 in 2**.
