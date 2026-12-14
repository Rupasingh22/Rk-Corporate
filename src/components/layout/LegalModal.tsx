import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { siteConfig } from '../../config/siteConfig';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeDoc, onClose]);

  const isPrivacy = activeDoc === 'privacy';

  return (
    <AnimatePresence>
      {activeDoc ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-silver-200 bg-white p-6 shadow-editorial-lg sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-silver-200 pb-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-600">
                  RKCorporate Governance Charter
                </span>
                <h3 id="legal-modal-title" className="mt-1 text-2xl font-bold text-midnight-900">
                  {isPrivacy ? 'Institutional Privacy Charter' : 'Terms of Advisory Engagement'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close governance dialog"
                className="rounded-md border border-silver-200 p-2 text-slate-600 transition-colors hover:bg-ice-50 hover:text-midnight-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
              {isPrivacy ? (
                <>
                  <p>
                    <strong>Fictional Portfolio Notice:</strong> RKCorporate Global Holdings AG is a
                    fictional international corporate enterprise created solely as a design and
                    engineering demonstration.
                  </p>
                  <p>
                    <strong>Inquiry Handling:</strong> Form submissions within this demo run
                    client-side in your browser session and are not transmitted to any external
                    server or commercial broker.
                  </p>
                  <p>
                    <strong>Governance Standard:</strong> For demonstration inquiries regarding
                    institutional data posture, reference{' '}
                    <span className="font-semibold text-midnight-900">
                      {siteConfig.rfpEmail}
                    </span>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Independent Advisory:</strong> All strategy, capital allocation, and
                    transformation mandates referenced on this demonstration site represent
                    illustrative institutional scenarios.
                  </p>
                  <p>
                    <strong>Conflict-Free Charter:</strong> RKCorporate operates under a simulated
                    partner-owned governance model prohibiting third-party brokerage commissions or
                    vendor kickbacks.
                  </p>
                  <p>
                    <strong>Benchmark Figures:</strong> Historical outcome metrics reflect modeled
                    case study simulations crafted for executive portfolio presentation.
                  </p>
                </>
              )}
            </div>

            <div className="mt-8 flex justify-end border-t border-silver-200 pt-4">
              <button type="button" onClick={onClose} className="btn-executive px-5 py-2.5">
                Acknowledge &amp; Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
