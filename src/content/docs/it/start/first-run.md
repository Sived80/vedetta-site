---
title: "Prime 24–48 ore dopo l'installazione"
description: "Cosa aspettarsi subito dopo il primo avvio di Vedetta e perché conviene attendere uno o due giorni."
---

:::caution[Dai a Vedetta 24–48 ore prima di giudicare i nomi]
Vedetta impara osservando il traffico reale della rete: annunci mDNS, richieste DHCP, la ricerca approfondita notturna e gli aggiornamenti da Home Assistant. Il primo giorno, telefoni in standby o dispositivi IoT silenziosi possono apparire ancora come *Generico* o con il nome del produttore del chip (ad esempio `Espressif`).
:::

## Lista di controllo

1. **Avvia la prima scansione** — premi **Scansiona rete** appena Vedetta è partita.
2. **Lascia passare 24–48 ore** — così Vedetta osserva il traffico normale ed esegue almeno una ricerca approfondita notturna (di serie alle 03:00, modificabile).
3. **Controlla la Lente** — vedi subito quanti dispositivi sono *Riconosciuti*, *In analisi* o in attesa di *Ricerca approfondita*.
4. **Rinomina liberamente i tuoi dispositivi** — il nome che salvi tu **non viene mai sovrascritto**.
5. **Aggiungi le card alla dashboard (1.3+)** — riavvia Home Assistant una volta, vai in *Impostazioni → Dispositivi e servizi → Rilevati* e premi **Aggiungi** su **Vedetta**.
6. **Attiva gli avvisi (facoltativo)** — accendi *Eventi in Home Assistant* (*Menu → Avvisi*) solo quando vuoi ricevere notifiche sul telefono.

## Ancora sbagliato dopo due giorni?

Allora è proprio la segnalazione utile per migliorare Vedetta:

- Apri la scheda del dispositivo e premi **Segnala questo dispositivo** (puoi aggiungere una nota breve, senza dati personali).
- Vai in **Menu → Esporta per l'analisi → Per lo sviluppatore** — il file viene mascherato e cifrato prima di essere creato.
- Allega il file `.txt` a una [issue su GitHub](https://github.com/Sived80/vedetta/issues/new/choose).

Leggi la guida completa: [Export e segnalazioni cifrate](../../guides/export/).
