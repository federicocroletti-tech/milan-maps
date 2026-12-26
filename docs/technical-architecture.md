# Architettura tecnica

## Architettura attuale

- Angular 22 statico;
- Leaflet per il rendering;
- NgRx/RxJS per stato;
- ngx-translate per IT/EN;
- asset GeoJSON/JSON pubblicati con l'app;
- ARPA Socrata con cache browser;
- Angular Material e Tailwind;
- build statico distributo su CDN.

## Architettura target

- CDN/WAF;
- frontend Angular;
- gateway/API read-only;
- PostgreSQL/PostGIS per dati operativi;
- cache Redis o CDN;
- pipeline CKAN/Socrata;
- scheduler e data-quality checker;
- object storage per snapshot;
- monitoraggio e log;
- CI/CD;
- WordPress come host opzionale dell'embed.

## Principi

- data source di provenienza;
- separazione frontend/dati;
- nessuna chiave privata nel browser;
- asset immutabili con manifest/hash;
- fallback esplicito e datato;
- retry isolato;
- aggiornamenti atomici;
- audit dei refresh;
- dismissione e rollback.
