# Piano sicurezza

## Controlli

- dependency audit;
- secret scanning;
- HTTPS;
- CSP;
- X-Frame-Options/frame-ancestors;
- Permissions-Policy;
- aggiornamenti;
- backup;
- rollback;
- logging minimo;
- MFA;
- least privilege;
- accessi repository;
- incident response.

## Ambiente

- repository separato;
- staging e produzione distinti;
- nessuna chiave nel frontend;
- deploy protetto;
- provider restrictions;
- approvazioni release.

## Evidenze attuali

- build Angular verde;
- 25 test unitari verdi;
- npm audit runtime a zero vulnerabilità;
- nessuna chiave rilevata nella configurazione iniziale.

La conclusione non sostituisce penetration test, threat model approvato o certificazione.
