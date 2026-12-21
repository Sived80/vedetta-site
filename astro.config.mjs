import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteUrl = process.env.SITE_URL || 'https://sived80.github.io';
const basePath = process.env.BASE_PATH || '/';
const basePrefix = basePath === '/' ? '' : '/' + basePath.replace(/^\/+|\/+$/g, '');

// Zero-dependency integration: prefix root-relative links/images in built HTML when BASE_PATH != '/'.
function prefixBaseIntegration() {
  return {
    name: 'vedetta-prefix-base',
    hooks: {
      'astro:build:done': ({ dir }) => {
        if (!basePrefix) return;
        const outDir = fileURLToPath(dir);
        const walk = (d) => {
          for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
            const full = path.join(d, entry.name);
            if (entry.isDirectory()) {
              if (entry.name === 'demo' || entry.name === 'pagefind') continue;
              walk(full);
            } else if (entry.name.endsWith('.html')) {
              const orig = fs.readFileSync(full, 'utf8');
              const fixed = orig
                .replace(/\b(href|src)=("|')(\/(?!\/)[^"']*)\2/g, (m, attr, q, url) => {
                  if (url === basePrefix || url.startsWith(basePrefix + '/')) return m;
                  return `${attr}=${q}${basePrefix}${url}${q}`;
                })
                .replace(/\bsrcset=("|')([^"']+)\1/g, (m, q, val) => {
                  const parts = val.split(',').map((p) => {
                    const t = p.trim();
                    if (!t.startsWith('/') || t.startsWith('//')) return t;
                    if (t === basePrefix || t.startsWith(basePrefix + '/')) return t;
                    return basePrefix + t;
                  });
                  return `srcset=${q}${parts.join(', ')}${q}`;
                });
              if (fixed !== orig) fs.writeFileSync(full, fixed, 'utf8');
            }
          }
        };
        walk(outDir);
      },
    },
  };
}

export default defineConfig({
  site: siteUrl,
  base: basePath,
  integrations: [
    starlight({
      title: 'Vedetta',
      description:
        'The Home Assistant app that finds, names, and follows every device on your network and VLANs — local only, no cloud, always shows why.',
      logo: {
        src: './src/assets/vedetta-logo.svg',
        alt: 'Vedetta logo',
      },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      // Aligned with vedetta/app/locales/ (en, it, de, cs, fr, ru)
      locales: {
        root: { label: 'English', lang: 'en' },
        it: { label: 'Italiano', lang: 'it' },
        de: { label: 'Deutsch', lang: 'de' },
        cs: { label: 'Čeština', lang: 'cs' },
        fr: { label: 'Français', lang: 'fr' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Sived80/vedetta',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/Sived80/vedetta/edit/main/website/',
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: `${siteUrl}${basePrefix}/images/social-preview.png`,
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#12283a',
          },
        },
      ],
      sidebar: [
        {
          label: 'Start here',
          translations: {
            it: 'Inizia qui',
            de: 'Erste Schritte',
            cs: 'Začínáme',
            fr: 'Commencer',
            ru: 'Начало работы',
          },
          items: [
            {
              label: 'Installation (HA App)',
              translations: {
                it: 'Installazione (App HA)',
                de: 'Installation (HA-App)',
                cs: 'Instalace (aplikace HA)',
                fr: 'Installation (app HA)',
                ru: 'Установка (приложение HA)',
              },
              slug: 'start/installation',
            },
            {
              label: 'First 24–48 hours',
              translations: {
                it: 'Prime 24–48 ore',
                de: 'Erste 24–48 Stunden',
                cs: 'Prvních 24–48 hodin',
                fr: 'Premières 24–48 h',
                ru: 'Первые 24–48 часов',
              },
              slug: 'start/first-run',
            },
            {
              label: 'How it works',
              translations: {
                it: 'Come funziona',
                de: 'Funktionsweise',
                cs: 'Jak to funguje',
                fr: 'Fonctionnement',
                ru: 'Как работает',
              },
              slug: 'start/how-it-works',
            },
            {
              label: 'Docker Compose',
              translations: {
                it: 'Docker Compose',
                de: 'Docker Compose',
                cs: 'Docker Compose',
                fr: 'Docker Compose',
                ru: 'Docker Compose',
              },
              slug: 'docker',
            },
          ],
        },
        {
          label: 'Guides',
          translations: {
            it: 'Guide',
            de: 'Anleitungen',
            cs: 'Návody',
            fr: 'Guides',
            ru: 'Руководства',
          },
          items: [
            {
              label: 'Device recognition',
              translations: {
                it: 'Riconoscimento dispositivi',
                de: 'Geräteerkennung',
                cs: 'Rozpoznávání zařízení',
                fr: 'Reconnaissance',
                ru: 'Распознавание устройств',
              },
              slug: 'guides/recognition',
            },
            {
              label: 'Networks & VLANs',
              translations: {
                it: 'Reti e VLAN',
                de: 'Netzwerke & VLANs',
                cs: 'Sítě a VLAN',
                fr: 'Réseaux & VLAN',
                ru: 'Сети и VLAN',
              },
              slug: 'guides/networks',
            },
            {
              label: 'Network doctor',
              translations: {
                it: 'Salute della rete',
                de: 'Gesundheit',
                cs: 'Zdraví sítě',
                fr: 'Santé du réseau',
                ru: 'Состояние сети',
              },
              slug: 'guides/network-doctor',
            },
            {
              label: 'Export & encrypted reports',
              translations: {
                it: 'Esporta per l’analisi',
                de: 'Export für die Analyse',
                cs: 'Export pro analýzu',
                fr: 'Exporter pour analyse',
                ru: 'Экспорт для анализа',
              },
              slug: 'guides/export',
            },
            {
              label: 'Troubleshooting',
              translations: {
                it: 'Risoluzione problemi',
                de: 'Fehlerbehebung',
                cs: 'Řešení problémů',
                fr: 'Dépannage',
                ru: 'Устранение неполадок',
              },
              slug: 'guides/troubleshooting',
            },
          ],
        },
        {
          label: 'Home Assistant',
          translations: {
            it: 'Home Assistant',
            de: 'Home Assistant',
            cs: 'Home Assistant',
            fr: 'Home Assistant',
            ru: 'Home Assistant',
          },
          items: [
            {
              label: 'Dashboard cards (1.3)',
              translations: {
                it: 'Card dashboard (1.3)',
                de: 'Dashboard-Karten (1.3)',
                cs: 'Karty dashboardu (1.3)',
                fr: 'Cartes tableau de bord (1.3)',
                ru: 'Карточки панели (1.3)',
              },
              slug: 'home-assistant/dashboard-cards',
            },
            {
              label: 'Blueprints & automations',
              translations: {
                it: 'Blueprint e automazioni',
                de: 'Blueprints & Automationen',
                cs: 'Blueprinty a automatizace',
                fr: 'Blueprints et automatisations',
                ru: 'Сценарии и автоматизации',
              },
              slug: 'home-assistant/blueprints',
            },
            {
              label: 'Events & integration',
              translations: {
                it: 'Eventi e integrazione',
                de: 'Ereignisse & Integration',
                cs: 'Události a integrace',
                fr: 'Événements et intégration',
                ru: 'События и интеграция',
              },
              slug: 'home-assistant/integration',
            },
            {
              label: 'Networks from HA',
              translations: {
                it: 'Reti da Home Assistant',
                de: 'Netzwerke aus HA',
                cs: 'Sítě z HA',
                fr: 'Réseaux depuis HA',
                ru: 'Сети из HA',
              },
              slug: 'home-assistant/ha-networks',
            },
            {
              label: 'MQTT',
              translations: {
                it: 'MQTT',
                de: 'MQTT',
                cs: 'MQTT',
                fr: 'MQTT',
                ru: 'MQTT',
              },
              slug: 'home-assistant/mqtt',
            },
          ],
        },
        {
          label: 'Reference & trust',
          translations: {
            it: 'Riferimento e licenza',
            de: 'Referenz & Lizenz',
            cs: 'Reference a licence',
            fr: 'Référence et licence',
            ru: 'Справка и лицензия',
          },
          items: [
            {
              label: 'Privacy & permissions',
              translations: {
                it: 'Privacy e permessi',
                de: 'Datenschutz & Rechte',
                cs: 'Soukromí a oprávnění',
                fr: 'Confidentialité et droits',
                ru: 'Приватность и права',
              },
              slug: 'reference/privacy',
            },
            {
              label: 'How it is tested',
              translations: {
                it: 'Come viene testata',
                de: 'Wie getestet wird',
                cs: 'Jak se testuje',
                fr: 'Tests et qualité',
                ru: 'Тестирование',
              },
              slug: 'reference/testing',
            },
            {
              label: 'Visual roadmap',
              translations: {
                it: 'Roadmap grafica',
                de: 'Grafische Roadmap',
                cs: 'Vizuální roadmapa',
                fr: 'Roadmap visuelle',
                ru: 'Графическая карта',
              },
              slug: 'roadmap',
            },
            {
              label: 'Release archive',
              translations: {
                it: 'Archivio rilasci',
                de: 'Versionsarchiv',
                cs: 'Archiv vydání',
                fr: 'Historique versions',
                ru: 'Архив релизов',
              },
              slug: 'reference/roadmap',
            },
            {
              label: 'Development & languages',
              translations: {
                it: 'Sviluppo e lingue',
                de: 'Entwicklung & Sprachen',
                cs: 'Vývoj a jazyky',
                fr: 'Développement et langues',
                ru: 'Разработка и языки',
              },
              slug: 'reference/development',
            },
            {
              label: 'Architecture',
              translations: {
                it: 'Architettura',
                de: 'Architektur',
                cs: 'Architektura',
                fr: 'Architecture',
                ru: 'Архитектура',
              },
              slug: 'reference/architecture',
            },
            {
              label: 'License, NOTICE & credits',
              translations: {
                it: 'Licenza, NOTICE e terze parti',
                de: 'Lizenz, NOTICE & Hinweise',
                cs: 'Licence, NOTICE a zdroje',
                fr: 'Licence, NOTICE et tiers',
                ru: 'Лицензия, NOTICE и компоненты',
              },
              slug: 'reference/license',
            },
          ],
        },
      ],
    }),
    prefixBaseIntegration(),
  ],
});
