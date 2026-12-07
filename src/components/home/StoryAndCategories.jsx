import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { cafeImages } from '../../data/images';
import { exploreMenuCategories } from '../../data/menuData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import SectionHeading from '../common/SectionHeading';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MagneticButton from '../animations/MagneticButton';
import { BotanicalSprig } from '../common/Illustrations';

gsap.registerPlugin(ScrollTrigger);

const primaryShowcaseIds = [
  'all-day-breakfast',
  'sandwiches-toasties',
  'burgers',
  'bakery',
  'fish-seafood',
  'coffee-hot-drinks',
  'pizza',
  'hot-meals-schnitzel',
];

export default function StoryAndCategories() {
  const catGridRef = useRef(null);
  const goldLineRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    if (prefersReduced || !isDesktop) return undefined;
    const ctx = gsap.context(() => {
      if (catGridRef.current) {
        gsap.from('.cat-stagger-card', {
          opacity: 0,
          y: 22,
          stagger: 0.045,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: catGridRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }
      if (goldLineRef.current) {
        gsap.fromTo(
          goldLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: goldLineRef.current,
              start: 'top 90%',
              once: true,
            },
          },
        );
      }
    });
    return () => ctx.revert();
  }, [prefersReduced, isDesktop]);

  // Surface the 8 primary showcase categories first, followed by remaining categories so every route remains reachable
  const orderedCategories = [
    ...exploreMenuCategories.filter((c) => primaryShowcaseIds.includes(c.id)),
    ...exploreMenuCategories.filter((c) => !primaryShowcaseIds.includes(c.id)),
  ];

  return (
    <>
      {/* Section 5 — About Us / Welcome to Cummins Café */}
      <section className="relative overflow-hidden bg-[#F0EEE5] py-16 sm:py-20 lg:py-24">
        <BotanicalSprig className="pointer-events-none absolute top-6 right-8 hidden text-[#A8B5A2]/45 lg:block" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Asymmetric Overlapping Arch & Editorial Photography */}
          <div className="relative min-w-0 lg:col-span-6">
            <RevealImage
              variant="fade-left"
              className="mask-arch relative z-10 w-[84%] overflow-hidden border border-[#C6A15B]/40 aspect-[4/3]"
            >
              <ResponsiveImage
                image={cafeImages.storeFront1}
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
            </RevealImage>
            <RevealImage
              variant="fade-right"
              delay={0.1}
              className="relative z-20 -mt-20 ml-auto w-[60%] overflow-hidden rounded-3xl border-4 border-[#F0EEE5] shadow-md aspect-[4/3] sm:-mt-28"
            >
              <ResponsiveImage
                image={cafeImages.storeFront2}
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
              editorial
            />
            <div ref={goldLineRef} className="mt-4 h-[1.5px] w-24 bg-[#C6A15B]" />

            <div className="mt-6 space-y-4 font-body text-base leading-relaxed text-[#657068] sm:text-[17px]">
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
              <MagneticButton to="/about" variant="primary">
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Explore Our Menu Categories */}
      <section className="paper-texture bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore Our Menu"
            title="Something Delicious for Everyone"
            description="Browse our full range of menu categories prepared fresh for dine-in and takeaway."
            editorial
            showDivider
          />

          <div
            ref={catGridRef}
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          >
            {orderedCategories.map((cat, idx) => (
              <Link
                key={cat.id}
                to={cat.route}
                data-cursor="EXPLORE"
                className={`cat-stagger-card group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B] ${
                  idx === orderedCategories.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="mask-arch aspect-[4/3] overflow-hidden border border-[#DCE2D8]/70">
                  <ResponsiveImage
                    image={cat.image}
                    alt={cat.name}
                    sizes="(max-width: 640px) 50vw, 20vw"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
                  <h3 className="font-display text-sm leading-snug font-semibold text-[#183D32] sm:text-base">
                    {cat.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
