import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe2,
  Landmark,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import enterpriseShowcaseImg from '../assets/enterprise-showcase.jpg';
import { CtaBanner } from '../components/shared/CtaBanner';
import { PageHero } from '../components/shared/PageHero';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import {
  ParallaxFrame,
  RevealBlock,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/ui/MotionPrimitives';
import { methodologyPhases } from '../data/corporateData';
import {
  advisoryPractices,
  analyticalFrameworks,
  servicesFaqs,
} from '../data/servicesData';

export function ServicesPage() {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [activeFrameworkId, setActiveFrameworkId] = useState(analyticalFrameworks[0].id);

  const strategyPractice = advisoryPractices[0];
  const infraPractice = advisoryPractices[1];
  const transformPractice = advisoryPractices[2];
  const governancePractice = advisoryPractices[3];

  const activePhase = methodologyPhases[activePhaseIndex] ?? methodologyPhases[0];
  const activeFramework =
    analyticalFrameworks.find((f) => f.id === activeFrameworkId) ?? analyticalFrameworks[0];

  return (
    <>
      {/* SECTION 1: Services Hero */}
      <PageHero
        eyebrow="Advisory Capabilities"
        title="Integrated Mandates for"
        serifHighlight="Capital, Strategy & Scale"
        description="RKCorporate unites institutional corporate strategy, infrastructure capital structuring, AI-enabled operational transformation, and sovereign risk governance under one partner-led roof."
        breadcrumbLabel="Services"
        aside={
          <div className="panel-midnight">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-300">
              Mandate Commitments
            </span>
            <ul className="mt-4 space-y-3 text-sm text-silver-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-300" />
                <span>Fixed-Milestone Value Accountability</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-300" />
                <span>Managing Partner Oversight on Every Track</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-300" />
                <span>100% Conflict-Free Vendor Independence</span>
              </li>
            </ul>
          </div>
        }
      />

      {/* SECTION 2: 4-Practice Architectural Index Strip */}
      <section className="border-b border-silver-200 bg-ice-50 py-10 sm:py-12">
        <div className="container-editorial">
          <div className="grid divide-y divide-silver-200 border border-silver-200 bg-white sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {[
              { icon: Landmark, practice: strategyPractice },
              { icon: Globe2, practice: infraPractice },
              { icon: Cpu, practice: transformPractice },
              { icon: Scale, practice: governancePractice },
            ].map(({ icon: Icon, practice }) => (
              <a
                key={practice.id}
                href={`#practice-${practice.id}`}
                className="group flex flex-col justify-between p-6 transition-colors hover:bg-ice-50/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-royal-600">
                      {practice.code}
                    </span>
                    <Icon
                      className="h-4 w-4 text-silver-400 transition-colors group-hover:text-royal-600"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-4 font-display text-base font-bold text-midnight-900 group-hover:text-royal-600">
                    {practice.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{practice.tagline}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-silver-200 pt-3 font-mono text-[11px] font-semibold text-royal-600">
                  <span>{practice.timeline}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Practice 01 — Corporate Strategy & M&A Integration */}
      <section id={`practice-${strategyPractice.id}`} className="section-editorial scroll-mt-24 bg-white">
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={`Practice ${strategyPractice.code} · ${strategyPractice.timeline}`}
              title="Corporate Strategy &"
              serifHighlight="M&A Integration"
              description={strategyPractice.description}
            />

            <StaggerGroup className="mt-6 space-y-3">
              {strategyPractice.highlights.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" />
                    <span>{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <RevealBlock delay={0.18} className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={`/contact?service=${encodeURIComponent(strategyPractice.title)}#contact-form`}
                className="btn-executive"
              >
                <span>Brief M&amp;A Practice</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <span className="font-mono text-xs text-silver-500">
                {strategyPractice.benchmarkMetric} {strategyPractice.benchmarkLabel}
              </span>
            </RevealBlock>
          </div>

          <div className="lg:col-span-6">
            <RevealBlock delay={0.1}>
              <div className="rounded-lg border border-silver-200 bg-ice-50 p-6 shadow-editorial sm:p-8">
                <div className="overflow-hidden rounded-md border border-silver-200 bg-white">
                  <ParallaxFrame
                    src={enterpriseShowcaseImg}
                    alt="Executive synergy ledger and M&A integration dashboard"
                    aspectClass="aspect-[16/10]"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-midnight-900">
                    Standard Deliverable Suite
                  </h3>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {strategyPractice.deliverables.map((del) => (
                      <div
                        key={del}
                        className="border border-silver-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-midnight-900"
                      >
                        {del}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* SECTION 4: Practice 02 — Infrastructure & Capital Markets Advisory */}
      <section
        id={`practice-${infraPractice.id}`}
        className="section-editorial scroll-mt-24 bg-ice-sheen border-y border-silver-200"
      >
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <RevealBlock>
              <div className="rounded-lg border border-silver-200 bg-white p-6 shadow-editorial sm:p-8">
                <div className="flex items-center justify-between border-b border-silver-200 pb-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-600">
                    Capital Staging Architecture
                  </span>
                  <span className="font-mono text-xs font-bold text-midnight-900">
                    {infraPractice.benchmarkMetric} Optimized
                  </span>
                </div>

                <div className="mt-6 divide-y divide-silver-200 border border-silver-200">
                  {[
                    {
                      stage: 'Tranche I · Asset Baseline',
                      detail: 'Rate-base audit, regulatory tariff modeling & IRR hurdle alignment',
                    },
                    {
                      stage: 'Tranche II · Green Financing',
                      detail: 'ICMA-aligned green bond & sovereign co-investment structuring',
                    },
                    {
                      stage: 'Tranche III · Capex Control',
                      detail: 'Stage-gated contractor governance & permitting risk mitigation',
                    },
                    {
                      stage: 'Tranche IV · Telemetry',
                      detail: 'Grid availability reporting & institutional investor disclosures',
                    },
                  ].map((row) => (
                    <div key={row.stage} className="p-4 transition-colors hover:bg-ice-50/70">
                      <div className="font-mono text-xs font-bold text-royal-600">{row.stage}</div>
                      <div className="mt-1 text-sm font-medium text-midnight-900">{row.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              eyebrow={`Practice ${infraPractice.code} · ${infraPractice.timeline}`}
              title="Infrastructure &"
              serifHighlight="Capital Markets Advisory"
              description={infraPractice.description}
            />
            <ul className="mt-6 space-y-3">
              {infraPractice.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {infraPractice.deliverables.map((del) => (
                <div
                  key={del}
                  className="border border-silver-200 bg-white px-4 py-3 text-xs font-semibold text-midnight-900"
                >
                  {del}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Practice 03 — Enterprise Digital & AI Transformation (Midnight Navy Band) */}
      <section
        id={`practice-${transformPractice.id}`}
        className="section-editorial scroll-mt-24 bg-midnight-gradient text-white"
      >
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={`Practice ${transformPractice.code} · ${transformPractice.timeline}`}
              title="Enterprise Digital &"
              serifHighlight="AI Transformation"
              description={transformPractice.description}
              theme="dark"
            />
            <ul className="mt-6 space-y-3">
              {transformPractice.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-silver-200 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                to={`/contact?service=${encodeURIComponent(transformPractice.title)}#contact-form`}
                className="btn-executive"
              >
                <span>Scope Transformation Mandate</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {transformPractice.deliverables.map((del, idx) => (
              <RevealBlock key={del} delay={idx * 0.06}>
                <div className="panel-midnight flex h-full flex-col justify-between">
                  <span className="font-mono text-[11px] font-bold text-royal-300">
                    MODULE · 0{idx + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{del}</h3>
                  <div className="mt-4 h-[1px] w-12 bg-royal-400/50" />
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Practice 04 — Sovereign Risk & Regulatory Governance */}
      <section
        id={`practice-${governancePractice.id}`}
        className="section-editorial scroll-mt-24 bg-white"
      >
        <div className="container-editorial">
          <div className="grid items-start gap-10 rounded-lg border border-silver-200 bg-ice-50/60 p-8 shadow-editorial sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={`Practice ${governancePractice.code} · ${governancePractice.timeline}`}
                title="Sovereign Risk &"
                serifHighlight="Regulatory Governance"
                description={governancePractice.description}
              />
              <div className="mt-7 inline-flex items-center gap-4 border border-silver-200 bg-white px-5 py-3.5">
                <ShieldCheck className="h-6 w-6 text-royal-600" aria-hidden="true" />
                <div>
                  <div className="font-display text-xl font-extrabold text-midnight-900">
                    {governancePractice.benchmarkMetric} Jurisdictions
                  </div>
                  <div className="text-xs text-silver-500">
                    {governancePractice.benchmarkLabel}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-6">
              {governancePractice.highlights.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-md border border-silver-200 bg-white p-4"
                >
                  <span className="font-mono text-xs font-bold text-royal-600">0{idx + 1}</span>
                  <span className="text-sm font-medium text-midnight-900">{item}</span>
                </div>
              ))}
              <div className="pt-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(governancePractice.title)}#contact-form`}
                  className="btn-outline-light"
                >
                  <span>Request Governance Review</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Interactive 5-Phase Execution Methodology Stepper */}
      <section className="section-editorial bg-ice-50 border-y border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Execution Cadence"
            title="Five-Phase Institutional"
            serifHighlight="Delivery Methodology"
            description="Inspect each phase of a RKCorporate mandate from baseline diagnostic through institutional handover."
            align="center"
          />

          <div
            className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-5"
            role="tablist"
            aria-label="Methodology phases"
          >
            {methodologyPhases.map((phase, idx) => {
              const isActive = idx === activePhaseIndex;
              return (
                <button
                  key={phase.step}
                  id={`phase-tab-${phase.step}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`phase-panel-${phase.step}`}
                  onClick={() => setActivePhaseIndex(idx)}
                  className={`relative rounded-md border p-4 text-left transition-colors ${
                    isActive
                      ? 'border-midnight-900 text-white'
                      : 'border-silver-200 bg-white text-midnight-900 hover:border-royal-400'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="services-phase-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-midnight-gradient"
                    />
                  ) : null}
                  <div className="relative z-10">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isActive ? 'text-royal-300' : 'text-royal-600'
                      }`}
                    >
                      PHASE {phase.step}
                    </span>
                    <div className="mt-1 font-display text-xs font-bold sm:text-sm">
                      {phase.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.step}
              id={`phase-panel-${activePhase.step}`}
              role="tabpanel"
              aria-labelledby={`phase-tab-${activePhase.step}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid items-center gap-8 rounded-lg border border-silver-200 bg-white p-7 shadow-editorial sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal-600">
                  Phase {activePhase.step} · {activePhase.duration}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-midnight-900">{activePhase.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {activePhase.summary}
                </p>
              </div>
              <div className="space-y-2.5 lg:col-span-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-silver-500">
                  Board &amp; Executive Artifacts
                </div>
                {activePhase.artifacts.map((artifact) => (
                  <div
                    key={artifact}
                    className="flex items-center gap-2.5 border border-silver-200 bg-ice-50 px-4 py-3 text-sm font-semibold text-midnight-900"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-600" />
                    <span>{artifact}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 8: Analytical Frameworks & Quantitative Tooling */}
      <section id="frameworks" className="section-editorial scroll-mt-24 bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Analytical Infrastructure"
            title="Proprietary Quantitative Models &"
            serifHighlight="Governance Toolkits"
            description="Battle-tested modeling instruments calibrated across 31 jurisdictions and $142B in advised enterprise value."
            align="center"
          />

          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Analytical framework categories"
          >
            {analyticalFrameworks.map((cat) => {
              const isActive = cat.id === activeFramework.id;
              return (
                <button
                  key={cat.id}
                  id={`fw-tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`fw-panel-${cat.id}`}
                  onClick={() => setActiveFrameworkId(cat.id)}
                  className={`relative rounded-md px-5 py-2.5 text-xs font-semibold sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'border border-silver-200 bg-ice-50 text-midnight-900 hover:border-royal-400'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="services-fw-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-midnight-gradient"
                    />
                  ) : null}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFramework.id}
              id={`fw-panel-${activeFramework.id}`}
              role="tabpanel"
              aria-labelledby={`fw-tab-${activeFramework.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 rounded-lg border border-silver-200 bg-ice-50/70 p-6 sm:p-10"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-silver-200 pb-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-midnight-900">{activeFramework.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{activeFramework.description}</p>
                </div>
                <Layers className="hidden h-6 w-6 text-royal-600 sm:block" aria-hidden="true" />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activeFramework.frameworks.map((fw) => (
                  <div
                    key={fw.name}
                    className="rounded-md border border-silver-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-royal-400 hover:shadow-editorial"
                  >
                    <div className="font-display text-base font-bold text-midnight-900">
                      {fw.name}
                    </div>
                    <div className="mt-1 text-xs font-medium text-royal-600">{fw.role}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 9: Engagement & Commercial FAQs */}
      <section className="section-editorial bg-ice-50 border-t border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Mandate Governance FAQ"
            title="Clarity on Scope, Staffing &"
            serifHighlight="Fiduciary Independence"
            description="Key operational questions addressed for corporate secretaries, CFOs, and procurement committees."
            align="center"
          />

          <div className="mx-auto mt-12 max-w-4xl">
            <FaqAccordion items={servicesFaqs} />
          </div>
        </div>
      </section>

      {/* SECTION 10: Request Mandate Proposal CTA */}
      <CtaBanner
        eyebrow="Tailored Mandate Scoping"
        title="Ready to Structure Your Next Corporate"
        serifHighlight="Transaction or Transformation?"
        description="Outline your mandate objectives and timeline. A Managing Partner will respond within four business hours with a confidential scoping brief."
        primaryLabel="Request Mandate Proposal"
        primaryTo="/contact"
        secondaryLabel="Meet Practice Leads"
        secondaryTo="/team"
      />
    </>
  );
}
