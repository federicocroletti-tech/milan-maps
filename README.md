# MILAN-MAPS

MILAN-MAPS unisce in un'unica piattaforma Angular 22 i dati ambientali ARPA/AIRMAP e i layer territoriali della mappa ZTL Milano:

- qualità dell'aria con dati reali orari ARPA e indice EAQI;
- Area B, Area C, varchi e geometrie ZTL ufficiali;
- mobilità: ciclabili, BikeMi, metro, fermate, ricarica e parcheggi;
- interventi sul suolo segnalati dal Comune con limiti di interpretazione;
- fontanelle, spazi freschi e stazioni qualità dell'aria;
- localizzazione in italiano e inglese;
- loading visivi per bootstrap, layer e tessere;
- layout responsive con Angular Material, NgRx, RxJS e Leaflet.

## Stato

La fusione è stata avviata usando AIRMAP come base moderna. Le categorie ZTL e civiche sono integrate nella mappa con GeoJSON statici verificati. ARPA è collegata a Socrata Lombardia con CORS pubblico e cache di fallback già presente nel progetto AIRMAP.

Non sono stati aggiunti feed live non verificati, dati geografici ATM/STIBM redistribuiti, valori sanitari definitivi o geometrie non ufficiali per l'acqua.

## Avvio

```powershell
npm install
npm start
```

## Build

```powershell
npm run build
```

## Fonti

- ARPA Lombardia open data: CC0 1.0, dati orari non in tempo reale.
- Comune di Milano: dataset DS51, DS82, DS959, DS540, DS342, DS60, DS65, DS535, DS534 e supplementari DS925, DS502, DS3018, DS484/DS2969/DS2970, salvo licenze e limiti indicati nel registro dati.
- OpenStreetMap: tiles con attribuzione e limiti ODbL.
- EEA: indice EAQI e messaggi sanitari ufficiali.

## Limiti

Le geometrie ZTL e le discipline operative devono essere verificati su ordinanze ufficiali. Gli interventi DS925 non sono chiusure stradali certificate. Fontanelle e spazi freschi non attestano condizioni correnti. Le misure aria non sono sensori live. I dati acqua non vengono attribuiti a singole fontanelle/rubinetti.
