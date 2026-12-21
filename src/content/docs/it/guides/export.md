---
title: "Export e segnalazioni cifrate"
description: "Come funzionano l'export diagnostico mascherato e cifrato di Vedetta e l'esportazione dell'inventario in CSV/JSON."
---

Vedetta non invia mai nulla da sola. Ogni export viene creato localmente sul tuo sistema e sei sempre **tu** a decidere se salvarlo o allegarlo a una segnalazione su GitHub.

Esistono **due tipi di export**:

1. **Export diagnostico (*Menu → Esporta per l'analisi*)** — per controllare un problema da solo oppure inviare un report sicuro allo sviluppatore.
2. **Export dell'inventario (CSV / JSON)** — per avere la lista dei dispositivi in un foglio di calcolo o come backup locale.

---

## Export diagnostico: *Per lo sviluppatore* vs *Per me*

Quando apri **Menu → Esporta per l'analisi**, Vedetta ti chiede per chi è il file:

| Scelta | Formato | Protezione | Quando usarla |
|---|---|---|---|
| **Per lo sviluppatore** | `.txt` (fino a 20 MB) | **Mascherato prima della creazione + cifrato** con la chiave pubblica dell'autore | **Sicuro da allegare a una issue pubblica su GitHub.** Solo la chiave privata dell'autore può aprirlo. |
| **Per me** | `.zip` (senza limite di dimensione) | **Non mascherato e non cifrato** (password, token e chiavi vengono comunque sostituiti con `***`) | Per leggerlo tu o condividerlo con chi ti fidi. **Non pubblicarlo mai online.** |

### Scelta del periodo

Tocca il primo e l'ultimo giorno sul grafico a colonne (ogni colonna indica quanto è stato registrato quel giorno), torna indietro fino a 90 giorni con *Prima* / *Dopo*, oppure usa i tasti rapidi **2 giorni** e **7 giorni**.

- Minimo: **2 giorni** (la ricerca approfondita gira di notte: un solo giorno spesso non basta).
- Massimo: **20 giorni**.

### Opzione avanzata: *Includi dati VLAN*

Spenta di serie. Se la attivi, l'export include anche i tracker router di Home Assistant e le interfacce di rete dell'host — mascherati e cifrati esattamente come il resto.

---

## Cosa viene mascherato (*Per lo sviluppatore*)

Tutti i valori personali vengono sostituiti con segnaposto stabili (lo stesso valore riceve sempre lo stesso segnaposto, così le relazioni restano leggibili):

| Dato originale | Segnaposto nell'export |
|---|---|
| Indirizzi IP | Resta solo l'ultima cifra (`10.0.0.x`) |
| IP pubblici e router ISP | Mascherati (restano leggibili solo i DNS pubblici noti) |
| Indirizzi MAC | Resta solo il prefisso del produttore (OUI) — **i MAC privati non conservano nulla** |
| Nomi dispositivi, aree, DHCP, mDNS e HA | `iPhone-1`, `Thermostat-1`, `Area-2`… |
| Impronte chiavi SSH | `ssh-key-1`, `ssh-key-2`… |
| Indirizzi email | `email-1@masked.invalid` |
| Password, token, chiavi API | `***` |

### Controllo di sicurezza finale

Prima di chiudere il file, Vedetta ricontrolla tutto cercando eventuali dati rimasti leggibili (indirizzi di rete in qualsiasi forma, MAC reali, chiavi SSH, nomi, email, segreti):

- Tutto ciò che riconosce in automatico viene sostituito.
- Se qualcosa non è sostituibile in sicurezza, mostra l'elenco (fino a 10 voci, **solo a te**, mai nei log né nel file) e ti lascia scegliere **Rimuovi** (tolto solo dall'export, mai dal sistema) o **Mantieni**.
- Il file viene creato solo dopo la tua scelta.

### Segnala un dispositivo preciso

Prima di esportare puoi aprire la scheda del dispositivo sbagliato e premere **Segnala questo dispositivo** (con una nota facoltativa breve). Nell'export verrà evidenziata la sua scheda con gli indizi usati, le ipotesi scartate, gli ultimi 14 giorni di storico e la tua nota (fino a 5 dispositivi). Non scrivere dati personali nella nota.

---

## Come viene cifrato

- Cifratura tramite **PyNaCl / libsodium** con la chiave pubblica presente nel repository: [`vedetta/app/data/report_key.pub`](https://github.com/Sived80/vedetta/blob/main/vedetta/app/data/report_key.pub).
- Impronta della chiave pubblica: **`84ba-bfcc-4706-163d`**.
- La tabella che collega i segnaposto ai nomi veri **non esce mai** dalla tua cartella `/data`.
- **Nessun ripiegamento silenzioso:** se la cifratura non fosse disponibile, Vedetta non esporta nulla invece di creare per sbaglio un file in chiaro.

:::tip[Trasparenza totale]
Il codice di mascheramento e cifratura è pubblico sotto licenza GPL-3.0-only. Vedi anche [Privacy e permessi](../../reference/privacy/) (testo originale in inglese).
:::

---

## Export dell'inventario (CSV / JSON)

Dal menu puoi anche esportare la lista dei dispositivi in **CSV** o **JSON** per fogli di calcolo, backup o documentazione privata. Questi file contengono i tuoi nomi, IP e MAC reali: conservali in locale.

---

## Licenza e proprietà dei dati

I tuoi dati di rete restano **sempre tuoi**. Il motore di export e il codice di Vedetta sono rilasciati sotto [GPL-3.0-only + NOTICE](../../reference/license/).
