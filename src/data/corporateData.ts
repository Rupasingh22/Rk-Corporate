export interface InstitutionalPartner {
  id: string;
  name: string;
  sector: string;
  jurisdiction: string;
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
}

export interface MandateCaseStudy {
  id: string;
  title: string;
  client: string;
  category:
    | 'Corporate Strategy & M&A'
    | 'Infrastructure Capital'
    | 'Enterprise Transformation';
  year: string;
  region: string;
  summary: string;
  challenge: string;
  execution: string;
  outcomeMetric: string;
  outcomeLabel: string;
  pillars: string[];
  accentTag: string;
}

export interface ExecutiveEndorsement {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  region: string;
  mandateTag: string;
}

export interface SectorPractice {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  metricValue: string;
  metricLabel: string;
}

export interface MethodologyPhase {
  step: string;
  title: string;
  duration: string;
  summary: string;
  artifacts: string[];
}

export const partnerInstitutions: InstitutionalPartner[] = [
  { id: 'helvetia-grid', name: 'Helvetia Power Grid', sector: 'Transmission Infrastructure', jurisdiction: 'Zurich' },
  { id: 'alderman-bank', name: 'Alderman Clearing Bank', sector: 'Institutional Banking', jurisdiction: 'London' },
  { id: 'kuroda-bio', name: 'Kuroda BioSciences', sector: 'Precision Therapeutics', jurisdiction: 'Tokyo' },
  { id: 'northsea-maritime', name: 'NorthSea Maritime', sector: 'Autonomous Freight', jurisdiction: 'Rotterdam' },
  { id: 'cascadia-fiber', name: 'Cascadia Fiber Corp', sector: 'Subsea Telemetry', jurisdiction: 'Seattle' },
  { id: 'meridian-rail', name: 'TransAlpine Rail', sector: 'Electrified Transit', jurisdiction: 'Milan' },
];

export const firmStatistics: StatMetric[] = [
  {
    id: 'advised-value',
    value: 142,
    prefix: '$',
    suffix: 'B',
    label: 'Capital & M&A Advised',
    detail: 'Cumulative enterprise transaction and infrastructure allocation value since 2014.',
  },
  {
    id: 'retention',
    value: 94,
    suffix: '%',
    label: 'Multi-Year Mandates',
    detail: 'Board and C-suite clients engaging RKCorporate across consecutive strategic cycles.',
  },
  {
    id: 'ebitda-lift',
    value: 18.4,
    suffix: '%',
    label: 'Median Margin Expansion',
    detail: 'Measured operating margin improvement 18 months post-transformation close.',
  },
  {
    id: 'jurisdictions',
    value: 31,
    suffix: '',
    label: 'Regulatory Jurisdictions',
    detail: 'Cross-border restructurings and capital deployments executed across four continents.',
  },
];

export const featuredMandates: MandateCaseStudy[] = [
  {
    id: 'helvetia-grid-modernization',
    title: 'Cross-Border Grid Decarbonization & Capital Reallocation',
    client: 'Helvetia Power & Transmission AG',
    category: 'Infrastructure Capital',
    year: '2026',
    region: 'DACH & Northern Italy',
    summary:
      'Structured a CHF 6.4B multi-decade transmission modernization program balancing sovereign green bond issuance with automated substation telemetry.',
    challenge:
      'Rising renewable intermittency and fragmented cantonal permitting threatened peak winter reliability across 4,200 km of high-voltage corridors.',
    execution:
      'RKCorporate designed an integrated capital staging model, aligned 11 institutional co-investors, and deployed predictive load-balancing governance.',
    outcomeMetric: '31%',
    outcomeLabel: 'Reduction in grid congestion losses within 14 months',
    pillars: ['Capital Staging Model', 'Green Bond Structuring', 'Grid Telemetry Governance', 'Regulatory Alignment'],
    accentTag: 'CHF 6.4B Mandate · Energy',
  },
  {
    id: 'alderman-post-merger',
    title: 'Post-Merger Operating Integration Across Three Clearing Banks',
    client: 'Alderman Institutional Group',
    category: 'Corporate Strategy & M&A',
    year: '2025',
    region: 'United Kingdom & Benelux',
    summary:
      'Harmonized treasury settlement operations, risk governance, and client onboarding following a $19B tri-party institutional banking merger.',
    challenge:
      'Three overlapping core ledgers and divergent FCA/EU reporting lines created $340M in redundant annual operating overhead.',
    execution:
      'Directed a 180-day integration war room, consolidated treasury workflows onto a unified control plane, and safeguarded 100% Tier-1 client continuity.',
    outcomeMetric: '$410M',
    outcomeLabel: 'Verified annualized run-rate synergies realized',
    pillars: ['Day-1 Integration Charter', 'Treasury Consolidation', 'Basel IV Readiness', 'Executive Change Governance'],
    accentTag: '$19B Merger · Banking',
  },
  {
    id: 'northsea-ai-operations',
    title: 'Predictive Maritime Supply Chain & Autonomous Port Routing',
    client: 'NorthSea Maritime Logistics',
    category: 'Enterprise Transformation',
    year: '2025',
    region: 'Rotterdam · Hamburg · Singapore',
    summary:
      'Re-architected fleet dispatch, customs clearance telemetry, and bunker fuel hedging across 140 deep-water container vessels.',
    challenge:
      'Port berth volatility and manual manifest reconciliation delayed intermodal rail transfers by an average of 29 hours per call.',
    execution:
      'Implemented unified operational control towers, machine-learning arrival windows, and automated carbon-intensity reporting for European shippers.',
    outcomeMetric: '22.6%',
    outcomeLabel: 'Lower fleet fuel burn & turnaround dwell time',
    pillars: ['Control Tower Architecture', 'Predictive Dispatching', 'Carbon Telemetry', 'Intermodal Sync'],
    accentTag: '140 Vessels · Logistics',
  },
];

export const executiveEndorsements: ExecutiveEndorsement[] = [
  {
    id: 'end-1',
    quote:
      'RKCorporate brings an uncommon synthesis of institutional finance fluency and operational execution. Their partners sat beside our board through every regulatory milestone—no junior delegation, no theoretical decks.',
    author: 'Dr. Lukas Haldimann',
    role: 'Chairman of the Supervisory Board',
    organization: 'Helvetia Power & Transmission AG',
    region: 'Zurich, Switzerland',
    mandateTag: 'CHF 6.4B Capital Mandate',
  },
  {
    id: 'end-2',
    quote:
      'During our tri-party banking consolidation, RKCorporate established surgical clarity within the first ten days. We captured $410M in annualized synergies six months ahead of our street guidance.',
    author: 'Margaret Thornton',
    role: 'Group Chief Executive Officer',
    organization: 'Alderman Institutional Group',
    region: 'London, United Kingdom',
    mandateTag: '$19B Post-Merger Integration',
  },
  {
    id: 'end-3',
    quote:
      'Rarely does an advisory firm translate quantitative risk modeling directly into floor-level operational gains. Our fleet dispatch reliability across Rotterdam and Singapore reached an all-time corporate high.',
    author: 'Pieter van der Berg',
    role: 'Chief Operating Officer',
    organization: 'NorthSea Maritime Logistics',
    region: 'Rotterdam & Singapore',
    mandateTag: 'Global Fleet Transformation',
  },
];

export const sectorPractices: SectorPractice[] = [
  {
    id: 'infrastructure',
    title: 'Energy, Grid & Sovereign Infrastructure',
    subtitle: 'Long-horizon capital allocation and decarbonization execution',
    description:
      'We advise transmission operators, sovereign infrastructure funds, and industrial utilities on capital structuring, permitting velocity, and grid digitalization.',
    deliverables: [
      'Multi-decade capex optimization models',
      'Green & transition bond frameworks',
      'Asset resilience & climate stress diagnostics',
      'Public-private concession governance',
    ],
    metricValue: '$58B',
    metricLabel: 'Infrastructure capex structured',
  },
  {
    id: 'financial',
    title: 'Institutional Banking & Asset Management',
    subtitle: 'Post-merger integration, balance sheet agility, and compliance',
    description:
      'Partnering with clearing banks, insurers, and pension allocators to compress cost-to-income ratios while strengthening cross-border regulatory posture.',
    deliverables: [
      'M&A commercial & operational due diligence',
      'Core treasury & ledger modernization roadmaps',
      'Cross-jurisdiction Basel & Solvency governance',
      'Institutional client experience restructuring',
    ],
    metricValue: '420 bps',
    metricLabel: 'Average cost-to-income reduction',
  },
  {
    id: 'industrials',
    title: 'Advanced Industrials & Maritime Supply Chains',
    subtitle: 'Resilient manufacturing networks and predictive telemetry',
    description:
      'Guiding global manufacturers and logistics operators through nearshoring investments, working-capital release, and AI-assisted plant orchestration.',
    deliverables: [
      'Multi-tier supplier risk diversification',
      'Automated dispatch & working-capital release',
      'Scope 3 industrial emissions accounting',
      'Factory-floor digital twin governance',
    ],
    metricValue: '24%',
    metricLabel: 'Working capital unlocked',
  },
  {
    id: 'lifesciences',
    title: 'Life Sciences & Healthcare Systems',
    subtitle: 'R&D portfolio prioritization and global commercial launch readiness',
    description:
      'Supporting pharmaceutical boards and diagnostic leaders with clinical portfolio allocation, licensing valuation, and compliant market entry.',
    deliverables: [
      'Phase III commercial launch orchestration',
      'R&D capital productivity benchmarks',
      'Cross-border cold-chain integrity design',
      'M&A pipeline licensing valuations',
    ],
    metricValue: '19',
    metricLabel: 'Global therapeutic launches supported',
  },
];

export const methodologyPhases: MethodologyPhase[] = [
  {
    step: '01',
    title: 'Board Diagnostic & Baseline Audit',
    duration: 'Weeks 1 – 2',
    summary:
      'Forensic assessment of unit economics, capital efficiency, regulatory exposure, and competitive positioning across all operating divisions.',
    artifacts: ['Baseline Value Bridge', 'Risk Heat Map', 'Board Mandate Charter'],
  },
  {
    step: '02',
    title: 'Strategic Architecture & Scenario Modeling',
    duration: 'Weeks 3 – 5',
    summary:
      'Monte Carlo sensitivity testing, capital reallocation models, and M&A or operating-model trade-offs calibrated with executive leadership.',
    artifacts: ['Capital Allocation Matrix', 'Target Operating Model', 'Sensitivity Dossier'],
  },
  {
    step: '03',
    title: 'Cross-Functional Execution Mobilization',
    duration: 'Weeks 6 – 12',
    summary:
      'Embedded transformation office aligning finance, engineering, legal, and regional business heads around weekly tracked KPIs.',
    artifacts: ['Integration Playbook', 'Weekly KPI Telemetry', 'Stakeholder Alignment Plan'],
  },
  {
    step: '04',
    title: 'Stress Testing & Regulatory Verification',
    duration: 'Weeks 13 – 16',
    summary:
      'Independent audit of operational resilience, compliance reporting accuracy, and value-capture realization against pre-close targets.',
    artifacts: ['Audit Readiness Sign-Off', 'Governance Controls', 'Synergy Ledger'],
  },
  {
    step: '05',
    title: 'Institutional Handover & Stewardship',
    duration: 'Ongoing',
    summary:
      'Internal capability transfer, executive team coaching, and quarterly board review cadences ensuring durable long-term compounding.',
    artifacts: ['Internal Playbooks', 'Quarterly Board Reviews', 'Capability Certification'],
  },
];

export const corporateMilestones = [
  {
    year: '2014',
    title: 'Chartered in Zurich',
    description:
      'Founded by former institutional investment directors and industrial systems architects to unite capital strategy with operational execution.',
  },
  {
    year: '2017',
    title: 'London EMEA Capital Desk',
    description:
      'Opened 22 Bishopsgate advisory hub to lead European infrastructure privatizations and cross-border banking integrations.',
  },
  {
    year: '2021',
    title: 'New York & Singapore Expansion',
    description:
      'Established Americas and APAC operating hubs, connecting North American private capital with Indo-Pacific industrial supply chains.',
  },
  {
    year: '2024',
    title: 'Quantitative Telemetry Labs',
    description:
      'Launched internal quantitative modeling and climate risk division advising boards across $142B in cumulative enterprise value.',
  },
  {
    year: '2026',
    title: '31 Jurisdictions, One Partnership',
    description:
      'Operating as an independent, partner-owned corporate advisory institution free from audit or brokerage conflicts.',
  },
];

export const operatingPrinciples = [
  {
    code: '01',
    title: 'Conflict-Free Fiduciary Independence',
    description:
      'We neither sell audit services nor broker proprietary software—every recommendation serves strictly the client board’s long-term enterprise value.',
  },
  {
    code: '02',
    title: 'Principal-Only Engagement',
    description:
      'Managing Directors and Practice Directors remain hands-on from initial diagnostic through final board sign-off.',
  },
  {
    code: '03',
    title: 'Quantified Rigor Over Rhetoric',
    description:
      'Every strategic thesis is stress-tested against audited unit economics, balance-sheet constraints, and regulatory realities.',
  },
  {
    code: '04',
    title: 'Cross-Border Institutional Fluency',
    description:
      'Seamless coordination across European civil law, UK/US common law, and APAC regulatory regimes.',
  },
  {
    code: '05',
    title: 'Discretion & Confidentiality',
    description:
      'Air-gapped engagement rooms, strict information barriers, and institutional NDA discipline from first conversation.',
  },
  {
    code: '06',
    title: 'Durable Capability Transfer',
    description:
      'Success means your internal leadership teams command the tools, metrics, and cadence long after our mandate concludes.',
  },
];

export const differentiationLedger = [
  {
    number: '01',
    label: 'Advisory Independence',
    title: '100% Partner-Owned With Zero Brokerage Conflicts',
    detail:
      'Unlike multi-service conglomerates, RKCorporate holds no underwriting, audit, or software resale quotas—guaranteeing objective board counsel.',
  },
  {
    number: '02',
    label: 'Execution Velocity',
    title: 'From Boardroom Thesis to Operational Reality in Weeks',
    detail:
      'We pair capital strategists directly with transformation engineers so strategy documents immediately translate into measurable P&L execution.',
  },
  {
    number: '03',
    label: 'Senior Density',
    title: '12+ Years Average Tenure Across All Active Mandate Teams',
    detail:
      'Clients never fund on-the-job training. Every workstream is led by practitioners who have navigated multi-billion-dollar cycles.',
  },
  {
    number: '04',
    label: 'Quantitative Depth',
    title: 'Proprietary Capital & Resilience Stress-Testing Models',
    detail:
      'Our Zurich and New York quantitative fellows validate every operating plan across macroeconomic, rate, and supply-shock scenarios.',
  },
  {
    number: '05',
    label: 'Global Reach',
    title: 'Synchronized Four-Hub Coverage Across 31 Jurisdictions',
    detail:
      'Zurich, London, New York, and Singapore collaborate as one integrated firm to keep cross-border deals moving around the clock.',
  },
];
