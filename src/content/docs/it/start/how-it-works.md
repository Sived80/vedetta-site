---
title: "Come funziona Vedetta"
description: "Come Vedetta scopre, riconosce e segue ogni dispositivo della tua rete e delle tue VLAN."
---

Il router vede indirizzi IP. Vedetta vede **dispositivi**, e ti spiega sempre perché li ha riconosciuti in quel modo.

## Indizi deboli pesati insieme

Invece di fidarsi di una sola fonte (spesso sbagliata, come il produttore del chip Wi-Fi), Vedetta raccoglie molti indizi leggeri e li pesa per famiglia:

- annunci passivi mDNS / Bonjour e traffico DHCP;
- prefisso del produttore (OUI) dai registri pubblici IEEE;
- risposte HTTP/HTTPS e porte aperte (solo se consenti la ricerca approfondita);
- registri di Home Assistant (in sola lettura);
- nomi di marca e tipo solo da tabelle dati pubbliche, non codice rigido per marca.

Se gli indizi non bastano, il dispositivo resta **Generico** con la barra di certezza bassa invece di inventare un nome sbagliato. Il nome che assegni tu **vince sempre** e non viene mai sovrascritto.

## Segue il MAC, non l'indirizzo IP

Ogni scheda segue l'indirizzo MAC del dispositivo. Anche se il router cambia IP, la storia e il nome restano uniti. I telefoni con MAC privati e risparmio energetico Wi-Fi restano riconosciuti e online più a lungo.

## Osserva soltanto

Vedetta non effettua mai login su un dispositivo, non prova password e non comanda stampanti, relè o PLC.

Per i dettagli tecnici e le tabelle dei pesi (in inglese): [How Vedetta works](/start/how-it-works/) e [Device recognition](/guides/recognition/).
