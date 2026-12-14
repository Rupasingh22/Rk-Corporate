import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem } from '../../data/servicesData';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-silver-200 border-y border-silver-200 bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="transition-colors duration-200">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
            >
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
                <span className="w-fit font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-royal-600">
                  {item.category}
                </span>
                <span className="font-display text-base font-bold text-midnight-900 transition-colors group-hover:text-royal-600 sm:text-lg">
                  {item.question}
                </span>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  isOpen
                    ? 'border-royal-600 bg-royal-600 text-white'
                    : 'border-silver-200 bg-ice-50 text-midnight-900 group-hover:border-royal-400'
                }`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-12 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
