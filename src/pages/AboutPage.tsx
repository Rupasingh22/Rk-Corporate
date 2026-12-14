import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  FileCheck2,
  Globe2,
  Lock,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroArchitectureImg from '../assets/hero-architecture.jpg';
import studioCollaborationImg from '../assets/studio-collaboration.jpg';
import { CtaBanner } from '../components/shared/CtaBanner';
import { PageHero } from '../components/shared/PageHero';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import {
  ParallaxFrame,
  RevealBlock,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/ui/MotionPrimitives';
import { siteConfig } from '../config/siteConfig';
import {
  corporateMilestones,
  firmStatistics,
  operatingPrinciples,
} from '../data/corporateData';

const governanceProtocols = [
  {
    code: 'GOV-01',
    icon: ShieldCheck,
    title: 'Zero Conflict-of-Interest Charter',
    description:
      'RKCorporate accepts no software resale commissions, brokerage retainers, or statutory audit work—ensuring absolute objectivity for supervisory boards.',
  },
  {
    code: 'GOV-02',
    icon: Lock,
    title: 'Air-Gapped Clean-Room Standards',
    description:
      'Material non-public M&A and restructuring engagements operate within strictly segregated data environments governed by Swiss privacy norms.',
  },
  {
    code: 'GOV-03',
    icon: FileCheck2,
    title: 'Milestone-Anchored Value Bridges',
    description:
      'Every phase reports against CFO-audited baseline metrics—measuring real EBITDA expansion, working-capital release, and risk compression.',
  },
  {
    code: 'GOV-04',
    icon: Compass,
    title: 'Long-Horizon Stewardship',
    description:
      'Over 94% of client boards retain RKCorporate across consecutive multi-year capital cycles, preserving institutional memory.',
  },
];

export function AboutPage() {
  return (
    <>
      {/* SECTION 1: About Hero */}
      <PageHero
        eyebrow="About RKCorporate Group"
        title="Built on Fiduciary Rigor and"
        serifHighlight="Operational Permanence"
        description="Chartered in Zurich in 2014, RKCorporate is an independent corporate strategy and capital advisory partnership serving institutional boards across four continents."
        breadcrumbLabel="About Us"
        aside={
          <div className="panel-midnight">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-300">
              Institutional Charter Snapshot
            </div>
            <div className="mt-5 grid grid-cols-2 divide-x divide-y divide-white/10 border border-white/10">
              <div className="p-4">
                <div className="font-display text-2xl font-extrabold text-white">2014</div>
                <div className="mt-1 font-mono text-[11px] text-silver-300">Chartered Zurich</div>
              </div>
              <div className="p-4">
                <div className="font-display text-2xl font-extrabold text-ice-200">4 Hubs</div>
                <div className="mt-1 font-mono text-[11px] text-silver-300">ZRH · LDN · NYC · SGP</div>
              </div>
              <div className="p-4">
                <div className="font-display text-2xl font-extrabold text-white">100%</div>
                <div className="mt-1 font-mono text-[11px] text-silver-300">Partner-Owned</div>
              </div>
              <div className="p-4">
                <div className="font-display text-2xl font-extrabold text-ice-200">31</div>
                <div className="mt-1 font-mono text-[11px] text-silver-300">Jurisdictions</div>
              </div>
            </div>
          </div>
        }
      />

      {/* SECTION 2: Institutional Identity & Pull-Quote Editorial Narrative */}
      <section className="section-editorial bg-white">
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Institutional Identity"
              title="Independent Counsel for"
              serifHighlight="Complex Capital Decisions"
              description="RKCorporate was established to answer a structural flaw in corporate advisory: strategic recommendations divorced from balance-sheet reality and operational execution."
            />

            <RevealBlock delay={0.12}>
              <blockquote className="mt-7 border-l-2 border-royal-600 pl-5 font-serif text-2xl italic leading-snug text-midnight-900">
                &ldquo;Boards do not suffer from a shortage of slide decks—they require principled
                architects willing to remain accountable until value appears on the audited ledger.&rdquo;
              </blockquote>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                Today, our Managing Directors, Practice Directors, and Quantitative Fellows operate as
                one synchronized partnership across Zurich, London, New York, and Singapore.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/team" className="btn-executive">
                  <span>Executive Leadership</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/services" className="btn-outline-light">
                  <span>Advisory Practices</span>
                </Link>
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg border border-silver-200 bg-ice-50 p-3 shadow-editorial">
              <ParallaxFrame
                src={studioCollaborationImg}
                alt="RKCorporate Managing Directors in board strategy review"
                aspectClass="aspect-[16/11]"
                className="rounded-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Historical Trajectory — Vertical Architectural Timeline */}
      <section className="section-editorial bg-ice-50 border-y border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Firm Trajectory"
            title="Twelve Years of Measured"
            serifHighlight="International Expansion"
            description="Deliberate, partner-led growth anchored in the world’s primary financial and industrial capitals."
          />

          <div className="relative mt-14 border-l-2 border-royal-600/30 pl-8 sm:pl-12">
            <div className="space-y-10">
              {corporateMilestones.map((milestone, idx) => (
                <RevealBlock key={milestone.year} delay={idx * 0.06}>
                  <div className="relative grid gap-4 rounded-lg border border-silver-200 bg-white p-6 shadow-sm sm:grid-cols-12 sm:items-center sm:p-7">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.6rem] top-8 h-3.5 w-3.5 rounded-full border-2 border-white bg-royal-600 shadow-sm sm:-left-[3.6rem]"
                    />
                    <div className="sm:col-span-3">
                      <span className="font-mono text-2xl font-bold text-royal-600">
                        {milestone.year}
                      </span>
                    </div>
                    <div className="sm:col-span-4">
                      <h3 className="text-lg font-bold text-midnight-900">{milestone.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 sm:col-span-5">
                      {milestone.description}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Our Mandate & Mission */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <RevealBlock>
            <div className="grid items-center gap-10 rounded-lg border border-silver-200 bg-ice-sheen p-8 shadow-editorial sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-midnight-gradient text-white">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="mt-5">
                  <span className="eyebrow-light">
                    <span className="h-[1px] w-6 bg-royal-600" aria-hidden="true" />
                    Our Mandate
                  </span>
                </div>
                <h2 className="mt-4 text-3xl font-bold text-midnight-900 sm:text-4xl">
                  Equip Institutions to Allocate Capital With{' '}
                  <span className="font-serif italic font-normal text-royal-600">
                    Quantitative Conviction
                  </span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  Our mission is to help leadership teams cut through macroeconomic volatility,
                  execute high-complexity integrations without disruption, and build durable
                  enterprise operating leverage.
                </p>
              </div>

              <div className="space-y-3.5 lg:col-span-5">
                {[
                  'Anchor every strategic decision to audited unit economics',
                  'Preserve organizational continuity during cross-border M&A',
                  'Transfer lasting analytical capability to client executive teams',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-md border border-silver-200 bg-white p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-royal-600"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-midnight-900">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 5: Long-Term Vision (Midnight Navy Full-Bleed) */}
      <section className="relative overflow-hidden bg-midnight-gradient py-20 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-hairline-grid-dark bg-grid-architectural opacity-60"
          aria-hidden="true"
        />
        <div className="container-editorial relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-white/20 bg-white/10 text-ice-200">
              <Eye className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="mt-5">
              <span className="eyebrow-dark">
                <span className="h-[1px] w-6 bg-royal-300" aria-hidden="true" />
                Long-Term Vision
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              The Global Benchmark for{' '}
              <span className="font-serif italic font-normal text-ice-200">
                Conflict-Free
              </span>{' '}
              Corporate Stewardship
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver-300 sm:text-lg">
              We envision an international advisory standard defined by fiduciary loyalty, verifiable
              execution metrics, and zero commercial entanglement with product vendors or capital
              underwriters.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="panel-midnight">
              <Globe2 className="h-6 w-6 text-royal-300" aria-hidden="true" />
              <div className="mt-3 font-display text-lg font-bold text-white">
                Multi-Jurisdictional
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-silver-300">
                Coordinated compliance across European, UK, US, and APAC regulatory frameworks.
              </p>
            </div>
            <div className="panel-midnight">
              <Award className="h-6 w-6 text-royal-300" aria-hidden="true" />
              <div className="mt-3 font-display text-lg font-bold text-white">
                Partner-Owned
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-silver-300">
                No external shareholders pressuring short-term billing over board outcomes.
              </p>
            </div>
            <div className="panel-midnight sm:col-span-2">
              <ParallaxFrame
                src={heroArchitectureImg}
                alt="Architectural glass facade symbolizing institutional permanence"
                aspectClass="aspect-[16/7]"
                className="rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Operating Principles — 2x3 Hairline Architectural Matrix */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Operating Principles"
            title="Six Non-Negotiable Tenets of"
            serifHighlight="RKCorporate Conduct"
            description="Every partner and fellow commits annually to these fiduciary and analytical standards."
            align="center"
          />

          <StaggerGroup className="mt-12 grid border border-silver-200 divide-y divide-silver-200 sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
            {operatingPrinciples.map((principle) => (
              <StaggerItem key={principle.code}>
                <div className="group flex h-full flex-col justify-between p-7 transition-colors duration-200 hover:bg-ice-50/70 sm:p-8">
                  <div>
                    <span className="font-mono text-xs font-bold text-royal-600">
                      PRINCIPLE · {principle.code}
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-midnight-900 transition-colors group-hover:text-royal-600">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {principle.description}
                    </p>
                  </div>
                  <div className="mt-6 h-[2px] w-10 bg-silver-200 transition-all duration-300 group-hover:w-20 group-hover:bg-royal-600" />
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 7: Board & Operating Governance (Sticky Split) */}
      <section className="section-editorial bg-ice-50 border-y border-silver-200">
        <div className="container-editorial grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              eyebrow="Institutional Governance"
              title="Why Supervisory Boards"
              serifHighlight="Trust RKCorporate"
              description="Built-in fiduciary safeguards engineered specifically for publicly listed corporations, clearing banks, and sovereign operators."
            />
          </div>

          <div className="space-y-4 lg:col-span-7">
            {governanceProtocols.map((protocol, idx) => {
              const Icon = protocol.icon;
              return (
                <RevealBlock key={protocol.code} delay={idx * 0.06}>
                  <div className="flex items-start gap-5 rounded-lg border border-silver-200 bg-white p-6 shadow-editorial sm:p-7">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-midnight-gradient text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-royal-600">
                        {protocol.code}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-midnight-900">{protocol.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {protocol.description}
                      </p>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: Global Footprint & Regional Focus */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Global Footprint"
            title="Four Synchronized Hubs Across"
            serifHighlight="Primary Financial Capitals"
            description="Local regulatory fluency combined with unified cross-border mandate execution."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.offices.map((office, idx) => (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="flex flex-col justify-between rounded-lg border border-silver-200 bg-ice-50/50 p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-royal-600">
                      {office.country}
                    </span>
                    <span className="font-mono text-[11px] text-silver-500">
                      {office.timezone.split(' ')[0]}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold text-midnight-900">{office.city}</h3>
                  <p className="mt-1 text-xs font-semibold text-royal-600">{office.role}</p>
                  <p className="mt-4 text-xs leading-relaxed text-slate-600">
                    {office.practiceFocus}
                  </p>
                </div>
                <div className="mt-6 border-t border-silver-200 pt-4 font-mono text-[11px] text-silver-500">
                  {office.coordinatesLabel}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Verified Firm Achievements */}
      <section className="bg-midnight-gradient py-16 text-white sm:py-20">
        <div className="container-editorial">
          <div className="grid divide-y divide-white/15 border border-white/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {firmStatistics.map((stat) => (
              <div key={stat.id} className="p-7 text-center">
                <div className="font-display text-4xl font-extrabold text-white">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ice-200">
                  {stat.label}
                </div>
                <p className="mt-2 text-xs text-silver-300">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Partner With RKCorporate CTA */}
      <CtaBanner
        eyebrow="Work With RKCorporate"
        title="Ready to Brief Our Zurich, London, New York, or Singapore"
        serifHighlight="Managing Partners?"
        description="Initiate a confidential conversation regarding upcoming corporate strategy, M&A integration, or infrastructure capital mandates."
        primaryLabel="Initiate Mandate"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />
    </>
  );
}
