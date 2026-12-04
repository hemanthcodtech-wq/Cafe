import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cafeImages } from '../../data/images';
import { exploreMenuCategories } from '../../data/menuData';
import SectionHeading from '../common/SectionHeading';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MagneticButton from '../animations/MagneticButton';

export default function StoryAndCategories() {
  return (
    <>
      {/* Section 5 — Welcome to Cummins Café */}
      <section className="bg-[#FAF5EB] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Overlapping Image Layout */}
          <div className="relative min-w-0 lg:col-span-6">
            <RevealImage className="relative z-10 w-[86%] overflow-hidden rounded-[2rem] border border-[#E8D8C4] shadow-xl aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.cafeInterior}
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
            </RevealImage>
            <RevealImage
              variant="scale"
              delay={0.12}
              className="relative z-20 -mt-20 ml-auto w-[62%] overflow-hidden rounded-[1.75rem] border-4 border-[#FAF5EB] shadow-2xl aspect-[4/3] sm:-mt-28"
            >
              <ResponsiveImage
                image={cafeImages.flatWhiteCoffee}
                sizes="(max-width: 1024px) 60vw, 28vw"
              />
            </RevealImage>
          </div>

          {/* Story Content */}
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Your Local Country Café"
              title="Good Food Brings People Together"
            />
            <div className="mt-6 space-y-4 font-body text-base leading-relaxed text-[#78695D] sm:text-[17px]">
              <p>
                Located in the heart of Cummins, South Australia, Cummins Café is proud to be part
                of a welcoming regional farming community.
              </p>
              <p>
                We aim to provide a comfortable and welcoming place where locals, families,
                travellers and visitors can enjoy good food and great service.
              </p>
              <p>
                From freshly prepared breakfast and delicious sandwiches to burgers, bakery
                favourites, hot meals and pizzas, there is something for everyone.
              </p>
            </div>

            <div className="mt-8">
              <MagneticButton to="/about" variant="dark">
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4 text-[#C58D49]" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Explore Our 13 Menu Categories */}
      <section className="bg-[#FFF8EE] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore Our Menu"
            title="Something Delicious for Everyone"
            description="Browse our full range of menu categories prepared fresh for dine-in and takeaway."
            showDivider
          />

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {exploreMenuCategories.map((cat, idx) => (
              <Link
                key={cat.id}
                to={cat.route}
                data-cursor="EXPLORE"
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8D8C4] bg-[#FFFFFF] p-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C58D49] hover:shadow-lg ${
                  idx === exploreMenuCategories.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <ResponsiveImage
                    image={cat.image}
                    alt={cat.name}
                    sizes="(max-width: 640px) 50vw, 20vw"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
                  <h3 className="font-display text-sm font-semibold leading-snug text-[#302018] sm:text-base">
                    {cat.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#C58D49] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
