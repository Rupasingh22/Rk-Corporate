export interface SocialLinkItem {
  id: 'linkedin' | 'twitter' | 'github' | 'insights' | 'youtube';
  label: string;
  handle: string;
  url: string;
  description: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  role: string;
  practiceFocus: string;
  addressLine1: string;
  addressLine2: string;
  country: string;
  phone: string;
  email: string;
  timezone: string;
  utcOffsetHours: number;
  hoursLabel: string;
  coordinatesLabel: string;
  mapX: number;
  mapY: number;
}

export interface SiteConfig {
  companyName: string;
  legalName: string;
  tagline: string;
  foundedYear: number;
  headquartersLabel: string;
  primaryEmail: string;
  careersEmail: string;
  pressEmail: string;
  rfpEmail: string;
  primaryPhone: string;
  responseSla: string;
  socialLinks: SocialLinkItem[];
  offices: OfficeLocation[];
}

export const siteConfig: SiteConfig = {
  companyName: 'Rkcorporate',
  legalName: 'RKCorporate Global Holdings AG',
  tagline: 'Institutional Strategy, Capital & Enterprise Transformation',
  foundedYear: 2014,
  headquartersLabel: 'Zurich · London · New York · Singapore',
  primaryEmail: 'mandates@rkcorporate.example',
  careersEmail: 'fellowships@rkcorporate.example',
  pressEmail: 'briefings@rkcorporate.example',
  rfpEmail: 'governance@rkcorporate.example',
  primaryPhone: '+41 44 580 92 00',
  responseSla: 'Within 4 business hours',
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: '@rkcorporate-group',
      url: 'https://www.linkedin.com',
      description: 'Quarterly board memoranda, M&A post-merger insights, and leadership appointments.',
    },
    {
      id: 'twitter',
      label: 'X (Briefings)',
      handle: '@rkcorporate_ag',
      url: 'https://x.com',
      description: 'Real-time macroeconomic commentary and sovereign infrastructure policy notes.',
    },
    {
      id: 'github',
      label: 'GitHub Research',
      handle: 'github.com/rkcorporate-labs',
      url: 'https://github.com',
      description: 'Open quantitative risk models, ESG telemetry schemas, and climate stress kits.',
    },
    {
      id: 'insights',
      label: 'RKCorporate Journal',
      handle: 'journal.rkcorporate.example',
      url: 'https://rkcorporate.example',
      description: 'Long-form institutional monographs on capital allocation and industrial resilience.',
    },
    {
      id: 'youtube',
      label: 'Executive Symposia',
      handle: 'RKCorporate Symposia',
      url: 'https://www.youtube.com',
      description: 'Recorded roundtables from our Zurich, London, and Singapore annual summits.',
    },
  ],
  offices: [
    {
      id: 'zrh',
      city: 'Zurich',
      role: 'Global Corporate Headquarters',
      practiceFocus: 'Cross-Border M&A · Sovereign Governance',
      addressLine1: 'Bahnhofstrasse 42, Suite 600',
      addressLine2: '8001 Zurich',
      country: 'Switzerland',
      phone: '+91 9153832633',
      email: 'zurich@rkcorporate.example',
      timezone: 'CET (UTC+1)',
      utcOffsetHours: 1,
      hoursLabel: 'Mon – Fri · 08:30 – 18:30 CET',
      coordinatesLabel: '47.3717° N, 8.5386° E',
      mapX: 52,
      mapY: 36,
    },
    {
      id: 'ldn',
      city: 'London',
      role: 'EMEA Capital & Infrastructure Hub',
      practiceFocus: 'Clean Energy Capital · Regulatory Advisory',
      addressLine1: '22 Bishopsgate, Level 38',
      addressLine2: 'London EC2N 4BQ',
      country: 'United Kingdom',
      phone: '+91 9153832633',
      email: 'london@rkcorporate.example',
      timezone: 'GMT (UTC+0)',
      utcOffsetHours: 0,
      hoursLabel: 'Mon – Fri · 08:30 – 18:00 GMT',
      coordinatesLabel: '51.5145° N, 0.0825° W',
      mapX: 47,
      mapY: 31,
    },
    {
      id: 'nyc',
      city: 'Pune',
      role: 'India Institutional Practice',
      practiceFocus: 'Enterprise AI · Private Capital Strategy',
      addressLine1: '30 Hudson Yards, Floor 54',
      addressLine2: 'Pune India 411001',
      country: 'India',
      phone: '+91 9153832633',
      email: 'ruasingh10456@gmail.com',
      timezone: 'IST (UTC+5:30)',
      utcOffsetHours: 5.5,
      hoursLabel: 'Mon – Fri · 08:30 – 18:30 IST',
      coordinatesLabel: '18.9385° N, 72.8378° E',
      mapX: 26,
      mapY: 41,
    },
    {
      id: 'sgp',
      city: 'Singapore',
      role: 'APAC Transformation & Supply Chain',
      practiceFocus: 'Maritime Logistics · Grid Modernization',
      addressLine1: 'Marina Bay Financial Centre, Tower 2',
      addressLine2: 'Singapore 018983',
      country: 'Singapore',
      phone: '+91 9153832633',
      email: 'singapore@rkcorporate.example',
      timezone: 'SGT (UTC+8)',
      utcOffsetHours: 8,
      hoursLabel: 'Mon – Fri · 09:00 – 18:30 SGT',
      coordinatesLabel: '1.2797° N, 103.8542° E',
      mapX: 78,
      mapY: 63,
    },
  ],
};
