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
import { BotanicalSprig, HandDrawnWheat } from '../common/Illustrations';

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
  const goldBorderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { isCafeOpen, cafeStatusLabel } = useTradingHours();

  useEffect(() => {
    if (prefersReduced || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.12,
        ease: 'power3.out',
      });
      if (goldBorderRef.current) {
        gsap.fromTo(
          goldBorderRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, delay: 0.25, ease: 'power3.out', transformOrigin: 'left center' },
        );
      }
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <>
      {/* Section 1 — Split-Screen Forest Green & Photography Cinematic Hero */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#DCE2D8] bg-[#FAF7F0]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-10">
          {/* Deep Forest Green Editorial Content Panel */}
          <div
            data-dark-section="true"
            className="relative flex min-w-0 w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#C6A15B]/35 bg-[#183D32] p-7 text-[#FAF7F0] sm:p-10 lg:col-span-6 lg:p-12"
          >
            {/* Subtle Botanical & Wheat Illustrations */}
            <BotanicalSprig className="pointer-events-none absolute -top-4 -right-6 text-[#A8B5A2]/15" />
            <HandDrawnWheat className="pointer-events-none absolute right-6 bottom-6 hidden text-[#C6A15B]/20 sm:block" />

            <div className="relative z-10">
              <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/40 bg-[#102B23] px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C6A15B]" />
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                  Welcome to Cummins Corner Café
                </span>
              </div>

              <RevealText
                as="h1"
                immediate
                className="mt-6 font-display font-bold tracking-tight text-[#FAF7F0] leading-[1.06]"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)' }}
              >
                Good Food.
                <br />
                Great Coffee.
                <br />
                Beautiful Moments.
              </RevealText>

              <div ref={goldBorderRef} className="mt-5 h-[1.5px] w-28 bg-[#C6A15B]" />

              <p className="hero-stagger mt-4 font-nav text-xs font-semibold uppercase tracking-[0.28em] text-[#C6A15B]">
                DINE • EAT • RELAX
              </p>

              <p className="hero-stagger mt-4 max-w-lg font-body text-base leading-relaxed text-[#A8B5A2] sm:text-[17px]">
                Your local place to enjoy freshly prepared food, delicious coffee and friendly
                country hospitality. Whether you&apos;re stopping by for breakfast, enjoying lunch
                with family and friends, grabbing a coffee or sharing a pizza, we look forward to
                welcoming you.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton to="/menu" variant="gold">
                  <span>Explore Our Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton href={businessData.phone.href} variant="outlineLight">
                  <Phone className="h-4 w-4 text-[#C6A15B]" />
                  <span>Call to Order</span>
                </MagneticButton>
              </div>
            </div>

            {/* Secondary Quick Links */}
            <div className="hero-stagger relative z-10 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#FAF7F0]/15 pt-5 font-nav text-xs font-semibold uppercase tracking-wider text-[#FAF7F0]/90">
              <Link
                to="/breakfast"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
              >
                <span>Breakfast Menu</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
              </Link>
              <Link
                to="/coffee-drinks"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
              >
                <span>Coffee &amp; Drinks</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
              </Link>
              <Link
                to="/pizza-menu"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
              >
                <span>Pizza Menu</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
              </Link>
            </div>
          </div>

          {/* Right Column — High-Quality Arch-Framed Food Photography Slider */}
          <div className="relative flex min-w-0 w-full items-stretch lg:col-span-6">
            <div className="relative w-full overflow-hidden rounded-[2rem] border border-[#C6A15B]/45 bg-[#102B23] aspect-[4/3] lg:aspect-auto lg:min-h-[540px]">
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
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B23]/75 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-[#C6A15B]/45 bg-[#102B23]/80 px-4 py-1.5 backdrop-blur-xs sm:bottom-5 sm:left-5">
                      <span className="font-nav text-xs font-semibold tracking-wider text-[#FAF7F0]">
                        {slide.label}
                      </span>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Floating Coffee Steam & Status Badge */}
              <div className="pointer-events-none absolute top-4 right-4 z-10 hidden items-center gap-2 rounded-2xl border border-[#C6A15B]/40 bg-[#102B23]/85 px-3.5 py-2 text-[#FAF7F0] backdrop-blur-xs sm:flex">
                <CoffeeSteam className="h-7 w-7" tone="gold" />
                <div className="text-left">
                  <p className="font-nav text-[10px] font-semibold uppercase tracking-widest text-[#C6A15B]">
                    {cafeStatusLabel}
                  </p>
                  <p className="font-body text-xs text-[#A8B5A2]">
                    {businessData.supportingTagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Quick Information Bar */}
      <section aria-label="Café Quick Information" className="border-b border-[#DCE2D8] bg-[#F0EEE5]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:items-center lg:px-8">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#183D32] text-[#C6A15B]">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#2D5949]">
                Visit Us
              </p>
              <p className="mt-0.5 font-body text-sm font-medium text-[#202923]">
                {businessData.address.short}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#183D32] text-[#C6A15B]">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#2D5949]">
                Call Us
              </p>
              <a
                href={businessData.phone.href}
                className="mt-0.5 block font-body text-sm font-semibold text-[#183D32] hover:text-[#2D5949]"
              >
                {businessData.phone.display}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#183D32] text-[#C6A15B]">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#2D5949]">
                Trading Hours
              </p>
              <p className="mt-0.5 font-body text-xs leading-relaxed text-[#202923]">
                {summaryHours.weekdays}
                <br />
                {summaryHours.weekends}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#183D32] text-[#C6A15B]">
              <Pizza className="h-5 w-5" />
            </span>
            <div>
              <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#2D5949]">
                Pizza Hours
              </p>
              <p className="mt-0.5 font-body text-xs leading-relaxed text-[#202923]">
                {summaryHours.pizza}
              </p>
              <span
                className={`mt-1 inline-block text-[11px] font-semibold ${
                  isCafeOpen ? 'text-[#183D32]' : 'text-[#657068]'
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#183D32] bg-transparent px-5 py-3 font-nav text-xs font-semibold text-[#183D32] transition-all duration-300 hover:bg-[#183D32] hover:text-[#FFFFFF] sm:w-auto"
            >
              <Navigation className="h-4 w-4 text-[#C6A15B]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
