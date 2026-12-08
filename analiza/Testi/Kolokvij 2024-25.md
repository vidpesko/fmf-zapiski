---
predmet: Analiza 1
tags: [analiza, kolokvij, simulacija]
---
# Kolokvij 2024/25: druga simulacija

← [[analiza/Plan|Plan]] · rešitve: [[analiza/_rešitve/Kolokvij 2024-25 - rešitve|Kolokvij 2024-25 - rešitve]]

## Kako ga rešuješ (tor 8. 12.)

Naloge **1–3 so računske** (sup/inf, limita, kompleksna enačba), **4 je moč množic** (injekciji), **5 je teoretična** (dokazna, z novo definicijo, kot lani 5.).

1. **Na čas (100 min): vseh 5 nalog**, z A4 plonk listkom.
2. Popravi po [[analiza/_rešitve/Kolokvij 2024-25 - rešitve|rešitvah]] (s točkovanjem) in vpiši napake v [[analiza/Dnevnik napak|Dnevnik napak]].

Če zmanjka časa: naloge 1–4 (80 min), 5 a+b.

---

## 1. naloga (20 točk)

Dana je podmnožica realnih števil
$$A=\{q\in\mathbb Q\mid\lvert q^2-2q-1\rvert\le1\}.$$
Izračunaj tiste od $\min A$, $\max A$, $\inf A$ in $\sup A$, ki obstajajo.

## 2. naloga (20 točk)

Zaporedje $(a_n)$ je dano s predpisom
$$a_n=\frac{n^{2024}}{2024^n}.$$
Utemelji, ali je zaporedje $(a_n)$ konvergentno. Če je konvergentno, izračunaj njegovo limito.

## 3. naloga (20 točk)

Poišči vse $z\in\mathbb C$, ki rešijo enačbo
$$z^3=\lvert z\rvert+6.$$

## 4. naloga (20 točk)

Definirajmo množico
$$B=\{z\in\mathbb C\mid\lvert z\rvert\in\mathbb Z\}$$
vseh kompleksnih števil, katerih absolutna vrednost je celo število. Napiši eksplicitna predpisa za injektivni preslikavi $i:\mathbb R\to B$ in $j:B\to\mathbb R$.

## 5. naloga (20 točk; program Matematika; teoretična)

Naj bo $A\subseteq\mathbb N$. Limiti
$$d(A)=\lim_{n\to\infty}\frac{\lvert A\cap\{1,2,\dots,n\}\rvert}n,$$
če obstaja, rečemo (naravna) **gostota** množice $A$.
- a) Če limite $d(A_1)$, $d(A_2)$ in $d(A_1\cup A_2)$ obstajajo, dokaži, da velja
$$\max\{d(A_1),d(A_2)\}\le d(A_1\cup A_2)\le d(A_1)+d(A_2).$$
- b) Poišči primer množice $A\subseteq\mathbb N$, za katero limita $d(A)$ ne obstaja.
- c) Naj bo $E$ množica vseh stekališč zaporedja $a_n=\frac{\lvert A\cap\{1,2,\dots,n\}\rvert}n$. Dokaži, da je $E=[\inf E,\sup E]$.

Odgovore dobro utemelji.
