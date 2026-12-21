---
title: "First 24–48 hours checklist"
description: "What to expect right after installing Vedetta and why giving it a day or two avoids false unknowns."
---

:::caution[Give Vedetta a day or two before judging names]
Vedetta learns passively as devices talk on your network: mDNS broadcasts, DHCP requests, nightly deep searches, and Home Assistant updates. On day one, sleeping phones, silent IoT plugs, and appliances that speak only occasionally may still show as *Generic* or under their chip maker (for example `Espressif`).
:::

## Step-by-step first run

1. **Run the first quick scan** — press **Scan network** right after starting Vedetta.
2. **Wait for the learning window (24–48 hours)** — during this time, Vedetta observes normal traffic and completes a nightly deep search (default 03:00, configurable).
3. **Check the Lens** — open the *Lens* counters to see which devices are *Identified*, *Analysing*, or waiting for a *Deep search*.
4. **Fix any custom names manually** — a name you write yourself is **never overwritten**.
5. **Add your dashboard cards (1.3+)** — restart Home Assistant once, go to *Settings → Devices & services → Discovered*, and press **Add** for **Vedetta**.
6. **Turn on alerts (optional)** — only enable *Events in Home Assistant* (*Menu → Alerts*) when you want notifications on your phone.

## Still wrong after 48 hours?

If a device is still misidentified after two days, that is exactly the kind of report that helps improve Vedetta for everyone:

- Open the device card and press **Flag this device** (optionally with a short note like *"kitchen speaker"*).
- Go to **Menu → Export for analysis → For the developer** — everything is masked and encrypted before the file is created.
- Attach the `.txt` file to a [GitHub issue](https://github.com/Sived80/vedetta/issues/new/choose).

See the full [Export & encrypted reports guide](../../guides/export/).
