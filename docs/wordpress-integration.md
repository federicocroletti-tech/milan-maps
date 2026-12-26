# MILAN-MAPS su WordPress

## Opzione consigliata

Integrare MILAN-MAPS con un plugin WordPress ufficiale e un componente Angular costruito come SPA statica:

- shortcode `[milan_maps height="720"]`;
- blocco Gutenberg con URL, lingua e layer iniziali;
- iframe sandbox e CSP frame-ancestors sul dominio del Comune;
- postMessage per altezza, lingua e navigazione;
- configurazione server-side senza chiavi nel browser;
- proxy CORS/server per servizi privati;
- cache e invalidazione per layer.

## Alternative

| Approccio | Uso |
|---|---|
| Iframe | più semplice e isolato; accessibilità/SEO esterni limitati |
| Web Component custom element | integramento diretto ma più complesso per isolamento CSS |
| Shortcode plugin | giusto per WordPress gestito dal Comune |
| API REST + rendering WP | possibile solo se WP è il front-end previsto |
| Rewrite Angular dentro tema | sconsigliato: accoppiamento e aggiornamento fragili |

## Requisiti WordPress

- multisito o sito self-hosted gestito dal Comune;
- plugin privato/versionato o repository aziendale;
- CSP aggiornata e testata;
- cookie/consent secondo i provider reali;
- cache Varnish/CDN compatibile;
- autenticazione preview/staging;
- backup e rollback;
- accessibilità nel blocco e dentro l'iframe;
- responsabile sicurezza WordPress;
- nomi di dominio fissi e referrer Google/Esri se attivati.

## Note sui flussi

L'iframe comunica solo lo stato consentito dell'interfaccia. Coordinate e geolocalizzazione restano opzionali. API key, fonti private e segreti restano fuori dal frontend. Dati pubblici possono essere pre-generati come asset statici; dati operativi vanno esposti da API read-only con cache.
