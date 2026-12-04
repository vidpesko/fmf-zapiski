---
predmet: Analiza 1
tags: [analiza, napake]
---
# Dnevnik napak

← [[analiza/Analiza|Analiza]]

Vsaka napaka: kje, kaj sem naredil narobe, **zakaj**, in pravilo, da se ne ponovi. Pred kolokvijem preberi celoten dnevnik.

| Datum | Naloga | Tip | Napaka | Zakaj | Pravilo za naprej |
|---|---|---|---|---|---|
| 3. 12. | L1, 1 a | C | Ko je bila neenačba $(x-3)^2>(3-2x)(x+1)^2$, sem faktoriziral vsako stran posebej ($3-2x$ zapisal kot $x-\frac32$, brez faktorja $-2$). | Produkta na obeh straneh ne moreš primerjati; pri izpostavljanju sem izgubil koeficient. | Pri polinomski neenačbi **vse na eno stran**, primerjaj z $0$, šele nato faktoriziraj (Horner). $a-bx=-b(x-\frac ab)$. |
| 3. 12. | L1, 1 a | C | Nisem dokončal primera $x+1<0$ ($x<-1$ in $x\ge3$). | Pozabil sem presek pogojev v primeru. | Vsak primer zaključi s presekom: »prazno« ali interval. |
| 3. 12. | L1, 1 b | C | Diskriminanta $16-2$ namesto $16-4\cdot1\cdot1=12$; v faktorju napačen predznak ($x-2+\dots$ namesto $x+2-\sqrt3$). | Površnost pri formuli $D=b^2-4ac$. | $D=b^2-4ac$ vedno izpiši s številkami. Pri kvadratni neenačbi ne faktoriziraj: parabola navzgor je $<0$ **med** ničlama. |
| 4. 12. | L1, 2 | C | Števec po seštevanju $x^2+10x-29+(x^2-15x+26)$ napačen: $2(x-6)(x+1)$ namesto $2x^2-5x-3$. | Napaka pri seštevanju členov. | Po združitvi ulomkov števec preveri z enim številom (npr. $x=0$: $-29+26=-3$). |
| 4. 12. | L1, 2 | C | V tabeli predznakov na $(-\infty,-1)$ napisal $-$, čeprav so vsi štirje faktorji negativni (produkt je $+$). | Tabelo sem pisal po stolpcih pri ničlah, ne po intervalih. | Stolpci tabele so **intervali**. Za skrajno desni interval je vse $+$; pri vsaki enojni ničli se predznak zamenja. |

## Ponavljajoči se vzorci
- **Računske napake pri preoblikovanju** (L1 1a, 1b, 2): po vsakem koraku preveri z enim številom, npr. $x=0$.
- **Tabela predznakov** (L1 2): stolpci so intervali, predznak se menja pri enojnih ničlah.
