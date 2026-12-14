import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Globe2,
  Handshake,
  Mail,
  MapPin,
  Newspaper,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CtaBanner } from '../components/shared/CtaBanner';
import { PageHero } from '../components/shared/PageHero';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { RevealBlock, SectionHeading } from '../components/ui/MotionPrimitives';
import { SocialIcon } from '../components/ui/SocialIcon';
import { siteConfig } from '../config/siteConfig';
import { contactFaqs } from '../data/servicesData';

interface MandateFormState {
  fullName: string;
  email: string;
  organization: string;
  mandateTrack: string;
  scaleHorizon: string;
  brief: string;
  ndaRequired: boolean;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof MandateFormState, string>>;

const mandateTrackOptions = [
  'Corporate Strategy & M&A Integration',
  'Infrastructure & Capital Markets Advisory',
  'Enterprise Digital & AI Transformation',
  'Sovereign Risk & Regulatory Governance',
  'Board RFP & Governance Inquiry',
  'Careers & Fellowships',
] as const;

const initialFormState: MandateFormState = {
  fullName: '',
  email: '',
  organization: '',
  mandateTrack: 'Corporate Strategy & M&A Integration',
  scaleHorizon: '$500M – $2B Enterprise Scale',
  brief: '',
  ndaRequired: false,
  consent: false,
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [formState, setFormState] = useState<MandateFormState>(() => {
    const requestedService = searchParams.get('service');
    const requestedRole = searchParams.get('role');
    const matched = mandateTrackOptions.find((option) => option === requestedService);

    return {
      ...initialFormState,
      mandateTrack: matched ?? initialFormState.mandateTrack,
      brief: requestedRole
        ? `Executive application / introduction regarding ${requestedRole}. Background and institutional track record:`
        : initialFormState.brief,
    };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [selectedOfficeId, setSelectedOfficeId] = useState(siteConfig.offices[0].id);
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedOffice =
    siteConfig.offices.find((office) => office.id === selectedOfficeId) ?? siteConfig.offices[0];

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (formState.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name and title.';
    }
    if (!emailPattern.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid corporate or institutional email.';
    }
    if (formState.organization.trim().length < 2) {
      nextErrors.organization = 'Please specify your institution or enterprise.';
    }
    if (formState.brief.trim().length < 20) {
      nextErrors.brief = 'Please share at least 20 characters outlining your mandate context.';
    }
    if (!formState.consent) {
      nextErrors.consent = 'Please confirm authorization for RKCorporate to process this demo brief.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const referenceCode = `VBG-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(referenceCode);
  };

  const handleReset = () => {
    setFormState(initialFormState);
    setErrors({});
    setSubmittedRef(null);
  };

  const getLocalHourLabel = (utcOffsetHours: number) => {
    const utcMinutes = currentTime.getUTCHours() * 60 + currentTime.getUTCMinutes();
    const localMinutes = (utcMinutes + utcOffsetHours * 60 + 1440) % 1440;
    const hour = Math.floor(localMinutes / 60);
    const minute = localMinutes % 60;
    const day = currentTime.getUTCDay();
    const isWeekday = day >= 1 && day <= 5;
    const isOpen = isWeekday && hour >= 9 && hour < 18;
    const formatted = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    return { formatted, isOpen };
  };

  return (
    <>
      {/* SECTION 1: Contact Hero */}
      <PageHero
        eyebrow="Global Mandate Desk"
        title="Initiate a Confidential"
        serifHighlight="Partner Briefing"
        description="Connect directly with our Managing Partners across Zurich, London, New York, and Singapore regarding upcoming strategic mandates, board RFPs, or institutional research."
        breadcrumbLabel="Contact Us"
        aside={
          <div className="panel-midnight">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-300">
              Partner Response SLA
            </div>
            <div className="mt-3 font-display text-2xl font-bold text-white">
              {siteConfig.responseSla}
            </div>
            <p className="mt-2 text-sm text-silver-300">
              Every mandate brief is reviewed personally by a regional Managing Partner—never
              filtered through automated ticketing.
            </p>
          </div>
        }
      />

      {/* SECTION 2: Direct Executive Desks */}
      <section className="border-b border-silver-200 bg-ice-50 py-14 sm:py-16">
        <div className="container-editorial">
          <div className="grid divide-y divide-silver-200 border border-silver-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-midnight-gradient text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-midnight-900">Mandate &amp; Board Desk</h2>
              <p className="mt-2 text-sm text-slate-600">
                For corporate strategy, M&amp;A integration, and capital allocation briefings.
              </p>
              <a
                href={`mailto:${siteConfig.primaryEmail}`}
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-royal-600 hover:text-midnight-900"
              >
                <span>{siteConfig.primaryEmail}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-midnight-gradient text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-midnight-900">Zurich Switchboard</h2>
              <p className="mt-2 text-sm text-slate-600">
                Direct executive switchboard connecting all four regional advisory hubs.
              </p>
              <a
                href={`tel:${siteConfig.primaryPhone.replace(/[^\d+]/g, '')}`}
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-royal-600 hover:text-midnight-900"
              >
                <span>{siteConfig.primaryPhone}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-midnight-gradient text-white">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-midnight-900">Global Headquarters</h2>
              <p className="mt-2 text-sm text-slate-600">
                Bahnhofstrasse 42, Suite 600, 8001 Zurich, Switzerland.
              </p>
              <a
                href="#office-map"
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-royal-600 hover:text-midnight-900"
              >
                <span>Inspect 4 Global Hubs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Onboarding Protocol */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Onboarding Protocol"
            title="From Initial Inquiry to"
            serifHighlight="Partner Mobilization"
            description="A disciplined three-step briefing structure designed for busy executive committees."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Confidential Brief',
                text: 'Outline your mandate track, organizational scale, and optional Mutual NDA preference below.',
              },
              {
                step: '02',
                title: 'Partner Alignment Call',
                text: 'Within 4 business hours, a regional Managing Partner proposes times for a 30-minute scoping review.',
              },
              {
                step: '03',
                title: 'Mandate Charter & Team',
                text: 'Receive a structured diagnostic plan, senior pod roster, and milestone governance schedule.',
              },
            ].map((item, idx) => (
              <RevealBlock key={item.step} delay={idx * 0.06}>
                <div className="rounded-lg border border-silver-200 bg-ice-50/70 p-6">
                  <span className="font-mono text-xs font-bold text-royal-600">
                    STEP · {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-midnight-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Interactive Mandate Inquiry Form */}
      <section id="contact-form" className="section-editorial scroll-mt-24 bg-ice-sheen border-y border-silver-200">
        <div className="container-editorial">
          <div className="mx-auto max-w-4xl rounded-lg border border-silver-200 bg-white p-6 shadow-editorial-lg sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="Mandate Briefing Form"
              title="Submit an Executive Inquiry"
              description="Required fields (*) enable direct routing to the appropriate regional Managing Partner. (Demo submission runs client-side.)"
            />

            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="submitted"
                  role="status"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-8 rounded-lg border border-emerald-200 bg-emerald-50/70 p-8 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-emerald-600 text-white">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-midnight-900">
                    Briefing Logged — Thank You, {formState.fullName}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                    Your demonstration mandate brief for <strong>{formState.mandateTrack}</strong>{' '}
                    has been recorded for <strong>{formState.organization}</strong>. Confirmation
                    details are addressed to <strong>{formState.email}</strong>.
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 border border-emerald-300 bg-white px-4 py-2 font-mono text-xs font-semibold text-midnight-900">
                    Dossier Reference: {submittedRef}
                    {formState.ndaRequired ? ' · Mutual NDA Requested' : ''}
                  </div>
                  <div className="mt-7">
                    <button type="button" onClick={handleReset} className="btn-outline-light">
                      Submit Another Briefing
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-6"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-sm font-semibold text-midnight-900"
                      >
                        Full Name &amp; Title *
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        value={formState.fullName}
                        onChange={(e) => {
                          setFormState({ ...formState, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Dr. Lukas Haldimann, Chair"
                        className={`mt-2 w-full rounded-md border px-4 py-3 text-sm text-midnight-900 transition-colors focus:outline-none ${
                          errors.fullName
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                            : 'border-silver-300 bg-white focus:border-royal-600'
                        }`}
                      />
                      {errors.fullName ? (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-midnight-900"
                      >
                        Institutional Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState({ ...formState, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="l.haldimann@institution.example"
                        className={`mt-2 w-full rounded-md border px-4 py-3 text-sm text-midnight-900 transition-colors focus:outline-none ${
                          errors.email
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                            : 'border-silver-300 bg-white focus:border-royal-600'
                        }`}
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="contact-organization"
                        className="block text-sm font-semibold text-midnight-900"
                      >
                        Institution / Enterprise *
                      </label>
                      <input
                        id="contact-organization"
                        type="text"
                        value={formState.organization}
                        onChange={(e) => {
                          setFormState({ ...formState, organization: e.target.value });
                          if (errors.organization) {
                            setErrors({ ...errors, organization: undefined });
                          }
                        }}
                        placeholder="Helvetia Power AG"
                        className={`mt-2 w-full rounded-md border px-4 py-3 text-sm text-midnight-900 transition-colors focus:outline-none ${
                          errors.organization
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                            : 'border-silver-300 bg-white focus:border-royal-600'
                        }`}
                      />
                      {errors.organization ? (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.organization}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-track"
                        className="block text-sm font-semibold text-midnight-900"
                      >
                        Mandate Practice Track
                      </label>
                      <select
                        id="contact-track"
                        value={formState.mandateTrack}
                        onChange={(e) =>
                          setFormState({ ...formState, mandateTrack: e.target.value })
                        }
                        className="mt-2 w-full rounded-md border border-silver-300 bg-white px-4 py-3 text-sm text-midnight-900 focus:border-royal-600 focus:outline-none"
                      >
                        {mandateTrackOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-scale"
                        className="block text-sm font-semibold text-midnight-900"
                      >
                        Organization / Deal Scale
                      </label>
                      <select
                        id="contact-scale"
                        value={formState.scaleHorizon}
                        onChange={(e) =>
                          setFormState({ ...formState, scaleHorizon: e.target.value })
                        }
                        className="mt-2 w-full rounded-md border border-silver-300 bg-white px-4 py-3 text-sm text-midnight-900 focus:border-royal-600 focus:outline-none"
                      >
                        <option>$250M – $500M Enterprise Scale</option>
                        <option>$500M – $2B Enterprise Scale</option>
                        <option>$2B – $10B Institutional Mandate</option>
                        <option>$10B+ Sovereign / Cross-Border</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-sm font-semibold text-midnight-900"
                    >
                      Mandate Context &amp; Strategic Objectives *
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={5}
                      value={formState.brief}
                      onChange={(e) => {
                        setFormState({ ...formState, brief: e.target.value });
                        if (errors.brief) setErrors({ ...errors, brief: undefined });
                      }}
                      placeholder="Summarize transaction context, regulatory jurisdictions, or transformation timeline..."
                      className={`mt-2 w-full rounded-md border px-4 py-3 text-sm text-midnight-900 transition-colors focus:outline-none ${
                        errors.brief
                          ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                          : 'border-silver-300 bg-white focus:border-royal-600'
                      }`}
                    />
                    {errors.brief ? (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.brief}</p>
                    ) : null}
                  </div>

                  <div className="space-y-3 rounded-md border border-silver-200 bg-ice-50 p-4">
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={formState.ndaRequired}
                        onChange={(e) =>
                          setFormState({ ...formState, ndaRequired: e.target.checked })
                        }
                        className="mt-1 h-4 w-4 rounded-sm border-silver-300 text-royal-600 focus:ring-royal-500"
                      />
                      <span>
                        Execute a standard Mutual Non-Disclosure Agreement prior to our introductory
                        partner call.
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={formState.consent}
                        onChange={(e) => {
                          setFormState({ ...formState, consent: e.target.checked });
                          if (errors.consent) setErrors({ ...errors, consent: undefined });
                        }}
                        className="mt-1 h-4 w-4 rounded-sm border-silver-300 text-royal-600 focus:ring-royal-500"
                      />
                      <span>
                        I authorize this portfolio demo to validate and display my simulated inquiry
                        receipt locally in the browser. *
                      </span>
                    </label>
                    {errors.consent ? (
                      <p className="text-xs font-medium text-rose-600">{errors.consent}</p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-silver-500">
                      <ShieldCheck className="h-4 w-4 text-royal-600" aria-hidden="true" />
                      Governed by institutional clean-room standards
                    </span>
                    <button type="submit" className="btn-executive px-8 py-4">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Mandate Brief</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 5: Specialized Governance & RFP Desks */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Specialized Routing"
            title="Dedicated Institutional"
            serifHighlight="Enquiry Channels"
            description="Direct contacts for corporate secretaries, institutional co-investors, and financial press."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: FileText,
                title: 'Board RFPs & Procurement',
                email: siteConfig.rfpEmail,
                text: 'Formal vendor qualification, conflict-of-interest checks, and supervisory committee tenders.',
              },
              {
                icon: Handshake,
                title: 'Co-Advisory & Legal Counsel',
                email: siteConfig.primaryEmail,
                text: 'Joint mandate coordination with M&A law firms, sovereign funds, and restructuring counsel.',
              },
              {
                icon: Newspaper,
                title: 'Press & Symposia Invitations',
                email: siteConfig.pressEmail,
                text: 'Macroeconomic commentary, keynote invitations, and RKCorporate Journal inquiries.',
              },
            ].map((track, idx) => {
              const Icon = track.icon;
              return (
                <RevealBlock key={track.title} delay={idx * 0.06}>
                  <div className="panel-editorial h-full">
                    <Icon className="h-6 w-6 text-royal-600" aria-hidden="true" />
                    <h3 className="mt-5 text-lg font-bold text-midnight-900">{track.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{track.text}</p>
                    <a
                      href={`mailto:${track.email}`}
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-royal-600 hover:text-midnight-900"
                    >
                      {track.email}
                    </a>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Interactive Global Office Map */}
      <section id="office-map" className="section-editorial scroll-mt-24 bg-ice-50 border-t border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Global Footprint"
            title="Interactive Studio Map &"
            serifHighlight="Regional Hubs"
            description="Select any RKCorporate hub to inspect office coordinates, regional practice focus, and direct switchboard details."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-lg bg-midnight-gradient p-6 text-white shadow-editorial-lg sm:p-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ice-200">
                    <Globe2 className="h-4 w-4 text-royal-300" aria-hidden="true" />
                    RKCorporate Global Network
                  </div>
                  <span className="font-mono text-xs text-silver-300">
                    {selectedOffice.coordinatesLabel}
                  </span>
                </div>

                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-md border border-white/15 bg-midnight-950/80">
                  <svg
                    viewBox="0 0 800 450"
                    className="h-full w-full"
                    role="img"
                    aria-label="Global office map showing New York, London, Zurich, and Singapore"
                  >
                    {[90, 180, 270, 360].map((y) => (
                      <line
                        key={`lat-${y}`}
                        x1="0"
                        y1={y}
                        x2="800"
                        y2={y}
                        stroke="rgba(148,163,184,0.14)"
                        strokeDasharray="4 6"
                      />
                    ))}
                    {[160, 320, 480, 640].map((x) => (
                      <line
                        key={`lon-${x}`}
                        x1={x}
                        y1="0"
                        x2={x}
                        y2="450"
                        stroke="rgba(148,163,184,0.14)"
                        strokeDasharray="4 6"
                      />
                    ))}

                    <path
                      d="M105 118 Q185 95 250 148 Q230 212 185 245 Q135 215 105 118 Z"
                      fill="rgba(59,116,242,0.12)"
                      stroke="rgba(120,166,250,0.28)"
                    />
                    <path
                      d="M355 100 Q435 80 485 135 Q465 195 395 205 Q350 170 355 100 Z"
                      fill="rgba(59,116,242,0.12)"
                      stroke="rgba(120,166,250,0.28)"
                    />
                    <path
                      d="M525 135 Q655 125 715 225 Q645 305 565 285 Q520 220 525 135 Z"
                      fill="rgba(59,116,242,0.12)"
                      stroke="rgba(120,166,250,0.28)"
                    />

                    <path
                      d="M208 184 Q300 105 376 140"
                      fill="none"
                      stroke="rgba(120,166,250,0.45)"
                      strokeWidth="1.8"
                      strokeDasharray="5 5"
                    />
                    <path
                      d="M376 140 Q396 150 416 162"
                      fill="none"
                      stroke="rgba(120,166,250,0.55)"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M416 162 Q525 180 624 283"
                      fill="none"
                      stroke="rgba(120,166,250,0.45)"
                      strokeWidth="1.8"
                      strokeDasharray="5 5"
                    />
                  </svg>

                  {siteConfig.offices.map((office) => {
                    const isSelected = office.id === selectedOffice.id;
                    return (
                      <button
                        key={office.id}
                        type="button"
                        onClick={() => setSelectedOfficeId(office.id)}
                        style={{ left: `${office.mapX}%`, top: `${office.mapY}%` }}
                        aria-label={`Select ${office.city} office`}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      >
                        <span
                          className={`relative flex h-4 w-4 items-center justify-center rounded-full transition-transform duration-300 ${
                            isSelected
                              ? 'scale-125 bg-royal-300 shadow-royal-glow ring-4 ring-royal-300/30'
                              : 'bg-white/80 hover:scale-110 hover:bg-ice-200'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-midnight-950" />
                        </span>
                        <span
                          className={`mt-1.5 block whitespace-nowrap rounded-sm px-2 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                            isSelected
                              ? 'bg-royal-600 text-white'
                              : 'bg-midnight-900/90 text-silver-200 group-hover:text-white'
                          }`}
                        >
                          {office.city}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                {siteConfig.offices.map((office) => {
                  const isActive = office.id === selectedOffice.id;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => setSelectedOfficeId(office.id)}
                      className={`rounded-md px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                        isActive
                          ? 'bg-midnight-gradient text-white shadow-editorial'
                          : 'border border-silver-200 bg-white text-slate-700 hover:border-royal-400'
                      }`}
                    >
                      {office.city}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedOffice.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="panel-editorial flex-1"
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-royal-600">
                    {selectedOffice.role}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-midnight-900">
                    {selectedOffice.city}, {selectedOffice.country}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-silver-500">
                    {selectedOffice.practiceFocus}
                  </p>

                  <div className="mt-5 space-y-3 text-sm text-slate-600">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                      <div>
                        <div>{selectedOffice.addressLine1}</div>
                        <div>{selectedOffice.addressLine2}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-royal-600" />
                      <span>{selectedOffice.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-royal-600" />
                      <span>{selectedOffice.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 shrink-0 text-royal-600" />
                      <span>{selectedOffice.hoursLabel}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Live Regional Studio Hours */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="24-Hour Global Coverage"
            title="Live Regional Office"
            serifHighlight="Availability"
            description="Synchronized handoffs across CET, GMT, EST, and SGT business windows."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.offices.map((office) => {
              const status = getLocalHourLabel(office.utcOffsetHours);
              return (
                <div key={office.id} className="rounded-lg border border-silver-200 bg-ice-50/40 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-midnight-900">{office.city}</h3>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 font-mono text-[10px] font-semibold uppercase ${
                        status.isOpen
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-silver-100 text-slate-600'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          status.isOpen ? 'bg-emerald-500' : 'bg-silver-400'
                        }`}
                      />
                      {status.isOpen ? 'Open' : 'Closed'}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-royal-600">{office.timezone}</p>
                  <div className="mt-4 border-t border-silver-200 pt-4 text-xs text-slate-600">
                    <div>{office.hoursLabel}</div>
                    <div className="mt-1.5 font-mono font-semibold text-midnight-900">
                      Local Time: {status.formatted}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: Pre-Engagement FAQs */}
      <section className="section-editorial bg-ice-50 border-y border-silver-200">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Pre-Engagement Clarity"
            title="Frequently Asked Questions"
            align="center"
          />

          <div className="mx-auto mt-12 max-w-4xl">
            <FaqAccordion items={contactFaqs} />
          </div>
        </div>
      </section>

      {/* SECTION 9: Global Publications & Digital Channels */}
      <section className="section-editorial bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Institutional Publications"
            title="Follow RKCorporate"
            serifHighlight="Research & Briefings"
            description="Long-form capital monographs, regulatory telemetry updates, and executive symposia recordings."
            align="center"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-silver-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-royal-500 hover:shadow-editorial"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-ice-50 text-royal-600 transition-colors group-hover:bg-midnight-gradient group-hover:text-white">
                    <SocialIcon id={social.id} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-midnight-900">{social.label}</h3>
                  <div className="mt-0.5 font-mono text-[11px] font-medium text-royal-600">
                    {social.handle}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {social.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-midnight-900 group-hover:text-royal-600">
                  <span>Visit Channel</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Final CTA */}
      <CtaBanner
        eyebrow="Explore Further"
        title="Review Our Advisory Practices or"
        serifHighlight="Executive Leadership"
        description="Inspect RKCorporate’s complete practice capabilities and meet the Managing Partners guiding our four global hubs."
        primaryLabel="Advisory Practices"
        primaryTo="/services"
        secondaryLabel="Executive Leadership"
        secondaryTo="/team"
      />
    </>
  );
}
