import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { summaryHours } from '../../data/tradingHours';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);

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
    <footer className="relative bg-[#302018] pb-20 text-[#FFF8EE] md:pb-0">
      {/* Decorative Caramel Top Border */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#6F4E37] via-[#C58D49] to-[#6F4E37]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Column 1 — Branding */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block">
              <p className="font-display text-2xl font-bold text-[#FFF8EE]">{businessData.name}</p>
              <p className="mt-1 font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C58D49]">
                {businessData.tagline}
              </p>
            </Link>
            <p className="mt-4 font-body text-sm leading-relaxed text-[#E8D8C4]">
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
                    className="rounded-full border border-[#FFF8EE]/20 px-3 py-1 text-xs text-[#E8D8C4] transition-colors hover:border-[#C58D49] hover:text-[#C58D49]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFF8EE]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8D8C4]">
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
                    className="transition-colors hover:text-[#C58D49]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Explore Our Menu */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFF8EE]">Explore Our Menu</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8D8C4]">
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
                    className="transition-colors hover:text-[#C58D49]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFF8EE]">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#E8D8C4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58D49]" />
                <a
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C58D49]"
                >
                  {businessData.address.short}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C58D49]" />
                <a href={businessData.phone.href} className="transition-colors hover:text-[#C58D49]">
                  {businessData.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C58D49]" />
                <a
                  href={businessData.email.href}
                  className="break-all transition-colors hover:text-[#C58D49]"
                >
                  {businessData.email.display}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 — Trading Hours */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFF8EE]">Trading Hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#E8D8C4]">
              <li>{summaryHours.weekdays}</li>
              <li>{summaryHours.weekends}</li>
              <li className="text-[#C58D49]">{summaryHours.kitchen}</li>
              <li className="pt-1 text-xs leading-relaxed">
                <strong className="font-semibold text-[#FFF8EE]">Pizza:</strong> Wednesday–Sunday,
                3:00 PM–7:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FFF8EE]/15 pt-8 text-xs text-[#E8D8C4] sm:flex-row">
          <p>
            © {CURRENT_YEAR} {businessData.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#C58D49]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-[#C58D49]">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="group inline-flex items-center gap-2 font-nav font-semibold text-[#FFF8EE] transition-colors hover:text-[#C58D49]"
            >
              <span>Back to Top</span>
              <span className="relative flex h-10 w-10 items-center justify-center">
                <svg className="h-10 w-10 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                  <circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,248,238,0.15)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="#C58D49"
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
