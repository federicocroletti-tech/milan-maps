# Pipeline dati

## Fase attuale

- dataset statici;
- manifest separati;
- hash;
- licenza;
- data di aggiornamento;
- limitazioni;
- file pubblicati con il frontend.

## Fase target

1. schedulatore;
2. fetch fonte;
3. verifica licenza/formato;
4. validazione schema;
5. deduplicazione;
6. trasformazione;
7. snapshot;
8. hash;
9. staging;
10. test;
11. deploy atomico;
12. stato di provenienza;
13. rollback.

Nessun refresh deve trasformare un dato storico in live.
