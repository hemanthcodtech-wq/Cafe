import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { summaryHours } from '../../data/tradingHours';
import { BotanicalSprig } from '../common/Illustrations';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const footerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (prefersReduced || !footerRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.footer-col', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, footerRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const scrollToTop = () => {
    if (window.__cafeLenis) {
      window.__cafeLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - scrollProgress);

  return (
    <footer
      ref={footerRef}
      data-dark-section="true"
      className="relative overflow-hidden bg-[#102B23] pb-20 text-[#FAF7F0] md:pb-0"
    >
      {/* Thin Antique Gold Separator */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#183D32] via-[#C6A15B] to-[#183D32]" />

      {/* Subtle Botanical Background Illustration */}
      <BotanicalSprig className="pointer-events-none absolute -right-4 bottom-8 h-48 w-44 text-[#A8B5A2]/10" />
      <BotanicalSprig className="pointer-events-none absolute -left-6 top-10 h-36 w-32 -scale-x-100 text-[#C6A15B]/10" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Column 1 — Branding */}
          <div className="footer-col lg:col-span-1">
            <Link to="/" className="inline-block">
              <p className="font-display text-2xl font-bold text-[#FAF7F0]">{businessData.name}</p>
              <p className="mt-1 font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                {businessData.tagline}
              </p>
            </Link>
            <p className="mt-4 font-body text-sm leading-relaxed text-[#A8B5A2]">
              Freshly prepared food, delicious coffee and friendly country hospitality in the heart
              of Cummins, South Australia.
            </p>
            {businessData.socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {businessData.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#C6A15B]/35 px-3 py-1 text-xs text-[#FAF7F0] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 — Quick Links */}
          <div className="footer-col">
            <h3 className="font-display text-lg font-semibold text-[#C6A15B]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F0]/85">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'About Cummins', to: '/about-cummins' },
                { label: 'Our Menu', to: '/menu' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="nav-underline inline-block transition-colors hover:text-[#C6A15B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Explore Our Menu */}
          <div className="footer-col">
            <h3 className="font-display text-lg font-semibold text-[#C6A15B]">Explore Our Menu</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F0]/85">
              {[
                { label: 'Breakfast', to: '/breakfast' },
                { label: 'Café Menu', to: '/cafe-menu' },
                { label: 'Bakery', to: '/bakery' },
                { label: 'Coffee & Drinks', to: '/coffee-drinks' },
                { label: 'Pizza Menu', to: '/pizza-menu' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="nav-underline inline-block transition-colors hover:text-[#C6A15B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="footer-col">
            <h3 className="font-display text-lg font-semibold text-[#C6A15B]">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F0]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                <a
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C6A15B]"
                >
                  {businessData.address.short}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                <a href={businessData.phone.href} className="transition-colors hover:text-[#C6A15B]">
                  {businessData.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                <a
                  href={businessData.email.href}
                  className="break-all transition-colors hover:text-[#C6A15B]"
                >
                  {businessData.email.display}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 — Trading Hours */}
          <div className="footer-col">
            <h3 className="font-display text-lg font-semibold text-[#C6A15B]">Trading Hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#FAF7F0]/85">
              <li>{summaryHours.weekdays}</li>
              <li>{summaryHours.weekends}</li>
              <li className="text-[#C6A15B]">{summaryHours.kitchen}</li>
              <li className="pt-1 text-xs leading-relaxed text-[#A8B5A2]">
                <strong className="font-semibold text-[#FAF7F0]">Pizza:</strong> Wednesday–Sunday,
                3:00 PM–7:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Thin Gold Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C6A15B]/25 pt-8 text-xs text-[#A8B5A2] sm:flex-row">
          <p>
            © {CURRENT_YEAR} {businessData.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#C6A15B]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-[#C6A15B]">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="group inline-flex items-center gap-2 font-nav font-semibold text-[#FAF7F0] transition-colors hover:text-[#C6A15B]"
            >
              <span>Back to Top</span>
              <span className="relative flex h-10 w-10 items-center justify-center">
                <svg className="h-10 w-10 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                  <circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="rgba(250,247,240,0.15)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="#C6A15B"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>
                <ArrowUp className="absolute h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
