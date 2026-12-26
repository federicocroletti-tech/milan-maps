# MILAN-MAPS: policy dati e prodotto

## Regole obbligatorie

- ZTL e viabilità non sono una decisione automatica di accesso.
- Ordine ufficiale, segnaletica e scadenze prevalgono sulla mappa.
- DS925 è “intervento segnalato sul suolo”, non “chiusura stradale”.
- Fontanelle non attestano funzionamento.
- Spazi freschi non certificano condizioni o disponibilità.
- ARPA è dato orario, potenzialmente ritardato, non sensore live.
- Qualità acqua è aggregata per zona MM e mese, non per rubinetto/fontanella.
- ATM/STIBM non viene integrato senza licenza/permesso esplicito.
- Le stazioni cessate vengono escluse o chiaramente marcate.
- Nessuna geometria di zona acqua viene inventata.

## Licenze e attribuzioni

- Comune/CKAN: rispettare CC BY 4.0 e attribuzioni.
- ARPA Lombardia: verificare licenza CC0 per i servizi effettivamente usati.
- EEA: mantenere le citazioni EAQI corrette e non alterare i messaggi sanitari.
- OpenStreetMap: attribuzione © OSM contributors e licenza ODbL.
- Esri: verificare termini applicabili prima di produzione.
- Google: nessuna integrazione senza key approvata, CSP, budget e policy.
- Librerie: conservare licenze third-party.

## Privacy e sicurezza

- nessun localStorage senza informativa e finalità approvate;
- geolocalizzazione solo su azione esplicita;
- nessuna chiave privata nel frontend;
- CSP server-side, frame-ancestors e security headers;
- minimizzazione dati e retention;
- DPIA se richiesto dai trattamenti;
- titolare/responsabili/provider documentati;
- incident response e vulnerabilità.

## Aggiornamento dati

- stato data provenance per ogni layer;
- hash o data download;
- data di fonte e data di acquisto;
- validazione schema/licenza;
- refresh schedulato solo dopo approvazione;
- fallback esplicito e stato datato;
- rollback dati e app separati.
