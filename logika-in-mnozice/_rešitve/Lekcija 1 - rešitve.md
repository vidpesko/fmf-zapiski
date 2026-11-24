---
tags: [lmn, rešitve]
---
# Lekcija 1: rešitve

**1.** Z oklepaji: $V=\bigl(\neg p\vee(p\Leftrightarrow q)\bigr)\Rightarrow r$.

| $p$ | $q$ | $r$ | $\neg p\vee(p\Leftrightarrow q)$ | $V$ |
|---|---|---|---|---|
| ⊤ | ⊤ | ⊤ | ⊤ | ⊤ |
| ⊤ | ⊤ | ⊥ | ⊤ | ⊥ |
| ⊤ | ⊥ | ⊤ | ⊥ | ⊤ |
| ⊤ | ⊥ | ⊥ | ⊥ | ⊤ |
| ⊥ | ⊤ | ⊤ | ⊤ | ⊤ |
| ⊥ | ⊤ | ⊥ | ⊤ | ⊥ |
| ⊥ | ⊥ | ⊤ | ⊤ | ⊤ |
| ⊥ | ⊥ | ⊥ | ⊤ | ⊥ |

KNO (vrstice z ⊥: ⊤⊤⊥, ⊥⊤⊥, ⊥⊥⊥): $(\neg p\vee\neg q\vee r)\wedge(p\vee\neg q\vee r)\wedge(p\vee q\vee r)$.

**2.** $\neg p\vee(p\Leftrightarrow q)$: če $p=\top$, je to $q$; če $p=\bot$, je $\top$. To je $p\Rightarrow q$. Torej $V(p,q,r)=(p\Rightarrow q)\Rightarrow r$ in
$V(u,v,u\Rightarrow v)=(u\Rightarrow v)\Rightarrow(u\Rightarrow v)$, kar je oblike $X\Rightarrow X$: **tavtologija**.

**3.** Zgoraj ⊤⊥⊥⊤ = $q\Leftrightarrow r$, spodaj vse ⊤. $V=p\Rightarrow(q\Leftrightarrow r)$.

**4.** $V(p,p,p)=p\Rightarrow(p\Leftrightarrow p)=p\Rightarrow\top=\top$. Označimo $T:=V(p,p,p)$. Potem
$V(p,q,T)=p\Rightarrow(q\Leftrightarrow\top)=p\Rightarrow q$.
Torej z $\{V,\neg\}$ izrazimo $\Rightarrow$ in $\neg$, in ker je $\{\neg,\Rightarrow\}$ poln, je poln tudi $\{V,\neg\}$.

$\{V\}$ sam **ni** poln: $V(\top,\top,\top)=\top\Rightarrow(\top\Leftrightarrow\top)=\top$, torej $V$ ohranja ⊤ in $\neg$ ni izrazljiva.

**5.** Zgoraj ⊤⊥⊥⊥ = $q\wedge r$, spodaj ⊤⊥⊤⊥ = $r$. Oblika »$X\wedge Y$ / $Y$« da $V=r\wedge(p\Rightarrow q)$.
$V(p,q,q)=q\wedge(p\Rightarrow q)$. Če $q=\top$: $\top\wedge\top=\top=q$. Če $q=\bot$: $\bot=q$. Torej $V(p,q,q)\Leftrightarrow q$. (Ali: absorpcija, $q\wedge(\neg p\vee q)=q$.)

**6.** Po $q$: vrstice z $q=\top$ (1,2,5,6) so ⊤⊥⊥⊥ v vrstnem redu $(p,r)$ = ⊤⊤, ⊤⊥, ⊥⊤, ⊥⊥, torej $p\wedge r$. Vrstice z $q=\bot$ (3,4,7,8) so vse ⊤. Torej $V=q\Rightarrow p\wedge r$. Preveri vseh 8 vrstic!

**7.** $p\Leftrightarrow\neg q$ je ⊤ natanko, ko imata $p$ in $q$ različni vrednosti; prav tako $\neg(p\Leftrightarrow q)$. Obe strani sta enaki v vsaki vrstici, torej **tavtologija**. (Tabela s 4 vrsticami: obe strani ⊥⊤⊤⊥.)

**8.** Levo: $\neg p\Rightarrow q\vee r=p\vee q\vee r$. Desno: $\neg q\Rightarrow(\neg r\Rightarrow p)=q\vee(r\vee p)$. Enaki, torej **tavtologija**.
