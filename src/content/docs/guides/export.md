---
title: "Export & encrypted reports"
description: "How Vedetta exports your device list (CSV/JSON) and diagnostic reports — masked before creation and sealed with public-key encryption."
---

Vedetta never sends anything automatically. Every export is built locally on your machine, and **you** decide whether to save it or attach it to a GitHub issue.

There are **two different export types**:

1. **Diagnostic export (*Menu → Export for analysis*)** — to inspect issues yourself or send a safe report to the developer.
2. **Inventory export (CSV / JSON)** — to reuse your device list in a spreadsheet, backup, or another local tool.

---

## Diagnostic export: *For the developer* vs *For me*

When you open **Menu → Export for analysis**, Vedetta asks who the file is for:

| Option | File format | Privacy protection | Where to use it |
|---|---|---|---|
| **For the developer** | `.txt` (up to 20 MB) | **Masked before creation + encrypted** with the author's public key | **Safe to attach to a public GitHub issue.** Only the author's private key can open it. |
| **For me** | `.zip` (no size limit) | **Not masked, not encrypted** (credentials like passwords/tokens are still replaced with `***`) | Read it yourself or share privately with someone you trust. **Never post it publicly.** |

### Choose the time window

Tap the first and last day on the bar chart (each column shows how much activity was recorded that day), navigate back up to 90 days with *Before* / *After*, or use the quick buttons **2 days** and **7 days**.

- Minimum: **2 days** (the deep search runs nightly, so one night alone is rarely enough).
- Maximum: **20 days**.

### Optional: *Include VLAN data*

Off by default. If you tick it in the advanced options, Vedetta also includes masked router trackers from Home Assistant and host network interfaces — sealed inside the same encrypted bundle.

---

## What is masked (*For the developer*)

Everything is replaced **before** the file is sealed, keeping relationships readable via stable placeholders:

| Original data | Masked placeholder |
|---|---|
| IP addresses | Keep only the last number (`10.0.0.x`) |
| Public IPs & ISP routers | Masked (well-known public DNS stays readable) |
| MAC addresses | Keep manufacturer prefix (OUI) only — **private/randomized MACs keep nothing** |
| Device, area, DHCP, mDNS & HA names | `iPhone-1`, `Thermostat-1`, `Area-2`… |
| SSH key fingerprints | `ssh-key-1`, `ssh-key-2`… |
| Email addresses | `email-1@masked.invalid` |
| Passwords, tokens, API keys | `***` |

### Final safety check

After masking, Vedetta scans the generated data again looking for anything still readable (home network addresses in any spelling, real MACs, SSH keys, names, emails, secrets):

- Anything it can replace automatically is replaced.
- If something cannot be replaced safely, the dialog lists up to 10 items **only to you** (never written to logs or the file) and lets you choose **Remove** (omitted from the export only) or **Keep**.
- The export is only created after you decide.

### Flag the device you are reporting

Before exporting, open the device card and click **Flag this device** (optionally with a short note like *"stays generic after 3 days"*). Up to 5 flagged devices are highlighted in the report with their recognition clues, rejected guesses, last 14 days of history, and your note. Avoid writing personal data inside the note.

---

## How encryption works

- Sealed with **PyNaCl / libsodium** using the public key stored in [`vedetta/app/data/report_key.pub`](https://github.com/Sived80/vedetta/blob/main/vedetta/app/data/report_key.pub).
- Public key fingerprint: **`84ba-bfcc-4706-163d`**.
- The lookup table mapping placeholders back to your real names stays inside your local `/data` folder.
- **No silent fallback:** if encryption is unavailable on a build, Vedetta stops and exports nothing instead of creating an unencrypted file.
- The developer opens reports locally with [`tools/open_report.py`](https://github.com/Sived80/vedetta/blob/main/tools/open_report.py).

:::tip[Verifying privacy for yourself]
All anonymization and encryption code is open source under GPL-3.0-only. Read the full [Privacy & permissions page](../../reference/privacy/) or inspect the `export/` package on GitHub.
:::

---

## Inventory export (CSV / JSON)

You can also export your device list directly as **CSV** or **JSON** for documentation, spreadsheets, or backups. Keep in mind that inventory files contain your real device names, IPs, and MAC addresses — store them privately.

---

## Licensing note on exported files

Your network data belongs **to you**. Vedetta does not claim any rights over your exports or inventory files. The export engine itself is licensed under [GPL-3.0-only + NOTICE](../../reference/license/).
