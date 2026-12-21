---
title: "Docker Compose"
description: "Esegui Vedetta accanto a Home Assistant Container con login proprio, immagini firmate e card automatiche."
---

Usi **Home Assistant Container** (senza store delle app)? Puoi eseguire Vedetta con **Docker Compose**: stessa applicazione, con un accesso protetto da password propria.

## Avvio rapido

```bash
curl -fsSLO https://raw.githubusercontent.com/Sived80/vedetta/main/docker-compose.yml \
  && touch ha_token.txt && chmod 600 ha_token.txt
sudo docker compose up -d     # dopo aver compilato le tre righe segnate EDIT
sudo docker logs vedetta      # codice monouso per scegliere la password
```

## Cosa include la versione 1.3.0

- **Immagini firmate** (`amd64` e `aarch64`) costruite su GitHub con provenienza SLSA verificabile.
- **Card automatiche** montando la cartella di configurazione di Home Assistant (oppure collegamento manuale con chiave).
- **Strumenti di rete** (`nmap` e `arp-scan`) installati all'avvio del contenitore da Alpine.
- **Accesso dietro reverse proxy** fidato (configurazione documentata nella guida completa).

Per l'elenco completo di variabili d'ambiente, volumi, reverse proxy e aggiornamento passo passo, consulta la [guida Docker completa (in inglese)](/docker/).
