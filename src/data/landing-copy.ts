export type SiteLang = 'en' | 'it' | 'de' | 'cs' | 'fr' | 'ru';

export interface LandingCopy {
  eyebrow: string;
  titleA: string;
  titleB: string;
  titleAccent: string;
  lead: string;
  ctaInstall: string;
  ctaDemo: string;
  ctaGuides: string;
  bTests: string;
  bSigned: string;
  bLicense: string;
  bLangs: string;
  privTitle: [string, string, string, string, string, string];
  newTag: string;
  newTitle: string;
  newLead: string;
  cardsTitle: string;
  cardsDesc: string;
  cardsLink: string;
  flowsTitle: string;
  flowsDesc: string;
  flowsLink: string;
  diffTitle: string;
  diffLead: string;
  diffs: Array<[string, string, string, string]>;
  seeTitle: string;
  seeLead: string;
  seeCap: string;
  testTitle: string;
  testLead: string;
  testLink: string;
  exportTag: string;
  exportTitle: string;
  exportDesc: string;
  exportBtn: string;
  exportMeta: string;
  installTitle: string;
  installLead: string;
  haAppTitle: string;
  haSteps: [string, string, string];
  haLink: string;
  dockerTitle: string;
  dockerLink: string;
  guidesTitle: string;
  guidesLead: string;
  guides: Array<[string, string, string]>;
  openSourceNote: string;
  reportBtn: string;
  fallbackNote?: string;
}

export function getLandingCopy(lang: SiteLang, p: string): LandingCopy {
  switch (lang) {
    case 'it':
      return {
        eyebrow: 'v1.3.1 · Plancia — App Home Assistant & Docker',
        titleA: 'Il tuo router vede indirizzi.',
        titleB: 'Vedetta vede ',
        titleAccent: 'dispositivi.',
        lead: 'Trova, riconosce e segue ogni dispositivo della tua rete e delle tue VLAN. Tutto in locale, senza cloud né account, e ti spiega sempre il perché.',
        ctaInstall: 'Installa Vedetta',
        ctaDemo: 'Prova la demo dal vivo',
        ctaGuides: 'Sfoglia le guide',
        bTests: '400+ test automatici',
        bSigned: 'Immagini firmate',
        bLicense: 'GPL-3.0 · Open source',
        bLangs: '6 lingue',
        privTitle: ['Zero cloud', 'Zero account', 'Zero telemetria', 'HA in sola lettura', 'Export mascherati', 'Mai login sui device'],
        newTag: 'Novità 1.3 · Plancia',
        newTitle: 'Vedetta direttamente sulla tua dashboard',
        newLead: 'Due card native per Home Assistant (senza Marketplace) più la vista Flussi introdotta nella 1.2.',
        cardsTitle: 'Due card senza Marketplace',
        cardsDesc: 'Vedetta overview (online, offline, reti, nuovi dispositivi, latenza ed eventi) e Vedetta radar. Riavvia Home Assistant una volta e premi Aggiungi tra i Rilevati.',
        cardsLink: 'Guida alle card dashboard →',
        flowsTitle: 'Flussi in tempo reale (1.2)',
        flowsDesc: 'Guarda Vedetta lavorare su un radar diviso per rete: ogni richiesta che esce verso un dispositivo e ogni risposta che torna.',
        flowsLink: 'Come funziona Vedetta →',
        diffTitle: 'Fatti concreti, non aggettivi',
        diffLead: 'Ogni affermazione corrisponde a una funzione verificabile nel codice e nelle guide.',
        diffs: [
          ['Mostra sempre il perché', 'Ogni nome ha i suoi indizi e una barra di certezza. Se c’è un dubbio, resta dubbio invece di tirare a indovinare.', `${p}/guides/recognition/`, 'Riconoscimento'],
          ['Segue il dispositivo, non l’IP', 'La scheda segue il MAC. I telefoni con indirizzi privati in risparmio energetico restano riconoscibili e online.', `${p}/start/how-it-works/`, 'Come funziona'],
          ['Vede oltre il router (VLAN)', 'Aggiungi reti e sottoreti dietro il router (fino a 16): controllo ogni 15 minuti e SNMP opzionale in sola lettura.', `${p}/guides/networks/`, 'Reti e VLAN'],
          ['Ti avvisa sul telefono', 'Avvisi quando un dispositivo sparisce o torna, ore di quiete, e un solo messaggio se cade un’intera rete.', `${p}/home-assistant/blueprints/`, 'Blueprint'],
          ['Salute della rete', 'Rileva indirizzi doppi, cadute simultanee, riavvii ciclici e rallentamenti del gateway.', `${p}/guides/network-doctor/`, 'Salute'],
          ['Osserva, non tocca mai', 'Non effettua login, non prova password e non comanda alcun dispositivo. Tutto resta dentro casa tua.', `${p}/reference/privacy/`, 'Privacy e permessi'],
        ],
        seeTitle: 'Provala in 30 secondi',
        seeLead: 'Interfaccia chiara o scura, tile o elenco, computer o telefono. La demo usa 46 dispositivi inventati direttamente nel browser.',
        seeCap: 'Demo interattiva offline (46 dispositivi inventati, niente da installare)',
        testTitle: 'Collaudata prima di ogni rilascio',
        testLead: 'Test automatici, LAN virtuale, replay di reti reali e immagini Docker firmate verificabili da chiunque.',
        testLink: 'Come viene testata →',
        exportTag: 'Privacy & segnalazioni',
        exportTitle: 'Export mascherato e cifrato prima di uscire',
        exportDesc: 'Menu → Esporta per l’analisi crea un file mascherato (IP, MAC privati, nomi, email e segreti sostituiti) e cifrato con la chiave pubblica dell’autore. Sicuro anche su GitHub pubblico.',
        exportBtn: 'Guida completa all’export →',
        exportMeta: 'Chiave pubblica: 84ba-bfcc-4706-163d · Nessun invio automatico',
        installTitle: 'Installa in pochi minuti',
        installLead: 'Scegli Home Assistant OS / Supervised oppure Docker Compose per Home Assistant Container.',
        haAppTitle: 'App Home Assistant',
        haSteps: [
          'Aggiungi il repository con il pulsante qui sotto (oppure a mano: https://github.com/Sived80/vedetta).',
          'Cerca Vedetta nello store delle app e premi Installa.',
          'Premi Avvia, poi Scansiona la rete — e dai 24–48 ore per imparare i dispositivi.',
        ],
        haLink: 'Guida passo passo →',
        dockerTitle: 'Docker Compose',
        dockerLink: 'Guida Docker completa →',
        guidesTitle: 'Tutte le guide',
        guidesLead: 'Documentazione organizzata per compito, ricercabile in locale senza cloud (Ctrl+K).',
        guides: [
          ['Installazione', 'App Home Assistant OS / Supervised e permessi.', `${p}/start/installation/`],
          ['Prime 24–48 ore', 'Cosa aspettarsi dopo il primo avvio.', `${p}/start/first-run/`],
          ['Docker Compose', 'Installazione, login e card automatiche.', `${p}/docker/`],
          ['Card dashboard (1.3)', 'Overview e Radar senza Marketplace.', `${p}/home-assistant/dashboard-cards/`],
          ['Blueprint e automazioni', 'Avvisi pronti da importare con 1 clic.', `${p}/home-assistant/blueprints/`],
          ['Export e segnalazioni', 'Report cifrati per lo sviluppatore e export per te.', `${p}/guides/export/`],
          ['Reti e VLAN', 'Monitoraggio sottoreti dietro il router.', `${p}/guides/networks/`],
          ['Riconoscimento', 'Indizi deboli pesati insieme e pesi pubblici.', `${p}/guides/recognition/`],
          ['Licenza e terze parti', 'GPL-3.0-only, NOTICE, MIT e loghi.', `${p}/reference/license/`],
        ],
        openSourceNote: 'Un dispositivo è sbagliato o sconosciuto? Ogni segnalazione aiuta a migliorarlo.',
        reportBtn: 'Segnala un dispositivo',
      };

    case 'de':
      return {
        eyebrow: 'v1.3.1 · Plancia — Home Assistant App & Docker',
        titleA: 'Dein Router sieht Adressen.',
        titleB: 'Vedetta sieht ',
        titleAccent: 'Geräte.',
        lead: 'Findet, erkennt und verfolgt jedes Gerät in deinem Netzwerk und deinen VLANs. Komplett lokal, ohne Cloud oder Konto, und zeigt immer das Warum.',
        ctaInstall: 'Vedetta installieren',
        ctaDemo: 'Live-Demo testen',
        ctaGuides: 'Anleitungen',
        bTests: '400+ automatische Tests',
        bSigned: 'Signierte Images',
        bLicense: 'GPL-3.0 · Open Source',
        bLangs: '6 Sprachen',
        privTitle: ['Keine Cloud', 'Keine Konten', 'Keine Telemetrie', 'HA nur lesend', 'Maskierte Exporte', 'Kein Geräte-Login'],
        newTag: 'Neu in 1.3 · Plancia',
        newTitle: 'Vedetta direkt auf deinem Dashboard',
        newLead: 'Zwei native Home Assistant Karten (ohne Marketplace) plus die Live-Ansicht aus 1.2.',
        cardsTitle: 'Zwei Karten ohne Marketplace',
        cardsDesc: 'Vedetta-Übersicht (online, offline, Netzwerke, neue Geräte, Latenz, Ereignisse) und Vedetta-Radar. Home Assistant einmal neu starten und unter Gefunden auf Hinzufügen klicken.',
        cardsLink: 'Dashboard-Karten →',
        flowsTitle: 'Flüsse in Echtzeit (1.2)',
        flowsDesc: 'Beobachte Vedetta auf einem Radar nach Netzwerken: jede Anfrage und jede Antwort in Echtzeit.',
        flowsLink: 'Wie Vedetta funktioniert →',
        diffTitle: 'Fakten statt Behauptungen',
        diffLead: 'Jeder Punkt lässt sich direkt im Quellcode und in der Dokumentation nachprüfen.',
        diffs: [
          ['Zeigt immer das Warum', 'Jeder Name bringt Hinweise und einen Sicherheitswert mit. Zweifel bleiben Zweifel statt zu raten.', `${p}/guides/recognition/`, 'Erkennung'],
          ['Folgt dem Gerät, nicht der IP', 'Jede Karte folgt der MAC-Adresse. Schlafende Handys im Energiesparmodus bleiben erkennbar.', `${p}/start/how-it-works/`, 'Funktionsweise'],
          ['Sieht hinter den Router (VLANs)', 'Bis zu 16 Subnetze und VLANs alle 15 Minuten prüfen, optional mit schreibgeschütztem SNMP.', `${p}/guides/networks/`, 'Netzwerke'],
          ['Benachrichtigungen aufs Handy', 'Warnungen beim Ausfall oder Rückkehr, Ruhezeiten und eine einzige Meldung bei Netzausfall.', `${p}/home-assistant/blueprints/`, 'Benachrichtigungen'],
          ['Gesundheit des Netzwerks', 'Erkennt doppelte Adressen, gleichzeitige Ausfälle, Neustart-Schleifen und langsame Gateways.', `${p}/guides/network-doctor/`, 'Gesundheit'],
          ['Beobachtet nur', 'Meldet sich nirgends an, probiert keine Passwörter und steuert keine Geräte.', `${p}/reference/privacy/`, 'Datenschutz'],
        ],
        seeTitle: 'In 30 Sekunden ausprobieren',
        seeLead: 'Hell oder dunkel, Kacheln oder Liste, Computer oder Handy — 46 erfundene Geräte direkt im Browser.',
        seeCap: 'Interaktive Offline-Demo (46 erfundene Geräte, nichts zu installieren)',
        testTitle: 'Vor jeder Version getestet',
        testLead: 'Automatische Tests, virtuelle LAN-Szenarien, echte Replays und signierte GitHub-Container.',
        testLink: 'Wie getestet wird →',
        exportTag: 'Datenschutz & Meldungen',
        exportTitle: 'Export für die Analyse — maskiert und verschlüsselt',
        exportDesc: 'Menü → Export für die Analyse maskiert IP-Adressen, private MACs, Namen, E-Mails und Geheimnisse vor dem Erstellen und versiegelt die Datei mit dem öffentlichen Schlüssel des Autors.',
        exportBtn: 'Anleitung zum Export →',
        exportMeta: 'Fingerabdruck: 84ba-bfcc-4706-163d · Kein automatischer Versand',
        installTitle: 'In wenigen Minuten installiert',
        installLead: 'Wähle die Home Assistant App (OS / Supervised) oder Docker Compose für Home Assistant Container.',
        haAppTitle: 'Home Assistant App',
        haSteps: [
          'Repository über den Button hinzufügen (oder manuell: https://github.com/Sived80/vedetta).',
          'Vedetta im App-Store suchen und auf Installieren klicken.',
          'Starten, dann Netzwerk durchsuchen — und 24–48 Stunden Zeit zum Lernen geben.',
        ],
        haLink: 'Schritt-für-Schritt →',
        dockerTitle: 'Docker Compose',
        dockerLink: 'Docker-Anleitung →',
        guidesTitle: 'Dokumentation',
        guidesLead: 'Nach Aufgaben geordnet, mit lokaler Offline-Suche (Strg+K).',
        fallbackNote: 'Die Detailseiten sind aktuell auf Englisch und können Schritt für Schritt übersetzt werden.',
        guides: [
          ['Installation', 'Home Assistant OS / Supervised und Berechtigungen.', `${p}/start/installation/`],
          ['Erste 24–48 Stunden', 'Was nach dem ersten Start zu erwarten ist.', `${p}/start/first-run/`],
          ['Docker Compose', 'Container-Setup, Login und automatische Karten.', `${p}/docker/`],
          ['Dashboard-Karten (1.3)', 'Übersicht und Radar ohne Marketplace.', `${p}/home-assistant/dashboard-cards/`],
          ['Blueprints', 'Fertige Benachrichtigungen per 1 Klick.', `${p}/home-assistant/blueprints/`],
          ['Export für die Analyse', 'Verschlüsselte Fehlerberichte und CSV/JSON.', `${p}/guides/export/`],
          ['Netzwerke & VLANs', 'Subnetze hinter dem Router überwachen.', `${p}/guides/networks/`],
          ['Erkennung', 'Schwache Hinweise gewichtet und offen erklärt.', `${p}/guides/recognition/`],
          ['Lizenz & Hinweise', 'GPL-3.0-only, NOTICE, MIT und Drittanbieter.', `${p}/reference/license/`],
        ],
        openSourceNote: 'Ein Gerät ist falsch oder unbekannt? Jede Meldung verbessert Vedetta für alle.',
        reportBtn: 'Gerät melden',
      };

    case 'cs':
      return {
        eyebrow: 'v1.3.1 · Plancia — Aplikace Home Assistant & Docker',
        titleA: 'Router vidí adresy.',
        titleB: 'Vedetta vidí ',
        titleAccent: 'zařízení.',
        lead: 'Najde, pojmenuje a sleduje každé zařízení ve vaší síti i VLAN. Plně lokálně, bez cloudu a bez účtů, a vždy ukáže proč.',
        ctaInstall: 'Nainstalovat Vedettu',
        ctaDemo: 'Vyzkoušet živé demo',
        ctaGuides: 'Návody',
        bTests: '400+ automatických testů',
        bSigned: 'Podepsané obrazy',
        bLicense: 'GPL-3.0 · Open source',
        bLangs: '6 jazyků',
        privTitle: ['Bez cloudu', 'Bez účtů', 'Bez telemetrie', 'HA jen pro čtení', 'Maskovaný export', 'Bez přihlašování'],
        newTag: 'Novinka 1.3 · Plancia',
        newTitle: 'Vedetta přímo na vašem dashboardu',
        newLead: 'Dvě nativní karty pro Home Assistant (bez Marketplace) a pohled Toky z verze 1.2.',
        cardsTitle: 'Dvě karty bez Marketplace',
        cardsDesc: 'Přehled Vedetta (online, offline, sítě, nová zařízení, latence, události) a Radar Vedetta. Restartujte Home Assistant jednou a klepněte na Přidat.',
        cardsLink: 'Karty na dashboard →',
        flowsTitle: 'Toky v reálném čase (1.2)',
        flowsDesc: 'Sledujte práci Vedetty na radaru rozděleném podle sítí: každý dotaz i odpověď živě.',
        flowsLink: 'Jak Vedetta funguje →',
        diffTitle: 'Fakta místo slibů',
        diffLead: 'Každé tvrzení odpovídá chování ověřitelnému v kódu a dokumentaci.',
        diffs: [
          ['Vždy ukáže důvod', 'Každý název má své indicie a jistotu. Nejistota zůstává nejistotou.', `${p}/guides/recognition/`, 'Rozpoznávání'],
          ['Sleduje zařízení, ne IP', 'Karta sleduje MAC adresu. Telefony v úsporném režimu zůstávají rozpoznané.', `${p}/start/how-it-works/`, 'Jak to funguje'],
          ['Vidí za router (VLAN)', 'Až 16 podsítí a VLAN kontrolovaných každých 15 minut, volitelně přes SNMP jen pro čtení.', `${p}/guides/networks/`, 'Sítě a VLAN'],
          ['Upozornění do telefonu', 'Zprávy při výpadku i návratu, tiché hodiny a jedno upozornění při pádu celé sítě.', `${p}/home-assistant/blueprints/`, 'Upozornění'],
          ['Zdraví sítě', 'Odhaluje duplicitní adresy, společné výpadky, opakované restarty a pomalou bránu.', `${p}/guides/network-doctor/`, 'Zdraví'],
          ['Pouze pozoruje', 'Nikam se nepřihlašuje, nezkouší hesla a nic neovládá.', `${p}/reference/privacy/`, 'Soukromí'],
        ],
        seeTitle: 'Vyzkoušejte za 30 sekund',
        seeLead: 'Světlý i tmavý režim, dlaždice nebo seznam, počítač i telefon — 46 vymyšlených zařízení v prohlížeči.',
        seeCap: 'Interaktivní offline demo (46 vymyšlených zařízení, bez instalace)',
        testTitle: 'Testováno před každým vydáním',
        testLead: 'Automatické testy, virtuální LAN scénáře, reálné záznamy a podepsané kontejnery.',
        testLink: 'Jak se testuje →',
        exportTag: 'Soukromí & hlášení',
        exportTitle: 'Export pro analýzu — maskovaný a šifrovaný',
        exportDesc: 'Menu → Export pro analýzu nahradí IP adresy, soukromé MAC, názvy, e-maily i tajemství a zašifruje soubor veřejným klíčem autora.',
        exportBtn: 'Návod k exportu →',
        exportMeta: 'Otisk klíče: 84ba-bfcc-4706-163d · Nic se neodesílá samo',
        installTitle: 'Instalace během pár minut',
        installLead: 'Aplikace pro Home Assistant (OS / Supervised) nebo Docker Compose pro Container.',
        haAppTitle: 'Aplikace Home Assistant',
        haSteps: [
          'Přidejte repozitář tlačítkem níže (nebo ručně: https://github.com/Sived80/vedetta).',
          'Najděte Vedettu v obchodě aplikací a klepněte na Instalovat.',
          'Spusťte, klepněte na Prohledat síť — a nechte jí 24–48 hodin na učení.',
        ],
        haLink: 'Podrobný návod →',
        dockerTitle: 'Docker Compose',
        dockerLink: 'Návod pro Docker →',
        guidesTitle: 'Dokumentace',
        guidesLead: 'Přehledně podle úkolu, s lokálním offline vyhledáváním (Ctrl+K).',
        fallbackNote: 'Podrobné stránky jsou zatím v angličtině a lze je postupně přeložit.',
        guides: [
          ['Instalace', 'Home Assistant OS / Supervised a oprávnění.', `${p}/start/installation/`],
          ['Prvních 24–48 hodin', 'Co čekat hned po spuštění.', `${p}/start/first-run/`],
          ['Docker Compose', 'Kontejner, vlastní přihlášení a karty.', `${p}/docker/`],
          ['Karty dashboardu (1.3)', 'Přehled a radar bez Marketplace.', `${p}/home-assistant/dashboard-cards/`],
          ['Blueprinty', 'Hotová upozornění na jedno kliknutí.', `${p}/home-assistant/blueprints/`],
          ['Export pro analýzu', 'Šifrovaná hlášení a CSV/JSON.', `${p}/guides/export/`],
          ['Sítě a VLAN', 'Sledování podsítí za routerem.', `${p}/guides/networks/`],
          ['Rozpoznávání', 'Slabé indicie vážené dohromady.', `${p}/guides/recognition/`],
          ['Licence a zdroje', 'GPL-3.0-only, NOTICE, MIT a třetí strany.', `${p}/reference/license/`],
        ],
        openSourceNote: 'Špatně rozpoznané zařízení? Každé hlášení pomáhá všem.',
        reportBtn: 'Nahlásit zařízení',
      };

    case 'fr':
      return {
        eyebrow: 'v1.3.1 · Plancia — Application Home Assistant & Docker',
        titleA: 'Votre routeur voit des adresses.',
        titleB: 'Vedetta voit des ',
        titleAccent: 'appareils.',
        lead: 'Trouve, nomme et suit chaque appareil de votre réseau et de vos VLAN. 100 % local, sans cloud ni compte, et explique toujours pourquoi.',
        ctaInstall: 'Installer Vedetta',
        ctaDemo: 'Essayer la démo',
        ctaGuides: 'Voir les guides',
        bTests: '400+ tests automatiques',
        bSigned: 'Images signées',
        bLicense: 'GPL-3.0 · Open source',
        bLangs: '6 langues',
        privTitle: ['Sans cloud', 'Sans compte', 'Sans télémétrie', 'HA en lecture seule', 'Exports masqués', 'Aucune connexion'],
        newTag: 'Nouveau dans 1.3 · Plancia',
        newTitle: 'Vedetta directement sur votre tableau de bord',
        newLead: 'Deux cartes natives pour Home Assistant (sans Marketplace) plus la vue Flux introduite en 1.2.',
        cardsTitle: 'Deux cartes sans Marketplace',
        cardsDesc: 'Vue d’ensemble Vedetta (en ligne, hors ligne, réseaux, nouveaux appareils, latence, événements) et radar Vedetta. Redémarrez Home Assistant une fois et cliquez sur Ajouter.',
        cardsLink: 'Guide des cartes →',
        flowsTitle: 'Flux en direct (1.2)',
        flowsDesc: 'Observez Vedetta travailler sur un radar par réseau : chaque question et chaque réponse en direct.',
        flowsLink: 'Comment fonctionne Vedetta →',
        diffTitle: 'Des faits concrets, pas des promesses',
        diffLead: 'Chaque point correspond à un comportement vérifiable dans le code et la documentation.',
        diffs: [
          ['Explique toujours pourquoi', 'Chaque nom affiche ses indices et son niveau de certitude. Le doute reste doute.', `${p}/guides/recognition/`, 'Reconnaissance'],
          ['Suit l’appareil, pas l’IP', 'Chaque fiche suit l’adresse MAC. Les téléphones en veille restent reconnus et en ligne.', `${p}/start/how-it-works/`, 'Fonctionnement'],
          ['Voit derrière le routeur (VLAN)', 'Surveillez jusqu’à 16 sous-réseaux et VLAN toutes les 15 min, SNMP lecture seule en option.', `${p}/guides/networks/`, 'Réseaux & VLAN'],
          ['Alertes sur votre téléphone', 'Notifications de départ et de retour, heures calmes, et une seule alerte si tout un réseau tombe.', `${p}/home-assistant/blueprints/`, 'Alertes'],
          ['Santé du réseau', 'Repère les adresses en double, pannes groupées, redémarrages répétés et passerelles lentes.', `${p}/guides/network-doctor/`, 'Santé'],
          ['Observe, ne touche jamais', 'Ne se connecte jamais, n’essaie aucun mot de passe et ne commande aucun appareil.', `${p}/reference/privacy/`, 'Confidentialité'],
        ],
        seeTitle: 'Essayez en 30 secondes',
        seeLead: 'Clair ou sombre, tuiles ou liste, ordinateur ou téléphone — 46 appareils fictifs dans votre navigateur.',
        seeCap: 'Démo interactive hors ligne (46 appareils fictifs, rien à installer)',
        testTitle: 'Testé avant chaque version',
        testLead: 'Tests automatiques, scénarios LAN virtuels, rejeux réels et images conteneurs signées.',
        testLink: 'Comment c’est testé →',
        exportTag: 'Confidentialité & rapports',
        exportTitle: 'Exporter pour analyse — masqué et chiffré',
        exportDesc: 'Menu → Exporter pour analyse masque IP, MAC privées, noms, e-mails et secrets avant création, puis scelle le fichier avec la clé publique de l’auteur.',
        exportBtn: 'Guide de l’export →',
        exportMeta: 'Empreinte : 84ba-bfcc-4706-163d · Aucun envoi automatique',
        installTitle: 'Installer en quelques minutes',
        installLead: 'Application Home Assistant (OS / Supervised) ou Docker Compose pour Home Assistant Container.',
        haAppTitle: 'Application Home Assistant',
        haSteps: [
          'Ajoutez le dépôt avec le bouton ci-dessous (ou à la main : https://github.com/Sived80/vedetta).',
          'Cherchez Vedetta dans la boutique d’applications et cliquez sur Installer.',
          'Démarrez, cliquez sur Analyser le réseau — puis laissez 24 à 48 h d’apprentissage.',
        ],
        haLink: 'Guide pas à pas →',
        dockerTitle: 'Docker Compose',
        dockerLink: 'Guide Docker complet →',
        guidesTitle: 'Documentation',
        guidesLead: 'Organisée par tâche avec recherche locale hors ligne (Ctrl+K).',
        fallbackNote: 'Les guides détaillés sont actuellement en anglais et prêts à être traduits progressivement.',
        guides: [
          ['Installation', 'Home Assistant OS / Supervised et permissions.', `${p}/start/installation/`],
          ['Premières 24–48 h', 'À quoi s’attendre après le premier lancement.', `${p}/start/first-run/`],
          ['Docker Compose', 'Conteneur, connexion dédiée et cartes.', `${p}/docker/`],
          ['Cartes tableau de bord (1.3)', 'Vue d’ensemble et radar sans Marketplace.', `${p}/home-assistant/dashboard-cards/`],
          ['Blueprints', 'Alertes prêtes à importer en 1 clic.', `${p}/home-assistant/blueprints/`],
          ['Exporter pour analyse', 'Rapports chiffrés et export CSV/JSON.', `${p}/guides/export/`],
          ['Réseaux & VLAN', 'Suivi des sous-réseaux derrière le routeur.', `${p}/guides/networks/`],
          ['Reconnaissance', 'Indices faibles pondérés ensemble.', `${p}/guides/recognition/`],
          ['Licence & tiers', 'GPL-3.0-only, NOTICE, MIT et crédits.', `${p}/reference/license/`],
        ],
        openSourceNote: 'Un appareil mal reconnu ? Chaque signalement aide à améliorer Vedetta.',
        reportBtn: 'Signaler un appareil',
      };

    case 'ru':
      return {
        eyebrow: 'v1.3.1 · Plancia — Приложение Home Assistant и Docker',
        titleA: 'Роутер видит адреса.',
        titleB: 'Vedetta видит ',
        titleAccent: 'устройства.',
        lead: 'Находит, определяет и отслеживает каждое устройство в вашей сети и VLAN. Полностью локально, без облака и аккаунтов, и всегда объясняет почему.',
        ctaInstall: 'Установить Vedetta',
        ctaDemo: 'Открыть демо',
        ctaGuides: 'Руководства',
        bTests: '400+ автотестов',
        bSigned: 'Подписанные образы',
        bLicense: 'GPL-3.0 · Open source',
        bLangs: '6 языков',
        privTitle: ['Без облака', 'Без аккаунтов', 'Без телеметрии', 'HA только чтение', 'Скрытый экспорт', 'Без входов'],
        newTag: 'Новое в 1.3 · Plancia',
        newTitle: 'Vedetta прямо на вашей панели',
        newLead: 'Две встроенные карточки для Home Assistant (без Marketplace) и режим потоков из 1.2.',
        cardsTitle: 'Две карточки без Marketplace',
        cardsDesc: 'Обзор Vedetta (онлайн, офлайн, сети, новые устройства, задержка, события) и радар Vedetta. Перезапустите Home Assistant один раз и нажмите Добавить.',
        cardsLink: 'Карточки панели →',
        flowsTitle: 'Потоки в реальном времени (1.2)',
        flowsDesc: 'Смотрите работу Vedetta на радаре по сетям: каждый запрос и каждый ответ вживую.',
        flowsLink: 'Как работает Vedetta →',
        diffTitle: 'Факты вместо обещаний',
        diffLead: 'Каждое утверждение подтверждается открытым кодом и документацией.',
        diffs: [
          ['Всегда объясняет почему', 'У каждого имени есть признаки и шкала уверенности. Сомнения остаются сомнениями.', `${p}/guides/recognition/`, 'Распознавание'],
          ['Следит за устройством, а не IP', 'Карточка привязана к MAC-адресу. Телефоны в энергосбережении остаются распознанными.', `${p}/start/how-it-works/`, 'Как работает'],
          ['Видит за роутером (VLAN)', 'До 16 подсетей и VLAN каждые 15 минут, SNMP только для чтения по желанию.', `${p}/guides/networks/`, 'Сети и VLAN'],
          ['Оповещения на телефон', 'Уведомления о пропаже и возврате, тихие часы и одно сообщение при падении всей сети.', `${p}/home-assistant/blueprints/`, 'Оповещения'],
          ['Состояние сети', 'Находит дубликаты IP, одновременные сбои, частые перезагрузки и медленный шлюз.', `${p}/guides/network-doctor/`, 'Состояние сети'],
          ['Только наблюдает', 'Никуда не входит, не подбирает пароли и не управляет устройствами.', `${p}/reference/privacy/`, 'Приватность'],
        ],
        seeTitle: 'Попробуйте за 30 секунд',
        seeLead: 'Светлая и тёмная темы, плитки или список, ПК или телефон — 46 вымышленных устройств в браузере.',
        seeCap: 'Интерактивное офлайн-демо (46 вымышленных устройств, без установки)',
        testTitle: 'Проверено перед каждым релизом',
        testLead: 'Автотесты, сценарии виртуальной LAN, реальные логи и подписанные контейнеры.',
        testLink: 'Как тестируется →',
        exportTag: 'Приватность и отчёты',
        exportTitle: 'Экспорт для анализа — маскируется и шифруется',
        exportDesc: 'Меню → Экспорт для анализа скрывает IP, приватные MAC, имена, почту и секреты ещё до создания файла и шифрует его публичным ключом автора.',
        exportBtn: 'Руководство по экспорту →',
        exportMeta: 'Отпечаток ключа: 84ba-bfcc-4706-163d · Без автоотправки',
        installTitle: 'Установка за несколько минут',
        installLead: 'Приложение Home Assistant (OS / Supervised) или Docker Compose для Container.',
        haAppTitle: 'Приложение Home Assistant',
        haSteps: [
          'Добавьте репозиторий кнопкой ниже (или вручную: https://github.com/Sived80/vedetta).',
          'Найдите Vedetta в магазине приложений и нажмите Установить.',
          'Запустите, нажмите Найти устройства — и дайте 24–48 часов на обучение.',
        ],
        haLink: 'Пошаговое руководство →',
        dockerTitle: 'Docker Compose',
        dockerLink: 'Руководство по Docker →',
        guidesTitle: 'Документация',
        guidesLead: 'Разделы по задачам и локальный офлайн-поиск (Ctrl+K).',
        fallbackNote: 'Подробные страницы пока на английском языке и готовы к постепенному переводу.',
        guides: [
          ['Установка', 'Home Assistant OS / Supervised и права.', `${p}/start/installation/`],
          ['Первые 24–48 часов', 'Чего ожидать после первого запуска.', `${p}/start/first-run/`],
          ['Docker Compose', 'Контейнер, вход и автоматические карточки.', `${p}/docker/`],
          ['Карточки панели (1.3)', 'Обзор и радар без Marketplace.', `${p}/home-assistant/dashboard-cards/`],
          ['Сценарии (Blueprints)', 'Готовые оповещения в 1 клик.', `${p}/home-assistant/blueprints/`],
          ['Экспорт для анализа', 'Зашифрованные отчёты и CSV/JSON.', `${p}/guides/export/`],
          ['Сети и VLAN', 'Мониторинг подсетей за роутером.', `${p}/guides/networks/`],
          ['Распознавание', 'Слабые признаки, взвешенные вместе.', `${p}/guides/recognition/`],
          ['Лицензия и стороннее', 'GPL-3.0-only, NOTICE, MIT и компоненты.', `${p}/reference/license/`],
        ],
        openSourceNote: 'Устройство определено неверно? Каждый отчёт помогает улучшить Vedetta.',
        reportBtn: 'Сообщить об устройстве',
      };

    default:
      return {
        eyebrow: 'v1.3.1 · Plancia — Home Assistant App & Docker',
        titleA: 'Your router sees addresses.',
        titleB: 'Vedetta sees ',
        titleAccent: 'devices.',
        lead: 'Find, name, and follow every device on your network and VLANs. 100% local, no cloud or accounts, and it always shows you why.',
        ctaInstall: 'Install Vedetta',
        ctaDemo: 'Try the live demo',
        ctaGuides: 'Browse docs',
        bTests: '400+ automated tests',
        bSigned: 'Signed images',
        bLicense: 'GPL-3.0 · Open source',
        bLangs: '6 languages',
        privTitle: ['No cloud', 'No accounts', 'No telemetry', 'Read-only HA', 'Masked exports', 'Never logs in'],
        newTag: 'New in 1.3 · Plancia',
        newTitle: 'Vedetta right on your dashboard',
        newLead: 'Two native Home Assistant dashboard cards (no Marketplace needed) plus the live Flows radar introduced in 1.2.',
        cardsTitle: 'Two cards, no Marketplace',
        cardsDesc: 'Vedetta overview (online, offline, networks, new devices, latency, latest events) and Vedetta radar. Restart Home Assistant once and press Add under Discovered.',
        cardsLink: 'Dashboard cards guide →',
        flowsTitle: 'Live Flows (1.2)',
        flowsDesc: 'Watch Vedetta work on a radar divided by network: every question sent out and every answer coming back.',
        flowsLink: 'How Vedetta works →',
        diffTitle: 'Concrete facts, no guesswork',
        diffLead: 'Every claim maps directly to verifiable behavior in the codebase and documentation.',
        diffs: [
          ['Shows its work', 'Every name comes with its clues and a certainty bar. Doubt stays doubt instead of guessing.', `${p}/guides/recognition/`, 'Recognition'],
          ['Follows the device, not the IP', 'Each card tracks the MAC address. Sleeping phones and Wi-Fi power saving stay recognized and online.', `${p}/start/how-it-works/`, 'How it works'],
          ['Sees past the router (VLANs)', 'Track up to 16 subnets and VLANs behind your router every 15 minutes, with optional read-only SNMP.', `${p}/guides/networks/`, 'Networks & VLANs'],
          ['Tells your phone', 'Alerts when a device leaves or returns, quiet hours, and one single alert if an entire network goes down.', `${p}/home-assistant/blueprints/`, 'Blueprints'],
          ['Network doctor', 'Spots duplicate addresses, shared outages, repeat restarts, and slower gateway responses.', `${p}/guides/network-doctor/`, 'Network doctor'],
          ['Watches, never touches', 'Never logs in, never tries passwords, never controls a device. Everything stays inside your home.', `${p}/reference/privacy/`, 'Privacy & permissions'],
        ],
        seeTitle: 'Try it in 30 seconds',
        seeLead: 'Light or dark, tiles or list, desktop or phone. Explore 46 household devices right in your browser.',
        seeCap: 'Interactive offline demo (46 invented devices, nothing to install)',
        testTitle: 'Tested before every release',
        testLead: 'Automated tests, virtual LAN scenarios, real-network replays, and signed GitHub container images.',
        testLink: 'How Vedetta is tested →',
        exportTag: 'Privacy & reporting',
        exportTitle: 'Masked & encrypted exports before leaving your machine',
        exportDesc: 'Need to report a misidentified device? Menu → Export for analysis masks IPs, private MACs, names, emails, and secrets before building the file, then seals it with the author’s public key — safe even on a public GitHub issue.',
        exportBtn: 'Read the export guide →',
        exportMeta: 'Public key fingerprint: 84ba-bfcc-4706-163d · Nothing is sent automatically',
        installTitle: 'Install in a few minutes',
        installLead: 'Use the Home Assistant App store (OS / Supervised) or Docker Compose for Home Assistant Container.',
        haAppTitle: 'Home Assistant App',
        haSteps: [
          'Add the repository using the button below (or manually: https://github.com/Sived80/vedetta).',
          'Find Vedetta in the App store and press Install.',
          'Press Start, then Scan network — give it 24–48 hours to learn your devices.',
        ],
        haLink: 'Step-by-step guide →',
        dockerTitle: 'Docker Compose',
        dockerLink: 'Full Docker guide →',
        guidesTitle: 'Documentation hub',
        guidesLead: 'Organized by task with instant offline search (Ctrl+K) — zero external services.',
        guides: [
          ['Installation', 'Home Assistant OS / Supervised setup and permissions.', `${p}/start/installation/`],
          ['First 24–48 hours', 'What to expect right after installing.', `${p}/start/first-run/`],
          ['Docker Compose', 'Container setup, own login, and automatic cards.', `${p}/docker/`],
          ['Dashboard cards (1.3)', 'Overview and Radar cards without Marketplace.', `${p}/home-assistant/dashboard-cards/`],
          ['Blueprints & automations', 'One-click import notifications for HA.', `${p}/home-assistant/blueprints/`],
          ['Export & encrypted reports', 'Safe developer reports and personal ZIP/CSV exports.', `${p}/guides/export/`],
          ['Networks & VLANs', 'Monitor subnets and VLANs behind your router.', `${p}/guides/networks/`],
          ['Device recognition', 'Weak clues weighed together, all rules open.', `${p}/guides/recognition/`],
          ['License & notices', 'GPL-3.0-only, NOTICE, MIT contributions & third-party.', `${p}/reference/license/`],
        ],
        openSourceNote: 'Found a wrong or unknown device? Every report helps improve recognition for everyone.',
        reportBtn: 'Report a device',
      };
  }
}
