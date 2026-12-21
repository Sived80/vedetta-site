---
title: "Blueprints & automations"
description: "Ready-made Home Assistant blueprints for new devices and offline/online alerts — import with one click."
---

Before importing a blueprint, turn on **Events in Home Assistant** inside Vedetta (**Menu → Alerts**).

Each event includes device **name**, **IP address**, **brand**, **type/kind**, and **reason**.

---

## 1. New device on the network

Sends a notification to your phone the first time Vedetta sees a new device. You can optionally filter by device group or only alert on unknown brands.

<p>
  <a href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FSived80%2Fvedetta%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvedetta%2Fnew_device.yaml">
    <img src="https://my.home-assistant.io/badges/blueprint_import.svg" alt="Import the new device blueprint" />
  </a>
</p>

- Direct YAML file: [`new_device.yaml`](/blueprints/new_device.yaml) (or [on GitHub](https://github.com/Sived80/vedetta/blob/main/blueprints/automation/vedetta/new_device.yaml))
- License: **GPL-3.0-only + NOTICE**

---

## 2. Device went offline (and back)

Sends a notification when a watched device goes offline and when it comes back. From **1.3.0**, if a whole network behind a router drops together, Vedetta groups them into a single alert instead of flooding your phone.

<p>
  <a href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FSived80%2Fvedetta%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fvedetta%2Fdevice_down.yaml">
    <img src="https://my.home-assistant.io/badges/blueprint_import.svg" alt="Import the device offline blueprint" />
  </a>
</p>

- Direct YAML file: [`device_down.yaml`](/blueprints/device_down.yaml) (or [on GitHub](https://github.com/Sived80/vedetta/blob/main/blueprints/automation/vedetta/device_down.yaml))
- License: **GPL-3.0-only + NOTICE**

---

## Next steps

- Learn how events and read-only access work in [Events & integration](../integration/).
- Add the two native cards to your dashboard in [Dashboard cards (1.3)](../dashboard-cards/).
