import type { SiteLang } from './landing-copy';

export interface HomeExtras {
  trustItems: Array<{ label: string; sub: string; href: string }>;
  contribTag: string;
  contribTitle: string;
  contribLead: string;
  langTitle: string;
  langDesc: string;
  langChips: string[];
  langNote: string;
  langCta1: string;
  langCta2: string;
  codeTitle: string;
  codeDesc: string;
  codeChips: string[];
  codeNote: string;
  codeCta1: string;
  codeCta2: string;
  starText: string;
  starBtn: string;
  watchBtn: string;
  copyBtn: string;
  copiedBtn: string;
  repoUrlLabel: string;
  faqTag: string;
  faqTitle: string;
  faqLead: string;
  faqs: Array<[string, string]>;
}

export function getHomeExtras(lang: SiteLang, p: string): HomeExtras {
  const baseTrust = [
    {
      label: 'OpenSSF Scorecard',
      sub: 'scorecard.dev',
      href: 'https://scorecard.dev/viewer/?uri=github.com/Sived80/vedetta',
    },
    {
      label: 'OpenSSF Best Practices',
      sub: '#18044',
      href: 'https://www.bestpractices.dev/projects/18044',
    },
    {
      label: 'SLSA signed images',
      sub: 'amd64 · aarch64',
      href: 'https://github.com/Sived80/vedetta/releases',
    },
    {
      label: 'CodeQL & Dependabot',
      sub: 'GitHub Actions',
      href: 'https://github.com/Sived80/vedetta/actions',
    },
  ];

  switch (lang) {
    case 'it':
      return {
        trustItems: baseTrust,
        contribTag: 'Collabora su GitHub',
        contribTitle: 'Unisciti ai collaboratori',
        contribLead:
          'Vedetta cresce grazie a chi traduce l’interfaccia, segnala dispositivi reali e aiuta a mantenere pulito il codice.',
        langTitle: 'Lingue e traduzioni',
        langDesc:
          'Aggiungere o migliorare una lingua non richiede codice: basta copiare la cartella en in vedetta/app/locales/ e aprire una Pull Request su GitHub.',
        langChips: ['en · English', 'it · Italiano', 'de · Deutsch', 'cs · Čeština', 'fr · Français', 'ru · Русский'],
        langNote: 'Grazie ai traduttori in NOTICE: h202, hruba202 (cs), Laurent JR (fr), pcmaster4u (ru).',
        langCta1: 'Come aggiungere una lingua →',
        langCta2: 'PR traduzioni su GitHub',
        codeTitle: 'Manutenzione codice e prove',
        codeDesc:
          'Servono occhi attenti per bug, nuovi indizi di riconoscimento, documentazione, revisione Pull Request e prove su reti vere o con la LAN virtuale.',
        codeChips: ['Python · FastAPI', 'JS vanilla (ES)', '400+ test', 'LAN virtuale'],
        codeNote: 'Licenza GPL-3.0-only + NOTICE. Le segnalazioni di sicurezza vanno in SECURITY.md.',
        codeCta1: 'Guida ai contributi →',
        codeCta2: 'Apri issue / PR',
        starText: 'Ti riconosce bene i dispositivi? Una stella aiuta altri a trovarla.',
        starBtn: '⭐ Stella su GitHub',
        watchBtn: 'Segui i rilasci',
        copyBtn: 'Copia',
        copiedBtn: 'Copiato!',
        repoUrlLabel: 'URL repository per Home Assistant:',
        faqTag: 'Domande frequenti',
        faqTitle: 'Prima di installarla',
        faqLead: 'Le 5 risposte veloci alle domande più comuni di chi scopre Vedetta.',
        faqs: [
          ['Serve il Marketplace (ex HACS) per Vedetta o le card 1.3?', 'No. Vedetta si installa come app nativa di Home Assistant e dalla 1.3.0 installa da sola le due card dashboard (overview e radar): basta riavviare Home Assistant una volta e premere Aggiungi tra i Rilevati. Da Home Assistant 2026.11 il vecchio HACS è integrato come Marketplace in Impostazioni → Marketplace, e Vedetta non richiede nemmeno quello.'],
          ['Invia dati nel cloud o richiede un account?', 'No. Tutto gira in locale dentro casa tua: zero cloud, zero account, zero telemetria. Anche gli export “Per lo sviluppatore” vengono mascherati e cifrati prima della creazione e non vengono mai inviati da soli.'],
          ['Funziona anche con Home Assistant Container / Docker?', 'Sì. Con il file docker-compose.yml ufficiale puoi eseguire la stessa app con un accesso protetto da password propria, immagini firmate e collegamento opzionale alle card dashboard.'],
          ['Perché appena installata alcuni dispositivi sono “Generici”?', 'Vedetta impara osservando il traffico reale (mDNS, DHCP, ricerca approfondita notturna e registri HA). Dai 24–48 ore prima di giudicare i nomi: se un dispositivo resta sbagliato, usa Export per l’analisi → Per lo sviluppatore.'],
          ['Fa scansioni invasive o prova password sui dispositivi?', 'Mai. Vedetta osserva soltanto: non effettua login, non prova credenziali e non comanda stampanti, relè o PLC. I livelli di ricerca si scelgono in base al rischio che desideri.'],
        ],
      };

    case 'de':
      return {
        trustItems: baseTrust,
        contribTag: 'Auf GitHub mitwirken',
        contribTitle: 'Werde Teil der Mitwirkenden',
        contribLead:
          'Vedetta wächst dank Menschen, die Sprachen pflegen, echte Geräte melden und bei Code und Tests helfen.',
        langTitle: 'Sprachen & Übersetzungen',
        langDesc:
          'Eine Sprache hinzuzufügen oder zu pflegen braucht keinen Code: Ordner en in vedetta/app/locales/ kopieren und eine Pull Request auf GitHub öffnen.',
        langChips: ['en · English', 'it · Italiano', 'de · Deutsch', 'cs · Čeština', 'fr · Français', 'ru · Русский'],
        langNote: 'Danke an die Übersetzer in NOTICE: h202, hruba202 (cs), Laurent JR (fr), pcmaster4u (ru).',
        langCta1: 'Sprache hinzufügen →',
        langCta2: 'PRs auf GitHub',
        codeTitle: 'Code-Pflege & Tests',
        codeDesc:
          'Hilfe willkommen bei Fehlerkorrekturen, Erkennungshinweisen, Dokumentation, Code-Reviews und Tests in echten Netzen oder im virtuellen LAN.',
        codeChips: ['Python · FastAPI', 'Vanilla JS (ES)', '400+ Tests', 'Virtuelles LAN'],
        codeNote: 'Lizenz GPL-3.0-only + NOTICE. Sicherheitsmeldungen siehe SECURITY.md.',
        codeCta1: 'Entwicklungs-Guide →',
        codeCta2: 'Issues & PRs',
        starText: 'Erkennt deine Geräte zuverlässig? Ein Stern hilft anderen, Vedetta zu finden.',
        starBtn: '⭐ Stern auf GitHub',
        watchBtn: 'Releases folgen',
        copyBtn: 'Kopieren',
        copiedBtn: 'Kopiert!',
        repoUrlLabel: 'Repository-URL für Home Assistant:',
        faqTag: 'Häufige Fragen',
        faqTitle: 'Vor der Installation',
        faqLead: 'Die 5 wichtigsten Antworten auf einen Blick.',
        faqs: [
          ['Wird der Marketplace (ehemals HACS) benötigt?', 'Nein. Vedetta ist eine native Home Assistant App und installiert ab 1.3.0 beide Dashboard-Karten direkt — ohne den seit HA 2026.11 integrierten Marketplace.'],
          ['Gehen Daten in die Cloud?', 'Nein. 100 % lokal, keine Cloud, kein Konto, keine Telemetrie. Exporte für den Entwickler werden vorher maskiert und verschlüsselt.'],
          ['Läuft Vedetta mit Home Assistant Container / Docker?', 'Ja, mit der offiziellen docker-compose.yml, eigenem Login und signierten Images.'],
          ['Warum sind manche Geräte am ersten Tag „Generisch“?', 'Vedetta lernt passiv über 24–48 Stunden (mDNS, DHCP, nächtliche Tiefensuche). Danach sind die Namen deutlich genauer.'],
          ['Probiert Vedetta Passwörter oder steuert Geräte?', 'Niemals. Sie beobachtet nur und meldet sich nirgendwo an.'],
        ],
      };

    case 'cs':
      return {
        trustItems: baseTrust,
        contribTag: 'Spolupráce na GitHubu',
        contribTitle: 'Připojte se ke spolupracovníkům',
        contribLead:
          'Vedetta roste díky lidem, kteří překládají rozhraní, hlásí skutečná zařízení a pomáhají s údržbou kódu.',
        langTitle: 'Jazyky a překlady',
        langDesc:
          'Přidání nebo úprava jazyka nevyžaduje programování: stačí zkopírovat složku en ve vedetta/app/locales/ a otevřít Pull Request na GitHubu.',
        langChips: ['en · English', 'it · Italiano', 'de · Deutsch', 'cs · Čeština', 'fr · Français', 'ru · Русский'],
        langNote: 'Děkujeme překladatelům v NOTICE: h202, hruba202 (cs), Laurent JR (fr), pcmaster4u (ru).',
        langCta1: 'Jak přidat jazyk →',
        langCta2: 'PR na GitHubu',
        codeTitle: 'Údržba kódu a testy',
        codeDesc:
          'Pomoc se vždy hodí při opravách chyb, nových indiciích rozpoznávání, dokumentaci, revizi PR a testování.',
        codeChips: ['Python · FastAPI', 'Vanilla JS (ES)', '400+ testů', 'Virtuální LAN'],
        codeNote: 'Licence GPL-3.0-only + NOTICE. Bezpečnostní hlášení přes SECURITY.md.',
        codeCta1: 'Průvodce vývojem →',
        codeCta2: 'Issues & PRs',
        starText: 'Rozpoznává vaše zařízení správně? Hvězdička pomůže ostatním.',
        starBtn: '⭐ Hvězdička na GitHubu',
        watchBtn: 'Sledovat vydání',
        copyBtn: 'Kopírovat',
        copiedBtn: 'Zkopírováno!',
        repoUrlLabel: 'URL repozitáře pro Home Assistant:',
        faqTag: 'Časté dotazy',
        faqTitle: 'Než začnete',
        faqLead: 'Pět rychlých odpovědí na nejčastější otázky.',
        faqs: [
          ['Je potřeba Marketplace (dříve HACS)?', 'Ne. Ani pro dvě karty dashboardu přidané ve verzi 1.3.0 — vše se nastaví bez něj.'],
          ['Posílá data do cloudu?', 'Ne. Vše běží lokálně bez účtu a telemetrie. Exporty pro vývojáře jsou předem maskované a šifrované.'],
          ['Funguje i s Home Assistant Container / Docker?', 'Ano, s oficiálním docker-compose.yml a vlastním přihlášením.'],
          ['Proč jsou první den některá zařízení obecná?', 'Vedetta se učí z provozu během 24–48 hodin.'],
          ['Zkouší hesla nebo něco ovládá?', 'Nikdy. Pouze pozoruje.'],
        ],
      };

    case 'fr':
      return {
        trustItems: baseTrust,
        contribTag: 'Contribuer sur GitHub',
        contribTitle: 'Rejoindre les contributeurs',
        contribLead:
          'Vedetta progresse grâce à celles et ceux qui maintiennent les langues, signalent des appareils réels et aident à entretenir le code.',
        langTitle: 'Langues et traductions',
        langDesc:
          'Ajouter ou améliorer une langue ne demande aucun code : copiez le dossier en dans vedetta/app/locales/ et ouvrez une Pull Request sur GitHub.',
        langChips: ['en · English', 'it · Italiano', 'de · Deutsch', 'cs · Čeština', 'fr · Français', 'ru · Русский'],
        langNote: 'Merci aux traducteurs cités dans NOTICE : h202, hruba202 (cs), Laurent JR (fr), pcmaster4u (ru).',
        langCta1: 'Ajouter une langue →',
        langCta2: 'PRs sur GitHub',
        codeTitle: 'Maintenance du code & tests',
        codeDesc:
          'Toute aide est bienvenue : corrections de bugs, indices de reconnaissance, documentation, relecture de PR et essais sur LAN virtuel.',
        codeChips: ['Python · FastAPI', 'JS vanilla (ES)', '400+ tests', 'LAN virtuel'],
        codeNote: 'Licence GPL-3.0-only + NOTICE. Failles de sécurité via SECURITY.md.',
        codeCta1: 'Guide de développement →',
        codeCta2: 'Issues & PRs',
        starText: 'Vedetta reconnaît bien vos appareils ? Une étoile aide d’autres à la découvrir.',
        starBtn: '⭐ Étoile sur GitHub',
        watchBtn: 'Suivre les versions',
        copyBtn: 'Copier',
        copiedBtn: 'Copié !',
        repoUrlLabel: 'URL du dépôt pour Home Assistant :',
        faqTag: 'Questions fréquentes',
        faqTitle: 'Avant d’installer',
        faqLead: '5 réponses directes aux questions les plus courantes.',
        faqs: [
          ['Faut-il le Marketplace (anciennement HACS) ?', 'Non, même pas pour les deux cartes du tableau de bord intégrées depuis la 1.3.0.'],
          ['Des données partent-elles dans le cloud ?', 'Non. 100 % local, sans compte ni télémétrie. Les exports développeur sont masqués et chiffrés avant création.'],
          ['Compatible Home Assistant Container / Docker ?', 'Oui, via docker-compose.yml avec connexion dédiée et images signées.'],
          ['Pourquoi certains appareils sont-ils « génériques » au début ?', 'Laissez 24 à 48 h à Vedetta pour observer le trafic réseau normal.'],
          ['Teste-t-elle des mots de passe ?', 'Jamais. Elle observe uniquement et ne commande aucun appareil.'],
        ],
      };

    case 'ru':
      return {
        trustItems: baseTrust,
        contribTag: 'Участие на GitHub',
        contribTitle: 'Присоединяйтесь к участникам',
        contribLead:
          'Vedetta развивается благодаря тем, кто поддерживает переводы, сообщает о реальных устройствах и помогает поддерживать код.',
        langTitle: 'Языки и переводы',
        langDesc:
          'Добавить или обновить язык можно без программирования: скопируйте папку en в vedetta/app/locales/ и откройте Pull Request на GitHub.',
        langChips: ['en · English', 'it · Italiano', 'de · Deutsch', 'cs · Čeština', 'fr · Français', 'ru · Русский'],
        langNote: 'Спасибо переводчикам из NOTICE: h202, hruba202 (cs), Laurent JR (fr), pcmaster4u (ru).',
        langCta1: 'Как добавить язык →',
        langCta2: 'PR на GitHub',
        codeTitle: 'Поддержка кода и тесты',
        codeDesc:
          'Помощь нужна в исправлении ошибок, новых признаках устройств, документации, ревью PR и тестах в виртуальной LAN.',
        codeChips: ['Python · FastAPI', 'Vanilla JS (ES)', '400+ тестов', 'Виртуальная LAN'],
        codeNote: 'Лицензия GPL-3.0-only + NOTICE. Вопросы безопасности — через SECURITY.md.',
        codeCta1: 'Руководство разработчика →',
        codeCta2: 'Issues и PR',
        starText: 'Хорошо определяет устройства? Звезда на GitHub помогает другим найти проект.',
        starBtn: '⭐ Звезда на GitHub',
        watchBtn: 'Следить за релизами',
        copyBtn: 'Копировать',
        copiedBtn: 'Скопировано!',
        repoUrlLabel: 'URL репозитория для Home Assistant:',
        faqTag: 'Частые вопросы',
        faqTitle: 'Перед установкой',
        faqLead: '5 коротких ответов на главные вопросы.',
        faqs: [
          ['Нужен ли Marketplace (ранее HACS)?', 'Нет — даже для двух встроенных карточек панели в версии 1.3.0.'],
          ['Отправляются ли данные в облако?', 'Нет. Всё работает локально, без аккаунта и телеметрии. Экспорт для разработчика маскируется и шифруется до создания файла.'],
          ['Работает ли с Home Assistant Container / Docker?', 'Да, через официальный docker-compose.yml со своим входом и подписанными образами.'],
          ['Почему в первый день часть устройств «Общие»?', 'Дайте Vedetta 24–48 часов на наблюдение за трафиком сети.'],
          ['Подбирает ли она пароли или управляет устройствами?', 'Никогда. Она только наблюдает.'],
        ],
      };

    default:
      return {
        trustItems: baseTrust,
        contribTag: 'Collaborate on GitHub',
        contribTitle: 'Join the contributors',
        contribLead:
          'Vedetta grows thanks to people who maintain languages, report real devices, and help keep the code and tests sharp.',
        langTitle: 'Languages & translations',
        langDesc:
          'Adding or refining a language requires zero code: copy the en folder inside vedetta/app/locales/ and open a Pull Request on GitHub.',
        langChips: ['en · English', 'it · Italiano', 'de · Deutsch', 'cs · Čeština', 'fr · Français', 'ru · Русский'],
        langNote: 'Thanks to the translators listed in NOTICE: h202, hruba202 (cs), Laurent JR (fr), pcmaster4u (ru).',
        langCta1: 'How to add a language →',
        langCta2: 'Translation PRs on GitHub',
        codeTitle: 'Code maintenance & testing',
        codeDesc:
          'Help is welcome on bug fixes, recognition clues, docs, Pull Request reviews, and testing on real networks or the virtual LAN simulator.',
        codeChips: ['Python · FastAPI', 'Vanilla JS (ES)', '400+ tests', 'Virtual LAN'],
        codeNote: 'Licensed under GPL-3.0-only + NOTICE. Security reports go through SECURITY.md.',
        codeCta1: 'Development guide →',
        codeCta2: 'Open issues / PRs',
        starText: 'Names your devices right? A star helps others find Vedetta.',
        starBtn: '⭐ Star on GitHub',
        watchBtn: 'Watch releases',
        copyBtn: 'Copy',
        copiedBtn: 'Copied!',
        repoUrlLabel: 'Home Assistant repository URL:',
        faqTag: 'FAQ',
        faqTitle: 'Before you install',
        faqLead: 'Five quick answers to the most common questions.',
        faqs: [
          ['Do I need the Marketplace (formerly HACS)?', 'No. Vedetta installs as a native Home Assistant app, and from 1.3.0 it installs both dashboard cards (overview and radar) automatically — restart HA once and press Add under Discovered. Since Home Assistant 2026.11, HACS became the built-in Marketplace, and Vedetta needs neither.'],
          ['Does anything leave my network or require an account?', 'No. Everything stays local: zero cloud, zero accounts, zero telemetry. Even “For the developer” diagnostic exports are masked and encrypted before creation and never sent automatically.'],
          ['Does it work with Home Assistant Container / Docker?', 'Yes. Use the official docker-compose.yml to run the same app with its own login, signed multi-arch images, and optional dashboard cards setup.'],
          ['Why are some devices “Generic” on day one?', 'Vedetta learns passively from mDNS, DHCP, the nightly deep search, and HA registries. Give it 24–48 hours before judging names — if one stays wrong, attach a masked export to a GitHub issue.'],
          ['Does it ever try passwords or control devices?', 'Never. Vedetta only watches: it never logs into devices, never tests credentials, and never commands printers, relays, or PLCs. You pick the search level and risk.'],
        ],
      };
  }
}
