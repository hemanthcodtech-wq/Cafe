import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Check, Clock, Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { cafeImages } from '../../data/images';
import { pizzaFamilyDeal } from '../../data/pizzaData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SectionHeading from '../common/SectionHeading';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MagneticButton from '../animations/MagneticButton';

const bakeryHighlights = [
  { name: 'Plain Pie', price: '$6.50' },
  { name: 'Flavour Pie', price: '$6.80' },
  { name: 'Bacon Sausage Roll', price: '$6.50' },
  { name: 'Traditional Cornish Pasty', price: '$7.00' },
];

export default function PizzaBannerAndBakery() {
  const pizzaEmblemRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !pizzaEmblemRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.to(pizzaEmblemRef.current, {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
      });
    }, pizzaEmblemRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <>
      {/* Section 9 — Pizza Family Deal */}
      <section
        data-dark-section="true"
        className="relative overflow-hidden bg-[#102B23] py-16 text-[#FAF7F0] sm:py-20 lg:py-24"
      >
        <svg
          ref={pizzaEmblemRef}
          width="260"
          height="260"
          viewBox="0 0 260 260"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 text-[#C6A15B]/15"
        >
          <circle
            cx="130"
            cy="130"
            r="118"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="10 8"
          />
          <circle cx="130" cy="130" r="92" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M130 12v236M12 130h236M46 46l168 168M214 46L46 214"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A15B]">
              Wednesday to Sunday
            </p>
            <h2
              className="mt-3 font-editorial font-bold leading-[1.08] text-[#FAF7F0]"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
            >
              {pizzaFamilyDeal.homeHeading}
            </h2>

            <div className="mt-6 flex items-baseline gap-4">
              <span
                className="font-display font-extrabold leading-none text-[#C6A15B]"
                style={{ fontSize: 'clamp(3.25rem, 6vw, 4.75rem)' }}
              >
                {pizzaFamilyDeal.priceDisplay}
              </span>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#A8B5A2]">
                PIZZA FAMILY DEAL — {pizzaFamilyDeal.priceDisplay}
              </span>
            </div>

            <ul className="mt-6 space-y-2.5">
              {pizzaFamilyDeal.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-body text-base text-[#FAF7F0]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C6A15B]/20 text-[#C6A15B]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/30 bg-[#183D32] px-4 py-2 text-xs text-[#FAF7F0]">
              <Clock className="h-4 w-4 text-[#C6A15B]" />
              <span>{pizzaFamilyDeal.hoursLabel}.</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <MagneticButton to="/pizza-menu" variant="gold">
                <span>View Pizza Menu</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href={businessData.phone.href} variant="outlineLight">
                <Phone className="h-4 w-4 text-[#C6A15B]" />
                <span>Call to Order</span>
              </MagneticButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <RevealImage
              variant="fade-right"
              className="overflow-hidden rounded-[2rem] border border-[#C6A15B]/40 aspect-[4/3]"
            >
              <ResponsiveImage
                image={cafeImages.supremePizza}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Section 10 — Bakery Favourites */}
      <section className="paper-texture bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <RevealImage
              variant="fade-left"
              className="mask-arch overflow-hidden border border-[#DCE2D8] aspect-[4/3]"
            >
              <ResponsiveImage
                image={cafeImages.bakeryPies}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Pies, Pasties & Bakery"
              title="Golden, Flaky & Delicious"
              editorial
            />
            <p className="mt-4 font-body text-base leading-relaxed text-[#657068] sm:text-[17px]">
              Enjoy traditional bakery favourites, including delicious pies, sausage rolls and
              Cornish pasties. Perfect for a quick bite or a satisfying takeaway.
            </p>

            <ul className="mt-7 divide-y divide-[#DCE2D8] rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] px-6 py-2">
              {bakeryHighlights.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-3.5 font-body"
                >
                  <span className="font-medium text-[#202923]">{item.name}</span>
                  <span className="font-semibold tabular-nums text-[#183D32]">{item.price}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <MagneticButton to="/bakery" variant="primary">
                <span>Explore Bakery Menu</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
