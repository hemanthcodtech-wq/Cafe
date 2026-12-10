import { ArrowRight, Coffee, MapPin, Phone } from 'lucide-react';
import { businessData } from '../data/businessData';
import { cafeImages } from '../data/images';
import { getCategoryById } from '../data/menuData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import RevealImage from '../components/animations/RevealImage';
import ResponsiveImage from '../components/common/ResponsiveImage';
import SectionHeading from '../components/common/SectionHeading';
import MenuPriceTable from '../components/menu/MenuPriceTable';
import MenuCard from '../components/menu/MenuCard';
import MenuNotice from '../components/menu/MenuNotice';
import CoffeeSteam from '../components/animations/CoffeeSteam';
import MagneticButton from '../components/animations/MagneticButton';

export default function CoffeeDrinks() {
  const coffeeCategory = getCategoryById('coffee-hot-drinks');
  const cafeSpecials = getCategoryById('cafe-specials');
  const desserts = getCategoryById('desserts');

  const featuredColdAndCombo = cafeSpecials.items.filter((item) =>
    ['iced-coffee', 'iced-chocolate', 'thick-milkshakes', 'muffin-coffee-combo'].includes(item.id),
  );

  return (
    <PageTransition>
      <SEO
        title="Coffee & Drinks | Cummins Corner Café — Flat White, Latte, Iced Coffee & Shakes"
        description="Enjoy Flat White, Latte, Cappuccino, Long Black, Mocha, Hot Chocolate, Chai Latte, Iced Coffee, Iced Chocolate and Thick Milkshakes at Cummins Corner Café."
        path="/coffee-drinks"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Menu', path: '/menu' },
          { name: 'Coffee & Drinks', path: '/coffee-drinks' },
        ]}
      />

      {/* Coffee Hero */}
      <section className="paper-texture border-b border-[#DCE2D8] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-2">
              <CoffeeSteam className="h-8 w-8" tone="gold" />
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                Coffee &amp; Drinks
              </span>
            </div>
            <RevealText
              as="h1"
              immediate
              className="mt-2 font-display font-bold leading-[1.1] text-[#183D32]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              Sip, Relax &amp; Enjoy
            </RevealText>
            <p className="mt-4 font-body text-base leading-relaxed text-[#657068] sm:text-lg">
              Take a moment to relax, catch up with friends or enjoy your favourite coffee alongside
              something delicious from our café.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <MagneticButton to="/contact" variant="primary">
                <MapPin className="h-4 w-4" />
                <span>Visit Us</span>
              </MagneticButton>
              <MagneticButton href={businessData.phone.href} variant="dark">
                <Phone className="h-4 w-4 text-[#C6A15B]" />
                <span>Call to Order</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] shadow-xl aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.flatWhiteCoffee}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Complete Coffee & Hot Drinks Table + Cold Drinks */}
      <section className="bg-[#F0EEE5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-2">
                <Coffee className="h-5 w-5 text-[#C6A15B]" />
                <h2 className="font-display text-2xl font-bold text-[#183D32] sm:text-3xl">
                  Coffee &amp; Hot Drinks Menu
                </h2>
              </div>
              <MenuPriceTable items={coffeeCategory.items} />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#183D32] sm:text-3xl">
                  Cold Drinks &amp; Combos
                </h2>
                <p className="mt-1 font-body text-sm text-[#657068]">
                  Chilled favourites and our Muffin &amp; Coffee Combo.
                </p>
              </div>
              <div className="space-y-3">
                {featuredColdAndCombo.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
              <RevealImage className="overflow-hidden rounded-3xl border border-[#DCE2D8] shadow-sm aspect-[16/10]">
                <ResponsiveImage
                  image={cafeImages.icedCoffee}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </RevealImage>
            </div>
          </div>
        </div>
      </section>

      {/* Coffee & Dessert Pairings */}
      <section className="bg-[#FAF7F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sweet Pairings"
            title="Coffee & Dessert Pairings"
            description="Enjoy your hot or iced coffee alongside one of our café desserts."
            showDivider
          />

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <RevealImage className="overflow-hidden rounded-3xl border border-[#DCE2D8] shadow-md aspect-[4/3]">
                <ResponsiveImage
                  image={cafeImages.dessertsPlatter}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </RevealImage>
            </div>
            <div className="space-y-3 lg:col-span-7">
              {desserts.items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
              <div className="pt-4">
                <MagneticButton to="/menu" variant="outline">
                  <span>Explore Complete Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>

          <MenuNotice className="mt-12" />
        </div>
      </section>
    </PageTransition>
  );
}
