import { ArrowRight, Coffee, Phone } from 'lucide-react';
import { businessData } from '../data/businessData';
import { cafeImages } from '../data/images';
import { getCategoryById } from '../data/menuData';
import { formatPrice } from '../utils/formatPrice';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import RevealImage from '../components/animations/RevealImage';
import ResponsiveImage from '../components/common/ResponsiveImage';
import SectionHeading from '../components/common/SectionHeading';
import MenuCard from '../components/menu/MenuCard';
import MenuNotice from '../components/menu/MenuNotice';
import MagneticButton from '../components/animations/MagneticButton';

export default function Breakfast() {
  const breakfastCategory = getCategoryById('all-day-breakfast');
  const cafeSpecials = getCategoryById('cafe-specials');
  const coffeeCategory = getCategoryById('coffee-hot-drinks');

  const mainBreakfastItems = breakfastCategory.items.filter((i) => !i.isExtra);
  const breakfastExtras = breakfastCategory.items.filter((i) => i.isExtra);
  const sweetBreakfastSpecials = cafeSpecials.items.filter((i) =>
    ['french-toast', 'toasted-banana-bread'].includes(i.id),
  );
  const featuredBigBreakfast = breakfastCategory.items.find(
    (i) => i.id === 'big-country-breakfast',
  );
  const coffeePairings = coffeeCategory.items.filter((i) =>
    ['flat-white', 'latte', 'cappuccino', 'long-black'].includes(i.id),
  );

  return (
    <PageTransition>
      <SEO
        title="Breakfast in Cummins | All Day Breakfast Menu — Cummins Café"
        description="Start your morning with All Day Breakfast at Cummins Café, 62 Bruce Terrace, Cummins SA. Bacon & eggs, Big Country Breakfast, Eggs Benedict, pancakes and coffee."
        path="/breakfast"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Menu', path: '/menu' },
          { name: 'Breakfast', path: '/breakfast' },
        ]}
      />

      {/* Breakfast Hero */}
      <section className="paper-texture border-b border-[#E8D8C4] bg-[#FFF8EE] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C58D49]">
              All Day Breakfast
            </p>
            <RevealText
              as="h1"
              immediate
              className="mt-3 font-display font-bold leading-[1.1] text-[#302018]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              Good Mornings Begin Here
            </RevealText>
            <p className="mt-4 font-body text-base leading-relaxed text-[#78695D] sm:text-lg">
              Enjoy freshly prepared breakfast favourites, delicious country-style meals and quality
              coffee.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <MagneticButton href={businessData.phone.href} variant="primary">
                <Phone className="h-4 w-4" />
                <span>Call to Order</span>
              </MagneticButton>
              <MagneticButton to="/menu" variant="outline">
                <span>Explore Full Menu</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#E8D8C4] shadow-xl aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.eggsBenedict}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Featured Big Country Breakfast */}
      {featuredBigBreakfast && (
        <section className="bg-[#FAF5EB] py-14 sm:py-18">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <RevealImage className="overflow-hidden rounded-[2rem] border border-[#E8D8C4] shadow-lg aspect-[4/3]">
                <ResponsiveImage
                  image={cafeImages.bigCountryBreakfast}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </RevealImage>
            </div>
            <div className="lg:col-span-6">
              <span className="rounded-full bg-[#C58D49]/15 px-3.5 py-1 font-nav text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
                Country Favourite
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#302018] sm:text-4xl">
                {featuredBigBreakfast.name}
              </h2>
              <p className="mt-2 font-body text-2xl font-semibold text-[#C58D49]">
                {formatPrice(featuredBigBreakfast.price)}
              </p>
              <p className="mt-4 font-body text-base leading-relaxed text-[#78695D]">
                A generous plate crafted for hearty country appetites, served all day subject to
                availability and kitchen hours (kitchen closes at 7:30 PM daily).
              </p>
              <div className="mt-6">
                <MagneticButton href={businessData.phone.href} variant="dark">
                  <Phone className="h-4 w-4 text-[#C58D49]" />
                  <span>Order by Phone • {businessData.phone.display}</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Complete All Day Breakfast Menu + Extras */}
      <section className="bg-[#FFF8EE] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Full Breakfast Selection"
            title="All Day Breakfast Menu"
            showDivider
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {mainBreakfastItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Breakfast Extras */}
            <div className="rounded-3xl border border-[#E8D8C4] bg-[#FAF5EB] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[#302018]">Breakfast Extras</h3>
              <div className="mt-5 space-y-3">
                {breakfastExtras.map((extra) => (
                  <MenuCard key={extra.id} item={extra} />
                ))}
              </div>
            </div>

            {/* Pancakes & French Toast from Café Specials */}
            <div className="rounded-3xl border border-[#E8D8C4] bg-[#FAF5EB] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-bold text-[#302018]">
                  Sweet Morning Specials
                </h3>
                <span className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C58D49]">
                  From Café Specials
                </span>
              </div>
              <div className="mt-5 space-y-3">
                {sweetBreakfastSpecials.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#E8D8C4] aspect-[16/9]">
                <ResponsiveImage
                  image={cafeImages.pancakesBrunch}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>

          {/* Coffee Recommendations */}
          <div className="mt-12 rounded-3xl border border-[#E8D8C4] bg-[#302018] p-7 text-[#FFF8EE] sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-[#C58D49]">
                  <Coffee className="h-5 w-5" />
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em]">
                    Morning Coffee Pairings
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#FFF8EE] sm:text-3xl">
                  Pair Breakfast With Your Favourite Coffee
                </h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {coffeePairings.map((drink) => (
                    <div
                      key={drink.id}
                      className="flex items-center justify-between rounded-2xl border border-[#FFF8EE]/15 bg-[#FFF8EE]/5 px-4 py-3 text-sm"
                    >
                      <span className="font-medium text-[#FFF8EE]">{drink.name}</span>
                      <span className="font-semibold text-[#C58D49]">
                        {formatPrice(drink.regularPrice)} / {formatPrice(drink.largePrice)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <MagneticButton to="/coffee-drinks" variant="primary">
                  <span>View Coffee &amp; Drinks</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>

          <MenuNotice className="mt-10" />
        </div>
      </section>
    </PageTransition>
  );
}
