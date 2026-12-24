import type { SiteLang } from './landing-copy';

export type ThemeKey = 'safety' | 'history' | 'sources' | 'ha' | 'views' | 'docker' | 'ideas';
export type Priority = 'high' | 'medium' | 'later';
export type Complexity = 'S' | 'M' | 'L';

export interface ShippedMilestone {
  version: string;
  codename: string;
  date: string;
  current?: boolean;
  chips: string[];
  detail: string;
}

export interface PlannedItem {
  theme: ThemeKey;
  title: string;
  detail: string;
  priority: Priority;
  complexity: Complexity;
  ref?: string;
  mode?: 'passive' | 'opt-in' | 'read-only' | 'local';
}

export const SHIPPED_MILESTONES: ShippedMilestone[] = [
  {
    version: '1.3.x',
    codename: 'Plancia',
    date: '20–24 Dec 2026',
    current: true,
    detail: 'Vedetta right on your Home Assistant dashboard, smarter alerts, and smoother Docker setup.',
    chips: ['2 HA cards (no Marketplace)', 'HA theme sync', 'Network outage alert', 'Quiet time', 'Wi-Fi power save fix', 'English logs', 'Separate cards app'],
  },
  {
    version: '1.2.x',
    codename: 'Sestante',
    date: '6–12 Dec 2026',
    detail: 'Watch Vedetta work live, annotate devices, and scale up to 16 networks.',
    chips: ['Live Flows radar', 'Device notes', 'Custom URLs', '"Don’t touch" switch', 'Up to 16 networks', 'NET_RAW fix'],
  },
  {
    version: '1.1.x',
    codename: 'Approdo',
    date: '28 Nov–5 Dec 2026',
    detail: 'Standalone Docker edition, MAC-based card identity, Russian language, and GPL-3.0.',
    chips: ['Docker + login', 'Card follows MAC', 'Russian (ru)', 'Unified settings', 'Security rating 7', 'GPL-3.0'],
  },
  {
    version: '1.0.x',
    codename: 'Orizzonte',
    date: '20–26 Nov 2026',
    detail: 'VLAN monitoring behind the router, mobile alerts, blueprints, and 30-day memory.',
    chips: ['VLANs / subnets', 'Phone alerts', 'Blueprints', '30-day memory', 'CSV / JSON export', 'French (fr)'],
  },
  {
    version: '0.12–0.13',
    codename: 'Sigillo / Ascolto',
    date: '5–7 Nov 2026',
    detail: 'Verifiable supply chain with signed images and broader network compatibility.',
    chips: ['Signed images (SLSA)', 'Cameras group', 'Reverse proxy (#48)', 'Large subnets /8 /16'],
  },
  {
    version: '0.11.0',
    codename: 'Polso',
    date: '4 Nov 2026',
    detail: 'Health diagnostics unlocked for everyone with tighter Supervisor access.',
    chips: ['Network doctor', 'Custom night hour', 'Supervisor-only ingress'],
  },
  {
    version: '0.7–0.10',
    codename: 'Lente → Ponte',
    date: '13–30 Oct 2026',
    detail: 'Read-only transparency Lens, HA-only remote devices, and German translation.',
    chips: ['Lens (read-only)', 'HA-only devices', 'German (de)', 'Network card redesign'],
  },
  {
    version: '0.1–0.6',
    codename: 'Foundations',
    date: '2–11 Oct 2026',
    detail: 'First HA app, multi-clue recognition engine, encrypted report export, and Czech.',
    chips: ['First HA app', 'MQTT sharing', 'Clue-family engine', 'Encrypted export', 'Czech (cs)'],
  },
];

export const THEMES: Record<ThemeKey, { icon: string; color: string; label: Record<SiteLang, string> }> = {
  safety: {
    icon: '🛡️',
    color: '#2dd4bf',
    label: { en: 'Safety', it: 'Sicurezza', de: 'Sicherheit', cs: 'Bezpečnost', fr: 'Sécurité', ru: 'Безопасность' },
  },
  history: {
    icon: '🕰️',
    color: '#38bdf8',
    label: { en: 'History', it: 'Storico', de: 'Verlauf', cs: 'Historie', fr: 'Historique', ru: 'История' },
  },
  sources: {
    icon: '📡',
    color: '#9b8cff',
    label: { en: 'Data sources', it: 'Fonti locali', de: 'Datenquellen', cs: 'Zdroje dat', fr: 'Sources', ru: 'Источники' },
  },
  ha: {
    icon: '🏠',
    color: '#40d89f',
    label: { en: 'Home Assistant', it: 'Home Assistant', de: 'Home Assistant', cs: 'Home Assistant', fr: 'Home Assistant', ru: 'Home Assistant' },
  },
  views: {
    icon: '🖼️',
    color: '#ff9800',
    label: { en: 'Views', it: 'Viste', de: 'Ansichten', cs: 'Pohledy', fr: 'Vues', ru: 'Виды' },
  },
  docker: {
    icon: '🐳',
    color: '#0ea5e9',
    label: { en: 'Docker', it: 'Docker', de: 'Docker', cs: 'Docker', fr: 'Docker', ru: 'Docker' },
  },
  ideas: {
    icon: '💡',
    color: '#ffc850',
    label: { en: 'Ideas', it: 'Idee', de: 'Ideen', cs: 'Nápady', fr: 'Idées', ru: 'Идеи' },
  },
};

// All 34 real planned items from origin/main:docs/ROADMAP.md (no invented features).
export const PLANNED_ITEMS: PlannedItem[] = [
  // Safety (10)
  { theme: 'safety', title: 'Radar of new devices', detail: '“3 new since your last visit” with it’s mine / ignore actions', priority: 'high', complexity: 'M', mode: 'passive' },
  { theme: 'safety', title: 'Clear-text services check', detail: 'Flags telnet, FTP, and SMB1 with severity per port', priority: 'high', complexity: 'S', mode: 'passive' },
  { theme: 'safety', title: 'Passive network anomalies', detail: 'Second DHCP server or a MAC changing IP unexpectedly', priority: 'high', complexity: 'M', mode: 'passive' },
  { theme: 'safety', title: 'Explained, actionable alerts', detail: 'Every alert says why, what to do, and “this is normal for me”', priority: 'high', complexity: 'M', mode: 'local' },
  { theme: 'safety', title: 'IP changes over time', detail: 'Track address moves per device without false alarms', priority: 'medium', complexity: 'S', mode: 'passive' },
  { theme: 'safety', title: 'Public network health formula', detail: 'Single explained indicator built from open findings', priority: 'medium', complexity: 'M', mode: 'read-only' },
  { theme: 'safety', title: 'TLS certificate expiry', detail: 'Warn before expiry; self-signed shown as info only', priority: 'medium', complexity: 'S', mode: 'passive' },
  { theme: 'safety', title: 'UPnP / IGD exposed ports', detail: 'List devices with ports forwarded to the Internet', priority: 'medium', complexity: 'M', mode: 'read-only' },
  { theme: 'safety', title: 'Cloning repeater role', detail: 'Detect one MAC answering for many IP addresses', priority: 'medium', complexity: 'S', mode: 'passive' },
  { theme: 'safety', title: 'Concurrency ceiling', detail: 'Cap simultaneous checks for very large inventories', priority: 'medium', complexity: 'M', mode: 'local' },

  // History (5)
  { theme: 'history', title: 'Event timeline', detail: 'Arrivals, departures, IP and port changes in order', priority: 'high', complexity: 'M', mode: 'local' },
  { theme: 'history', title: '90-bar status strips', detail: 'Worst-case daily bars paired with latency sparklines', priority: 'high', complexity: 'M', mode: 'local' },
  { theme: 'history', title: 'Before / after scan diff', detail: 'Compare two scans side by side without losing history', priority: 'medium', complexity: 'M', mode: 'local' },
  { theme: 'history', title: 'Presence heatmap (7×24)', detail: 'Weekly activity grid — strictly local and opt-in', priority: 'medium', complexity: 'M', mode: 'opt-in' },
  { theme: 'history', title: 'Time machine snapshots', detail: 'Point-in-time inventory snapshots and diffs', priority: 'later', complexity: 'L', mode: 'local' },

  // Local data sources (4)
  { theme: 'sources', title: 'Extended HA registry clues', detail: 'Zigbee, Matter, BLE: model, firmware, repeater, signal', priority: 'high', complexity: 'M', mode: 'read-only' },
  { theme: 'sources', title: 'Extended mDNS clues', detail: 'IPP printers, HomeKit category, Matter/Thread metadata', priority: 'medium', complexity: 'M', mode: 'passive' },
  { theme: 'sources', title: 'Light service labels', detail: 'SSH/FTP/SMTP banners, favicon hash, ONVIF serial', priority: 'medium', complexity: 'S', mode: 'passive' },
  { theme: 'sources', title: 'Extra passive listeners', detail: 'LLDP, NetBIOS, WS-Discovery, IPv6 (NDP / DHCPv6)', priority: 'medium', complexity: 'L', mode: 'passive' },

  // Home Assistant (4)
  { theme: 'ha', title: '“Also in HA as …” link', detail: 'Cross-reference matching Home Assistant entities on each card', priority: 'high', complexity: 'M', mode: 'read-only' },
  { theme: 'ha', title: 'More aggregate sensors', detail: 'New today, unknown count, and summary states', priority: 'medium', complexity: 'S', mode: 'read-only' },
  { theme: 'ha', title: 'Weekly digest notification', detail: 'Concise weekly summary delivered through HA notify', priority: 'medium', complexity: 'S', mode: 'opt-in' },
  { theme: 'ha', title: 'Repairs & custom integration', detail: 'Native HA Repairs entries and dedicated integration', priority: 'later', complexity: 'L' },

  // Views (3)
  { theme: 'views', title: 'Screenshot mode & first-run', detail: 'Masks MAC/IP safely for sharing, plus guided start screen', priority: 'high', complexity: 'S', mode: 'local' },
  { theme: 'views', title: 'Per-room view (HA areas)', detail: 'Group devices by Home Assistant room / area', priority: 'medium', complexity: 'M', mode: 'read-only' },
  { theme: 'views', title: 'Certain-links topology map', detail: 'Network graph displaying only verified links', priority: 'later', complexity: 'L', mode: 'passive' },

  // Docker (1)
  { theme: 'docker', title: 'Read-only API token', detail: 'Scoped token for external scripts and dashboards', priority: 'high', complexity: 'S', ref: '#80', mode: 'read-only' },

  // Ideas (7)
  { theme: 'ideas', title: 'Markdown inventory export', detail: 'Export your device list as a clean Markdown table', priority: 'medium', complexity: 'S', mode: 'local' },
  { theme: 'ideas', title: 'Apply choice to similar devices', detail: 'Match by name pattern, MAC prefix, and open ports', priority: 'medium', complexity: 'M', mode: 'local' },
  { theme: 'ideas', title: 'Device identity card', detail: 'First/last seen, notes, room, and warranty date', priority: 'medium', complexity: 'M', mode: 'local' },
  { theme: 'ideas', title: 'Repeater impact check', detail: '“If this repeater drops, who disappears?”', priority: 'medium', complexity: 'L', mode: 'read-only' },
  { theme: 'ideas', title: '“Ask Vedetta” via Assist', detail: 'Fixed Home Assistant Assist sentences — no LLM', priority: 'later', complexity: 'L', mode: 'local' },
  { theme: 'ideas', title: 'Shareable signature packs', detail: 'Offline, auditable device signature bundles', priority: 'later', complexity: 'L', mode: 'opt-in' },
  { theme: 'ideas', title: 'One card per MAC on shared IP', detail: 'For devices taking turns on one address (console / laptop)', priority: 'later', complexity: 'L' },
];

export const IT_SHIPPED: Record<string, { detail: string; chips: string[] }> = {
  '1.3.x': {
    detail: 'Vedetta direttamente sulla dashboard di Home Assistant, avvisi più intelligenti e Docker semplificato.',
    chips: ['2 card HA (no Marketplace)', 'Tema HA', 'Avviso rete giù', 'Ore di quiete', 'Fix risparmio Wi-Fi', 'Log in inglese', 'App card separata'],
  },
  '1.2.x': {
    detail: 'Guarda Vedetta lavorare dal vivo, annota i dispositivi e gestisci fino a 16 reti.',
    chips: ['Radar Flussi live', 'Note dispositivo', 'URL personalizzati', 'Tasto «Non toccare»', 'Fino a 16 reti', 'Fix NET_RAW'],
  },
  '1.1.x': {
    detail: 'Edizione Docker indipendente, schede ancorate al MAC, lingua russa e licenza GPL-3.0.',
    chips: ['Docker + login', 'Scheda segue MAC', 'Russo (ru)', 'Impostazioni unite', 'Sicurezza 7', 'GPL-3.0'],
  },
  '1.0.x': {
    detail: 'Monitoraggio VLAN dietro il router, avvisi sul telefono, blueprint e 30 giorni di storico.',
    chips: ['VLAN / sottoreti', 'Avvisi telefono', 'Blueprint', 'Memoria 30 giorni', 'Export CSV / JSON', 'Francese (fr)'],
  },
  '0.12–0.13': {
    detail: 'Immagini firmate verificabili e compatibilità estesa sulle reti grandi.',
    chips: ['Immagini firmate (SLSA)', 'Gruppo Telecamere', 'Reverse proxy (#48)', 'Reti /8 /16'],
  },
  '0.11.0': {
    detail: 'Dottore di rete aperto a tutti e accesso più stretto dal Supervisor.',
    chips: ['Dottore di rete', 'Ora notturna scelta', 'Ingress solo Supervisor'],
  },
  '0.7–0.10': {
    detail: 'Vista Lente in sola lettura, dispositivi remoti da HA e traduzione tedesca.',
    chips: ['Lente (sola lettura)', 'Dispositivi solo HA', 'Tedesco (de)', 'Nuova scheda Rete'],
  },
  '0.1–0.6': {
    detail: 'Prima app HA, riconoscimento per famiglie di indizi, export cifrato e lingua ceca.',
    chips: ['Prima app HA', 'Condivisione MQTT', 'Motore indizi', 'Export cifrato', 'Ceco (cs)'],
  },
};

export const IT_PLANNED_DETAILS: Record<string, { title: string; detail: string }> = {
  'Radar of new devices': { title: 'Radar nuovi dispositivi', detail: '«3 nuovi dall’ultima visita» con è mio / ignora' },
  'Clear-text services check': { title: 'Servizi in chiaro (rischio)', detail: 'Segnala telnet, FTP e SMB1 con gravità per porta' },
  'Passive network anomalies': { title: 'Anomalie passive di rete', detail: 'Secondo server DHCP o MAC che cambia IP in modo sospetto' },
  'Explained, actionable alerts': { title: 'Avvisi spiegati e gestibili', detail: 'Ogni avviso dice perché, cosa fare e «per me è normale»' },
  'IP changes over time': { title: 'Cambi di IP nel tempo', detail: 'Traccia gli spostamenti di indirizzo senza falsi allarmi' },
  'Public network health formula': { title: 'Indicatore salute trasparente', detail: 'Un solo valore con formula pubblica e spiegata' },
  'TLS certificate expiry': { title: 'Scadenza certificati TLS', detail: 'Avviso prima della scadenza (auto-firmati solo informativi)' },
  'UPnP / IGD exposed ports': { title: 'Porte esposte UPnP / IGD', detail: 'Elenca i dispositivi con porte aperte verso Internet' },
  'Cloning repeater role': { title: 'Ruolo ripetitore che clona il MAC', detail: 'Riconosce un solo MAC che risponde per più IP' },
  'Concurrency ceiling': { title: 'Limite controlli simultanei', detail: 'Tetto pratico per inventari molto grandi' },
  'Event timeline': { title: 'Timeline eventi', detail: 'Arrivi, uscite, cambi di IP e porte in ordine' },
  '90-bar status strips': { title: 'Strisce stato 90 barre', detail: 'Caso peggiore giornaliero con grafico latenza' },
  'Before / after scan diff': { title: 'Confronto prima / dopo', detail: 'Confronta due scansioni senza perdere la storia' },
  'Presence heatmap (7×24)': { title: 'Mappa presenze (7×24)', detail: 'Attività settimanale solo locale e su attivazione' },
  'Time machine snapshots': { title: 'Macchina del tempo', detail: 'Istantanee dell’inventario e differenze nel tempo' },
  'Extended HA registry clues': { title: 'Dati estesi registro HA', detail: 'Zigbee, Matter, BLE: modello, firmware, ripetitore, segnale' },
  'Extended mDNS clues': { title: 'Indizi mDNS estesi', detail: 'Stampanti IPP, categoria HomeKit, Matter / Thread' },
  'Light service labels': { title: 'Etichette leggere dei servizi', detail: 'Banner SSH/FTP/SMTP, hash favicon, dati ONVIF' },
  'Extra passive listeners': { title: 'Ascolto passivo aggiuntivo', detail: 'LLDP, NetBIOS, WS-Discovery, IPv6 (NDP / DHCPv6)' },
  '“Also in HA as …” link': { title: 'Collegamento «Anche in HA come…»', detail: 'Richiama sulla scheda le entità Home Assistant corrispondenti' },
  'More aggregate sensors': { title: 'Altri sensori aggregati', detail: 'Nuovi oggi, sconosciuti e riepiloghi stato' },
  'Weekly digest notification': { title: 'Riepilogo settimanale', detail: 'Notifica sintetica inviata tramite Home Assistant' },
  'Repairs & custom integration': { title: 'Repairs e integrazione dedicata', detail: 'Segnalazioni native HA Repairs e integrazione custom' },
  'Screenshot mode & first-run': { title: 'Modalità screenshot e primo avvio', detail: 'Maschera MAC/IP per condividere + schermata iniziale' },
  'Per-room view (HA areas)': { title: 'Vista per stanza (aree HA)', detail: 'Raggruppa i dispositivi per stanza / area di Home Assistant' },
  'Certain-links topology map': { title: 'Mappa topologia (solo link certi)', detail: 'Grafo di rete con i soli collegamenti verificati' },
  'Read-only API token': { title: 'Token API in sola lettura', detail: 'Token dedicato per script e dashboard esterne' },
  'Markdown inventory export': { title: 'Export inventario in Markdown', detail: 'Tabella pulita della lista dispositivi in Markdown' },
  'Apply choice to similar devices': { title: 'Applica scelta ai simili', detail: 'Stesso schema nome, prefisso MAC e porte' },
  'Device identity card': { title: 'Carta d’identità dispositivo', detail: 'Prima/ultima vista, note, stanza e garanzia' },
  'Repeater impact check': { title: 'Impatto caduta ripetitore', detail: '«Se cade questo ripetitore, chi sparisce?»' },
  '“Ask Vedetta” via Assist': { title: '«Chiedi a Vedetta» con Assist', detail: 'Frasi fisse di Home Assistant Assist, senza LLM' },
  'Shareable signature packs': { title: 'Pacchetti firme condivisibili', detail: 'Firme dispositivi offline e verificabili' },
  'One card per MAC on shared IP': { title: 'Una scheda per MAC su IP condiviso', detail: 'Per dispositivi che si alternano sullo stesso IP' },
};

export const ROADMAP_UI: Record<
  SiteLang,
  {
    kpiCurrent: string;
    kpiReleases: string;
    kpiPlanned: string;
    kpiHigh: string;
    tabBoard: string;
    tabShipped: string;
    tabMatrix: string;
    laneHigh: string;
    laneHighSub: string;
    laneMedium: string;
    laneMediumSub: string;
    laneLater: string;
    laneLaterSub: string;
    recentShipped: string;
    nextUp: string;
    themeBreakdown: string;
    matrixHeading: string;
    currentBadge: string;
    all: string;
    complexityLabel: string;
    cS: string;
    cM: string;
    cL: string;
    pHigh: string;
    pMedium: string;
    pLater: string;
    disclaimer: string;
    openFull: string;
    bumpLink: string;
    changelogLink: string;
  }
> = {
  en: {
    kpiCurrent: 'Current release',
    kpiReleases: 'Major milestones',
    kpiPlanned: 'Planned items',
    kpiHigh: 'High priority',
    tabBoard: 'Board (34)',
    tabShipped: 'Shipped',
    tabMatrix: 'Matrix & Stats',
    laneHigh: 'High priority',
    laneHighSub: 'Next candidates',
    laneMedium: 'Medium priority',
    laneMediumSub: 'Planned backlog',
    laneLater: 'Later',
    laneLaterSub: 'Longer horizon',
    recentShipped: 'Shipped · latest milestones',
    nextUp: 'Up next · high priority',
    themeBreakdown: 'Planned share by theme (34 items)',
    matrixHeading: 'Priority × Complexity matrix',
    currentBadge: 'LIVE',
    all: 'All',
    complexityLabel: 'Effort',
    cS: 'S · Small',
    cM: 'M · Medium',
    cL: 'L · Large',
    pHigh: 'High',
    pMedium: 'Medium',
    pLater: 'Later',
    disclaimer: 'Priorities are indicative community guidance (“Later” matches docs/ROADMAP.md). Need an item sooner? Open an issue on GitHub to bump it.',
    openFull: 'Open full interactive Roadmap (Kanban, Timeline & Matrix) →',
    bumpLink: 'Request priority on GitHub →',
    changelogLink: 'Full release archive →',
  },
  it: {
    kpiCurrent: 'Versione attuale',
    kpiReleases: 'Tappe rilasciate',
    kpiPlanned: 'Voci previste',
    kpiHigh: 'Alta priorità',
    tabBoard: 'Kanban (34)',
    tabShipped: 'Già fatto',
    tabMatrix: 'Matrice e Dati',
    laneHigh: 'Alta priorità',
    laneHighSub: 'Prossime candidate',
    laneMedium: 'Priorità media',
    laneMediumSub: 'In coda pianificata',
    laneLater: 'Più avanti',
    laneLaterSub: 'Orizzonte lungo',
    recentShipped: 'Già fatto · ultime tappe',
    nextUp: 'In arrivo · alta priorità',
    themeBreakdown: 'Ripartizione per tema (34 voci)',
    matrixHeading: 'Matrice Priorità × Complessità',
    currentBadge: 'LIVE',
    all: 'Tutte',
    complexityLabel: 'Sforzo',
    cS: 'S · Bassa',
    cM: 'M · Media',
    cL: 'L · Alta',
    pHigh: 'Alta',
    pMedium: 'Media',
    pLater: 'Più avanti',
    disclaimer: 'Le priorità sono indicative («Più avanti» rispecchia docs/ROADMAP.md). Te ne serve una prima? Apri una issue su GitHub per farla salire.',
    openFull: 'Apri la Roadmap completa (Kanban, Timeline e Matrice) →',
    bumpLink: 'Chiedi priorità su GitHub →',
    changelogLink: 'Archivio completo dei rilasci →',
  },
  de: {
    kpiCurrent: 'Aktuelle Version',
    kpiReleases: 'Meilensteine',
    kpiPlanned: 'Geplante Punkte',
    kpiHigh: 'Hohe Priorität',
    tabBoard: 'Board (34)',
    tabShipped: 'Erledigt',
    tabMatrix: 'Matrix & Daten',
    laneHigh: 'Hohe Priorität',
    laneHighSub: 'Nächste Kandidaten',
    laneMedium: 'Mittlere Priorität',
    laneMediumSub: 'Geplanter Backlog',
    laneLater: 'Später',
    laneLaterSub: 'Langfristig',
    recentShipped: 'Erledigt · letzte Meilensteine',
    nextUp: 'Als Nächstes · hohe Priorität',
    themeBreakdown: 'Verteilung nach Thema (34 Punkte)',
    matrixHeading: 'Matrix Priorität × Aufwand',
    currentBadge: 'LIVE',
    all: 'Alle',
    complexityLabel: 'Aufwand',
    cS: 'S · Klein',
    cM: 'M · Mittel',
    cL: 'L · Groß',
    pHigh: 'Hoch',
    pMedium: 'Mittel',
    pLater: 'Später',
    disclaimer: 'Prioritäten sind Richtwerte („Später“ entspricht docs/ROADMAP.md). Issue auf GitHub öffnen, um einen Punkt hochzustufen.',
    openFull: 'Vollständige Roadmap öffnen (Board, Timeline & Matrix) →',
    bumpLink: 'Priorität auf GitHub wünschen →',
    changelogLink: 'Vollständiges Versionsarchiv →',
  },
  cs: {
    kpiCurrent: 'Aktuální verze',
    kpiReleases: 'Milníky',
    kpiPlanned: 'Plánováno',
    kpiHigh: 'Vysoká priorita',
    tabBoard: 'Tabule (34)',
    tabShipped: 'Hotovo',
    tabMatrix: 'Matice a data',
    laneHigh: 'Vysoká priorita',
    laneHighSub: 'Další kandidáti',
    laneMedium: 'Střední priorita',
    laneMediumSub: 'Plánováno',
    laneLater: 'Později',
    laneLaterSub: 'Delší horizont',
    recentShipped: 'Hotovo · poslední milníky',
    nextUp: 'Další · vysoká priorita',
    themeBreakdown: 'Rozdělení podle témat (34)',
    matrixHeading: 'Matice Priorita × Složitost',
    currentBadge: 'LIVE',
    all: 'Vše',
    complexityLabel: 'Složitost',
    cS: 'S · Malá',
    cM: 'M · Střední',
    cL: 'L · Velká',
    pHigh: 'Vysoká',
    pMedium: 'Střední',
    pLater: 'Později',
    disclaimer: 'Priority jsou orientační („Později“ odpovídá docs/ROADMAP.md). Potřebujete něco dříve? Otevřete issue na GitHubu.',
    openFull: 'Otevřít celou Roadmapu (Tabule, Timeline a Matice) →',
    bumpLink: 'Požádat na GitHubu →',
    changelogLink: 'Celý archiv vydání →',
  },
  fr: {
    kpiCurrent: 'Version actuelle',
    kpiReleases: 'Jalons livrés',
    kpiPlanned: 'Prévus',
    kpiHigh: 'Haute priorité',
    tabBoard: 'Tableau (34)',
    tabShipped: 'Réalisé',
    tabMatrix: 'Matrice & stats',
    laneHigh: 'Haute priorité',
    laneHighSub: 'Prochains candidats',
    laneMedium: 'Priorité moyenne',
    laneMediumSub: 'File planifiée',
    laneLater: 'Plus tard',
    laneLaterSub: 'Horizon long',
    recentShipped: 'Réalisé · derniers jalons',
    nextUp: 'À venir · haute priorité',
    themeBreakdown: 'Répartition par thème (34)',
    matrixHeading: 'Matrice Priorité × Complexité',
    currentBadge: 'LIVE',
    all: 'Tout',
    complexityLabel: 'Effort',
    cS: 'S · Petite',
    cM: 'M · Moyenne',
    cL: 'L · Grande',
    pHigh: 'Haute',
    pMedium: 'Moyenne',
    pLater: 'Plus tard',
    disclaimer: 'Priorités indicatives (« Plus tard » suit docs/ROADMAP.md). Ouvrez une issue sur GitHub pour en faire monter une.',
    openFull: 'Ouvrir la Roadmap complète (Tableau, Timeline & Matrice) →',
    bumpLink: 'Demander sur GitHub →',
    changelogLink: 'Archives des versions →',
  },
  ru: {
    kpiCurrent: 'Текущая версия',
    kpiReleases: 'Этапы',
    kpiPlanned: 'В планах',
    kpiHigh: 'Высокий приоритет',
    tabBoard: 'Доска (34)',
    tabShipped: 'Готово',
    tabMatrix: 'Матрица и данные',
    laneHigh: 'Высокий приоритет',
    laneHighSub: 'Ближайшие задачи',
    laneMedium: 'Средний приоритет',
    laneMediumSub: 'В очереди',
    laneLater: 'Позже',
    laneLaterSub: 'Долгий горизонт',
    recentShipped: 'Готово · последние этапы',
    nextUp: 'Далее · высокий приоритет',
    themeBreakdown: 'Распределение по темам (34)',
    matrixHeading: 'Матрица Приоритет × Сложность',
    currentBadge: 'LIVE',
    all: 'Все',
    complexityLabel: 'Сложность',
    cS: 'S · Низкая',
    cM: 'M · Средняя',
    cL: 'L · Высокая',
    pHigh: 'Высокий',
    pMedium: 'Средний',
    pLater: 'Позже',
    disclaimer: 'Приоритеты ориентировочные («Позже» соответствует docs/ROADMAP.md). Откройте issue на GitHub, чтобы поднять задачу.',
    openFull: 'Открыть полную Roadmap (Доска, Таймлайн и Матрица) →',
    bumpLink: 'Запросить на GitHub →',
    changelogLink: 'Полный архив релизов →',
  },
};
