import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { featuredDishes } from '../../data/menuData';
import SectionHeading from '../common/SectionHeading';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';

const marqueePhrases = [
  'Fresh Food',
  'Great Coffee',
  'Country Hospitality',
  'Delicious Breakfast',
  'Freshly Made Pizza',
  'Dine',
  'Eat',
  'Relax',
];

export default function FeaturedShowcase() {
  return (
    <>
      {/* Section 3 — Featured Food Showcase */}
      <section className="paper-texture bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Favourites"
            title="Freshly Prepared. Full of Flavour."
            editorial
            showDivider
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDishes.map((dish, idx) => (
              <Link
                key={dish.id}
                to={dish.to}
                data-cursor="MENU"
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]"
              >
                <RevealImage
                  variant="scale"
                  delay={idx * 0.04}
                  className="aspect-[16/11] overflow-hidden"
                >
                  <ResponsiveImage
                    image={dish.image}
                    alt={dish.name}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </RevealImage>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
                      {dish.category}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-[#183D32] transition-colors group-hover:text-[#2D5949]">
                        {dish.name}
                      </h3>
                      <span className="shrink-0 font-body text-base font-semibold tabular-nums text-[#183D32]">
                        {dish.priceLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#DCE2D8] pt-4 font-nav text-xs font-semibold uppercase tracking-wider text-[#183D32]">
                    <span>View Menu</span>
                    <ArrowRight className="h-4 w-4 text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Animated Marquee */}
      <div
        aria-label="Cummins Corner Café Highlights"
        data-dark-section="true"
        className="marquee-wrapper overflow-hidden border-y border-[#C6A15B]/30 bg-[#183D32] py-4 text-[#FAF7F0]"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {marqueePhrases.map((phrase, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="inline-flex items-center font-editorial text-xl font-semibold tracking-wide sm:text-2xl"
                >
                  <span className="px-5">{phrase}</span>
                  <span className="text-[#C6A15B]" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
