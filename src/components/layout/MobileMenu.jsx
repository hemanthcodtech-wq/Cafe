import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Phone, X } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { useTradingHours } from '../../hooks/useTradingHours';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const mobileNavLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'About Cummins', to: '/about-cummins' },
  { label: 'Our Complete Menu', to: '/menu' },
  { label: 'All Day Breakfast', to: '/breakfast' },
  { label: 'Café Menu', to: '/cafe-menu' },
  { label: 'Bakery', to: '/bakery' },
  { label: 'Coffee & Drinks', to: '/coffee-drinks' },
  { label: 'Pizza Menu', to: '/pizza-menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export default function MobileMenu({ isOpen, onClose }) {
  const { pathname } = useLocation();
  const { todayGeneral, isCafeOpen, cafeStatusLabel } = useTradingHours();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '-6%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-6%' }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-[#302018] px-6 pt-6 pb-10 text-[#FFF8EE]"
        >
          <div className="flex items-center justify-between border-b border-[#FFF8EE]/15 pb-4">
            <div>
              <p className="font-display text-xl font-bold text-[#FFF8EE]">{businessData.name}</p>
              <p className="font-nav text-[10px] uppercase tracking-[0.22em] text-[#C58D49]">
                {businessData.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF8EE]/20 bg-[#FFF8EE]/10 text-[#FFF8EE]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile Menu Links" className="my-6 flex-1 space-y-1">
            {mobileNavLinks.map((item, idx) => {
              const active = pathname === item.to;
              return (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.25 }}
                >
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-display text-xl font-semibold transition-colors ${
                      active
                        ? 'bg-[#C58D49]/20 text-[#C58D49]'
                        : 'text-[#FFF8EE] hover:bg-[#FFF8EE]/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-[#C58D49]" />}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="space-y-4 rounded-2xl border border-[#FFF8EE]/15 bg-[#FFF8EE]/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E8D8C4]">
              <span>
                Today ({todayGeneral.day}): {todayGeneral.label}
              </span>
              <span className={isCafeOpen ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
                {cafeStatusLabel}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={businessData.phone.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C58D49] px-5 py-3 font-nav text-sm font-semibold text-[#FFFFFF]"
              >
                <Phone className="h-4 w-4" />
                <span>Call to Order • {businessData.phone.display}</span>
              </a>
              <a
                href={businessData.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FFF8EE]/30 px-5 py-3 font-nav text-sm font-semibold text-[#FFF8EE]"
              >
                <MapPin className="h-4 w-4 text-[#C58D49]" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
