# MILAN-MAPS — nota per un confronto esplorativo

> **Bozza esplorativa non vincolante — soggetta a verifica di titolarità, autorizzazioni e revisione professionale. Prototipo indipendente, non approvato né commissionato dal Comune di Milano.**

## Oggetto

Richiesta di valutare se sia utile un confronto esplorativo su una mappa web che presenta alcuni dati territoriali e ambientali in un’unica interfaccia.

## Esigenza da verificare

Informazioni territoriali su temi diversi possono richiedere la consultazione di fonti e strumenti separati. MILAN-MAPS esplora se una vista cartografica con layer selezionabili, schede informative e collegamenti alle fonti possa rendere più semplice l’orientamento di cittadini e visitatori. Questa è un’ipotesi da validare con l’ente e con gli utenti; non si afferma che il Comune abbia espresso tale esigenza.

## Prototipo e stato

MILAN-MAPS è un prototipo web Angular che usa Leaflet. Sono documentati test di build, test applicativi e smoke test browser su desktop, tablet e mobile ([evidenze](../../evidence/final-status.md), [risultati browser](../../evidence/production-browser-results.md)). Tali evidenze non attestano conformità, idoneità alla produzione comunale, accessibilità verificata con tecnologie assistive, approvazione istituzionale né verifica indipendente di ogni dato.

La mappa presenta layer e informazioni ambientali/territoriali con fonti e limiti che vanno riesaminati prima di un uso istituzionale. La funzione permalink non è proposta come dimostrata: il comportamento attuale del pulsante di copia non conserva affidabilmente la vista corrente.

## Limiti dichiarati

- Prototipo indipendente; nessuna partnership, approvazione o richiesta del Comune è dichiarata.
- Non sostituisce ordinanze, segnaletica, canali di emergenza o fonti ufficiali.
- Gli interventi DS925 sono segnalazioni di intervento, non prova di chiusura stradale; DS502 localizza punti, non prova che siano funzionanti; DS3018 è una selezione, non un censimento.
- Le misure ARPA non sono real-time. I dati di qualità dell’acqua sono aggregati per zona MM e mese.
- ATM/STIBM resta un link esterno; non sono incluse geometrie senza permesso scritto compatibile.
- Non è attiva una mappa Google; non si presume autorizzazione per integrazione WordPress o uso di marchi comunali.
- Privacy, sicurezza, accessibilità, licenze per l’uso istituzionale e requisiti di esercizio richiedono verifiche dedicate.

## Valore da misurare

Se l’ente ritiene pertinente l’ipotesi, si potrebbero concordare obiettivi osservabili quali completamento di compiti definiti, correttezza delle attribuzioni, tempo di caricamento, comprensione dei limiti dei dati e segnalazioni di errore. Baseline, soglie, metodo, responsabilità e dati necessari non sono ancora concordati.

## Decisione richiesta

Solo se l’ente lo ritiene opportuno, indicare l’ufficio/canale istituzionale competente per un confronto iniziale e quali requisiti sarebbero necessari per valutare una sperimentazione. Questo documento non costituisce offerta, richiesta di affidamento, preventivo, proposta di incarico o impegno a svolgere attività gratuita o a pagamento.
