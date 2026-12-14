import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import enterpriseShowcaseImg from '../assets/enterprise-showcase.jpg';
import heroArchitectureImg from '../assets/hero-architecture.jpg';
import studioCollaborationImg from '../assets/studio-collaboration.jpg';
import { CaseStudyModal } from '../components/shared/CaseStudyModal';
import { CtaBanner } from '../components/shared/CtaBanner';
import { PartnerLogoMark } from '../components/shared/PartnerLogoMark';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import {
  AnimatedHeadline,
  ParallaxFrame,
  RevealBlock,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/ui/MotionPrimitives';
import {
  differentiationLedger,
  executiveEndorsements,
  featuredMandates,
  firmStatistics,
  partnerInstitutions,
  sectorPractices,
} from '../data/corporateData';
import type { MandateCaseStudy } from '../data/corporateData';
import { advisoryPractices } from '../data/servicesData';

export function HomePage() {
  const [activePracticeId, setActivePracticeId] = useState(advisoryPractices[0].id);
  const [activeSectorId, setActiveSectorId] = useState(sectorPractices[0].id);
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [selectedMandate, setSelectedMandate] = useState<MandateCaseStudy | null>(null);

  const activePractice =
    advisoryPractices.find((p) => p.id === activePracticeId) ?? advisoryPractices[0];
  const activeSector =
    sectorPractices.find((s) => s.id === activeSectorId) ?? sectorPractices[0];
  const activeQuote = executiveEndorsements[activeQuoteIndex] ?? executiveEndorsements[0];

  const leadMandate = featuredMandates[0];
  const secondaryMandates = featuredMandates.slice(1);

  return (
    <>
      {/* SECTION 1: Midnight Navy Editorial Hero with Word-by-Word Reveal & Parallax */}
      <section className="relative overflow-hidden bg-midnight-gradient pb-16 pt-14 text-white sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div
          className="pointer-events-none absolute inset-0 bg-hairline-grid-dark bg-grid-architectural opacity-70"
          aria-hidden="true"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.55, 0.3], x: [0, 18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-28 top-10 h-[30rem] w-[30rem] rounded-full bg-royal-500/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-editorial relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="eyebrow-dark">
                  <span className="h-[1px] w-6 bg-royal-300" aria-hidden="true" />
                  Rk Global Holdings · Est. 2014
                </span>
              </motion.div>

              <AnimatedHeadline
                as="h1"
                text="Engineering"
                serifHighlight="institutional clarity"
                trailingText="for High-Stakes Capital & Corporate Strategy."
                theme="dark"
                delay={0.08}
                className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.7rem] lg:leading-[1.06]"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-xl text-base leading-relaxed text-silver-300 sm:text-lg"
              >
                An independent corporate advisory firm guiding supervisory boards, sovereign
                infrastructure operators, and global enterprises through cross-border M&amp;A,
                capital reallocation, and AI-enabled operational transformation.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link to="/contact" className="group btn-executive px-7 py-4">
                  <span>Initiate Executive Briefing</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link to="/services" className="btn-outline-dark px-7 py-4">
                  <span>Advisory Practices</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="mt-12 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-7"
              >
                <div className="pr-4">
                  <div className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    $142B
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-silver-400">
                    Capital Advised
                  </div>
                </div>
                <div className="px-4">
                  <div className="font-display text-2xl font-bold text-ice-200 tabular-nums sm:text-3xl">
                    94%
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-silver-400">
                    Repeat Mandates
                  </div>
                </div>
                <div className="pl-4">
                  <div className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    31
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-silver-400">
                    Jurisdictions
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="rounded-lg border border-white/15 bg-midnight-950/60 p-2 shadow-editorial-lg">
                  <ParallaxFrame
                    src={heroArchitectureImg}
                    alt="Architectural midnight navy and steel glass corporate headquarters"
                    aspectClass="aspect-[16/11]"
                    className="rounded-md"
                  />
                </div>

                {/* Architectural Floating Briefing Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 rounded-md border border-white/20 bg-midnight-950/90 p-5 backdrop-blur-md shadow-editorial-lg sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-royal-300">
                      Fiduciary Mandate Desk
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="mt-2 font-display text-lg font-bold text-white">
                    100% Partner-Owned
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-silver-300">
                    Conflict-free strategic counsel across Zurich, London, New York, and Singapore.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Institutional Partners Hairline Strip */}
      <section className="border-b border-silver-200 bg-ice-50 py-10 sm:py-12">
        <div className="container-editorial">
          <RevealBlock>
            <div className="flex flex-col justify-between gap-3 border-b border-silver-200 pb-5 sm:flex-row sm:items-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-600">
                Trusted by Supervisory Boards &amp; Global Institutions
              </p>
              <span className="font-mono text-[11px] font-medium text-royal-600">
                Energy · Banking · Life Sciences · Maritime Logistics
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-silver-200 border-x border-b border-silver-200 bg-white sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
              {partnerInstitutions.map((partner) => (
                <div
                  key={partner.id}
                  className="group flex flex-col justify-between p-4 transition-colors duration-200 hover:bg-ice-50/70"
                >
                  <div className="flex items-center gap-2.5">
                    <PartnerLogoMark id={partner.id} />
                    <span className="font-display text-xs font-bold text-midnight-900 sm:text-sm">
                      {partner.name}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-silver-500">
                    <span>{partner.sector}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 3: Executive Thesis / Company Introduction (Sticky Editorial Split) */}
      <section className="section-editorial bg-white">
        <div className="container-editorial grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              eyebrow="Institutional Identity"
              title="Where Capital Discipline Meets"
              serifHighlight="Operational Execution"
              description="Founded in Zurich in 2014, RKCorporate eliminates the divide between boardroom strategy consultancies and ground-level transformation offices."
            />

            <RevealBlock delay={0.12} className="mt-8 space-y-5 border-t border-silver-200 pt-6">
              {[
                {
                  title: 'Zero Conflict of Interest',
                  text: 'Partner-owned independence with no audit practices, underwriting arms, or software resale quotas.',
                },
                {
                  title: 'Principal-Led Workstreams',
                  text: 'Every mandate is staffed directly with Managing Directors and senior quantitative fellows.',
                },
                {
                  title: 'Audited Value Bridges',
                  text: 'Recommendations map transparently to ROIC expansion, working-capital release, and regulatory readiness.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-royal-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-midnight-900 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </RevealBlock>

            <RevealBlock delay={0.2} className="mt-8">
              <Link to="/about" className="btn-outline-light">
                <span>Explore Firm Charter &amp; History</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealBlock>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-silver-200 bg-ice-50 p-3 shadow-editorial">
              <ParallaxFrame
                src={studioCollaborationImg}
                alt="RKCorporate executive partners reviewing capital allocation metrics"
                aspectClass="aspect-[16/11]"
                className="rounded-md"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-silver-200 px-3 py-2 text-xs font-medium text-midnight-800">
                <span>Cross-Border Executive Alignment Desk</span>
                <span className="font-mono text-royal-600">
                  Zurich · London · New York · Singapore
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Core Advisory Practices (Interactive Split Selector) */}
      <section className="section-editorial bg-ice-50">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Advisory Practices"
              title="Four Integrated Disciplines for"
              serifHighlight="Enterprise Inflection Points"
              description="Select a practice below to inspect typical mandate scope, deliverables, and audited benchmarks."
            />
            <Link to="/services" className="btn-outline-light shrink-0">
              <span>Full Practice Matrix</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div
              className="divide-y divide-silver-200 border-y border-silver-200 lg:col-span-5"
              role="tablist"
              aria-label="Advisory practices"
            >
              {advisoryPractices.map((practice) => {
                const isActive = practice.id === activePractice.id;
                return (
                  <button
                    key={practice.id}
                    id={`home-practice-tab-${practice.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`home-practice-panel-${practice.id}`}
                    onClick={() => setActivePracticeId(practice.id)}
                    className="group relative flex w-full items-start justify-between gap-4 px-5 py-6 text-left transition-colors"
                  >
                    {isActive ? (
                      <motion.div
                        layoutId="home-practice-active-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 bg-midnight-gradient"
                      />
                    ) : null}

                    <div className="relative z-10 flex items-start gap-4">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-royal-300' : 'text-royal-600'
                        }`}
                      >
                        {practice.code}
                      </span>
                      <div>
                        <div
                          className={`font-display text-base font-bold sm:text-lg ${
                            isActive
                              ? 'text-white'
                              : 'text-midnight-900 group-hover:text-royal-600'
                          }`}
                        >
                          {practice.title}
                        </div>
                        <p
                          className={`mt-1 text-xs sm:text-sm ${
                            isActive ? 'text-silver-300' : 'text-slate-600'
                          }`}
                        >
                          {practice.tagline}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className={`relative z-10 mt-1 h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'translate-x-1 text-ice-200' : 'text-silver-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePractice.id}
                  id={`home-practice-panel-${activePractice.id}`}
                  role="tabpanel"
                  aria-labelledby={`home-practice-tab-${activePractice.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between rounded-lg border border-silver-200 bg-white p-7 shadow-editorial sm:p-10"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-silver-200 pb-6">
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-600">
                          Practice {activePractice.code} · {activePractice.timeline}
                        </span>
                        <h3 className="mt-1.5 text-2xl font-bold text-midnight-900">
                          {activePractice.title}
                        </h3>
                      </div>
                      <div className="border-l-2 border-royal-600 bg-ice-50 px-4 py-2.5 text-right">
                        <div className="font-display text-2xl font-extrabold text-royal-600 tabular-nums">
                          {activePractice.benchmarkMetric}
                        </div>
                        <div className="text-[11px] font-semibold text-slate-600">
                          {activePractice.benchmarkLabel}
                        </div>
                      </div>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-slate-600">
                      {activePractice.description}
                    </p>

                    <div className="mt-7">
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-silver-500">
                        Key Advisory Deliverables
                      </h4>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {activePractice.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2.5 border border-silver-200 bg-ice-50/60 px-4 py-3 text-sm font-medium text-midnight-900"
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-royal-600"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-silver-200 pt-6">
                    <span className="text-xs font-medium text-silver-500">
                      Ideal for: {activePractice.idealFor}
                    </span>
                    <Link
                      to={`/contact?service=${encodeURIComponent(activePractice.title)}#contact-form`}
                      className="btn-executive px-5 py-2.5"
                    >
                      <span>Brief Practice Lead</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Why RKCorporate — Editorial Numbered Ledger */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="The RKCorporate Standard"
            title="Why Global Boards Select an"
            serifHighlight="Independent Partnership"
            description="Five structural commitments that separate our counsel from multi-service holding conglomerates."
          />

          <StaggerGroup className="mt-12 divide-y divide-silver-200 border-y border-silver-200">
            {differentiationLedger.map((row) => (
              <StaggerItem key={row.number}>
                <div className="group grid items-baseline gap-4 px-2 py-7 transition-colors duration-200 hover:bg-ice-50/70 sm:px-4 lg:grid-cols-12">
                  <div className="flex items-center gap-4 lg:col-span-3">
                    <span className="font-mono text-xs font-bold text-royal-600">
                      {row.number}
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-silver-500">
                      {row.label}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-midnight-900 transition-colors group-hover:text-royal-600 sm:text-xl lg:col-span-4">
                    {row.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 lg:col-span-5">
                    {row.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 6: Full-Bleed Midnight Navy Benchmarks & Counters */}
      <section className="relative overflow-hidden bg-midnight-gradient py-20 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-hairline-grid-dark bg-grid-architectural opacity-60"
          aria-hidden="true"
        />
        <div className="container-editorial relative z-10">
          <SectionHeading
            eyebrow="Audited Institutional Record"
            title="Measured Outcomes Across"
            serifHighlight="Four Continents"
            description="Verified financial and operational benchmarks across multi-year mandates closed between 2014 and 2026."
            theme="dark"
            align="center"
          />

          <div className="mt-14 grid divide-y divide-white/15 border border-white/15 bg-white/[0.03] backdrop-blur-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {firmStatistics.map((stat) => (
              <div key={stat.id} className="p-8 text-center">
                <div className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ice-200">
                  {stat.label}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-silver-300 sm:text-sm">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Selected Mandates — Asymmetric Case Study Showcase */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Selected Mandates"
            title="Representative Engagements &"
            serifHighlight="Quantified Impact"
            description="Inspect redacted executive case studies across cross-border energy infrastructure, banking integration, and maritime supply telemetry."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Flagship Featured Mandate */}
            <RevealBlock className="lg:col-span-7">
              <article className="flex h-full flex-col justify-between rounded-lg border border-silver-200 bg-ice-50/70 p-6 shadow-editorial sm:p-8">
                <div>
                  <div className="overflow-hidden rounded-md border border-silver-200 bg-white">
                    <ParallaxFrame
                      src={enterpriseShowcaseImg}
                      alt="Institutional telemetry control suite deployed across client infrastructure"
                      aspectClass="aspect-[16/9]"
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-royal-600">
                      {leadMandate.accentTag}
                    </span>
                    <span className="font-mono text-xs text-silver-500">
                      {leadMandate.region} · {leadMandate.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold text-midnight-900 sm:text-3xl">
                    {leadMandate.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {leadMandate.summary}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-silver-200 pt-6">
                  <div>
                    <div className="font-display text-3xl font-extrabold text-royal-600 tabular-nums">
                      {leadMandate.outcomeMetric}
                    </div>
                    <div className="text-xs font-semibold text-midnight-800">
                      {leadMandate.outcomeLabel}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedMandate(leadMandate)}
                    className="btn-executive px-5 py-3"
                  >
                    <span>Open Mandate Dossier</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </RevealBlock>

            {/* Stacked Secondary Mandates */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondaryMandates.map((mandate, idx) => (
                <RevealBlock key={mandate.id} delay={0.08 * (idx + 1)} className="flex-1">
                  <article className="panel-editorial flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-royal-600">
                          {mandate.accentTag}
                        </span>
                        <span className="font-mono text-xs text-silver-500">{mandate.year}</span>
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-midnight-900">
                        {mandate.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {mandate.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-4 border-t border-silver-200 pt-4">
                      <div>
                        <div className="font-display text-2xl font-extrabold text-royal-600 tabular-nums">
                          {mandate.outcomeMetric}
                        </div>
                        <div className="text-[11px] font-medium text-midnight-800">
                          {mandate.outcomeLabel}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedMandate(mandate)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-600 transition-colors hover:text-midnight-900"
                      >
                        <span>Inspect Brief</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Sector Intelligence Matrix (Soft Ice Sheen) */}
      <section className="section-editorial bg-ice-sheen border-y border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Sector Intelligence"
            title="Deep Domain Fluency Across"
            serifHighlight="Regulated Industries"
            description="Filter our industry specialization below to inspect core advisory deliverables and measured sector benchmarks."
            align="center"
          />

          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Sector specializations"
          >
            {sectorPractices.map((sector) => {
              const isActive = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  id={`sector-tab-${sector.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`sector-panel-${sector.id}`}
                  onClick={() => setActiveSectorId(sector.id)}
                  className={`relative rounded-md px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'border border-silver-200 bg-white text-midnight-900 hover:border-royal-400'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="home-sector-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-midnight-gradient"
                    />
                  ) : null}
                  <span className="relative z-10">{sector.title.split('&')[0].trim()}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.id}
              id={`sector-panel-${activeSector.id}`}
              role="tabpanel"
              aria-labelledby={`sector-tab-${activeSector.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid items-center gap-8 rounded-lg border border-silver-200 bg-white p-7 shadow-editorial sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-600">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{activeSector.subtitle}</span>
                </div>
                <h3 className="mt-3 text-2xl font-bold text-midnight-900 sm:text-3xl">
                  {activeSector.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeSector.description}
                </p>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {activeSector.deliverables.map((del) => (
                    <div
                      key={del}
                      className="flex items-center gap-2.5 border border-silver-200 bg-ice-50 px-3.5 py-2.5 text-xs font-semibold text-midnight-900"
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0 text-royal-600" aria-hidden="true" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-md bg-midnight-gradient p-7 text-white lg:col-span-5">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-300">
                    Sector Impact Benchmark
                  </span>
                  <div className="mt-4 font-display text-5xl font-extrabold text-white tabular-nums">
                    {activeSector.metricValue}
                  </div>
                  <p className="mt-2 text-sm text-silver-300">{activeSector.metricLabel}</p>
                </div>
                <div className="mt-8 border-t border-white/15 pt-5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ice-200 transition-colors hover:text-white"
                  >
                    <span>Request Sector Briefing</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 9: Editorial Board & Executive Endorsements */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Executive Endorsements"
                title="Direct Perspectives from"
                serifHighlight="Supervisory Chairs & CEOs"
                description="Verified institutional commentary from boards advised across Europe, North America, and Asia-Pacific."
              />

              <div className="mt-8 space-y-2.5">
                {executiveEndorsements.map((item, idx) => {
                  const isActive = idx === activeQuoteIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveQuoteIndex(idx)}
                      className={`flex w-full items-center justify-between rounded-md border px-4 py-3.5 text-left transition-all ${
                        isActive
                          ? 'border-royal-600 bg-ice-50 text-midnight-900 shadow-sm'
                          : 'border-silver-200 bg-white text-slate-600 hover:border-royal-400'
                      }`}
                    >
                      <div>
                        <div className="font-display text-sm font-bold text-midnight-900">
                          {item.author}
                        </div>
                        <div className="text-xs text-silver-500">{item.organization}</div>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-royal-600">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeQuote.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-lg border border-silver-200 bg-ice-50/70 p-8 shadow-editorial sm:p-12"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-serif text-6xl leading-none text-royal-600" aria-hidden="true">
                      &ldquo;
                    </span>
                    <span className="rounded-sm border border-royal-500/20 bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-royal-600">
                      {activeQuote.mandateTag}
                    </span>
                  </div>

                  <blockquote className="mt-4 font-serif text-2xl italic leading-snug text-midnight-900 sm:text-3xl">
                    {activeQuote.quote}
                  </blockquote>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-silver-200 pt-6">
                    <div>
                      <div className="font-display text-base font-bold text-midnight-900">
                        {activeQuote.author}
                      </div>
                      <div className="text-xs font-semibold text-royal-600">
                        {activeQuote.role} · {activeQuote.organization}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-silver-500">
                      <ShieldCheck className="h-4 w-4 text-royal-600" aria-hidden="true" />
                      {activeQuote.region}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Executive Briefing CTA */}
      <CtaBanner
        eyebrow="Confidential Board Advisory"
        title="Partner With RKCorporate on Your Next"
        serifHighlight="Strategic Inflection"
        description="Schedule a private 30-minute mandate alignment call with a Zurich, London, New York, or Singapore Managing Partner."
        primaryLabel="Initiate a Mandate"
        primaryTo="/contact"
        secondaryLabel="Meet Executive Leadership"
        secondaryTo="/team"
      />

      <CaseStudyModal project={selectedMandate} onClose={() => setSelectedMandate(null)} />
    </>
  );
}
