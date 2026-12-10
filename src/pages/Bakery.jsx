import { ArrowRight, Coffee, Phone, ShoppingBag } from 'lucide-react';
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

export default function Bakery() {
  const bakeryCategory = getCategoryById('bakery');
  const coffeeCategory = getCategoryById('coffee-hot-drinks');
  const featuredPasty = bakeryCategory.items.find(
    (item) => item.id === 'traditional-cornish-pasty',
  );

  return (
    <PageTransition>
      <SEO
        title="Bakery in Cummins | Pies, Sausage Rolls & Cornish Pasties — Cummins Corner Café"
        description="Enjoy Plain Pies, Flavour Pies, Bacon Sausage Rolls, Plain Sausage Rolls and Traditional Cornish Pasties at Cummins Corner Café, 62 Bruce Terrace, Cummins SA."
        path="/bakery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Menu', path: '/menu' },
          { name: 'Bakery', path: '/bakery' },
        ]}
      />

      {/* Hero */}
      <section className="paper-texture border-b border-[#DCE2D8] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              Pies, Pasties &amp; Bakery
            </p>
            <RevealText
              as="h1"
              immediate
              className="mt-3 font-display font-bold leading-[1.1] text-[#183D32]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              Traditional Bakery Favourites
            </RevealText>
            <p className="mt-4 font-body text-base leading-relaxed text-[#657068] sm:text-lg">
              Enjoy golden pies, delicious sausage rolls and traditional Cornish pasties, perfect
              for a quick bite or a satisfying meal on the go.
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

          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] shadow-xl aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.bakeryPies}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Complete Bakery Menu & Featured Cornish Pasty */}
      <section className="bg-[#F0EEE5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bakery Selection"
            title="Pies, Sausage Rolls & Pasties"
            showDivider
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {bakeryCategory.items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          {/* Featured Cornish Pasty + Coffee Pairing & Takeaway Info */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {featuredPasty && (
              <div className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-7 shadow-xs sm:p-8">
                <span className="rounded-full bg-[#C6A15B]/15 px-3.5 py-1 font-nav text-xs font-semibold uppercase tracking-wider text-[#2D5949]">
                  Customer Favourite
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#183D32] sm:text-3xl">
                  {featuredPasty.name}
                </h3>
                <p className="mt-1 font-body text-xl font-semibold text-[#C6A15B]">
                  {formatPrice(featuredPasty.price)}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#657068] sm:text-base">
                  A classic country bakery staple—golden pastry filled for a hearty midday bite or
                  convenient takeaway lunch.
                </p>
              </div>
            )}

            <div className="flex flex-col justify-between rounded-3xl border border-[#DCE2D8] bg-[#183D32] p-7 text-[#FAF7F0] shadow-xs sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-[#C6A15B]">
                  <Coffee className="h-5 w-5" />
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em]">
                    Coffee &amp; Bakery Pairing
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#FAF7F0]">
                  Pair With Freshly Poured Coffee
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#DCE2D8]">
                  Match any pie, sausage roll or pasty with a Regular ({formatPrice(coffeeCategory.items[1].regularPrice)}) or Large ({formatPrice(coffeeCategory.items[1].largePrice)}) Flat White, Latte or Cappuccino.
                </p>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FAF7F0]/15 bg-[#FAF7F0]/5 p-4 text-xs text-[#DCE2D8]">
                <ShoppingBag className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                <span>
                  Takeaway friendly—call ahead on {businessData.phone.display} and pick up straight
                  from 62 Bruce Terrace, Cummins.
                </span>
              </div>
            </div>
          </div>

          <MenuNotice className="mt-10" />
        </div>
      </section>
    </PageTransition>
  );
}
