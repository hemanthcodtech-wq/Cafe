import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import gsap from 'gsap';
import { ArrowRight, Clock, MapPin, Navigation, Phone, Pizza } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { cafeImages } from '../../data/images';
import { summaryHours } from '../../data/tradingHours';
import { useTradingHours } from '../../hooks/useTradingHours';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealText from '../animations/RevealText';
import MagneticButton from '../animations/MagneticButton';
import CoffeeSteam from '../animations/CoffeeSteam';
import { CoffeeBeanAccent, HandDrawnWheat } from '../common/Illustrations';

const heroSlides = [
  {
    id: 'slide-breakfast',
    label: 'All Day Breakfast',
    image: cafeImages.bigCountryBreakfast,
  },
  {
    id: 'slide-coffee',
    label: 'Great Coffee',
    image: cafeImages.flatWhiteCoffee,
  },
  {
    id: 'slide-burgers',
    label: 'Country Burgers',
    image: cafeImages.lotBeefBurger,
  },
  {
    id: 'slide-pizza',
    label: 'Freshly Made Pizza',
    image: cafeImages.supremePizza,
  },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { isCafeOpen, cafeStatusLabel } = useTradingHours();

  useEffect(() => {
    if (prefersReduced || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        opacity: 0,
        y: 22,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.15,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <>
      <section
        ref={heroRef}
        className="paper-texture relative overflow-hidden border-b border-[#E8D8C4] bg-[#FFF8EE]"
      >
        {/* Subtle decorative illustrations */}
        <HandDrawnWheat className="pointer-events-none absolute top-10 left-6 hidden text-[#C58D49]/25 xl:block" />
        <CoffeeBeanAccent className="pointer-events-none absolute bottom-14 left-12 hidden text-[#6F4E37]/20 lg:block" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Editorial Left Column */}
          <div className="relative z-10 min-w-0 w-full lg:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#E8D8C4] bg-[#FAF5EB] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#C58D49]" />
              <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6F4E37]">
                Welcome to Cummins Café
              </span>
            </div>

            <RevealText
              as="h1"
              immediate
              className="mt-5 font-display font-bold tracking-tight text-[#302018] leading-[1.08]"
              style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4rem)' }}
            >
              Good Food. Great Coffee. Beautiful Moments.
            </RevealText>

            <p className="hero-stagger mt-4 font-hand text-2xl font-semibold tracking-wide text-[#C58D49] sm:text-3xl">
              DINE • EAT • RELAX
            </p>

            <p className="hero-stagger mt-4 max-w-xl font-body text-base leading-relaxed text-[#78695D] sm:text-lg">
              Your local place to enjoy freshly prepared food, delicious coffee and friendly country
              hospitality. Whether you&apos;re stopping by for breakfast, enjoying lunch with family
              and friends, grabbing a coffee or sharing a pizza, we look forward to welcoming you.
            </p>

            {/* Primary CTA Buttons */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton to="/menu" variant="primary">
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton href={businessData.phone.href} variant="dark">
                <Phone className="h-4 w-4 text-[#C58D49]" />
                <span>Call to Order</span>
              </MagneticButton>
            </div>

            {/* Secondary Quick Links */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#E8D8C4] pt-5 font-nav text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              <Link
                to="/breakfast"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C58D49]"
              >
                <span>Breakfast Menu</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/coffee-drinks"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C58D49]"
              >
                <span>Coffee &amp; Drinks</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/pizza-menu"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C58D49]"
              >
                <span>Pizza Menu</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Photographic Right Column — Hero Slider */}
          <div className="relative min-w-0 w-full lg:col-span-6">
            <div className="relative w-full overflow-hidden rounded-[2rem] border border-[#E8D8C4] bg-[#302018] shadow-2xl aspect-[4/3] sm:aspect-[16/12]">
              <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={850}
                autoplay={
                  prefersReduced
                    ? false
                    : { delay: 4200, disableOnInteraction: false }
                }
                pagination={{ clickable: true }}
                rewind
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                className="!absolute inset-0 h-full w-full"
              >
                {heroSlides.map((slide, idx) => (
                  <SwiperSlide key={slide.id} className="relative !h-full !w-full overflow-hidden">
                    <div
                      className={`h-full w-full transition-transform duration-[4800ms] ease-out ${
                        !prefersReduced && activeIndex === idx ? 'scale-105' : 'scale-100'
                      }`}
                    >
                      <ResponsiveImage
                        image={slide.image}
                        eager={idx === 0}
                        fetchPriority={idx === 0 ? 'high' : undefined}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#302018]/70 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-[#FFF8EE]/25 bg-[#302018]/75 px-3.5 py-1 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:px-4 sm:py-1.5">
                      <span className="font-nav text-xs font-semibold tracking-wider text-[#FFF8EE]">
                        {slide.label}
                      </span>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Floating Coffee Steam badge */}
              <div className="pointer-events-none absolute top-4 right-4 z-10 hidden items-center gap-2 rounded-2xl border border-[#FFF8EE]/20 bg-[#302018]/80 px-3.5 py-2 text-[#FFF8EE] backdrop-blur-sm sm:flex">
                <CoffeeSteam className="h-7 w-7" tone="gold" />
                <div className="text-left">
                  <p className="font-nav text-[10px] font-semibold uppercase tracking-widest text-[#C58D49]">
                    {cafeStatusLabel}
                  </p>
                  <p className="font-body text-xs text-[#E8D8C4]">
                    {businessData.supportingTagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Quick Information Bar */}
      <section aria-label="Café Quick Information" className="bg-[#FAF5EB] border-b border-[#E8D8C4]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:items-center lg:px-8">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#6F4E37]">
                Visit Us
              </p>
              <p className="mt-0.5 font-body text-sm font-medium text-[#302018]">
                {businessData.address.short}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#6F4E37]">
                Call Us
              </p>
              <a
                href={businessData.phone.href}
                className="mt-0.5 block font-body text-sm font-semibold text-[#302018] hover:text-[#C58D49]"
              >
                {businessData.phone.display}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#6F4E37]">
                Trading Hours
              </p>
              <p className="mt-0.5 font-body text-xs leading-relaxed text-[#302018]">
                {summaryHours.weekdays}
                <br />
                {summaryHours.weekends}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
              <Pizza className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#6F4E37]">
                Pizza Hours
              </p>
              <p className="mt-0.5 font-body text-xs leading-relaxed text-[#302018]">
                {summaryHours.pizza}
              </p>
              <span
                className={`mt-1 inline-block text-[11px] font-semibold ${
                  isCafeOpen ? 'text-emerald-700' : 'text-[#78695D]'
                }`}
              >
                {cafeStatusLabel}
              </span>
            </div>
          </div>

          <div className="flex sm:justify-end">
            <a
              href={businessData.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#6F4E37]/35 bg-[#FFFFFF] px-5 py-3 font-nav text-xs font-semibold text-[#302018] shadow-xs transition-all hover:border-[#C58D49] hover:bg-[#C58D49] hover:text-[#FFFFFF] sm:w-auto"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
