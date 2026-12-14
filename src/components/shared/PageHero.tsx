import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedHeadline, RevealBlock } from '../ui/MotionPrimitives';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  serifHighlight?: string;
  trailingTitle?: string;
  description: string;
  breadcrumbLabel: string;
  aside?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  serifHighlight,
  trailingTitle,
  description,
  breadcrumbLabel,
  aside,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-midnight-gradient py-16 text-white sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-hairline-grid-dark bg-grid-architectural opacity-70"
        aria-hidden="true"
      />
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] rounded-full bg-royal-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-editorial relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 font-mono text-xs text-silver-400"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-silver-500" aria-hidden="true" />
          <span className="font-semibold text-ice-200">{breadcrumbLabel}</span>
        </nav>

        <div className={`grid items-end gap-12 ${aside ? 'lg:grid-cols-12' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow-dark">
                <span className="h-[1px] w-6 bg-royal-300" aria-hidden="true" />
                {eyebrow}
              </span>
            </motion.div>

            <AnimatedHeadline
              as="h1"
              text={title}
              serifHighlight={serifHighlight}
              trailingText={trailingTitle}
              theme="dark"
              delay={0.08}
              className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-silver-300 sm:text-lg"
            >
              {description}
            </motion.p>
          </div>

          {aside ? (
            <div className="lg:col-span-5">
              <RevealBlock delay={0.18}>{aside}</RevealBlock>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
