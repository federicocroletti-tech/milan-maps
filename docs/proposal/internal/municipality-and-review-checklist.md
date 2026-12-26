# Checklist interna: Comune, professionisti e gate di approvazione

**Uso interno: NON inviare. Tutti gli stati partono da “Da verificare”.**

## Domande per un eventuale confronto con il Comune

Porle solo dopo che i promotori hanno autorizzato il contatto e un professionista ha verificato che sia opportuno.

- Quale direzione/ufficio è competente per il bisogno e per una prima valutazione tecnica?
- È utile una presentazione esplorativa o esiste un canale pubblico specifico per proposte, sperimentazioni o consultazioni?
- Quale problema operativo o servizio l’ente considera prioritario e come misura oggi il risultato?
- Quali dati/fonti e licenze l’ente autorizzerebbe a usare? Chi è il data owner?
- Esistono criteri, procedure o iniziative già attive con cui la proposta dovrebbe coordinarsi?
- Un eventuale pilot è di interesse? Quale perimetro, utenti, ambiente, owner e criteri di accettazione richiederebbe l’ente?
- Quali requisiti di sicurezza, accessibilità, privacy, hosting, interoperabilità, manutenzione e uscita si applicano?
- Quale ufficio deve indicare il percorso di acquisto, requisiti e documenti? Non chiedere né presumere affidamento diretto o trattamento preferenziale.
- Quali sono i vincoli di comunicazione, brand, pubblicazione del codice e uso del nome/logo del Comune?
- Quali informazioni possono essere condivise e attraverso quale protocollo/canale?

## Checklist di revisione e owner

| Ambito | Verifica richiesta | Owner da assegnare | Stato |
|---|---|---|---|
| Lavoro e compatibilità | Contratto, policy, attività esterna, autorizzazioni, conflitto | Ogni promotore; avvocato lavoro/consulente del lavoro; datore se necessario | Da verificare |
| IP e codice | Autori, tempi/luogo di creazione, diritti, dipendenze, divulgazione | Promotori e avvocato IP | Da verificare |
| Fiscalità | Soggetto, IVA/imposte/contributi, forma del compenso | Fiscalista/commercialista | Da verificare |
| Procurement | Canale, requisiti e documenti aggiornati | Comune/ufficio acquisti e consulente procurement | Da verificare |
| Dati | Licenza, attribuzione, modifica, redistribuzione, refresh, owner | Data steward e titolare fonte | Da verificare |
| Privacy | Ruoli, flussi, provider, cookie, geolocalizzazione, retention, eventuale DPIA | Titolare e DPO/consulente privacy | Da verificare |
| Sicurezza | Threat model, accessi, vulnerabilità, hosting, incidenti, backup/restore | Security owner e fornitore hosting | Da verificare |
| Accessibilità | Test manuali e requisiti applicabili | Accessibility owner/tester | Da verificare |
| Tecnica/hosting | Stato deploy, controllo accessi, rollback, osservabilità, integrazione | Owner tecnico e Comune | Da verificare |
| Comunicazione | Marchi, dichiarazioni pubbliche, disclaimer | Promotori e ufficio comunicazione/legale | Da verificare |

## Sequenza dei gate

1. **Verifica interna:** questionari individuali, provenienza, collaboratori, contratti e dataset.
2. **Pareri professionali:** lavoro/IP, fiscalità e conflitti; nessuna conclusione dai soli documenti preparatori.
3. **Revisione del pacchetto:** correggere ogni affermazione non supportata; approvazione dei titolari/owner.
4. **Contatto esplorativo autorizzato:** bozza approvata, canale istituzionale corretto, nessun impegno economico.
5. **Definizione con il Comune:** interesse, scope, dati, requisiti e percorso formale; l’ente decide i propri processi.
6. **Eventuale proposta formale:** solo dopo diritti, autorizzazioni, soggetto, requisiti, procedura e revisione legale/fiscale.

Se un gate fallisce, fermarsi e aggiornare il registro. Non svolgere lavoro per il Comune o raccogliere/integrare dati nuovi in attesa di approvazione.
