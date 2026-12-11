---
predmet: Algebra 1
tags: [algebra, teorija, izreki]
---
# Izreki in dokazi (snov 1. kolokvija)

← [[algebra/Algebra|Algebra]]

Pregled vse teorije s predavanj (po tvojih zapiskih, stanje 8. 12.). Na kolokviju teorija pride kot **dokazna 4. naloga (M)**, za katero potrebuješ točne definicije in standardne dokaze iz tega pregleda. Ustni izpit iz teorije je ločen. Vsak izrek je razložen tudi v lekciji, kjer ga uporabimo (stolpec »L«). ⭐ = pogosto uporabljeno v dokaznih nalogah.

---

## 1. Vektorji v $\mathbb R^3$ (L1–L3)

**1.1** ⭐ $\vec a,\vec b$ linearno odvisna $\iff$ eden je večkratnik drugega (vzporedna). *Dokaz:* iz $\alpha\vec a+\beta\vec b=\vec 0$, $\alpha\ne0$ sledi $\vec a=-\frac\beta\alpha\vec b$; obratno $\vec a-\lambda\vec b=\vec0$. (L1)

**1.2** ⭐ $\vec a,\vec b,\vec c$ linearno odvisni $\iff$ komplanarni (eden je kombinacija ostalih). (L1)

**1.3** Če $\vec a,\vec b,\vec c$ niso komplanarni, je vsak $\vec v$ enolično $\alpha\vec a+\beta\vec b+\gamma\vec c$; vsaki štirje vektorji v $\mathbb R^3$ so odvisni. *Enoličnost:* razlika dveh zapisov je kombinacija, enaka $\vec0$, zato so koeficienti enaki. (L1)

**1.4 Skalarni produkt.** $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$. Lastnosti: simetričnost, linearnost v vsakem faktorju, $\vec a\cdot\vec a=|\vec a|^2\ge0$ in $=0\iff\vec a=\vec0$. (L2)

**1.5** ⭐ $\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi$. *Dokaz:* kosinusni izrek v trikotniku z $\vec a,\vec b,\vec a-\vec b$: $|\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\varphi$, levo pa $(\vec a-\vec b)\cdot(\vec a-\vec b)=|\vec a|^2-2\vec a\cdot\vec b+|\vec b|^2$. Posledici: $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$; $|\vec a\cdot\vec b|\le|\vec a||\vec b|$ (Cauchy–Schwarz). (L2)

**1.6 Vektorski produkt.** $\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$: pravokoten na $\vec a$ in $\vec b$, dolžina $|\vec a||\vec b|\sin\varphi$ = ploščina paralelograma, $(\vec a,\vec b,\vec a\times\vec b)$ pozitivno orientirana. Antikomutativen, bilinearen, $\vec a\times\vec b=\vec0\iff\vec a\parallel\vec b$. (L2)

**1.7 Mešani produkt.** $[\vec a,\vec b,\vec c]=(\vec a\times\vec b)\cdot\vec c=\det(\vec a,\vec b,\vec c)$; $|[\cdot]|$ = prostornina paralelepipeda; cikličen, zamenjava dveh spremeni predznak; $=0\iff$ komplanarni. (L2)

**1.8** ⭐ **Dvojni vektorski produkt** $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$ in $(\vec a\times\vec b)\times\vec c=(\vec a\cdot\vec c)\vec b-(\vec b\cdot\vec c)\vec a$. *Dokaz:* obe strani sta linearni v vsakem vektorju, zato zadošča preveriti na baznih vektorjih (ali v komponentah). (L2, L3)

**1.9 Lagrangeva identiteta** $(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$; posebej $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$. *Dokaz:* $(\vec a\times\vec b)\cdot(\vec c\times\vec d)=[\vec a,\vec b,\vec c\times\vec d]=\vec a\cdot(\vec b\times(\vec c\times\vec d))$ in 1.8. (L2)

**1.10** ⭐ Za $\vec a\ne\vec0$ je $\vec a\times\vec x=\vec b$ rešljiva $\iff\vec a\cdot\vec b=0$; tedaj $\vec x=\frac{\vec b\times\vec a}{|\vec a|^2}+t\vec a$. *Dokaz:* $\vec a\times(\vec b\times\vec a)=|\vec a|^2\vec b-(\vec a\cdot\vec b)\vec a=|\vec a|^2\vec b$; razlika dveh rešitev je vzporedna $\vec a$. (L3, izrek 3.1)

**1.11** ⭐ Če $\vec a\nparallel\vec b$, je $\{\vec a,\vec b,\vec a\times\vec b\}$ baza: $[\vec a,\vec b,\vec a\times\vec b]=|\vec a\times\vec b|^2>0$. Koeficient pri $\vec a\times\vec b$ je $\frac{\vec x\cdot(\vec a\times\vec b)}{|\vec a\times\vec b|^2}$, $\alpha,\beta$ iz skalarnih produktov z $\vec a$ in $\vec b$ (determinanta $|\vec a\times\vec b|^2\ne0$). Osnova recepta za vektorske enačbe. (L3, izrek 3.2)

**1.12** Enačba $\vec x+\vec a\times\vec x=\vec b$ ima natanko eno rešitev $\vec x=\frac{\vec b+(\vec a\cdot\vec b)\vec a-\vec a\times\vec b}{1+|\vec a|^2}$. *Dokaz:* homogena: skalarno z $\vec x$ da $|\vec x|^2=0$; formulo dobiš s skalarnim in vektorskim množenjem z $\vec a$. (L3, izrek 3.3)

V lekcijah: 1.5 = izrek 2.1, 1.6 = izrek 2.2, 1.7 = izrek 2.3, 1.8 = izrek 2.4, 1.9 = izrek 2.5.

## 2. Premice in ravnine (L4–L5)

**2.1** Ravnina skozi $\vec r_0$ z normalo $\vec n$: $(\vec r-\vec r_0)\cdot\vec n=0$, v komponentah $ax+by+cz=d$, $\vec n=(a,b,c)$. Skozi tri točke: $[\vec r-\vec r_1,\vec r_2-\vec r_1,\vec r_3-\vec r_1]=0$. (L4)

**2.2** Premica: $\vec r=\vec r_0+t\vec s$; kanonična oblika $\frac{x-x_0}{s_1}=\frac{y-y_0}{s_2}=\frac{z-z_0}{s_3}$ (če je $s_i=0$, pišemo $x_i=x_{0,i}$); oblika $\vec r\times\vec s=\vec m$ ($\vec m=\vec r_0\times\vec s$). (L4)

**2.3** ⭐ Razdalje (dokaz: projekcija na normalo / višina paralelograma / višina paralelepipeda):
- točka–ravnina: $d=\frac{|(\vec r_T-\vec r_0)\cdot\vec n|}{|\vec n|}=\frac{|ax_T+by_T+cz_T-d|}{\sqrt{a^2+b^2+c^2}}$
- točka–premica: $d=\frac{|(\vec r_T-\vec r_0)\times\vec s|}{|\vec s|}$
- mimobežni premici: $d=\frac{|[\vec r_2-\vec r_1,\vec s_1,\vec s_2]|}{|\vec s_1\times\vec s_2|}$
(L5)

## 3. Algebrske strukture (L6–L7)

**3.1** Kompozitum injektivnih (surjektivnih, bijektivnih) preslikav je injektiven (surjektiven, bijektiven). Preslikava ima inverz $\iff$ je bijektivna. (L6)

**3.2** ⭐ Nevtralni element je en sam: če je $e$ leva in $f$ desna enota, je $e=ef=f$. (L6)

**3.3** ⭐ V monoidu je inverz enoličen: $b=b(ac)=(ba)c=c$. Velja $(ab)^{-1}=b^{-1}a^{-1}$ in $(a^{-1})^{-1}=a$. (L6)

**3.4** Grupa: asociativnost, enota, inverzi. $S(A)$ (bijekcije $A\to A$ s komponiranjem) je grupa. V grupi: $a^ma^n=a^{m+n}$, $(a^m)^n=a^{mn}$ ($m,n\in\mathbb Z$); krajšanje $ac=bc\Rightarrow a=b$; enačbi $ax=b$ in $ya=b$ imata natanko eno rešitev. $(ab)^n=a^nb^n$ za vse $n$, če je $G$ Abelova. (L6)

**3.5** Grupe majhnih redov: red $\le5$ ⟹ Abelova; red $p$ (praštevilo) ⟹ $\cong\mathbb Z_p$; red 4: $\mathbb Z_4$ ali $\mathbb Z_2\times\mathbb Z_2$. $(\mathbb Z_n,+_n)$ je Abelova grupa. (L6–L7)

**3.6** ⭐ Permutacije (L7):
- vsaka permutacija je produkt disjunktnih ciklov (enolično do vrstnega reda); disjunktni cikli komutirajo;
- $(a_1\,a_2\dots a_k)=(a_1\,a_k)(a_1\,a_{k-1})\cdots(a_1\,a_2)$: vsaka permutacija je produkt transpozicij;
- $\operatorname{sgn}(\pi\sigma)=\operatorname{sgn}\pi\cdot\operatorname{sgn}\sigma$; $k$-cikel ima predznak $(-1)^{k-1}$; parnost je dobro definirana;
- $A_n$ (sode permutacije) je podgrupa reda $\frac{n!}2$ ($n\ge2$);
- red permutacije = najmanjši skupni večkratnik dolžin disjunktnih ciklov;
- $\tau(a_1\dots a_k)\tau^{-1}=(\tau(a_1)\dots\tau(a_k))$: konjugirani permutaciji imata isto ciklično strukturo.

**3.7** ⭐ Podgrupa (L6): $\emptyset\ne H\subseteq G$ zaprta za produkt in inverze. **Kriterij:** $H\ne\emptyset$ in $a,b\in H\Rightarrow ab^{-1}\in H$. *Dokaz (⟸):* $a\in H\Rightarrow e=aa^{-1}\in H\Rightarrow a^{-1}=ea^{-1}\in H$; nato $ab=a(b^{-1})^{-1}\in H$. Presek podgrup je podgrupa; unija v splošnem ni (primer: $\{id,(1\,2)\}\cup\{id,(1\,3)\}$ v $S_3$).

**3.8** ⭐ Homomorfizem $f(ab)=f(a)f(b)$ (L7):
- $f(e)=e'$ (iz $f(e)=f(ee)=f(e)f(e)$ in krajšanja), $f(a^{-1})=f(a)^{-1}$;
- $\operatorname{im}f\le H$, $\ker f\le G$; slika podgrupe je podgrupa;
- $f$ injektiven $\iff\ker f=\{e\}$. *Dokaz (⟸):* $f(x)=f(y)\Rightarrow f(xy^{-1})=e'\Rightarrow xy^{-1}=e$;
- kompozitum homomorfizmov je homomorfizem; inverz izomorfizma je izomorfizem; »je izomorfna« je ekvivalenčna relacija;
- $x\mapsto axa^{-1}$ je avtomorfizem (notranji).

**3.9** Kolobar $(K,+,\cdot)$: $(K,+)$ Abelova grupa, $\cdot$ asociativno, distributivnost na obeh straneh (L7):
- $0\cdot a=a\cdot0=0$, $(-a)b=a(-b)=-(ab)$, $(-a)(-b)=ab$;
- obseg: kolobar z enoto $1\ne0$, v katerem je vsak $a\ne0$ obrnljiv; obseg nima deliteljev niča;
- ⭐ $\mathbb Z_n$ je obseg $\iff n$ je praštevilo (⟹: če $n=pq$, sta $p,q$ delitelja niča; ⟸: $x\mapsto ax$ je injektivna na končni množici $\mathbb Z_n\setminus\{0\}$, torej surjektivna, in obstaja $x$ z $ax=1$);
- podkolobar, podobseg (kriterij: zaprt za $-$ in $\cdot$, pri podobsegu še $1\in L$ in $a^{-1}\in L$);
- homomorfizem kolobarjev $f(a+b)=f(a)+f(b)$, $f(ab)=f(a)f(b)$; $\ker f$ je podkolobar; $f$ injektiven $\iff\ker f=\{0\}$; neničelen homomorfizem obsegov je injektiven.

## 4. Vektorski prostori (L8)

**4.1** Definicija: $(V,+)$ Abelova grupa, $\alpha(\beta v)=(\alpha\beta)v$, $1v=v$, $\alpha(u+v)=\alpha u+\alpha v$, $(\alpha+\beta)v=\alpha v+\beta v$. Posledice: $0v=0$, $\alpha0=0$, $(-1)v=-v$, $\alpha v=0\Rightarrow\alpha=0$ ali $v=0$.

**4.2** ⭐ Podprostor $W\le V$: neprazen, zaprt za vsoto in množenje s skalarjem. **Kriterij:** $W\ne\emptyset$ in $\alpha x+\beta y\in W$ za vse $x,y\in W$, $\alpha,\beta\in F$. Vsak podprostor vsebuje $0$ (hitro preverjanje: če $0\notin W$, ni podprostor). Presek podprostorov je podprostor.

**4.3** Vsota $W_1+\dots+W_n$ je podprostor, najmanjši, ki vsebuje vse $W_i$. Vsota je **direktna** $\iff$ vsak $x$ ima en sam zapis $\iff W_i\cap\sum_{j\ne i}W_j=\{0\}$ za vse $i$; za dva: $W_1\oplus W_2\iff W_1\cap W_2=\{0\}$.

**4.4** $\operatorname{Lin}M$ (vse linearne kombinacije) je najmanjši podprostor, ki vsebuje $M$.

**4.5** Linearna preslikava $A(x+y)=Ax+Ay$, $A(\alpha x)=\alpha Ax$ $\iff A(\alpha x+\beta y)=\alpha Ax+\beta Ay$. $\ker A$ in $\operatorname{im}A$ sta podprostora.

**4.6** (še pride na predavanjih) Linearna neodvisnost, ogrodje, baza; vse baze imajo enako moč (dimenzija); vsako neodvisno množico lahko dopolnimo do baze; ⭐ **$\dim(U+V)=\dim U+\dim V-\dim(U\cap V)$**. Dopolnim, ko pride na predavanjih.
