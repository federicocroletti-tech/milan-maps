# Allegato tecnico sintetico — MILAN-MAPS

> **Bozza esplorativa non vincolante — soggetta a verifica di titolarità, autorizzazioni e revisione professionale.**

## Architettura osservata

Il prototipo è un’applicazione Angular statica con TypeScript, NgRx/RxJS, traduzioni ngx-translate e Leaflet. I layer GeoJSON/JSON e alcuni dati ambientali sono distribuiti con l’app; i test browser documentati sono smoke test, non collaudo istituzionale. L’architettura descritta è in [technical-architecture.md](../../technical-architecture.md).

## Fonti e limiti da rispettare

La [matrice dei provider](../../data/license-provider-matrix.md) è preliminare; non equivale a una validazione per ogni dataset o uso commerciale. Riconfermare URL, record, licenza, attribuzione, modifica, redistribuzione, frequenza e owner prima di ogni uso. ATM/STIBM rimane un link esterno senza permesso scritto compatibile.

- DS925: interventi segnalati, non chiusure stradali certificate.
- DS502: posizione, non funzionamento.
- DS3018: selezione, non censimento.
- Dati ARPA: non real-time.
- Qualità acqua: aggregata per zona MM e mese.

## Privacy, sicurezza e accessibilità

Esistono documenti preliminari su privacy, sicurezza e accessibilità, ma non una DPIA approvata, un penetration test esterno, un drill di restore o una valutazione di conformità. Geolocalizzazione, provider cartografici, cookie/storage, log, hosting e flussi di rete devono essere analizzati nel contesto e approvati dal titolare/owner competenti. Non raccogliere dati reali di utenti per una demo.

## Hosting e integrazione

È documentata una build pubblicata su Vercel e uno smoke test HTTP/browser del 26-12-2026; accesso, protezione, configurazione, branch protection e adeguatezza per un servizio comunale vanno riconfermati. Non è verificata un’integrazione nel WordPress del Comune. Google Maps resta disattivato e non sono previste richieste reali a Google.

## Gap per un eventuale pilot

1. Titolarità/licenze e autorizzazioni per promotori, software e dati.
2. Requisiti, sponsor, owner e procedura dell’ente.
3. Perimetro e criteri di accettazione.
4. Privacy, sicurezza, accessibilità e hosting approvati.
5. Test funzionali e di errore ripetibili; fix e retest del permalink.
6. Processo di refresh, monitoraggio, supporto e rollback.

Riferimenti dettagliati: [gap report](../../evidence/gap-report.md), [registro privacy](../../privacy/processing-register.md), [checklist deployment](../../deployment/github-vercel-checklist.md), [piano sicurezza](../../security-plan.md).
