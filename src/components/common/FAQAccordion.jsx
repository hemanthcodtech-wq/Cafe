import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function FAQAccordion({ items = [], dark = false }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  const prefersReduced = useReducedMotion();

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
              dark
                ? 'border-[#FFF8EE]/15 bg-[#3a271d] text-[#FFF8EE]'
                : isOpen
                  ? 'border-[#C58D49]/60 bg-[#FFFFFF] shadow-sm'
                  : 'border-[#E8D8C4] bg-[#FAF5EB]'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span
                className={`font-display text-base font-semibold sm:text-lg ${
                  dark ? 'text-[#FFF8EE]' : 'text-[#302018]'
                }`}
              >
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#C58D49] transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div
                    className={`border-t px-5 pt-3 pb-5 font-body text-sm leading-relaxed sm:px-6 sm:text-base ${
                      dark
                        ? 'border-[#FFF8EE]/10 text-[#E8D8C4]'
                        : 'border-[#E8D8C4]/70 text-[#78695D]'
                    }`}
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
