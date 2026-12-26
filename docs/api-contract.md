# Contratto API preliminare

## Endpoint consigliati

| Endpoint | Metodo | Scopo |
|---|---|---|
| `/api/v1/layers` | GET | configurazione layer |
| `/api/v1/layers/{id}` | GET | dataset del layer |
| `/api/v1/air/stations` | GET | stazioni e misure |
| `/api/v1/water/zones` | GET | risultati aggregati acqua |
| `/api/v1/works` | GET | interventi filtrati |
| `/api/v1/health` | GET | stato API |
| `/api/v1/data-status` | GET | freschezza e provenienza |

## Requisiti

- CORS esplicito;
- autenticazione solo dove necessario;
- rate limiting;
- paginazione;
- schema JSON versionato;
- ETag/Last-Modified;
- timestamp ISO;
- provenienza;
- errore standard;
- nessun dato personale;
- Content-Security-Policy;
- cache read-only.

Il contratto è una proposta e va completato dopo il workshop Comune/IT.
