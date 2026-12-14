import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { MandateCaseStudy } from '../../data/corporateData';

interface CaseStudyModalProps {
  project: MandateCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mandate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-silver-200 bg-white shadow-editorial-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-midnight-gradient p-6 text-white sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block border border-royal-300/30 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ice-200">
                    {project.accentTag} · {project.year}
                  </span>
                  <h3 id="mandate-modal-title" className="mt-3 text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-silver-300">
                    Client: {project.client} · {project.region}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close mandate dossier"
                  className="rounded-md border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border border-royal-500/20 bg-ice-50 p-5 sm:flex-row sm:items-center">
                <div className="font-display text-4xl font-extrabold text-royal-600 tabular-nums">
                  {project.outcomeMetric}
                </div>
                <div className="text-sm font-semibold text-midnight-900 sm:text-right">
                  {project.outcomeLabel}
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-midnight-900">
                    Mandate Context
                  </h4>
                  <p className="mt-1.5">{project.challenge}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-midnight-900">
                    RKCorporate Execution
                  </h4>
                  <p className="mt-1.5">{project.execution}</p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-silver-500">
                  Core Workstreams Delivered
                </h4>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-2 border border-silver-200 bg-silver-50 px-3 py-2 text-xs font-semibold text-midnight-900"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-royal-600" aria-hidden="true" />
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-silver-200 pt-5">
                <button type="button" onClick={onClose} className="btn-outline-light px-5 py-2.5">
                  Close Dossier
                </button>
                <Link to="/contact" onClick={onClose} className="btn-executive px-5 py-2.5">
                  <span>Request Similar Briefing</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
