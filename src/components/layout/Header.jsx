import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { useTradingHours } from '../../hooks/useTradingHours';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import MobileMenu from './MobileMenu';

const aboutDropdown = [
  { label: 'About Us', to: '/about', desc: 'Our story, values & country hospitality' },
  { label: 'About Cummins', to: '/about-cummins', desc: 'Heart of the Eyre Peninsula community' },
];

const menuDropdown = [
  { label: 'Complete Menu', to: '/menu', desc: 'Browse all dishes, sides & drinks' },
  { label: 'All Day Breakfast', to: '/breakfast', desc: 'Morning classics & big country plates' },
  { label: 'Café Menu', to: '/cafe-menu', desc: 'Burgers, pasta, curries, seafood & wraps' },
  { label: 'Bakery', to: '/bakery', desc: 'Pies, sausage rolls & Cornish pasties' },
  { label: 'Coffee & Drinks', to: '/coffee-drinks', desc: 'Espresso coffee, iced drinks & shakes' },
  { label: 'Pizza Menu', to: '/pizza-menu', desc: 'Wed–Sun 3:00 PM–7:00 PM & $59 Family Deal' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { todayGeneral, isCafeOpen, cafeStatusLabel } = useTradingHours();
  const { pathname } = useLocation();
  const dropdownTimerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const mobileOpen = mobileOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleEnter = (key) => {
    if (dropdownTimerRef.current) window.clearTimeout(dropdownTimerRef.current);
    setOpenDropdown(key);
  };

  const handleLeave = () => {
    dropdownTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const isAboutActive = pathname === '/about' || pathname === '/about-cummins';
  const isMenuActive = [
    '/menu',
    '/breakfast',
    '/cafe-menu',
    '/bakery',
    '/coffee-drinks',
    '/pizza-menu',
  ].includes(pathname);

  return (
    <>
      {/* Top Announcement Bar */}
      <div data-dark-section="true" className="bg-[#183D32] text-[#FAF7F0]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 text-[11px] sm:px-6 sm:text-xs lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={businessData.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#FAF7F0]/90 transition-colors hover:text-[#C6A15B]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>{businessData.address.short}</span>
            </a>
            <a
              href={businessData.phone.href}
              className="inline-flex items-center gap-1.5 font-medium text-[#FAF7F0] transition-colors hover:text-[#C6A15B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>{businessData.phone.display}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 sm:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span className="text-[#A8B5A2]">
                Today ({todayGeneral.day}):{' '}
                <strong className="font-semibold text-[#FAF7F0]">{todayGeneral.label}</strong>
              </span>
              <span
                className={`ml-1 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${
                  isCafeOpen
                    ? 'border-[#C6A15B]/45 bg-[#102B23] text-[#FAF7F0]'
                    : 'border-[#A8B5A2]/30 bg-[#102B23] text-[#A8B5A2]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isCafeOpen ? 'bg-[#C6A15B]' : 'bg-[#A8B5A2]'
                  }`}
                />
                {cafeStatusLabel}
              </span>
            </div>

            {businessData.socialLinks.length > 0 && (
              <div className="flex items-center gap-2.5 border-l border-[#FAF7F0]/15 pl-3">
                {businessData.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FAF7F0]/85 transition-colors hover:text-[#C6A15B]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#DCE2D8] bg-[#FAF7F0]/95 shadow-sm backdrop-blur-md'
            : 'border-[#DCE2D8] bg-[#FAF7F0]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo Wordmark */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Cummins Corner Café Home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A15B]/40 bg-[#183D32] text-[#C6A15B] transition-transform duration-300 group-hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 10h11v5.5A5.5 5.5 0 0 1 10.5 21 5.5 5.5 0 0 1 5 15.5V10Z"
                  stroke="#FAF7F0"
                  strokeWidth="1.8"
                />
                <path
                  d="M16 11.5h2a2 2 0 0 1 0 4h-2"
                  stroke="#C6A15B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M8.5 6.5c0-1.4 1.2-2 1.2-3.2M12.5 6.5c0-1.4 1.2-2 1.2-3.2"
                  stroke="#C6A15B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="font-display text-lg leading-none font-bold tracking-tight text-[#183D32] sm:text-xl">
                Cummins Corner Café
              </span>
              <span className="mt-1 font-nav text-[9px] font-semibold uppercase tracking-[0.24em] text-[#C6A15B]">
                Dine • Eat • Relax
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 font-nav text-[13px] font-semibold text-[#183D32] lg:flex xl:gap-5"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-underline py-1 transition-colors hover:text-[#2D5949] ${
                  isActive ? 'text-[#183D32]' : ''
                }`
              }
              data-active={pathname === '/'}
            >
              Home
            </NavLink>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter('about')}
              onMouseLeave={handleLeave}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((p) => (p === 'about' ? null : 'about'))}
                aria-expanded={openDropdown === 'about'}
                className={`nav-underline inline-flex items-center gap-1 py-1 transition-colors hover:text-[#2D5949] ${
                  isAboutActive ? 'text-[#183D32]' : ''
                }`}
                data-active={isAboutActive}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#C6A15B] transition-transform duration-200 ${
                    openDropdown === 'about' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openDropdown === 'about' && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 mt-2.5 w-64 rounded-2xl border border-[#DCE2D8] bg-[#FFFFFF] p-2 shadow-lg"
                  >
                    {aboutDropdown.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F0EEE5]"
                      >
                        <p className="font-nav text-sm font-semibold text-[#183D32]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-[#657068]">{item.desc}</p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Our Menu Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter('menu')}
              onMouseLeave={handleLeave}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((p) => (p === 'menu' ? null : 'menu'))}
                aria-expanded={openDropdown === 'menu'}
                className={`nav-underline inline-flex items-center gap-1 py-1 transition-colors hover:text-[#2D5949] ${
                  isMenuActive ? 'text-[#183D32]' : ''
                }`}
                data-active={isMenuActive}
              >
                <span>Our Menu</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#C6A15B] transition-transform duration-200 ${
                    openDropdown === 'menu' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openDropdown === 'menu' && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 mt-2.5 w-72 rounded-2xl border border-[#DCE2D8] bg-[#FFFFFF] p-2 shadow-lg"
                  >
                    {menuDropdown.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3.5 py-2 transition-colors hover:bg-[#F0EEE5]"
                      >
                        <p className="font-nav text-sm font-semibold text-[#183D32]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-[#657068]">{item.desc}</p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/breakfast"
              className="nav-underline py-1 transition-colors hover:text-[#2D5949]"
              data-active={pathname === '/breakfast'}
            >
              Breakfast
            </NavLink>

            <NavLink
              to="/cafe-menu"
              className="nav-underline py-1 transition-colors hover:text-[#2D5949]"
              data-active={pathname === '/cafe-menu'}
            >
              Café Menu
            </NavLink>

            <NavLink
              to="/bakery"
              className="nav-underline py-1 transition-colors hover:text-[#2D5949]"
              data-active={pathname === '/bakery'}
            >
              Bakery
            </NavLink>

            <NavLink
              to="/pizza-menu"
              className="nav-underline py-1 transition-colors hover:text-[#2D5949]"
              data-active={pathname === '/pizza-menu'}
            >
              Pizza Menu
            </NavLink>

            <NavLink
              to="/gallery"
              className="nav-underline py-1 transition-colors hover:text-[#2D5949]"
              data-active={pathname === '/gallery'}
            >
              Gallery
            </NavLink>

            <NavLink
              to="/contact"
              className="nav-underline py-1 transition-colors hover:text-[#2D5949]"
              data-active={pathname === '/contact'}
            >
              Contact Us
            </NavLink>
          </nav>

          {/* Primary CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={businessData.phone.href}
              className="hidden items-center gap-2 rounded-full bg-[#183D32] px-4 py-2.5 font-nav text-xs font-semibold tracking-wide text-[#FFFFFF] transition-all duration-300 hover:bg-[#102B23] sm:inline-flex xl:px-5"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>Call to Order</span>
            </a>

            <button
              type="button"
              onClick={() =>
                setMobileOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="relative flex h-10 w-10 flex-col items-center justify-center rounded-full border border-[#DCE2D8] bg-[#F0EEE5] text-[#183D32] lg:hidden"
            >
              <span
                className={`block h-0.5 w-5 rounded-full bg-[#183D32] transition-all duration-300 ${
                  mobileOpen ? 'translate-y-0.5 rotate-45' : '-translate-y-1.5'
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-[#183D32] transition-all duration-200 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-[#183D32] transition-all duration-300 ${
                  mobileOpen ? '-translate-y-0.5 -rotate-45' : 'translate-y-1.5'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpenForPath(null)} />
    </>
  );
}
