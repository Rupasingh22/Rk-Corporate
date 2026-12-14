import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Globe2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import studioCollaborationImg from '../assets/studio-collaboration.jpg';
import { ExecutiveProfileCard } from '../components/shared/ExecutiveProfileCard';
import { PageHero } from '../components/shared/PageHero';
import {
  ParallaxFrame,
  RevealBlock,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/ui/MotionPrimitives';
import {
  advisoryCouncil,
  executiveCommittee,
  openFellowships,
  practiceDirectors,
  quantitativeFellows,
} from '../data/teamData';

const divisionFilterTabs = [
  { id: 'all', label: 'Full Firm Roster' },
  { id: 'Executive Committee', label: 'Executive Committee' },
  { id: 'Practice Directors', label: 'Practice Directors' },
  { id: 'Quantitative Fellows', label: 'Quantitative Fellows' },
  { id: 'Advisory Council', label: 'Advisory Council' },
] as const;

const cultureTenets = [
  {
    code: '01',
    icon: Compass,
    title: 'Intellectual Honesty Over Consensus',
    detail: 'Analytical dissent is encouraged in internal partner reviews so client boards receive stress-tested truth.',
  },
  {
    code: '02',
    icon: ShieldCheck,
    title: 'Senior-Dense Accountability',
    detail: 'Small, focused teams of Managing Directors and Principal Fellows replace pyramidal analyst leverage.',
  },
  {
    code: '03',
    icon: Globe2,
    title: 'One Global Partnership',
    detail: 'Shared partner economics across Zurich, London, New York, and Singapore eliminate regional turf barriers.',
  },
  {
    code: '04',
    icon: Award,
    title: 'Long-Term Research Sabbaticals',
    detail: 'Annual research fellowships allow principals to publish institutional monographs on capital and climate risk.',
  },
];

export function TeamPage() {
  const [selectedDivision, setSelectedDivision] =
    useState<(typeof divisionFilterTabs)[number]['id']>('all');

  const allProfiles = [
    ...executiveCommittee,
    ...practiceDirectors,
    ...quantitativeFellows,
    ...advisoryCouncil,
  ];

  const filteredDirectory =
    selectedDivision === 'all'
      ? allProfiles
      : allProfiles.filter((profile) => profile.division === selectedDivision);

  return (
    <>
      {/* SECTION 1: Team Hero */}
      <PageHero
        eyebrow="Leadership & Partnership"
        title="Managing Partners,"
        serifHighlight="Directors & Fellows"
        description="RKCorporate is built around a senior-only partnership model. Every engagement is led directly by seasoned capital strategists, operational architects, and quantitative researchers."
        breadcrumbLabel="Our Team"
        aside={
          <div className="panel-midnight">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-300">
              Partnership Metrics
            </div>
            <div className="mt-4 grid grid-cols-2 divide-x divide-white/15 border border-white/15">
              <div className="p-4">
                <div className="font-display text-2xl font-extrabold text-white">14.2 yrs</div>
                <div className="mt-1 font-mono text-[11px] text-silver-300">Median Tenure</div>
              </div>
              <div className="p-4">
                <div className="font-display text-2xl font-extrabold text-ice-200">96%</div>
                <div className="mt-1 font-mono text-[11px] text-silver-300">Partner Retention</div>
              </div>
            </div>
          </div>
        }
      />

      {/* SECTION 2: Partnership Philosophy & Studio Collaboration */}
      <section className="section-editorial bg-white">
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-silver-200 bg-ice-50 p-3 shadow-editorial">
              <ParallaxFrame
                src={studioCollaborationImg}
                alt="RKCorporate senior partners and fellows in cross-border working session"
                aspectClass="aspect-[16/11]"
                className="rounded-md"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Partnership Model"
              title="Direct Access to the Principals"
              serifHighlight="Accountable for Outcomes"
              description="Traditional global consultancies pitch with senior rainmakers and staff delivery with rotating junior cohorts. RKCorporate reverses that ratio."
            />
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Our engagement teams average more than 14 years of institutional experience across
              investment banking, energy infrastructure, industrial operations, and quantitative risk
              modeling.
            </p>
            <div className="mt-8 grid grid-cols-3 divide-x divide-silver-200 border-y border-silver-200 py-5">
              <div className="pr-4">
                <div className="font-display text-2xl font-bold text-midnight-900">12</div>
                <div className="mt-0.5 text-xs font-medium text-silver-500">Managing Partners</div>
              </div>
              <div className="px-4">
                <div className="font-display text-2xl font-bold text-royal-600">28</div>
                <div className="mt-0.5 text-xs font-medium text-silver-500">Practice Directors</div>
              </div>
              <div className="pl-4">
                <div className="font-display text-2xl font-bold text-midnight-900">19</div>
                <div className="mt-0.5 text-xs font-medium text-silver-500">Quant Fellows</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Executive Committee (3-Column Featured Grid) */}
      <section className="section-editorial bg-ice-50 border-y border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Executive Committee"
            title="Managing Partners &"
            serifHighlight="Global Chairs"
            description="Stewards of firm governance, client board alignment, and cross-border mandate quality."
          />

          <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-3">
            {executiveCommittee.map((member) => (
              <StaggerItem key={member.id}>
                <ExecutiveProfileCard profile={member} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 4: Practice Directors (2-Column Horizontal Editorial Rows) */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Practice Leadership"
            title="Sector & Functional"
            serifHighlight="Practice Directors"
            description="Operational leaders directing clean energy capital, APAC maritime logistics, regulatory compliance, and treasury transformations."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {practiceDirectors.map((director, idx) => (
              <RevealBlock key={director.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between gap-6 rounded-lg border border-silver-200 bg-white p-6 shadow-editorial sm:flex-row sm:items-start">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-gradient-to-br ${director.accentTone} font-display text-base font-bold text-white`}
                  >
                    {director.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-midnight-900">{director.name}</h3>
                      <span className="font-mono text-[11px] font-semibold text-royal-600">
                        {director.location}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-royal-600">{director.role}</p>
                    <p className="mt-1 font-mono text-[11px] text-silver-500">
                      {director.credentials} · {director.tenure}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{director.bio}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {director.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-sm bg-ice-50 px-2.5 py-1 text-[11px] font-semibold text-midnight-800"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Quantitative Fellows (4-Column Compact Hairline Grid) */}
      <section className="section-editorial bg-ice-sheen border-y border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="RKCorporate Quantitative Lab"
            title="Principal Quantitative &"
            serifHighlight="Risk Fellows"
            description="Applied mathematicians, risk economists, and systems engineers powering RKCorporate’s analytical models."
          />

          <div className="mt-12 grid divide-y divide-silver-200 border border-silver-200 bg-white sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {quantitativeFellows.map((fellow) => (
              <article key={fellow.id} className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-royal-600">
                      {fellow.initials}
                    </span>
                    <span className="font-mono text-[11px] text-silver-500">
                      {fellow.location}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-midnight-900">{fellow.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-royal-600">{fellow.role}</p>
                  <p className="mt-1 font-mono text-[11px] text-silver-500">
                    {fellow.credentials}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{fellow.bio}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-silver-200 pt-3">
                  {fellow.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="bg-ice-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-midnight-800"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Global Advisory Council (Midnight Navy Band) */}
      <section className="section-editorial bg-midnight-gradient text-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="External Stewardship"
            title="Global Advisory"
            serifHighlight="Council"
            description="Distinguished former central bankers, industrial chief executives, and maritime regulators providing independent counsel."
            theme="dark"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {advisoryCouncil.map((advisor, idx) => (
              <RevealBlock key={advisor.id} delay={idx * 0.08}>
                <ExecutiveProfileCard profile={advisor} dark />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Interactive Firm Roster Filter */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Interactive Directory"
            title="Explore Leadership by"
            serifHighlight="Firm Division"
            description="Filter our global directory across Executive Committee, Practice Directors, Quantitative Fellows, and Advisory Council."
            align="center"
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {divisionFilterTabs.map((tab) => {
              const isActive = selectedDivision === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedDivision(tab.id)}
                  className={`relative rounded-md px-4 py-2 text-xs font-semibold sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'border border-silver-200 bg-ice-50 text-midnight-900 hover:border-royal-400'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="team-division-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-midnight-gradient"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="mt-10 divide-y divide-silver-200 border-y border-silver-200">
            <AnimatePresence mode="popLayout">
              {filteredDirectory.map((person) => (
                <motion.div
                  key={person.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="grid items-center gap-3 py-4 sm:grid-cols-12"
                >
                  <div className="font-display text-sm font-bold text-midnight-900 sm:col-span-3">
                    {person.name}
                  </div>
                  <div className="text-xs font-semibold text-royal-600 sm:col-span-4">
                    {person.role}
                  </div>
                  <div className="font-mono text-xs text-silver-500 sm:col-span-3">
                    {person.division}
                  </div>
                  <div className="font-mono text-xs text-midnight-800 sm:col-span-2 sm:text-right">
                    {person.location}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: Firm Culture & Meritocracy */}
      <section className="section-editorial bg-ice-50 border-y border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Firm Culture"
            title="A Meritocracy of Rigor,"
            serifHighlight="Discretion & Craft"
            description="How we preserve institutional excellence across four global capitals."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cultureTenets.map((tenet, idx) => {
              const Icon = tenet.icon;
              return (
                <RevealBlock key={tenet.code} delay={idx * 0.06}>
                  <div className="panel-editorial h-full">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-royal-600" aria-hidden="true" />
                      <span className="font-mono text-xs font-bold text-silver-400">
                        {tenet.code}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-midnight-900">{tenet.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{tenet.detail}</p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: Talent Advantage & Executive Development */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <RevealBlock>
            <div className="grid items-center gap-10 rounded-lg border border-silver-200 bg-ice-sheen p-8 shadow-editorial sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="eyebrow-light">
                  <span className="h-[1px] w-6 bg-royal-600" aria-hidden="true" />
                  Why RKCorporate Teams Outperform
                </span>
                <h2 className="mt-4 text-3xl font-bold text-midnight-900 sm:text-4xl">
                  Experienced Stewardship at Every Table
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Our cross-border fellowship program rotates senior principals across Zurich,
                  London, New York, and Singapore—ensuring every mandate draws on firsthand global
                  pattern recognition.
                </p>
              </div>

              <div className="space-y-3.5 lg:col-span-6">
                {[
                  {
                    icon: Users,
                    title: 'Zero Pyramidal Bait-and-Switch',
                    text: 'The Managing Partners leading your diagnostic stay embedded through rollout.',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'Multidisciplinary Pod Composition',
                    text: 'Capital strategists, regulatory counsel, and quantitative fellows in one unit.',
                  },
                  {
                    icon: ArrowRight,
                    title: 'Peer-Reviewed Board Deliverables',
                    text: 'Every capital model undergoes blind stress testing by our Quantitative Lab.',
                  },
                ].map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="flex items-start gap-4 rounded-md border border-silver-200 bg-white p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ice-50 text-royal-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-midnight-900">{point.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{point.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 10: Careers & Senior Fellowships CTA */}
      <section className="section-editorial bg-ice-50">
        <div className="container-editorial">
          <RevealBlock>
            <div className="rounded-lg bg-midnight-gradient p-8 text-white shadow-editorial-lg sm:p-12">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="eyebrow-dark">
                    <Briefcase className="h-3.5 w-3.5 text-royal-300" aria-hidden="true" />
                    Fellowships &amp; Principal Appointments
                  </span>
                  <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                    Join a Partnership Built for{' '}
                    <span className="font-serif italic font-normal text-ice-200">
                      Career Mastery
                    </span>
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-silver-300">
                    We invite experienced directors, quantitative economists, and restructuring
                    leaders across Zurich, London, New York, and Singapore to introduce themselves.
                  </p>
                  <div className="mt-7">
                    <Link
                      to="/contact?service=Careers+%26+Fellowships#contact-form"
                      className="btn-executive"
                    >
                      <span>Submit Executive Dossier</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-6">
                  {openFellowships.map((role) => (
                    <Link
                      key={role.title}
                      to={`/contact?service=Careers+%26+Fellowships&role=${encodeURIComponent(role.title)}#contact-form`}
                      className="group flex items-center justify-between gap-4 rounded-md border border-white/15 bg-white/[0.06] p-4 transition-all hover:border-royal-300/60 hover:bg-white/[0.12]"
                    >
                      <div>
                        <div className="font-display text-base font-bold text-white">
                          {role.title}
                        </div>
                        <div className="mt-1 font-mono text-xs text-silver-300">
                          {role.type} · {role.location}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-royal-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
