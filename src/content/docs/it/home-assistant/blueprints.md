---
title: "Blueprint e automazioni"
description: "Blueprint pronti per Home Assistant: avviso per nuovo dispositivo e avviso quando un dispositivo va offline o torna."
---

Prima di importare un blueprint, attiva **Eventi in Home Assistant** in Vedetta (**Menu → Avvisi**).

Ogni evento trasporta **nome**, **indirizzo IP**, **marca**, **tipo** e **motivo**.

---

## 1. Nuovo dispositivo in rete

Invia una notifica sul telefono la prima volta che Vedetta vede un dispositivo nuovo. Puoi filtrare per gruppo di dispositivi oppure solo per marche sconosciute.

<p>
  <a href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FSived80%2Fvedetta%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvedetta%2Fnew_device.yaml">
    <img src="https://my.home-assistant.io/badges/blueprint_import.svg" alt="Importa il blueprint nuovo dispositivo" />
  </a>
</p>

- File YAML diretto: [`new_device.yaml`](/blueprints/new_device.yaml) (oppure [su GitHub](https://github.com/Sived80/vedetta/blob/main/blueprints/automation/vedetta/new_device.yaml))
- Licenza: **GPL-3.0-only + NOTICE**

---

## 2. Dispositivo offline (e ritorno)

Invia una notifica quando un dispositivo sorvegliato va offline e quando torna. Dalla **1.3.0**, se cade un'intera rete dietro un router, Vedetta manda **un solo avviso** invece di decine. Puoi anche impostare **ore di quiete** (pausa manuale o orario settimanale, utile ad esempio per un NAS spento di notte).

<p>
  <a href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FSived80%2Fvedetta%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvedetta%2Fdevice_down.yaml">
    <img src="https://my.home-assistant.io/badges/blueprint_import.svg" alt="Importa il blueprint dispositivo offline" />
  </a>
</p>

- File YAML diretto: [`device_down.yaml`](/blueprints/device_down.yaml) (oppure [su GitHub](https://github.com/Sived80/vedetta/blob/main/blueprints/automation/vedetta/device_down.yaml))
- Licenza: **GPL-3.0-only + NOTICE**
