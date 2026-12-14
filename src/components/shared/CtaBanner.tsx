import { ArrowUpRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RevealBlock, SectionHeading } from '../ui/MotionPrimitives';

interface CtaBannerProps {
  eyebrow?: string;
  title: string;
  serifHighlight?: string;
  description: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CtaBanner({
  eyebrow = 'Institutional Engagement',
  title,
  serifHighlight,
  description,
  primaryLabel = 'Initiate a Mandate',
  primaryTo = '/contact',
  secondaryLabel = 'Review Capabilities',
  secondaryTo = '/services',
}: CtaBannerProps) {
  return (
    <section className="section-editorial bg-white">
      <div className="container-editorial">
        <RevealBlock>
          <div className="relative overflow-hidden rounded-lg border border-midnight-800 bg-midnight-gradient px-6 py-14 text-white shadow-editorial-lg sm:px-12 sm:py-16 lg:px-16">
            <div
              className="pointer-events-none absolute inset-0 bg-hairline-grid-dark bg-grid-architectural opacity-60"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-royal-500/25 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow={eyebrow}
                  title={title}
                  serifHighlight={serifHighlight}
                  description={description}
                  theme="dark"
                />

                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-silver-300 sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-royal-300" aria-hidden="true" />
                    Partner response within 4 business hours
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-royal-300" aria-hidden="true" />
                    Mutual NDA &amp; clean-room readiness
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-royal-300" aria-hidden="true" />
                    100% conflict-free advisory
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3.5 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row xl:justify-end">
                <Link to={primaryTo} className="group btn-executive px-6 py-4 text-center">
                  <span>{primaryLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link to={secondaryTo} className="btn-outline-dark px-6 py-4 text-center">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>{secondaryLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
