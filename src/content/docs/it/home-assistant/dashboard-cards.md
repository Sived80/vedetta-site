---
title: "Card dashboard (1.3)"
description: "Aggiungi le due card native di Vedetta (overview e radar) alle dashboard di Home Assistant senza Marketplace."
---

Dalla versione **1.3.0 · Plancia**, Vedetta include **due card** per le dashboard di Home Assistant. **Nessun Marketplace** (ex HACS) richiesto, niente da scaricare a parte.

| Card | Cosa mostra |
|---|---|
| **Vedetta overview** | Dispositivi online/offline, reti, dispositivi spenti adesso, nuovi dispositivi, latenza media e ultimi eventi. |
| **Vedetta radar** | Ogni dispositivo attorno alla sua rete, come nel radar di Vedetta. Tocca un dispositivo per aprire i dettagli. |

Entrambe seguono il tema di Home Assistant, la tua lingua (le 6 di Vedetta) e la larghezza della vista a sezioni.

## Installazione (App Home Assistant)

1. Aggiorna Vedetta alla **1.3.0** o successiva. Al primo avvio copia una piccola integrazione in Home Assistant e mostra un avviso.
2. **Riavvia Home Assistant** una volta (*Impostazioni → Sistema → Riavvia*).
3. Vai in *Impostazioni → Dispositivi e servizi*: **Vedetta** compare sotto *Rilevati*. Premi **Aggiungi**. Non devi scrivere nulla: indirizzo e chiave arrivano dall'app.
4. Modifica una dashboard → **Aggiungi scheda** → cerca **Vedetta**: trovi entrambe le card.

## Installazione (Docker)

Monta la cartella di configurazione di Home Assistant con una riga in `docker-compose.yml`, riavvia Home Assistant una volta e premi **Aggiungi** sotto *Rilevati*, come sopra. In alternativa c'è la modalità manuale con chiave descritta nella [guida Docker](/docker/).

Per opzioni YAML complete e risoluzione problemi, vedi anche [Dashboard cards (EN)](/home-assistant/dashboard-cards/).
