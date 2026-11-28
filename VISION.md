# VISION — KdeJeMetro.cz

> **Strategická vize:** Praktický průvodce cestováním po Praze.
> Je to **ambice**, ne tvrzení, že toto postavení už máme.
>
> Iniciativa Thinking Big 2027–2031 · vytvořeno 2026-11-28 · další revize nejpozději 2027-03-01
> Centrální přehled portfolia: `/srv/projects/THINKING_BIG_2031.md`

## Jak s tímto dokumentem pracovat

- **Před větší změnou** (nová sekce, nový jazyk, nový typ dat, reklama, veřejné texty) si přečti
  tento soubor a v plánu nebo Final Reportu krátce zhodnoť pět kritérií (dole). Drobné opravy
  a denní aktualizaci dat tím nezatěžuj.
- **Myslíme v situacích, ne v datech:** „stojím na Hlavním nádraží s kufrem a nevím, kudy
  ven“, ne „seznam vstupů stanice“.
- Technická pravidla jsou v `README.md` a `docs/`. Tenhle soubor říká **proč a kam**.
- *(ověřeno)* = zjištěno z repozitáře k datu revize; *(odhad)* / *(návrh)* = hypotéza.

## 1. Dlouhodobá vize

Kdo je v Praze a potřebuje se dostat odněkud někam — místní, návštěvník z regionu nebo turista —
otevře KdeJeMetro a za pár vteřin ví, kam jít, čím jet, jakou jízdenku koupit a co dělat,
když něco nejede.

## 2. Poslání

Odstranit drobné, ale stresující nejistoty cestování po Praze: kde je nejbližší vchod, který
východ, jaké stanoviště, kdy jede poslední spoj, jak koupit lístek — rychle, v telefonu,
ve vlastním jazyce.

## 3. Cílová skupina

1. **Turisté a zahraniční návštěvníci** (EN/DE/UA verze *(ověřeno)*) — letiště, nádraží,
   hotely, památky, jízdenky.
2. **Návštěvníci z regionů** — přijíždějí autem/vlakem/autobusem (parkování P+R `docs/PARKING.md`,
   Černý Most, Zličín, Letňany *(ověřeno v průvodcích)*).
3. **Pražané v nouzi** — noční doprava (`/nocni-mhd` *(ověřeno)*), cizí čtvrť, poslední vlak.
4. Lidé s omezenou mobilitou, s kočárkem nebo kufrem (bezbariérovost je v datech vstupů *(ověřeno)*).

## 4. Skutečná hodnota pro uživatele

- Jedno klepnutí → 3 nejbližší konkrétní vstupy + pěší navigace *(ověřeno)*.
- Plánované odjezdy a poslední vlak z GTFS PID *(ověřeno)*.
- Ručně psaní průvodci 8 stanic s cíli „Kam potřebujete?“ a povrchovými stanovišti *(ověřeno)*.
- Jízdenky PID ve 4 jazycích *(ověřeno)*. PWA bez rámečku prohlížeče *(ověřeno)*.

## 5. Odlišnost od konkurence

- PID Lítačka a DPP: oficiální, ale komplexní; IDOS/Google Maps: plánovače tras, ne „kudy ven
  a kde je vchod“.
- KdeJeMetro řeší **poslední metry a situace**, které plánovač neřeší: konkrétní vchod,
  stanoviště u stanice, bezbariérový vstup, jízdenka.
- Rychlost: bez účtu, bez reklamního balastu, otevřené za sekundu.

## 6. Důvod k opakovaným návštěvám

- Turista: během pobytu opakovaně (PWA na ploše) — návštěva má přirozeně 2–5 dní.
- Pražan: noční doprava, neznámá čtvrť, poslední spoj.
- Region: každá cesta do Prahy (P+R, přestup).

## 7. Důvod k doporučení ostatním

- Hotely, hostely a Airbnb hostitelé mohou doporučit hostům jeden odkaz („jak se pohybovat
  po Praze“) *(návrh — partnerský kanál)*.
- Cestovatelské skupiny a fóra: „použij KdeJeMetro, ukáže ti vchod“.

## 8. Zapamatovatelné vlastnosti značky

- Jméno je otázka, kterou si člověk v Praze skutečně klade.
- Vlastní čitelná schematická mapa *(ověřeno)*.
- Drobné lidské detaily (české přání se jmeninami místo reklamy, 18+ hláškový režim) *(ověřeno)*.

## 9. Udržitelný model monetizace

Dnes *(ověřeno)*: jedna rotovatelná affiliate pozice pod výsledky, Ronsoft kampaň.

Kam *(návrh)*:
- Kontextové affiliate pro turisty, které jsou skutečně užitečné: transfer z letiště, městské
  karty, eSIM, úschovny zavazadel — max. jedna pozice, nikdy přes navigaci.
- Partnerství s ubytováním (doporučovací odkaz pro hosty).
- Žádná reklama, která zdrží cestu k vchodu.

## 10. Měřitelné ukazatele úspěchu *(návrh — baseline z Vercel Analytics doplnit)*

| Ukazatel | Proč |
|---|---|
| Kliknutí na navigaci k vchodu / návštěva | splněná hlavní úloha |
| Podíl EN/DE/UA návštěv | dosah k turistům |
| Instalace PWA a návraty během 7 dní | opakované použití |
| `station_destination_click` na průvodcích | užitečnost situačních průvodců |
| Organická návštěvnost dotazů „how to get from … to …“ | postavení průvodce |

## 11. Ambiciózní cílový stav 2031

- Nejpoužívanější rychlý průvodce Prahou pro turisty v telefonu; přirozená volba pro hotely
  a průvodce.
- Situační průvodci pro všechny přestupní a turisticky klíčové uzly (letiště, nádraží,
  Hradčany, Vyšehrad…), ve 4+ jazycích.
- Bezbariérový režim, kterému věří lidé na vozíku a s kočárkem.
- Příjmy z kontextových služeb pokrývají provoz.

## 12. Tři nejbližší strategické příležitosti

**A. „Přijel jsem do Prahy“ — příjezdové uzly** — letiště (bus 59/AE → metro), Hlavní nádraží,
Florenc, Nádraží Holešovice: krok za krokem od příjezdu k jízdence a metru, ve 4 jazycích.
Navazuje na průvodce stanic a jízdenky; nejvyšší turistická hodnota.
Kritéria: užitečnost 5 · nenahraditelnost 4 · zapamatovatelnost 4 · doporučitelnost 5 ·
postavení 5 · ekonomický přínos střední (turistické affiliate) · náročnost střední.

**B. Bezbariérový režim** — přepínač „potřebuji výtah / bez schodů“, který filtruje vchody
podle dat PID a odkazuje na aktuální stav výtahů DPP (jen odkaz, neopisovat).
Kritéria: 5 · 5 · 4 · 4 · 4 · nepřímý · náročnost nízká až střední.

**C. Rozhodnout vztah KdeJeMetro × KdeJeMHD** — `kdejemhd-cz` je kopie stejného MVP *(ověřeno
v README)*. Dvě značky pro jednu úlohu rozdělují práci i SEO. Rozhodnutí: sloučit pod
KdeJeMetro (MHD jako sekce), nebo dát KdeJeMHD jasně jinou roli (mimopražská MHD?).
Kritéria: 2 · 2 · 4 · 2 · 5 · úspora práce · náročnost nízká (rozhodnutí).

## 13. Co není prioritou

- Poloha vozidel v reálném čase a vlastní plánovač tras.
- Další jazyky nad 4 stávající.
- Účty, oblíbené, sociální funkce.
- Placené mapové API.
- Víc reklamních pozic.

## 14. Návrh veřejných textů *(NESCHVÁLENO — nenasazovat bez souhlasu)*

- **Homepage cs, pod hlavní hláškou:** „Chceme být nejpraktičtějším pomocníkem pro cestování po
  Praze — od nejbližšího vchodu do metra po noční tramvaj a správnou jízdenku.“
- **Homepage en:** „Your practical companion for getting around Prague — nearest metro entrance,
  night trams, tickets and step-by-step station guides.“
- **Patička:** „KdeJeMetro.cz — praktický průvodce cestováním po Praze · data PID (CC BY 4.0)“.

## Pět kritérií rozvoje (platí pro celé portfolio)

1. **Užitečnost** — řešíme skutečný problém?
2. **Nenahraditelnost** — nabízíme něco, co uživatel jinde obtížně získá?
3. **Zapamatovatelnost** — vzpomene si na nás za měsíc?
4. **Doporučitelnost** — bude mít důvod nás doporučit?
5. **Postavení na trhu** — přibližuje nás to k vizi výše?

Doplňkově: ekonomický přínos a náročnost realizace. Hodnoť 1–5 a jednou větou zdůvodni.
