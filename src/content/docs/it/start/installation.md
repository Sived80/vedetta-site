---
title: "Installazione (App Home Assistant)"
description: "Come installare Vedetta su Home Assistant OS o Supervised in pochi minuti."
---

Vedetta gira come app (add-on) locale su **Home Assistant OS** o **Supervised**. Se usi **Home Assistant Container**, segui invece la [guida Docker Compose](../../docker/).

## 1. Aggiungi il repository

Premi il pulsante qui sotto per aprire direttamente lo store di Home Assistant:

<p>
  <a href="https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2FSived80%2Fvedetta">
    <img src="/images/button-add.svg" alt="Aggiungi al mio Home Assistant" height="42" />
  </a>
</p>

Oppure a mano: *Impostazioni → App → Store delle app → ⋮ → Repository* e incolla:

```text
https://github.com/Sived80/vedetta
```

## 2. Installa e avvia

1. Trova **Vedetta** nello store delle app e premi **Installa**.
2. Al primo avvio scarica `nmap` e `arp-scan` dai repository ufficiali Alpine (non sono inclusi nel repository di Vedetta).
3. Premi **Avvia**, apri la barra laterale **Vedetta** e lancia **Scansiona rete**.

:::caution[Dai tempo 24–48 ore]
Non preoccuparti se nei primi minuti compaiono nomi generici o solo la marca del chip. Vedi [Prime 24–48 ore](../first-run/).
:::

## Per approfondire

- Per i dettagli completi sui permessi e opzioni avanzate, consulta la [guida in inglese](/start/installation/).
- Per le **card dashboard 1.3** (senza Marketplace), vedi [Card dashboard (1.3)](../../home-assistant/dashboard-cards/).
