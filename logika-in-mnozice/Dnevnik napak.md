---
predmet: Logika in množice
tags: [lmn, napake]
---
# Dnevnik napak

Vsaka napaka: kje, kaj sem naredil narobe, **zakaj**, in pravilo, da se ne ponovi. Pred kolokvijem preberi celoten dnevnik.

| Datum | Naloga | Tip | Napaka | Zakaj | Pravilo za naprej |
|---|---|---|---|---|---|
| 23. 11. | Diagnostika 1–6 | vsi | nobena naloga ni bila začeta | snov še ni bila predelana | učimo se od začetka po lekcijah |
| 24. 11. | Lekcija 1, n2 (tavtologija $V(u,v,u\Rightarrow v)$) | A | »protiprimer« $V(\top,\bot,\bot)$, ki je v resnici ⊤ | (1) pri vstavljanju v $V$ so se izgubili oklepaji: namesto $(u\Rightarrow v)\Rightarrow(u\Rightarrow v)$ izračunano $((u\Rightarrow v)\Rightarrow u)\Rightarrow v$; (2) pri $X\Rightarrow Y=\bot$ preverjena samo $Y=\bot$, ne pa $X=\top$ | **Pri vstavljanju vsak argument daj v oklepaj.** Veriga $\Rightarrow$ brez oklepajev se bere z desne. Pri $X\Rightarrow Y=\bot$ preveri **oba**: $X=\top$ in $Y=\bot$. Protiprimer na koncu vstavi v prvotno izjavo. |
| 24. 11. | Lekcija 1, n8 (tavtologija $A\Leftrightarrow B$) | A | pravilen odgovor, nepopoln dokaz: pokazano le, da je $B=\bot$ v (edini) vrstici, kjer je $A=\bot$ | ni bilo preverjeno, ali je $B=\bot$ še v kakšni drugi vrstici (kjer je $A=\top$) | **Pri $A\Leftrightarrow B$ poišči vse vrstice, kjer je $A=\bot$, in vse, kjer je $B=\bot$; množici vrstic morata biti enaki.** Iskanje protiprimera naredi na **obeh** straneh. |
| 25. 11. | Lekcija 2, n6 (vaje 1.6: število preslikav $A\to1$, $1\to A$) | B | odgovora zamenjana: $A\to1$ »toliko kot elementov $A$«, $1\to A$ »ena« | zamešana domena in kodomena | **Preslikava izbere en izhod za vsak vhod.** Število preslikav je $\lvert\text{kodomena}\rvert^{\lvert\text{domena}\rvert}$: domena je v eksponentu. |

## Ponavljajoči se vzorci
_(izpolnimo, ko se nabere nekaj napak)_
