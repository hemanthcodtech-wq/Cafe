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
  const prefersReduced = useReducedMotion();

  const coffeeCategory = getCategoryById('coffee-hot-drinks');
  const coffeeItems =
    coffeeCategory?.items.filter((i) => featuredCoffeeNames.includes(i.name)) || [];

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !beansRef.current) return undefined;
    const ctx = gsap.context(() => {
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
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <>
      {/* Section 11 — Coffee Experience */}
      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-[#FAF5EB] py-16 sm:py-20 lg:py-24"
      >
        {/* Floating coffee beans parallax layer */}
        <div
          ref={beansRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-6 hidden flex-col justify-around text-[#6F4E37]/20 lg:flex"
        >
          <CoffeeBeanAccent className="h-8 w-8 rotate-12" />
          <CoffeeBeanAccent className="h-6 w-6 -rotate-45 text-[#C58D49]/35" />
          <CoffeeBeanAccent className="h-9 w-9 rotate-45" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-3 flex items-center gap-2">
              <CoffeeSteam className="h-9 w-9" tone="gold" />
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#6F4E37]">
                Coffee &amp; Hot Drinks
              </span>
            </div>

            <SectionHeading align="left" title="Life Is Better With Good Coffee" />
            <p className="mt-4 font-body text-base leading-relaxed text-[#78695D] sm:text-[17px]">
              Take a moment to relax, catch up with friends or enjoy your favourite coffee alongside
              something delicious from our café.
            </p>

            {/* Accurate Regular & Large Pricing Table */}
            <div className="mt-7 overflow-hidden rounded-3xl border border-[#E8D8C4] bg-[#FFFFFF] shadow-xs">
              <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-[#E8D8C4] bg-[#302018] px-5 py-3 font-nav text-xs font-semibold uppercase tracking-wider text-[#C58D49]">
                <span>Coffee &amp; Drinks</span>
                <span className="w-16 text-right">Regular</span>
                <span className="w-16 text-right">Large</span>
              </div>
              <ul className="divide-y divide-[#E8D8C4]/70">
                {coffeeItems.map((drink) => (
                  <li
                    key={drink.id}
                    className="grid grid-cols-[1fr_auto_auto] items-center gap-4 px-5 py-3 text-sm sm:text-base"
                  >
                    <span className="font-body font-medium text-[#302018]">{drink.name}</span>
                    <span className="w-16 text-right font-body font-semibold tabular-nums text-[#6F4E37]">
                      {formatPrice(drink.regularPrice)}
                    </span>
                    <span className="w-16 text-right font-body font-semibold tabular-nums text-[#6F4E37]">
                      {formatPrice(drink.largePrice)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <MagneticButton to="/coffee-drinks" variant="primary">
                <span>Explore Coffee &amp; Drinks</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative">
              <RevealImage className="overflow-hidden rounded-[2rem] border border-[#E8D8C4] shadow-xl aspect-[4/3]">
                <ResponsiveImage
                  image={cafeImages.flatWhiteCoffee}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </RevealImage>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E8D8C4] bg-[#FFFFFF] p-4 shadow-xs">
                  <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C58D49]">
                    Cold Drinks
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#302018]">
                    Iced Coffee &amp; Iced Chocolate
                  </p>
                  <p className="mt-1 font-body text-sm font-semibold text-[#6F4E37]">$7.00</p>
                </div>
                <div className="rounded-2xl border border-[#E8D8C4] bg-[#FFFFFF] p-4 shadow-xs">
                  <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C58D49]">
                    Café Pairing
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#302018]">
                    Muffin &amp; Coffee Combo
                  </p>
                  <p className="mt-1 font-body text-sm font-semibold text-[#6F4E37]">$11.50</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12 — Our Promise */}
      <section className="bg-[#FFF8EE] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Promise"
            title="Country Hospitality, Every Day"
            showDivider
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#E8D8C4] bg-[#FAF5EB] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C58D49] hover:bg-[#FFFFFF] hover:shadow-md sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#302018]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#78695D]">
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
