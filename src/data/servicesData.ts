export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface AdvisoryPractice {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  deliverables: string[];
  idealFor: string;
  timeline: string;
  benchmarkMetric: string;
  benchmarkLabel: string;
}

export interface AnalyticalFrameworkCategory {
  id: string;
  name: string;
  description: string;
  frameworks: { name: string; role: string }[];
}

export const advisoryPractices: AdvisoryPractice[] = [
  {
    id: 'strategy-ma',
    code: '01',
    title: 'Corporate Strategy & M&A Integration',
    tagline: 'Surgical capital portfolio design and Day-1 post-merger value capture',
    description:
      'We partner with CEOs, boards, and private capital sponsors to evaluate transformative acquisitions, carve out non-core divisions, and orchestrate disciplined 180-day integrations.',
    highlights: [
      'Commercial & operational due diligence under compressed deal timelines',
      'Clean-room Day-1 readiness and synergy capture governance',
      'Business unit portfolio pruning and capital reallocation',
      'Executive alignment across merged leadership structures',
    ],
    deliverables: [
      'Board Investment Memorandum',
      '180-Day Integration War-Room Charter',
      'Verified Synergy & Cost-Takeout Ledger',
      'Target Operating Model Blueprint',
    ],
    idealFor: 'Publicly listed corporations, sovereign funds, and institutional acquirers',
    timeline: '8 – 16 Weeks',
    benchmarkMetric: '114%',
    benchmarkLabel: 'Median target synergy realization across closed deals',
  },
  {
    id: 'infrastructure-capital',
    code: '02',
    title: 'Infrastructure & Capital Markets Advisory',
    tagline: 'Structuring long-duration assets for energy transition and industrial scale',
    description:
      'Advising utilities, transport operators, and institutional asset allocators on capital staging, green bond frameworks, and regulatory rate-base optimization.',
    highlights: [
      'Multi-decade capital expenditure prioritization & stage-gating',
      'Institutional co-investment and concession structuring',
      'Green, transition, and sustainability-linked debt frameworks',
      'Cross-border regulatory tariff & permitting navigation',
    ],
    deliverables: [
      'Capital Staging & IRR Sensitivity Model',
      'Investor & Rating Agency Briefing Pack',
      'ESG & Green Finance Allocation Framework',
      'Concession Bid & Governance Structure',
    ],
    idealFor: 'Grid operators, transport authorities, and infrastructure funds',
    timeline: '10 – 20 Weeks',
    benchmarkMetric: '$58B',
    benchmarkLabel: 'Cumulative infrastructure capex optimized',
  },
  {
    id: 'enterprise-transformation',
    code: '03',
    title: 'Enterprise Digital & AI Transformation',
    tagline: 'Translating data infrastructure and AI automation into audited EBITDA gains',
    description:
      'Replacing fragmented legacy ERP estates and manual reporting workflows with resilient cloud control planes, predictive supply telemetry, and governed enterprise AI.',
    highlights: [
      'Executive AI & data governance roadmaps tied to P&L outcomes',
      'Core ledger, ERP, and supply-chain control tower modernization',
      'Automated operational telemetry and anomaly intervention',
      'Internal engineering & analytics capability upskilling',
    ],
    deliverables: [
      'Enterprise Architecture & Value Roadmap',
      'Production Telemetry Control Plane',
      'AI Model Risk & Data Governance Policy',
      'Unit-Economics Impact Dashboard',
    ],
    idealFor: 'Global manufacturers, clearing banks, and logistics networks',
    timeline: '12 – 24 Weeks',
    benchmarkMetric: '18.4%',
    benchmarkLabel: 'Median operating margin lift at 18 months',
  },
  {
    id: 'risk-governance',
    code: '04',
    title: 'Sovereign Risk & Regulatory Governance',
    tagline: 'Strengthening institutional resilience across geopolitical and compliance shifts',
    description:
      'Equipping risk committees and general counsel with quantitative scenario modeling across trade policy, Basel/Solvency standards, supply continuity, and climate disclosures.',
    highlights: [
      'Geopolitical & tariff supply-chain stress simulations',
      'Basel IV, CSRD, and cross-border regulatory readiness',
      'Board-level crisis simulation and liquidity continuity drills',
      'Third-party vendor concentration and cyber-governance audits',
    ],
    deliverables: [
      'Board Risk & Continuity Charter',
      'Multi-Jurisdiction Compliance Matrix',
      'Supply Shock Contingency Playbook',
      'Executive Crisis Tabletop Report',
    ],
    idealFor: 'Systemically important institutions and multinational boards',
    timeline: '6 – 12 Weeks',
    benchmarkMetric: '31',
    benchmarkLabel: 'Regulatory jurisdictions actively navigated',
  },
];

export const analyticalFrameworks: AnalyticalFrameworkCategory[] = [
  {
    id: 'capital',
    name: 'Capital & Valuation Modeling',
    description: 'Institutional financial models stress-tested across interest-rate and macro regimes.',
    frameworks: [
      { name: 'RKCorporate ValueBridge™', role: 'ROIC & EVA driver decomposition' },
      { name: 'Monte Carlo Capex Engine', role: 'Multi-decade infrastructure risk simulation' },
      { name: 'Clean-Room Synergy Ledger', role: 'Pre-close M&A cost & revenue audit' },
      { name: 'Liquidity Stress Matrix', role: 'Cross-currency treasury resilience' },
      { name: 'Divestiture Carve-Out Kit', role: 'Stranded-cost isolation modeling' },
      { name: 'Sovereign Tariff Simulator', role: 'Trade-corridor margin sensitivity' },
    ],
  },
  {
    id: 'operations',
    name: 'Operational Telemetry & AI',
    description: 'High-frequency operational diagnostics connecting plant floors to executive P&Ls.',
    frameworks: [
      { name: 'Control Tower Blueprint', role: 'Real-time multi-site supply visibility' },
      { name: 'Working Capital Unlocked', role: 'Inventory & receivables cycle compression' },
      { name: 'AI Governance Guardrails', role: 'Auditable enterprise LLM & ML deployment' },
      { name: 'ERP Consolidation Map', role: 'Zero-disruption core system migration' },
      { name: 'Procurement Spend Cube', role: 'Tier-1 & Tier-2 supplier consolidation' },
      { name: 'Throughput Bottleneck Twin', role: 'Industrial capacity simulation' },
    ],
  },
  {
    id: 'governance',
    name: 'Risk, ESG & Regulatory',
    description: 'Audit-grade governance instruments built for supervisory boards and regulators.',
    frameworks: [
      { name: 'CSRD & Scope 3 Ledger', role: 'Verified emissions & transition accounting' },
      { name: 'Basel IV Capital Readiness', role: 'Risk-weighted asset optimization' },
      { name: 'Board Continuity Protocol', role: 'Executive crisis response & liquidity drills' },
      { name: 'Vendor Concentration Index', role: 'Critical dependency & resilience scoring' },
      { name: 'Cross-Border Data Charter', role: 'EU/UK/US/APAC privacy & sovereignty alignment' },
      { name: 'Fiduciary Ethics Review', role: 'Independent governance audit' },
    ],
  },
  {
    id: 'integration',
    name: 'M&A & Change Mobilization',
    description: 'Structured war-room cadence keeping complex organizations aligned under pressure.',
    frameworks: [
      { name: 'Day-1 Readiness Protocol', role: 'Seamless legal, payroll & client continuity' },
      { name: '180-Day Integration Office', role: 'Weekly executive milestone governance' },
      { name: 'Cultural Cohesion Diagnostic', role: 'Leadership retention & incentive alignment' },
      { name: 'Commercial Cross-Sell Engine', role: 'Post-close pipeline acceleration' },
      { name: 'Board Reporting Cadence', role: 'Standardized supervisory scorecards' },
      { name: 'Capability Handover Academy', role: 'Internal leadership enablement' },
    ],
  },
];

export const servicesFaqs: FaqItem[] = [
  {
    id: 's-faq-1',
    category: 'Engagement Model',
    question: 'How does RKCorporate structure commercial engagements with corporate boards?',
    answer:
      'We operate primarily through fixed-milestone transformation mandates and senior board advisory retainers. Every mandate begins with an explicit value-creation charter and defined deliverables—never open-ended hourly billing.',
  },
  {
    id: 's-faq-2',
    category: 'Senior Staffing',
    question: 'Who leads day-to-day execution on an active RKCorporate mandate?',
    answer:
      'Every engagement is staffed with a Managing Partner, a Practice Director, and dedicated senior specialists averaging over 12 years of institutional experience. We do not rotate junior analysts onto client workstreams.',
  },
  {
    id: 's-faq-3',
    category: 'Confidentiality',
    question: 'How do you manage sensitive M&A clean rooms and material non-public information?',
    answer:
      'RKCorporate maintains strict information barriers, air-gapped virtual data environments, and ISO-aligned confidentiality protocols. Mutual NDAs and clean-team agreements are executed within 24 hours of initial inquiry.',
  },
  {
    id: 's-faq-4',
    category: 'Independence',
    question: 'Do you maintain commercial neutrality regarding software vendors or investment banks?',
    answer:
      'Yes—completely. RKCorporate is 100% partner-owned and accepts zero referral commissions, underwriting fees, or software licensing kickbacks. Our sole fiduciary commitment is to our client organization.',
  },
  {
    id: 's-faq-5',
    category: 'Global Delivery',
    question: 'Can your teams execute multi-region transformations simultaneously?',
    answer:
      'Yes. With synchronized hubs in Zurich, London, New York, and Singapore, we regularly coordinate concurrent workstreams across European, North American, and Asia-Pacific jurisdictions.',
  },
];

export const contactFaqs: FaqItem[] = [
  {
    id: 'c-faq-1',
    category: 'Response SLA',
    question: 'How quickly will a RKCorporate Managing Partner respond to a mandate inquiry?',
    answer:
      'All institutional inquiries and RFP invitations are reviewed directly by a regional Managing Partner within 4 business hours across CET, GMT, EST, and SGT operating windows.',
  },
  {
    id: 'c-faq-2',
    category: 'Confidentiality',
    question: 'Can we execute a mutual NDA prior to sharing deal or restructuring details?',
    answer:
      'Certainly. Simply select the Mutual NDA option in the inquiry form below and our Zurich legal desk will countersign a standard institutional agreement prior to your introductory briefing.',
  },
  {
    id: 'c-faq-3',
    category: 'Mandate Scope',
    question: 'What scale of organizations and initiatives do you typically advise?',
    answer:
      'We primarily advise enterprises with $250M+ in annual revenue, infrastructure operators, institutional banks, and private capital portfolio companies navigating strategic inflection points.',
  },
  {
    id: 'c-faq-4',
    category: 'Procurement',
    question: 'Do you participate in formal board RFPs and vendor qualification processes?',
    answer:
      'Yes. Our governance desk (governance@rkcorporate.example) supports formal RFP submissions, conflict checks, insurance attestations, and supervisory committee presentations.',
  },
];
