import { useState } from 'react';
import { Phone } from 'lucide-react';
import { businessData } from '../data/businessData';
import { cafeImages } from '../data/images';
import { menuCategories } from '../data/menuData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import RevealImage from '../components/animations/RevealImage';
import ResponsiveImage from '../components/common/ResponsiveImage';
import MenuFilters from '../components/menu/MenuFilters';
import MenuCategory from '../components/menu/MenuCategory';
import MenuNotice from '../components/menu/MenuNotice';
import MagneticButton from '../components/animations/MagneticButton';

const CAFE_CATEGORY_IDS = [
  'sandwiches-toasties',
  'burgers',
  'wraps-rolls',
  'hot-meals-schnitzel',
  'pasta-menu',
  'indian-specials',
  'fish-seafood',
  'yiros-ab',
  'hot-chips-sides',
  'cafe-specials',
  'desserts',
];

export default function CafeMenu() {
  const cafeCategories = menuCategories.filter((c) => CAFE_CATEGORY_IDS.includes(c.id));
  const [activeCat, setActiveCat] = useState('all');

  const visibleCategories =
    activeCat === 'all' ? cafeCategories : cafeCategories.filter((c) => c.id === activeCat);

  const handleAnchorClick = (catId) => {
    setActiveCat(catId);
    const el = document.getElementById(catId);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  return (
    <PageTransition>
      <SEO
        title="Café Menu | Burgers, Schnitzels, Fish & Chips in Cummins SA"
        description="Explore the Cummins Corner Café menu: sandwiches, toasties, burgers, wraps, schnitzel packs, fish & seafood, yiros, hot chips, café specials and desserts."
        path="/cafe-menu"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Menu', path: '/menu' },
          { name: 'Café Menu', path: '/cafe-menu' },
        ]}
      />

      {/* Hero */}
      <section className="paper-texture border-b border-[#DCE2D8] bg-[#FAF7F0] py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              Cummins Corner Café Kitchen
            </p>
            <RevealText
              as="h1"
              immediate
              className="mt-3 font-display font-bold leading-[1.1] text-[#183D32]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              Fresh Flavours. Satisfying Favourites.
            </RevealText>
            <p className="mt-4 font-body text-base leading-relaxed text-[#657068] sm:text-lg">
              From freshly toasted sandwiches and country burgers to chicken parmigiana, fish &amp;
              chips, yiros and sweet treats—cooked fresh for dine-in and takeaway.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <MagneticButton href={businessData.phone.href} variant="primary">
                <Phone className="h-4 w-4" />
                <span>Call to Order • {businessData.phone.display}</span>
              </MagneticButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] shadow-xl aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.lotBeefBurger}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Promotional Spotlight Strip: Burgers, Schnitzels & Seafood */}
      <section className="border-b border-[#DCE2D8] bg-[#F0EEE5] py-10">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            {
              title: 'Country Burgers',
              desc: 'Classic Beef, The Lot ($15.50), Southern Chicken & Fish Burgers.',
              image: cafeImages.lotBeefBurger,
              target: 'burgers',
            },
            {
              title: 'Schnitzel Packs & Hot Meals',
              desc: 'Chicken Parmigiana & Chips ($24.50), Chicken & Beef Schnitzels.',
              image: cafeImages.chickenParmigiana,
              target: 'hot-meals-schnitzel',
            },
            {
              title: 'Fish & Seafood',
              desc: 'Fish & Chips ($12.00), Calamari Pack & Seafood Basket.',
              image: cafeImages.fishAndChips,
              target: 'fish-seafood',
            },
          ].map((promo) => (
            <button
              key={promo.title}
              type="button"
              onClick={() => handleAnchorClick(promo.target)}
              className="group flex items-center gap-4 rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-4 text-left shadow-xs transition-all hover:border-[#C6A15B] hover:shadow-md"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                <ResponsiveImage
                  image={promo.image}
                  sizes="80px"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#183D32]">{promo.title}</h2>
                <p className="mt-1 font-body text-xs leading-relaxed text-[#657068]">
                  {promo.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Sticky Category Filter Bar */}
      <div className="sticky top-[64px] z-30 border-b border-[#DCE2D8] bg-[#F0EEE5]/95 py-3.5 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MenuFilters
            categories={cafeCategories}
            activeCategory={activeCat}
            onSelectCategory={setActiveCat}
            onAnchorClick={handleAnchorClick}
          />
        </div>
      </div>

      {/* Category Sections */}
      <section className="bg-[#FAF7F0] py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {visibleCategories.map((cat) => (
            <MenuCategory key={cat.id} category={cat} showCallCta />
          ))}
          <MenuNotice className="my-8" />
        </div>
      </section>
    </PageTransition>
  );
}
