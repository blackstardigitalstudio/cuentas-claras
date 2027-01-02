<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Cuentas Claras — convenzioni di progetto (LEGGI PRIMA DI LAVORARE)

Sito bilingue (ES/IT) che mostra i **soldi pubblici reali** dei comuni di Spagna e
Italia (entrate/spese/debito/stipendi sindaci) + una sezione **calcio-finanza**.
Next.js 16 App Router, **static export** (`output: "export"`, `trailingSlash: true`),
Tailwind v4, TypeScript. Hosting: Cloudflare Pages via GitHub Actions.

## ⛔ LE DUE REGOLE CHE NON SI TOCCANO

Prima di scrivere codice o testo, queste due. Tutto il resto viene dopo.

1. **Solo dati veri e ufficiali, con la fonte.** Mai inventare un numero. Se non è
   verificabile, non si pubblica: si dice che manca. → §0
2. **Si scrive da umani ("humanizer").** Ogni riga di testo destinata al lettore passa
   dalle regole della voce umana: dai del tu, frasi corte, prima la scena poi il numero,
   niente parole da burocrate né da AI. Test: se tua madre non lo capisce al primo colpo,
   riscrivilo. → §2-quater

Valgono per ogni pagina nuova, ogni riscrittura, ogni titolo, ogni FAQ.

---
## 0. Regola d'oro: SOLO dati veri e ufficiali (non negoziabile)
- Pubblica **solo dati ufficiali e verificabili**. Cita sempre la fonte (link).
- **Mai inventare numeri.** Se un dato non è verificabile, NON si pubblica.
- Bilanci comunali: **entrate ≈ spese**; se i dati non quadrano o sono sospetti, si scartano.
- Città "di esempio" (`isSample`): `noindex` + **fuori dal sitemap**.
- **Calcio — attenzione:** i **stipendi dei singoli giocatori NON sono ufficiali**
  (solo stime di stampa). Non presentarli mai come fatto. Se si citano, vanno
  etichettati come «estimación / stima (no oficial)» **con attribuzione alla fonte**.
  Sono invece verificabili e OK: **traspasi/fichajes** (annunciati dai club),
  **clausole di rescissione**, durata contratto, e i **limiti salariali di club**
  (LaLiga LCPD, ufficiali e aggregati, non per-giocatore).

## 1. Architettura bilingue (pattern obbligatorio per ogni pagina)
- `page.tsx` = **server component**: esporta `metadata` + inietta JSON-LD; renderizza un
  client `*Client.tsx`.
- `*Client.tsx` = **client component**: `"use client"`, avvolto in `<LocaleProvider>`,
  usa `useLocale()`.
- Helper di traduzione **ES-FIRST**: `const t = (es: string, itx: string) => (it ? itx : es);`
  dove `const it = locale === "it";`. **Lo spagnolo è sempre il primo argomento.**
- `LocaleProvider`: default ES; legge `localStorage 'cc-locale'` poi `navigator.language`;
  imposta `document.documentElement.lang`. Layout ha `<html lang="es">` e title template
  `%s · Cuentas Claras` (NON aggiungere il suffisso "· Cuentas Claras" nei title delle pagine:
  lo aggiunge il template → altrimenti esce doppio).
- Ordine "Italia-first" per utenti IT dove serve: classe `.country-flip`
  (`html[lang="it"] .country-flip .country-it{order:-1}`).

## 2. Componenti condivisi (riusare, non reinventare)
- `HeroBanner` — foto + gradiente + titolo neon + stat. Props: `src, alt, kicker, title,
  highlight, stat, statLabel, accent, accent2, as, priority`. Usa `priority` sulle pagine chiave.
- `SimpleExplainer` — il box di **Claro** ("En cristiano" / "In parole semplici"), metodo
  Feynman. Props: `title, by, children, more, moreLabel`.
- `ShareBar` — barra di condivisione (X/WhatsApp/Facebook/Telegram/nativa/copia) con messaggio
  pre-riempito. Legge la lingua da `lang` prop o `<html lang>`. L'URL si risolve in `useEffect`
  (così punta alla pagina concreta e non alla home, e niente hydration mismatch).
- `ShareHighlight` — **condivisione a evidenziazione** (montata globale nel layout): l'utente
  seleziona una frase → barra flottante per postarla. Obiettivo: backlink automatici.
- `MascotGuide` + `Mascot` — la mascotte **Claro** (compagno flottante + aiuto contestuale).
  In `MascotGuide` l'helper è **IT-first**: `const T = (itx, es) => (it ? itx : es)` (opposto a `t`!).
- Marcatori DOM per l'aiuto di Claro: `data-claro="explainer" | "detail" | "search"`.
- `Aggiornato` — riga «Datos actualizados a … · Fuente: …» / «Dati aggiornati al … · Fonte: …»
  subito sotto l'H1. Props: `date, source, sourceUrl?, locale ("es" | "it")`. `date` = data del
  DATO in ISO (es. "2026-11-30"), **mai** `new Date()`. Senza hook: va bene anche nei client.
- `PaginaDomanda` + `src/lib/domanda.tsx` — **il modo più corto per fare una pagina nuova
  «una domanda, una risposta»**: un `dati.ts` con costanti, fonti e due oggetti `Domanda` (ES e IT),
  e due `page.tsx` da 8 righe. Metadata, hreflang, FAQ, briciole e fonti escono da soli. Nelle tabelle
  al massimo 3 colonne con cifre lunghe (4 se sono corte): oltre, a 375 px si tagliano.
- `articleLd` (`src/lib/jsonld.ts`) accetta `dateModified` e `datePublished` (ISO, facoltativi):
  passali nelle pagine nuove, con le date vere del dato e della pubblicazione.

## 2-bis. ⚠️ REGOLA CRITICA: ogni pagina tematica va fatta in DUE lingue
Il testo tradotto lato client **Google non lo vede**: legge solo l'HTML statico e i
`metadata`. Una pagina con metadata solo in spagnolo è **invisibile** a chi cerca in
italiano (nell'agosto 2026 questo costava all'Italia l'80% del traffico potenziale).

Quindi, per ogni nuovo tema, si creano **due pagine** con URL propri:
- `page.tsx` spagnolo → `<XClient />` (default ES)
- `page.tsx` italiano con **URL italiano** → `<XClient locale="it" />`

Entrambe con: metadata nella propria lingua, `alternates.canonical` proprio,
`languages: { "es-ES": …, "it-IT": … }` (**hreflang**, così non sono doppioni),
JSON-LD nella propria lingua, voce nel sitemap, e link interni che puntano alla
versione giusta (`locale === "it" ? "/url-it/" : "/url-es/"`).

Il meccanismo è la prop **`force`** di `LocaleProvider`: fissa la lingua e disattiva
l'autodetezione, così l'HTML statico esce già tradotto. I client accettano
`{ locale?: "es" | "it" }` e lo passano a `<LocaleProvider force={locale}>`.

Coppie esistenti: `/sueldos-politicos/`↔`/stipendi-politici/` ·
`/sueldos-profesiones/`↔`/stipendi-professioni/` · `/deuda-nacional/`↔`/debito-pubblico/` ·
`/fondos-europeos/`↔`/fondi-europei-pnrr/` · `/jugadores/`↔`/soldi-giocatori/` ·
`/champions-league/`↔`/premi-champions-league/` · `/eurocopa/`↔`/premi-europei/` ·
`/mundial-2026/`↔`/premi-mondiali-2026/` · `/futbol/`↔`/calcio/` ·
`/records/`↔`/record-soldi-pubblici/` · `/futbol-mundial/`↔`/calcio-mondiale/` ·
`/escandalos/`↔`/scandali-soldi-pubblici/` · `/bulos/`↔`/bufale-soldi-pubblici/` ·
`/stipendi-motogp/`↔`/sueldos-motogp/` · `/gasto-militar/`↔`/spese-militari/` ·
`/cuanto-cobra-un-senador/`↔`/quanto-guadagna-un-senatore-in-spagna/` ·
`/cuanto-gana-un-diputado/`↔`/quanto-guadagna-un-deputato/` ·
`/cuanto-cobra-un-ministro/`↔`/quanto-guadagna-un-ministro/` ·
`/cuanto-cobra-un-partido-por-voto/`↔`/quanto-costano-le-elezioni/` ·
`/subvenciones-partidos-politicos/`↔`/due-per-mille-partiti/` (pagina sui partiti:
approvate da Matteo il 15/12/2026; neutralità: solo cifre ufficiali con la fonte, tabelle
intere in ordine di euro, nessun giudizio, nessun aggettivo, nessun colore per partito) ·
`/subida-pensiones-2027/`↔`/aumento-pensioni-2027/` (cifre 2027 non ancora uscite =
«pendiente del BOE» / «in attesa della circolare INPS», mai stime: aggiornarle a fine
dicembre) · `/cuanto-cobra-un-jubilado/`↔`/quanto-prende-un-pensionato/` ·
`/cuanto-cuesta-el-carnaval/`↔`/quanto-costa-il-carnevale/` (cifre di stampa sempre con il nome del giornale; decreto 2026 dentro dal 2/01/2027, quello del 2027 esce a fine novembre) ·
`/sueldo-policia-guardia-civil/`↔`/quanto-guadagna-un-carabiniere/` ·
`/cuanto-cobra-una-mesa-electoral/`↔`/quanto-prende-uno-scrutatore/` ·
`/cuanto-cobra-un-expresidente/`↔`/pensione-parlamentari-vitalizi/` ·
`/cuanto-cobra-un-presidente-autonomico/`↔`/quanto-guadagna-un-presidente-di-regione/` ·
`/quien-no-paga-impuesto-circulacion/`↔`/chi-non-paga-il-bollo-auto/` ·
`/ingreso-minimo-vital/`↔`/assegno-di-inclusione/` ·
`/sueldo-profesor/`↔`/stipendio-insegnante/` ·
`/sueldo-enfermera/`↔`/stipendio-infermiere/` ·
`/cuantos-funcionarios-hay-en-espana/`↔`/quanti-dipendenti-pubblici-in-italia/` ·
`/cuanto-cuesta-un-preso/`↔`/quanto-costa-un-detenuto/`
(dieci coppie del 2/01/2027, fatte con `PaginaDomanda`, vedi §2; si parla della carica, mai
della persona né del partito) ·
`/metodologia/`↔`/come-lavoriamo/` (⚠️ il testo «ogni quanto aggiorniamo» descrive
`.github/workflows/deploy.yml`: notizie da sole ogni 2 ore, tutto il resto a mano. Se
cambia deploy.yml, va cambiato anche quel testo e la sezione «Sui dati» della home).

⚠️ **Ogni pagina italiana DEVE dichiarare `openGraph: { locale: "it_IT" }`.**
Il layout radice è uno solo, quindi l'HTML statico esce sempre con `<html lang="es">`.
Lo script `scripts/fix-lang.mjs` (agganciato a `postbuild`, gira da solo dopo ogni
`npm run build`) rimette `lang="it"` alle pagine italiane, e le riconosce **proprio
da `og:locale`**. Se lo dimentichi, la pagina resta dichiarata spagnola a Google e
agli screen reader. Se lo script non trova nessuna pagina italiana, il build fallisce
apposta.

**Ancora scoperte (con il motivo, non dimenticanze):**
- `/tasse-benzina/` non ha la versione ES: il RDL 18/2026 cambia l'accisa spagnola
  ogni mese fino a settembre 2026 e la cifra di settembre dipende dall'IPC; le
  tabelle dell'Agencia Tributaria sono immagini, non testo. Senza cifra
  verificabile non si pubblica (§0).
- `/deuda-municipios/` e `/gasto-por-habitante/` non hanno la versione IT:
  `rankings-it.json` contiene solo la spesa dei comuni italiani, **non il debito**.
  Servirebbe prima un ETL sul debito dei comuni italiani.
- Senatori italiani: senato.it blocca la lettura automatica. Le cifre del Senato vanno
  lette a mano prima di fare una pagina sui senatori italiani (per questo gli hub dicono
  «deputato», con le cifre della Camera, e non «parlamentare»).
- Costo totale delle elezioni: nessuna fonte ufficiale lo pubblica, né in Spagna né in
  Italia. Le pagine elezioni danno solo i pezzi ufficiali e lo dicono.

## 2-ter. Titoli: la formula che porta clic (verificata sui dati GSC)
**Numero + domanda aperta**, sotto i ~58 caratteri (oltre, Google taglia; ricorda che
il layout aggiunge " · Cuentas Claras").
- ✅ `"Presupuesto de X 2025: ¿en qué se gastan 51 M€?"` → CTR 9-14%
- ✅ `"A vs B: quién ingresa y debe más"` → CTR 7-15%
- ❌ `"España ganó 28,25 millones €"` → 1% (dà la risposta completa: nessuno clicca)

Il numero serve per credibilità e per rispondere alla ricerca; la domanda lascia
aperta la curiosità. Media del sito senza formula: ~1%.

## 2-quater. ✍️ COME SI SCRIVE QUI (voce "umana")
Il lettore è una persona normale, spesso al telefono, che ha 10 secondi. Non è un
economista e non deve diventarlo. Scrivi come parleresti a un amico al bar, non
come un ministero.

**Le regole:**
1. **Dai del tu.** «Fai il pieno e pensi di pagare la benzina» — non «l'utente
   percepisce».
2. **Frasi corte.** Un'idea per frase. Se c'è una virgola dopo l'altra, spezza.
3. **Parti da una scena concreta**, non dalla definizione: prima «fai il pieno»,
   poi il numero.
4. **Traduci i numeri**: «0,6729 €/litro» → «quasi 70 centesimi al litro».
   «137,1% del PIL» → «più di quanto produce il Paese in un anno».
5. **Vietate le parole da burocrate.** Se la useresti solo in un ufficio, non va:
   | ❌ | ✅ |
   |---|---|
   | base imponibile | il prezzo su cui si calcola la tassa |
   | indennità di funzione | quanto prende |
   | rimodulare / erogare | cambiare / dare |
   | in ottemperanza a | per legge |
   | trattamento economico | stipendio |
   | deuda viva / debito residuo | quello che deve ancora restituire |
6. **Un paragone di vita vera** vale più di una definizione: il mutuo, lo
   stipendio, la spesa, il pieno.
7. **Nomina il trucco.** Se c'è qualcosa che quasi nessuno sa (l'IVA sopra
   l'accisa, il taglio del 50% al sindaco che lavora), dillo chiaro: è la parte
   che la gente condivide.
8. **Niente morale e niente slogan.** Diamo il numero e la fonte, non l'indignazione:
   la neutralità è il nostro asset. Nessun punto esclamativo a raffica.

Test finale: **se tua madre non lo capisce al primo colpo, riscrivilo.**

## 3. SEO (hub-and-spoke) — checklist per OGNI pagina nuova
1. `metadata` completo (title, description, keywords ES+IT, `alternates.canonical`, OG, twitter).
2. JSON-LD: `FAQPage` (dalle FAQ) + `BreadcrumbList`. Iniettati dal `page.tsx` server.
3. **Aggiungere la rotta a `src/app/sitemap.ts`** con la barra finale `/` (trailingSlash).
4. Collegare la pagina da/verso l'hub pertinente (niente pagine orfane): home, `/futbol`, pagine
   sorelle, ecc.
5. Coppie di confronto: unica fonte `src/data/compare-lists.ts` (`CMP_ES`, `CMP_IT`,
   `comparePairsFor()`).
6. FAQ costruite dalle **query reali** (Google Search Console) — vedi memoria `gsc-baseline-strategy`.


## 3-bis. Nomi dei sindaci (Spagna) — perché ci sono e come si aggiornano
La Search Console mostrava **775 impressioni con ZERO clic** su ricerche fatte col
NOME del sindaco (es. «tania baños martos»: 499 impressioni in **posizione 3**, nessun
clic). Le schede città scrivevano «alcalde» decine di volte senza mai nominarlo: Google
ci mostrava per pertinenza sul comune, ma chi cercava la persona non trovava risposta
nello snippet e passava oltre.

Ora il nome sta nella **description**, in un **H2** e nelle **FAQ** (anche in JSON-LD).
⚠️ **Il title NON è stato toccato**: la formula «numero + domanda» porta il 9-14% di CTR
sulle schede città, non si rompe per un caso.
**Eccezione (21/10/2026):** dove la Search Console mostra ricerche a zero clic sul
nome o sullo stipendio del sindaco, il title diventa «persona + quanto guadagna».
Solo per gli slug in `TITOLO_SINDACO` (`src/app/[pais]/[ciudad]/page.tsx`): oggi
Oleiros, Aldaia, Blanes, Xàtiva, Redondela, La Vall d'Uixó, Roma, Genova, Torino, Prato,
Bologna, Napoli, Firenze, Bari, Taranto. Si aggiunge una città solo con la prova in GSC, e
dopo 3-4 settimane si confronta il CTR: se scende, si torna al titolo base.
Se il comune spagnolo è guidato da una donna, lo slug va anche in `ALCALDESA`: title, FAQ e
testi dicono «la alcaldesa» (la gente cerca proprio «sueldo alcaldesa redondela»).
Il registro del Ministero scrive i nomi senza accenti: la grafia giusta, verificata sugli atti
del comune, va in `NOMBRE_CORRECTO` (`src/lib/data.ts`), non nel JSON che l'ETL riscrive.

Aggiornamento: `cd web && npm run etl:alcaldes` (rilegge il registro ufficiale del
Ministerio de Política Territorial). Copertura attuale **406/406 comuni**. Se il match
scende sotto il 90% lo script **fallisce apposta**: vuol dire che il ministero ha
cambiato il formato.

Il **partito NON si salva**, per scelta: è un dato ufficiale ma sposterebbe il sito sul
terreno politico, e le ricerche sono sul nome della persona, non sul partito.

**Italia (dal 14/12/2026).** Fonte: Ministero dell'Interno, Anagrafe degli amministratori
locali (art. 76 TUEL), open data «Amministratori locali in carica»
(https://dait.interno.gov.it/elezioni/open-data/amministratori-locali-in-carica, file
`ammcom.csv`). Script: `data/etl-sindaci-it.mjs` → scrive `src/data/sindaci-it.json`.
Aggiornamento: `cd web && npm run etl:sindaci-it`. Il match è sul nome del comune
normalizzato + sigla di provincia (la sigla viene dall'elenco comuni ISTAT), **non** sul
codice. Se aggancia meno del 90% delle città italiane reali, lo script fallisce apposta e
stampa quelle mancanti. Al primo giro: 190/198 (le 8 mancanti sono commissariate o assenti
dal file del Viminale: niente nome, niente invenzioni).
**Si salvano solo nome, cognome e sesso** (il sesso serve per scrivere «la sindaca»).
Niente partito, lista, data di nascita, professione: stessa scelta della Spagna.
Sulla scheda il nome compare accanto allo stipendio con «aggiornato al <data>» e la fonte,
nella description e nelle FAQ. Il title non cambia formula: dove dice già «sindaco» diventa
«sindaca» se a guidare il comune è una donna (es. Genova, Silvia Salis).

## 4. Immagini
- CSP `img-src 'self' data: blob:` → le immagini devono essere **self-hosted** in
  `web/public/photos/` (foto Unsplash, licenza libera, **senza loghi**). Niente hotlink esterni.
- Generazione OG/PNG: `@resvg/resvg-js` + `esbuild`. **resvg non renderizza le emoji** → nei PNG
  usare € o testo, non ⚽/🇮🇹 (le emoji vanno bene solo nell'HTML renderizzato dal browser).

## 5. Deploy (il push diretto su `main` è bloccato dal classifier)
```
git checkout -b <branch> main
git add -A && git commit -m "..."
git push -u origin <branch>
gh pr create --title "..." --body "..."
gh pr merge <branch> --merge --delete-branch
git checkout main && git pull
gh workflow run deploy.yml --ref main
```
Il cron (ogni 2h) esegue anche `npm run etl:news`. Firma i commit con
`Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>`.

## 6. Build su Windows
```
cd web && NODE_OPTIONS=--max-old-space-size=8192 npx next build
```
`next.config.ts`: `experimental { workerThreads: false, cpus: 1 }`. Deve prerenderizzare
tutte le pagine statiche senza errori.

## 7. Verifica (preview)
Usare gli strumenti Browser (preview_start name "web"). Gli screenshot vanno spesso in timeout
per le animazioni `aurora` (si risolve servendo una copia con `*{animation:none!important;filter:none!important}`) → verificare con `javascript_tool` / `read_page` / `read_console_messages`.
`<li>` annidati e mismatch di hydration si vedono in console: vanno risolti.

## 8. Sezioni calcio-premi (pattern consolidato)
Pagine `mundial-2026`, `champions-league`, `eurocopa`: HeroBanner + SimpleExplainer + KPI +
lista per fase (tier universali: `PO/R16/QF/SF/FIN/🏆`) + ShareBar + sezione "vs" + FAQ.
Cifre **ufficiali** (FIFA/UEFA) con link alla fonte. Tutte interconnesse + nel sitemap + in home.


## 10. Il dottore del progetto — check-up dalla A alla Z
`python tools/doctor-cuentas/dottore_cuentas.py` visita il sito **online** e controlla:
pagine che rispondono, formula SEO, fonti ufficiali vive, **leggibilità misurata**
(Gulpease ≥ 60 per l'italiano, INFLESZ ≥ 55 per lo spagnolo), parole da AI e da ufficio,
dati freschi. Finisce con un verdetto per gravità. La procedura completa — compresa la
lettura di Search Console e il **registro dei falsi allarmi** — è nella skill
`.claude/skills/dottore-cuentas/`. Lo lancia anche `/doctor` globale e il controllo
programmato settimanale.

**Prima di curare una segnalazione grave, verificala a mano.** Al primo giro lo script
ha dato tre falsi allarmi: se sbaglia lo script, si corregge lo script.

## 11. Le notizie sulla mappa della home
Tocchi una provincia (o scegli una città dal menu) e sotto la mappa compaiono le
notizie di quel posto. Componente: `src/components/NewsByPlace.tsx`.

**Da dove arriva il luogo.** Le notizie hanno solo il titolo. Prima di ogni build
`scripts/luoghi-notizie.mjs` (prebuild) riconosce il posto dal titolo e scrive
`src/data/news-luoghi.json`. Usa gli elenchi ufficiali di tutti i comuni in
`data/gazetteer/` (Ministerio de Política Territorial + ISTAT), rifatti con
`cd web && node ../data/etl-gazetteer.mjs` una volta l'anno.

**Regola: meglio una notizia in meno che una nel paese sbagliato.** Un nome di
comune a parola singola vale solo dopo una preposizione («a Fondi», «en Soria») o
in apertura di titolo. Ci sono stoplist per le parole comuni (Fondi, Arena, Real…),
i cognomi (Martínez, Torres, Falcone…) e le strade («via Potenza»). Se vedi una
notizia attribuita male, aggiungi il nome alla stoplist: non allentare le regole.
Controllo a occhio: `node scripts/luoghi-notizie.mjs --mostra`. Oggi ≈35% delle
notizie ha un luogo, ≈53 province su 162.

**Il menu passa due tipi di chiave**: il nome della provincia (capoluoghi) o lo
slug di una città non capoluogo (`marbella`). Per queste `RegionData.provincia`
dice dove stanno, e il titolo dice «Notizie dalla provincia di Málaga» invece di
far finta che parlino di Marbella.

Zona senza notizie: lo si dice e si mostrano le 2 ultime del paese. Mai vuoto.

## 12. Il duello delle monete (gioco quotidiano)
`/juego-dinero-publico/` ↔ `/gioco-soldi-pubblici/`, più l'invito in home (`InvitoDuello`).
Cinque duelli al giorno fra due città, uguali per tutti: si calcolano dal giorno, senza server.
- **Dati:** `scripts/gioco-dati.ts` (prebuild) → `src/data/gioco.json`. Entrano solo cifre
  della stessa fonte e dello stesso anno: è quello che rende onesto il confronto. Per questo
  Milano e Bologna (altra fonte) e i comuni con SIOPE 2024 (Napoli, Torino, Firenze…)
  escono solo nei duelli sullo stipendio. ⚠️ Quando i dati passano al 2026, vanno cambiati insieme il
  filtro sull'anno, `SPIEGA` e le `FAQ` in `src/app/juego-dinero-publico/testi.ts`.
- **Regole:** `src/lib/gioco.ts`. `PRIMO_GIORNO` non si tocca: i numeri sono già condivisi.
- **Monete:** `src/lib/monete.ts`. Ogni moneta vale uguale nelle due pile: l'altezza è il dato.
- **Risultato e serie** stanno solo nel telefono (`localStorage`, `cc-duello-es` / `cc-duello-it`).
- **Immagini social:** `node scripts/gen-og-gioco.mjs`.

## 9. Made in Italy 🇮🇹
Ogni pagina/README/documento porta la dicitura "Made in Italy".

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
