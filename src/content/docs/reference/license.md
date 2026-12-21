---
title: "License, NOTICE & third-party notices"
description: "Complete licensing terms for Vedetta, its additional terms, MIT contributions, brand assets, and website stack."
---

:::note[Summary]
- **Vedetta (from 1.0.4 onwards)** is licensed under **GPL-3.0-only** with additional terms in `NOTICE` (attribution required, modified versions must be marked as different, and the **Vedetta** name and logo cannot be used for modified versions).
- **Versions up to 1.0.3** and the **Czech (`cs`) and French (`fr`) translations** keep their **MIT License** notices.
- **This website** is built with **Astro**, **Starlight**, and **Pagefind** (all **MIT License**) — static HTML only, zero external trackers.
- Full license text: [LICENSE on GitHub](https://github.com/Sived80/vedetta/blob/main/LICENSE).
:::

## NOTICE (additional terms & contributor notices)

```text
Vedetta — Copyright (C) 2026 Sived80
Licensed under the GNU General Public License version 3 (see LICENSE),
with these additional terms under its section 7:
 (b) Any work containing Vedetta or a modified version of it must keep, in the
     Appropriate Legal Notices shown by its interface, the line
     "Based on Vedetta by Sived80 — https://github.com/Sived80/vedetta".
 (c) A modified version must be marked as different from the original and
     must not be presented as Vedetta.
 (e) No right is granted to use the name "Vedetta" or its logo for a modified
     version: such a version must use another name and logo.
Versions up to 1.0.3 were released under the MIT License and stay available under it.
Contributions received under the MIT License keep their notice.

Contributions received under the MIT License
--------------------------------------------
- Czech translation (vedetta/app/locales/cs/), 2026-10-08 and 2026-11-10:
  h202, hruba202
- French translation (vedetta/app/locales/fr/, vedetta/translations/fr.yaml),
  2026-11-21: Laurent JR

Contributions received under the GNU General Public License version 3
---------------------------------------------------------------------
- Russian translation (vedetta/app/locales/ru/, vedetta/translations/ru.yaml),
  2026-11-28: pcmaster4u

The MIT contributions above keep this notice:

Copyright (c) 2026 Sived80 and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Third-party notices

Vedetta itself is released under the [GNU GPL version 3](/reference/license/) with the additional terms in [NOTICE](/reference/license/)
(versions up to 1.0.3: MIT). It uses the components below, each under
its own license. None of them is modified, and none of the programs in the last two sections is included
in this repository.

### Python libraries

Installed with `pip` when the app image is built (`vedetta/requirements.txt`). The first table lists the
versions pinned there (a test keeps it equal to that file); the second, what they pull in, whose versions follow
the packages above. Licenses were read from the installed packages.

| Package | Version | License |
|---|---|---|
| fastapi | 0.168.0 | MIT |
| opentelemetry-api (pulled in by fastapi, pinned) | 1.46.1 | Apache-2.0 |
| uvicorn (with the "standard" extras) | 0.56.0 | BSD-3-Clause |
| httpx | 0.29.0 | BSD-3-Clause |
| PyYAML | 6.0.4 | MIT |
| Jinja2 | 3.1.6 | BSD-3-Clause |
| zeroconf | 0.154.1 | LGPL-2.1-or-later |
| paho-mqtt | 2.2.0 | EPL-2.0 OR BSD-3-Clause |
| PyNaCl | 1.6.2 | Apache-2.0 (the wheels include libsodium, ISC) |
| tzdata | 2026.6 | Apache-2.0 |
| websockets | 17.4 | BSD-3-Clause |

| Pulled in | License |
|---|---|
| starlette, click, httpcore, idna, MarkupSafe, pycparser, python-dotenv | BSD-3-Clause |
| pydantic, pydantic-core, annotated-types, annotated-doc, typing-inspection, anyio, h11, httptools, ifaddr, watchfiles | MIT |
| cffi | MIT-0 |
| uvloop | MIT OR Apache-2.0 |
| opentelemetry-api | Apache-2.0 |
| certifi | MPL-2.0 |
| typing_extensions | PSF-2.0 |

`zeroconf` (LGPL) and `certifi` (MPL) are used as installed, unmodified libraries. All the licenses above
(for paho-mqtt, its BSD-3-Clause option) are compatible with the GNU GPL version 3.

### Bundled data and code

- **MAC vendor names** (`vedetta/app/data/oui-ieee.txt`): generated from the public registries published by the
  IEEE Registration Authority (MA-L, MA-M, MA-S and IAB, <https://standards-oui.ieee.org/>) with
  `tools/update_oui.py`. Names are cleaned only for case and HTML entities.
- **Brand logos** (`vedetta/app/static/ha/logos/`, table in `vedetta/app/data/brand_logos.json`): silhouettes cleaned
  by `tools/update_logos.py` from [Simple Icons](https://simpleicons.org) (CC0-1.0) and from
  [Dashboard Icons](https://github.com/homarr-labs/dashboard-icons) (Apache-2.0,
  <https://www.apache.org/licenses/LICENSE-2.0>, modified: reduced to a single-colour shape). The logos remain
  trademarks of their owners and are shown only to identify the brand of a device, with no claim of affiliation.
- **Icons** (`vedetta/app/static/ha/icons.js`): path data from
  [Material Design Icons](https://pictogrammers.com/library/mdi/) by Pictogrammers, licensed under the
  Apache License 2.0 (<https://www.apache.org/licenses/LICENSE-2.0>).

### Programs run by the app (not included)

- **Nmap** and **arp-scan** are installed from the Alpine Linux package repository by your own Home Assistant
  (in Docker, by your own container) when the app starts. Vedetta runs them as separate programs and reads their output. They are not part of
  this repository and not part of the published image. Nmap is covered by the
  [Nmap Public Source License](https://nmap.org/npsl/); arp-scan by the GNU GPL.
- The app image is built on the Home Assistant base image
  (<https://github.com/home-assistant/docker-base>).

### Trademarks

Brand and product names (Home Assistant, Shelly, Tasmota, Apple, Google, Sony, Proxmox and others) are used
only to describe the devices Vedetta recognizes. Vedetta is an independent project and is not affiliated
with, or endorsed by, any of them.

## Website stack

- **Astro** & **Starlight** — MIT License
- **Pagefind** (local offline search index) — MIT License
- **Brand names** are used strictly to describe detected devices; Vedetta is not affiliated with any vendor.
- **Live demo & screenshots** contain invented data only; no user export is ever published.
