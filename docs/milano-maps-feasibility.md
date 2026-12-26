# MILAN-MAPS: studio di fattibilità

## Obiettivo

Realizzare una piattaforma unica per Milano e interland che unisce ZTL/viabilità, mobilità, aria, acqua, lavori sul suolo, biciclette, ZTL, trasporto pubblico e servizi territoriali.

## Esito della fusione tecnica

La base selezionata è Angular 22 per:
- architettura moderna lazy-loaded;
- Angular Material e Tailwind;
- TypeScript, RxJS, NgRx e ngx-translate IT/EN;
- Leaflet, Chart.js e dashboard già predisposte;
- integrazione dati ARPA reali già presente;
- asset statici ZTL/Comune separati e lazy-loadable.

Il progetto ZTL è stato integrato come base dati e funzioni: geometrie Area B/C, varchi, ciclabili, BikeMi, ATM, ricarica, parcheggi, fontanelle, spazi freschi, interventi sul suolo e dati acqua/aria. La fusione non usa il sito ZTL come iframe né duplica due provider in conflitto.

## Possibilità di mercato

Destinatari prioritari:
1. Comune di Milano e aziende partecipate;
2. ATM e gestori della mobilità;
3. AMAT, ARPA e sistemi ambientali;
4. aziende, università, fiere, eventi e servizi turistici;
5. portali regionali e consorzi intercomunali.

Il Comune può essere anche cliente finale o promotore dell'applicazione, ma deve approvare fonti, licenze, dati interni, responsabilità, dati personali e frequenze.

## Vincoli da eliminare prima della vendita

| Vincolo | Soluzione |
|---|---|
| Incertezza ordinanze ZTL | fonte ufficiale + owner regolatorio + data di efficacia |
| Qualità e freschezza dati | pipeline API/CKAN, SLA, monitoraggio e storia versioni |
| ATM/STIBM | acquisire geometrie autorizzate o mantenere link esterno |
| Dati interland | integrare fonti comunali/provinciali licenziate |
| Geometri MM acqua | usare tabella finché i confini ufficiali non sono disponibili |
| Spazi freschi/fontanelle | presentare come dati geografici, non disponibilità live |
| Aria/acqua | usare avvisi sanitari e limiti, mai certificazioni |
| WordPress | plugin/shortcode con sandbox CSP e dati proxy |
| GDPR | DPIA, titolare/responsabili, retention, log, provider |

## Modello tecnico target

- Angular 22 in static build o SSR solo dove necessario;
- API data gateway;
- PostgreSQL/PostGIS o asset statici versionati nella prima fase;
- CKAN connector + schedulazione;
- Nginx/Node o serverless per cache e refresh;
- Redis opzionale per dati frequenti;
- OpenStreetMap/Esri solo dopo approvazioni;
- monitoraggio, logging minimo, backup e rollback;
- CI/CD con test unitari, E2E, accessibilità e data validation.

## MVP

MVP consigliato: 8-12 settimane.
- base cartografica Milano/interland;
- ZTL/Area B/C/viabilità;
- trasporto, bicicletta, parcheggi e ricarica;
- aria real-time/near-real-time con limiti;
- fontanelle/interventi/spazi freschi;
- ricerca, permalink, condivisione e export;
- IT/EN e accessibilità;
- WordPress embed pilot;
- API statiche o gateway read-only.

## Go/no-go

Procedere solo con:
- lettera di intenti o bando;
- referente unico;
- fonti e licenze approvate;
- modello di hosting;
- responsabilità dati;
- budget e governance;
- criteri di accettazione;
- trattamento privacy e WCAG concordato.
