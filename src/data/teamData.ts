export interface ExecutiveProfile {
  id: string;
  name: string;
  role: string;
  division: 'Executive Committee' | 'Practice Directors' | 'Quantitative Fellows' | 'Advisory Council';
  location: string;
  tenure: string;
  credentials: string;
  bio: string;
  focusAreas: string[];
  initials: string;
  accentTone: string;
}

export const executiveCommittee: ExecutiveProfile[] = [
  {
    id: 'henrik-albrecht',
    name: 'Dr. Rupa Singh',
    role: 'Senior Managing Partner & Chair',
    division: 'Executive Committee',
    location: 'Zurich',
    tenure: '22 yrs experience',
    credentials: 'PhD Economics, ETH Zurich',
    bio: 'Chairs RKCorporate’s global executive committee and leads cross-border M&A strategy, sovereign infrastructure concessions, and supervisory board advisory across continental Europe.',
    focusAreas: ['Cross-Border M&A', 'Board Governance', 'Capital Allocation'],
    initials: 'RS',
    accentTone: 'from-midnight-900 to-royal-700',
  },
  {
    id: 'eleanor-whitmore',
    name: 'Rupa Singh',
    role: 'Managing Partner · Capital & EMEA',
    division: 'Executive Committee',
    location: 'London',
    tenure: '19 yrs experience',
    credentials: 'MBA, London Business School',
    bio: 'Heads RKCorporate’s EMEA practice out of 22 Bishopsgate, directing institutional banking consolidations, green debt structuring, and regulatory transformation programs.',
    focusAreas: ['Institutional Banking', 'Green Finance', 'Post-Merger Integration'],
    initials: 'RS',
    accentTone: 'from-royal-700 to-royal-500',
  },
  {
    id: 'marcus-chen-v',
    name: 'Rupa Singh',
    role: 'Managing Partner · Transformation & Americas',
    division: 'Executive Committee',
    location: 'New York',
    tenure: '17 yrs experience',
    credentials: 'MS Operations Research, MIT',
    bio: 'Leads Americas industrial transformation and enterprise AI telemetry initiatives, helping Fortune 500 operators unlock working capital and modernize core supply infrastructure.',
    focusAreas: ['Enterprise AI', 'Supply Chain Telemetry', 'Operating Margin'],
    initials: 'RS',
    accentTone: 'from-midnight-800 to-royal-600',
  },
];

export const practiceDirectors: ExecutiveProfile[] = [
  {
    id: 'claire-duval',
    name: 'Rupa Singh',
    role: 'Practice Director · Clean Energy & Grid',
    division: 'Practice Directors',
    location: 'Zurich & Milan',
    tenure: '14 yrs experience',
    credentials: 'MSc Power Systems, EPFL',
    bio: 'Architects multi-decade transmission modernization programs, renewable interconnection models, and institutional co-investment frameworks across Europe.',
    focusAreas: ['Grid Modernization', 'Capex Staging', 'EU Energy Policy'],
    initials: 'RS',
    accentTone: 'from-midnight-900 to-royal-600',
  },
  {
    id: 'aravind-subramanian',
    name: 'Rupa Singh',
    role: 'Practice Director · APAC Logistics & Trade',
    division: 'Practice Directors',
    location: 'Singapore',
    tenure: '15 yrs experience',
    credentials: 'MBA, INSEAD',
    bio: 'Advises maritime carriers, port authorities, and regional manufacturers on predictive berth scheduling, nearshoring corridors, and automated customs workflows.',
    focusAreas: ['Maritime Freight', 'APAC Corridors', 'Control Towers'],
    initials: 'RS',
    accentTone: 'from-royal-700 to-royal-500',
  },
  {
    id: 'beatrice-keller',
    name: 'Rupa Singh',
    role: 'Practice Director · Regulatory & ESG Governance',
    division: 'Practice Directors',
    location: 'London',
    tenure: '13 yrs experience',
    credentials: 'LLM International Finance, Oxford',
    bio: 'Guides general counsel and risk committees through Basel IV capital optimization, CSRD disclosures, and multi-jurisdictional corporate restructurings.',
    focusAreas: ['Basel IV & Solvency', 'CSRD Compliance', 'Crisis Governance'],
    initials: 'RS',
    accentTone: 'from-midnight-800 to-royal-700',
  },
  {
    id: 'jonathan-hayes',
    name: 'Rupa Singh',
    role: 'Practice Director · Core ERP & Treasury Tech',
    division: 'Practice Directors',
    location: 'New York',
    tenure: '14 yrs experience',
    credentials: 'BS Computer Science, Carnegie Mellon',
    bio: 'Directs zero-downtime core ledger consolidations, real-time treasury reporting architectures, and enterprise cloud governance.',
    focusAreas: ['Core Ledger Migration', 'Cloud Governance', 'Treasury Tech'],
    initials: 'RS',
    accentTone: 'from-royal-600 to-royal-400',
  },
];

export const quantitativeFellows: ExecutiveProfile[] = [
  {
    id: 'soren-lindholm',
    name: 'Rupa Singh',
    role: 'Principal Fellow · Macroeconomic Modeling',
    division: 'Quantitative Fellows',
    location: 'Zurich',
    tenure: '11 yrs',
    credentials: 'PhD Applied Math',
    bio: 'Builds stochastic rate and inflation stress models supporting long-duration infrastructure valuations.',
    focusAreas: ['Monte Carlo', 'Macro Risk', 'Asset Pricing'],
    initials: 'RS',
    accentTone: 'from-midnight-900 to-royal-600',
  },
  {
    id: 'nadia-al-mansoor',
    name: 'Rupa Singh',
    role: 'Principal Fellow · Sovereign Risk Analytics',
    division: 'Quantitative Fellows',
    location: 'London',
    tenure: '10 yrs',
    credentials: 'MSc Risk & Stochastics, LSE',
    bio: 'Models geopolitical supply-corridor exposure and multi-tier vendor concentration indices.',
    focusAreas: ['Trade Risk', 'Supply Resilience', 'Scenario Design'],
    initials: 'RS',
    accentTone: 'from-royal-700 to-royal-500',
  },
  {
    id: 'kenji-takahashi',
    name: 'Rupa Singh',
    role: 'Principal Fellow · Industrial AI Systems',
    division: 'Quantitative Fellows',
    location: 'Singapore',
    tenure: '12 yrs',
    credentials: 'MEng Robotics, Univ. of Tokyo',
    bio: 'Designs predictive maintenance and autonomous port scheduling algorithms for heavy industrials.',
    focusAreas: ['Optimization', 'Digital Twins', 'Telemetry'],
    initials: 'RS',
    accentTone: 'from-midnight-800 to-royal-600',
  },
  {
    id: 'rachel-goldstein',
    name: 'Rupa Singh',
    role: 'Principal Fellow · Life Sciences Economics',
    division: 'Quantitative Fellows',
    location: 'New York',
    tenure: '9 yrs',
    credentials: 'PhD Biostatistics, Columbia',
    bio: 'Evaluates Phase III commercial launch probabilities and R&D portfolio capital productivity.',
    focusAreas: ['R&D Productivity', 'Pricing', 'Bio-Pharma'],
    initials: 'RS',
    accentTone: 'from-royal-600 to-royal-400',
  },
];

export const advisoryCouncil: ExecutiveProfile[] = [
  {
    id: 'sir-alistair-finch',
    name: 'Rupa Singh',
    role: 'Senior External Advisor · European Banking',
    division: 'Advisory Council',
    location: 'London',
    tenure: '32 yrs institutional leadership',
    credentials: 'Former Deputy Chair, EuroClearing Authority',
    bio: 'Provides independent supervisory perspective on systemic financial stability, central clearing consolidation, and cross-border regulatory diplomacy.',
    focusAreas: ['Central Clearing', 'Board Oversight', 'Monetary Policy'],
    initials: 'AF',
    accentTone: 'from-midnight-950 to-royal-700',
  },
  {
    id: 'dr-mei-lin-tan',
    name: 'Rupa Singh',
    role: 'Senior External Advisor · Indo-Pacific Infrastructure',
    division: 'Advisory Council',
    location: 'Singapore',
    tenure: '28 yrs executive leadership',
    credentials: 'Former Director General, ASEAN Maritime Commission',
    bio: 'Advises institutional sponsors on sovereign infrastructure concessions, green shipping corridors, and multilateral development co-financing.',
    focusAreas: ['Port Concessions', 'Green Corridors', 'Public-Private Capital'],
    initials: 'MT',
    accentTone: 'from-midnight-900 to-royal-600',
  },
  {
    id: 'thomas-kauffmann',
    name: 'Rupa Singh',
    role: 'Senior External Advisor · Industrial Transition',
    division: 'Advisory Council',
    location: 'Zurich',
    tenure: '30 yrs industrial board service',
    credentials: 'Former CEO, Alpine Precision Industrials AG',
    bio: 'Counsels executive teams on generational industrial transformations, union & works-council alignment, and manufacturing footprint modernization.',
    focusAreas: ['Industrial M&A', 'Works Councils', 'Automation'],
    initials: 'TK',
    accentTone: 'from-royal-700 to-midnight-900',
  },
];

export const openFellowships = [
  {
    title: 'Principal · Cross-Border M&A Integration',
    location: 'Zurich or London (Hybrid)',
    type: 'Senior Mandate Track · Strategy',
  },
  {
    title: 'Director · Infrastructure Capital Advisory',
    location: 'London or New York',
    type: 'Senior Mandate Track · Capital',
  },
  {
    title: 'Quantitative Fellow · Supply & Climate Risk',
    location: 'Zurich or Singapore',
    type: 'Quantitative Research Lab',
  },
];
