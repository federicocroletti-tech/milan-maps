# Registro interno di evidenze, assunzioni e decisioni

**Uso interno: NON inviare. Aggiornare solo con evidenze verificabili; non registrare dati personali o segreti.**

## Fatti documentati nel repository al 26-12-2026

| Tipo | Voce | Evidenza | Limite |
|---|---|---|---|
| Dichiarazione utente non verificata | Promotore dipendente privato presso Capgemini; codice dichiarato creato fuori dall’orario e con risorse personali; repository su GitHub; autore unico dichiarato; canale individuale prospettato | [Profilo dichiarato del caso](./case-profile.md) | Dichiarazione non verificata con contratti, policy, repository o professionisti |
| Fatto verificato nei file | App Angular statica con Leaflet, NgRx/RxJS e traduzioni IT/EN; layer e dati mostrati sul client | [Architettura](../../technical-architecture.md), [map-view.component.ts](../../../src/app/features/map/components/map-view/map-view.component.ts) | Descrizione statica; non prova aggiornamento o qualità delle fonti |
| Fatto riportato in evidenza | Smoke test browser production su desktop/tablet/mobile superato il 26-12-2026 | [Risultati browser](../../evidence/production-browser-results.md) | Non è test manuale completo, screen reader, test di rete esterna o certificazione |
| Fatto riportato in evidenza | Test Angular/build/audit indicati come superati nello stato locale documentato | [Stato finale](../../evidence/final-status.md) | Evidenze precedenti; non equivale a nuova esecuzione per questa proposta |
| Fatto osservato nel codice | Mappa Leaflet; URL di vista legge lat/lng/zoom; azione di copia link imposta centro/zoom predefiniti | [map-view.component.ts](../../../src/app/features/map/components/map-view/map-view.component.ts), [map-page.component.ts](../../../src/app/features/map/containers/map-page.component.ts) | Il link copiato non rappresenta affidabilmente la vista corrente; non dimostrare la funzione come permalink completo |
| Fatto documentato | ATM/STIBM non integrato come geometria; Google Maps non attivato | [Matrice licenze](../../data/license-provider-matrix.md), [gate Google](../../technical/google-maps-gate.md) | Verificare sempre che codice e deployment non siano cambiati prima di una demo |
| Fatto documentato | Dominio Vercel ha risposto HTTP 200 nei test registrati; repository/hosting e protezioni hanno gap elencati | [Hosting/release](../../evidence/hosting-release-evidence.md), [GitHub/Vercel checklist](../../deployment/github-vercel-checklist.md) | Non è attestazione dello stato corrente o dell’accesso da ogni rete |

## Ipotesi da non presentare come fatti

- Il Comune potrebbe avere interesse a esplorare dati comunali in una vista tematica integrata.
- Un pilot reversibile potrebbe essere un modo utile per validare esigenze e responsabilità, se il Comune lo ritiene opportuno.
- Uno dei modelli di remunerazione nella [matrice interna](./compensation-options.md) potrebbe essere valutabile, ma non è autorizzato né confermato.

## Blocchi aperti

| Blocco | Evidenza richiesta | Owner | Stato |
|---|---|---|---|
| Dati del rapporto privato dichiarato presso Capgemini | Contratto, mansioni, policy su attività esterna/IP/software e eventuali requisiti di autorizzazione | Promotore; datore/HR/legale autorizzato; legale del lavoro | Dichiarazione ricevuta; documenti non verificati |
| Visibilità e amministrazione repository GitHub | Conferma owner/account/repository, visibilità e copie già distribuite | Promotore/amministratore repository | Dichiarato “su GitHub”; visibilità non nota |
| Rapporto di lavoro, mansioni, policy e conflitti di ciascun promotore | Questionario e revisione documentale individuale | Ogni promotore; legale/HR se autorizzato | Da verificare |
| Titolarità software e diritti di divulgazione/licenza | Ricostruzione contributi, date, contratti, parere scritto | Promotori e avvocato IP/lavoro | Bloccante |
| Autorizzazione ad attività retribuita esterna | Parere e autorizzazione formale quando necessaria | Datore/ente e professionisti | Bloccante |
| Diritti dataset/brand e attribuzioni | Revisione per fonte e autorizzazione quando richiesta | Owner fonte, data steward, legale | Bloccante per dati non chiariti |
| Stato funzionale permalink | Correzione e test browser ripetibile | Team tecnico | Non verificato come corretto |
| Accessibilità manuale, privacy, sicurezza e hosting per un pilot | Test e approvazioni specifiche | Owner da assegnare | Da verificare |
| Interesse e canale corretto del Comune | Indicazione dell’ufficio competente | Comune, solo dopo autorizzazione al contatto | Non noto |
| Modello costi e percorso di acquisto | Scope, requisiti e procedura definiti | Comune, promotori e fiscalista | Non stimabile ora |

## Decisioni

| Data | Decisione | Motivazione/evidenza | Stato |
|---|---|---|---|
| 2026-12-26 | Nessuna vendita, licenza, offerta economica o richiesta di remunerazione viene autorizzata da questi documenti | Titolarità, compatibilità lavorativa, autorizzazioni e percorso PA non verificati | In vigore |
| 2026-12-26 | Nessun contatto esterno, commit, push, deploy, cambio di visibilità o acquisto è eseguito | Vincoli del mandato | In vigore |
| 2026-12-26 | Materiali esterni restano bozze non vincolanti | Richiedono revisione e autorizzazioni | In vigore |
