import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { useTradingHours } from '../../hooks/useTradingHours';
import MobileMenu from './MobileMenu';

const aboutDropdown = [
  { label: 'About Us', to: '/about', desc: 'Our story, values & country hospitality' },
  { label: 'About Cummins', to: '/about-cummins', desc: 'Heart of the Eyre Peninsula community' },
];

const menuDropdown = [
  { label: 'Complete Menu', to: '/menu', desc: 'Browse all dishes, sides & drinks' },
  { label: 'All Day Breakfast', to: '/breakfast', desc: 'Morning classics & big country plates' },
  { label: 'Café Menu', to: '/cafe-menu', desc: 'Burgers, schnitzels, seafood, wraps & yiros' },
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
    }, 140);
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
      <header className="sticky top-0 z-50 w-full transition-shadow duration-300">
        {/* Top Information Bar */}
        <div className="bg-[#302018] text-[#FFF8EE]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={businessData.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#E8D8C4] transition-colors hover:text-[#C58D49]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C58D49]" />
                <span>{businessData.address.short}</span>
              </a>
              <a
                href={businessData.phone.href}
                className="inline-flex items-center gap-1.5 font-medium text-[#FFF8EE] transition-colors hover:text-[#C58D49]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C58D49]" />
                <span>{businessData.phone.display}</span>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden items-center gap-2 sm:inline-flex">
                <Clock className="h-3.5 w-3.5 text-[#C58D49]" />
                <span className="text-[#E8D8C4]">
                  Today ({todayGeneral.day}): <strong className="font-semibold text-[#FFF8EE]">{todayGeneral.label}</strong>
                </span>
                <span
                  className={`ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ${
                    isCafeOpen
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : 'bg-rose-500/20 text-rose-200'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCafeOpen ? 'bg-emerald-400' : 'bg-rose-400'
                    }`}
                  />
                  {cafeStatusLabel}
                </span>
              </div>

              {businessData.socialLinks.length > 0 && (
                <div className="flex items-center gap-2.5 border-l border-[#FFF8EE]/15 pl-3">
                  {businessData.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E8D8C4] transition-colors hover:text-[#C58D49]"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`border-b transition-all duration-300 ${
            scrolled
              ? 'border-[#E8D8C4] bg-[#FFF8EE]/95 shadow-md backdrop-blur-md'
              : 'border-[#E8D8C4]/70 bg-[#FFF8EE]'
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            {/* Temporary Text-Based Brand Wordmark */}
            <Link
              to="/"
              className="group flex items-center gap-2.5 shrink-0"
              aria-label="Cummins Café Home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#302018] text-[#C58D49] transition-transform duration-300 group-hover:scale-105">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 10h11v5.5A5.5 5.5 0 0 1 10.5 21 5.5 5.5 0 0 1 5 15.5V10Z"
                    stroke="#FFF8EE"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M16 11.5h2a2 2 0 0 1 0 4h-2"
                    stroke="#C58D49"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.5 6.5c0-1.4 1.2-2 1.2-3.2M12.5 6.5c0-1.4 1.2-2 1.2-3.2"
                    stroke="#C58D49"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-tight text-[#302018] sm:text-xl leading-none">
                  Cummins Café
                </span>
                <span className="mt-1 font-nav text-[9px] font-semibold uppercase tracking-[0.22em] text-[#6F4E37]">
                  Dine • Eat • Relax
                </span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-4 xl:gap-5 lg:flex font-nav text-[13px] font-semibold text-[#302018]"
            >
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-underline py-1 transition-colors hover:text-[#6F4E37] ${
                    isActive ? 'text-[#6F4E37]' : ''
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
                  className={`nav-underline inline-flex items-center gap-1 py-1 transition-colors hover:text-[#6F4E37] ${
                    isAboutActive ? 'text-[#6F4E37]' : ''
                  }`}
                  data-active={isAboutActive}
                >
                  <span>About Us</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openDropdown === 'about' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'about' && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-2xl border border-[#E8D8C4] bg-[#FFFFFF] p-2 shadow-xl">
                    {aboutDropdown.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#FAF5EB]"
                      >
                        <p className="font-nav text-sm font-semibold text-[#302018]">{item.label}</p>
                        <p className="mt-0.5 text-xs font-normal text-[#78695D]">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                )}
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
                  className={`nav-underline inline-flex items-center gap-1 py-1 transition-colors hover:text-[#6F4E37] ${
                    isMenuActive ? 'text-[#6F4E37]' : ''
                  }`}
                  data-active={isMenuActive}
                >
                  <span>Our Menu</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openDropdown === 'menu' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'menu' && (
                  <div className="absolute top-full left-0 mt-2 w-72 rounded-2xl border border-[#E8D8C4] bg-[#FFFFFF] p-2 shadow-xl">
                    {menuDropdown.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3.5 py-2 transition-colors hover:bg-[#FAF5EB]"
                      >
                        <p className="font-nav text-sm font-semibold text-[#302018]">{item.label}</p>
                        <p className="mt-0.5 text-xs font-normal text-[#78695D]">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/breakfast"
                className={({ isActive }) =>
                  `nav-underline py-1 transition-colors hover:text-[#6F4E37] ${
                    isActive ? 'text-[#6F4E37]' : ''
                  }`
                }
                data-active={pathname === '/breakfast'}
              >
                Breakfast
              </NavLink>

              <NavLink
                to="/cafe-menu"
                className={({ isActive }) =>
                  `nav-underline py-1 transition-colors hover:text-[#6F4E37] ${
                    isActive ? 'text-[#6F4E37]' : ''
                  }`
                }
                data-active={pathname === '/cafe-menu'}
              >
                Café Menu
              </NavLink>

              <NavLink
                to="/bakery"
                className={({ isActive }) =>
                  `nav-underline py-1 transition-colors hover:text-[#6F4E37] ${
                    isActive ? 'text-[#6F4E37]' : ''
                  }`
                }
                data-active={pathname === '/bakery'}
              >
                Bakery
              </NavLink>

              <NavLink
                to="/pizza-menu"
                className={({ isActive }) =>
                  `nav-underline py-1 transition-colors hover:text-[#6F4E37] ${
                    isActive ? 'text-[#6F4E37]' : ''
                  }`
                }
                data-active={pathname === '/pizza-menu'}
              >
                Pizza Menu
              </NavLink>

              <NavLink
                to="/gallery"
                className={({ isActive }) =>
                  `nav-underline py-1 transition-colors hover:text-[#6F4E37] ${
                    isActive ? 'text-[#6F4E37]' : ''
                  }`
                }
                data-active={pathname === '/gallery'}
              >
                Gallery
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-underline py-1 transition-colors hover:text-[#6F4E37] ${
                    isActive ? 'text-[#6F4E37]' : ''
                  }`
                }
                data-active={pathname === '/contact'}
              >
                Contact Us
              </NavLink>
            </nav>

            {/* Primary CTA & Mobile Toggle */}
            <div className="flex items-center gap-2.5">
              <a
                href={businessData.phone.href}
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C58D49] px-4 py-2.5 font-nav text-xs font-semibold tracking-wide text-[#FFFFFF] shadow-sm transition-all duration-300 hover:bg-[#b27b3a] hover:shadow-md xl:px-5"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call to Order</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  setMobileOpenForPath((prev) => (prev === pathname ? null : pathname))
                }
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="relative flex h-10 w-10 flex-col items-center justify-center rounded-full border border-[#E8D8C4] bg-[#FAF5EB] text-[#302018] lg:hidden"
              >
                <span
                  className={`block h-0.5 w-5 rounded-full bg-[#302018] transition-all duration-300 ${
                    mobileOpen ? 'translate-y-0.5 rotate-45' : '-translate-y-1.5'
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 rounded-full bg-[#302018] transition-all duration-200 ${
                    mobileOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 rounded-full bg-[#302018] transition-all duration-300 ${
                    mobileOpen ? '-translate-y-0.5 -rotate-45' : 'translate-y-1.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpenForPath(null)} />
    </>
  );
}
