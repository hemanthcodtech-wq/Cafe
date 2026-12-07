import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Award,
  Coffee,
  HeartHandshake,
  Smile,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { cafeImages } from '../../data/images';
import { getCategoryById } from '../../data/menuData';
import { formatPrice } from '../../utils/formatPrice';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import SectionHeading from '../common/SectionHeading';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MagneticButton from '../animations/MagneticButton';
import CoffeeSteam from '../animations/CoffeeSteam';
import { CoffeeBeanAccent } from '../common/Illustrations';

gsap.registerPlugin(ScrollTrigger);

const featuredCoffeeNames = [
  'Flat White',
  'Cappuccino',
  'Latte',
  'Mocha',
  'Hot Chocolate',
  'Chai Latte',
];

const promises = [
  {
    icon: Utensils,
    title: 'Freshly Prepared Food',
    desc: 'Breakfast, café meals, burgers and pizzas cooked fresh to order.',
  },
  {
    icon: Award,
    title: 'Quality Ingredients',
    desc: 'Carefully chosen ingredients for hearty, comforting country flavour.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Country Hospitality',
    desc: 'Warm service where locals, travellers and families feel right at home.',
  },
  {
    icon: Coffee,
    title: 'Great Coffee',
    desc: 'Smooth flat whites, lattes, cappuccinos and comforting hot drinks.',
  },
  {
    icon: Sparkles,
    title: 'Delicious Meals for Everyone',
    desc: 'From all day breakfast and bakery favourites to seafood, yiros and pizza.',
  },
  {
    icon: Smile,
    title: 'Comfortable & Welcoming Atmosphere',
    desc: 'A relaxed country café space to dine, eat and unwind in Cummins.',
  },
];

export default function CoffeeAndPromise() {
  const sectionRef = useRef(null);
  const beansRef = useRef(null);
  const promiseGridRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const coffeeCategory = getCategoryById('coffee-hot-drinks');
  const coffeeItems =
    coffeeCategory?.items.filter((i) => featuredCoffeeNames.includes(i.name)) || [];

  useEffect(() => {
    if (prefersReduced || !isDesktop) return undefined;
    const ctx = gsap.context(() => {
      if (sectionRef.current && beansRef.current) {
        gsap.to(beansRef.current, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (promiseGridRef.current) {
        gsap.from('.promise-card', {
          opacity: 0,
          y: 20,
          stagger: 0.06,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: promiseGridRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, [prefersReduced, isDesktop]);

  return (
    <>
      {/* Section 11 — Coffee Experience (Sage Green Background + Forest Green Typography) */}
      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-[#A8B5A2] py-16 text-[#183D32] sm:py-20 lg:py-24"
      >
        <div
          ref={beansRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-6 hidden flex-col justify-around text-[#183D32]/20 lg:flex"
        >
          <CoffeeBeanAccent className="h-8 w-8 rotate-12" />
          <CoffeeBeanAccent className="h-6 w-6 -rotate-45 text-[#102B23]/25" />
          <CoffeeBeanAccent className="h-9 w-9 rotate-45" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-3 flex items-center gap-2">
              <CoffeeSteam className="h-9 w-9" tone="forest" />
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#102B23]">
                Coffee &amp; Hot Drinks
              </span>
            </div>

            <SectionHeading
              align="left"
              title="Life Is Better With Good Coffee"
              editorial
            />
            <p className="mt-4 font-body text-base leading-relaxed text-[#202923] sm:text-[17px]">
              Take a moment to relax, catch up with friends or enjoy your favourite coffee alongside
              something delicious from our café.
            </p>

            <div className="mt-7 overflow-hidden rounded-3xl border border-[#DCE2D8] bg-[#FAF7F0]">
              <div className="grid grid-cols-[1fr_auto_auto] gap-3 border-b border-[#DCE2D8] bg-[#183D32] px-5 py-3 font-nav text-xs font-semibold uppercase tracking-wider text-[#C6A15B]">
                <span>Coffee &amp; Drinks</span>
                <span className="w-16 text-right">Regular</span>
                <span className="w-16 text-right">Large</span>
              </div>
              <ul className="divide-y divide-[#DCE2D8]">
                {coffeeItems.map((drink) => (
                  <li
                    key={drink.id}
                    className="grid grid-cols-[1fr_auto_auto] items-center gap-3 px-5 py-3 text-sm sm:text-base"
                  >
                    <span className="font-body font-medium text-[#202923]">{drink.name}</span>
                    <span className="w-16 text-right font-body font-semibold tabular-nums text-[#183D32]">
                      {formatPrice(drink.regularPrice)}
                    </span>
                    <span className="w-16 text-right font-body font-semibold tabular-nums text-[#183D32]">
                      {formatPrice(drink.largePrice)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <MagneticButton to="/coffee-drinks" variant="primary">
                <span>Explore Coffee &amp; Drinks</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
              </MagneticButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative">
              <RevealImage
                parallax
                className="mask-arch overflow-hidden border border-[#183D32]/25 aspect-[4/3]"
              >
                <ResponsiveImage
                  image={cafeImages.coffeePrep1}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </RevealImage>

              {/* Coffee Preparation Strip */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[cafeImages.coffeePrep2, cafeImages.coffeePrep3, cafeImages.coffeePrep4].map(
                  (prepImg, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-[#183D32]/20 aspect-[4/3]"
                    >
                      <ResponsiveImage
                        image={prepImg}
                        sizes="(max-width: 640px) 33vw, 16vw"
                        imgClassName="transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ),
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#DCE2D8] bg-[#FAF7F0] p-4">
                  <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#2D5949]">
                    Cold Drinks
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#183D32]">
                    Iced Coffee &amp; Iced Chocolate
                  </p>
                  <p className="mt-1 font-body text-sm font-semibold text-[#183D32]">$7.00</p>
                </div>
                <div className="rounded-2xl border border-[#DCE2D8] bg-[#FAF7F0] p-4">
                  <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#2D5949]">
                    Café Pairing
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#183D32]">
                    Muffin &amp; Coffee Combo
                  </p>
                  <p className="mt-1 font-body text-sm font-semibold text-[#183D32]">$11.50</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12 — Our Promise */}
      <section className="paper-texture bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Promise"
            title="Country Hospitality, Every Day"
            editorial
            showDivider
          />

          <div ref={promiseGridRef} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="promise-card rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B] sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#183D32] text-[#C6A15B]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#183D32]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#657068]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
