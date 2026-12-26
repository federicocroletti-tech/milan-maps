# PROJECT_STATUS

## Slice attivo: Aria a Milano (`/qualita-aria-milano`)

Bisogno: capire se l'aria della propria zona di Milano e adatta ad attivita all'aperto, con fonte e data dichiarate.

### Fatto
- Dominio EAQI (soglie EEA) con test.
- Adapter ARPA (`nicp-bhqi`, `ib47-atvt`) con retry e backoff, test.
- Cache locale 60 min e fallback datato, facade a signals, test.
- Pagina con route lazy, i18n IT/EN, link condivisibile, download JSON, test del componente.
- Stazione piu vicina con geolocalizzazione solo su click: posizione mai salvata ne inviata.
- Riepilogo ultime 24 ore per inquinante (min, max, numero misure), senza stimare ore mancanti.
- Avviso demo aggiornato: solo questa pagina usa dati reali.
- Informativa privacy aggiornata con la cache locale `airmap-milano-air-snapshots` e la posizione.
- CI (`.github/workflows/ci.yml`): test, build, `npm audit --omit=dev --audit-level=high`, gitleaks.
- Route statica `qualita-aria-milano` aggiunta al deploy Pages.

### Verifiche
- 25 test unitari verdi, `ng build` ok, `npm audit` prod: 0 vulnerabilita.
- Navigazione da tastiera (headless): i pulsanti ricevono il focus con outline visibile.
- Endpoint ARPA: CORS `*`, licenza CC0.
- Browser headless (Edge, desktop 1280 e mobile 375): dati reali, 5 stazioni, nessun errore in console, nessun overflow, stato di errore verificato.
- axe-core (WCAG 2.0/2.1/2.2 A e AA): 0 violazioni. Non sostituisce una prova con tastiera e screen reader.
- Bug trovato in browser: `mockAuthInterceptor` aggiungeva `X-AirMap-Client` anche alle API esterne, causando il blocco CORS da preflight. Ora l'header va solo alle richieste same-origin.
- Osservato un 429 reale di Socrata: il retry ha recuperato i dati. Il rischio di throttling e concreto.

### Aperti
- Prova con screen reader reale (NVDA/VoiceOver): non automatizzabile qui.
- Throttling 429: gia mitigato da cache e retry. Un job schedulato che pubblica un JSON statico va aggiunto solo se il 429 diventa frequente online.
- Test end-to-end con Playwright: non aggiunto per evitare una dipendenza pesante; verifiche browser eseguite a mano con script temporanei.
- Licenza Comune di Milano `ds2969` non verificata, dataset non usato.
- Messaggi sanitari EEA solo in inglese.
