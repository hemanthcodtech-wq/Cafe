import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Pizza } from 'lucide-react';
import { businessData } from '../data/businessData';
import { menuCategories } from '../data/menuData';
import { pizzaHeroImage, pizzaFamilyDeal } from '../data/pizzaData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import MenuSearch from '../components/menu/MenuSearch';
import MenuFilters from '../components/menu/MenuFilters';
import MenuCategory from '../components/menu/MenuCategory';
import MenuNotice from '../components/menu/MenuNotice';
import ResponsiveImage from '../components/common/ResponsiveImage';
import MagneticButton from '../components/animations/MagneticButton';

export default function Menu() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const trimmedQuery = searchTerm.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    return menuCategories
      .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => {
        if (!trimmedQuery) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(trimmedQuery) ||
            cat.name.toLowerCase().includes(trimmedQuery),
        );
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, trimmedQuery]);

  const handleAnchorClick = (catId) => {
    setActiveCategory(catId);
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
        title="Our Menu | Cummins Corner Café — Breakfast, Burgers, Bakery, Coffee & Pizza"
        description="Browse the complete Cummins Corner Café menu with AUD pricing for all day breakfast, sandwiches, burgers, wraps, schnitzels, seafood, bakery favourites, coffee and pizza."
        path="/menu"
        includeMenuSchema
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Menu', path: '/menu' },
        ]}
      />

      {/* Hero */}
      <section className="paper-texture border-b border-[#DCE2D8] bg-[#FAF7F0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                Our Complete Menu
              </p>
              <RevealText
                as="h1"
                immediate
                className="mt-2 font-display font-bold text-[#183D32] leading-[1.1]"
                style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
              >
                Good Food for Every Appetite
              </RevealText>
              <p className="mt-3 font-body text-base text-[#657068] sm:text-lg">
                Browse our complete dine-in and takeaway menu. Phone orders are welcome on{' '}
                <a href={businessData.phone.href} className="font-semibold text-[#2D5949] underline">
                  {businessData.phone.display}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton href={businessData.phone.href} variant="primary">
                <Phone className="h-4 w-4" />
                <span>Call to Order</span>
              </MagneticButton>
              <MagneticButton to="/pizza-menu" variant="dark">
                <Pizza className="h-4 w-4 text-[#C6A15B]" />
                <span>Pizza Menu</span>
              </MagneticButton>
            </div>
          </div>

          <MenuNotice className="mt-8" />
        </div>
      </section>

      {/* Sticky Search & Category Navigation */}
      <div className="sticky top-[64px] z-30 border-b border-[#DCE2D8] bg-[#F0EEE5]/95 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="w-full lg:w-80 shrink-0">
            <MenuSearch value={searchTerm} onChange={setSearchTerm} />
          </div>
          <MenuFilters
            categories={menuCategories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onAnchorClick={handleAnchorClick}
            className="flex-1"
          />
        </div>
      </div>

      {/* Menu Sections */}
      <section className="bg-[#FAF7F0] py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {visibleCategories.length === 0 ? (
            <div className="my-12 rounded-3xl border border-[#DCE2D8] bg-[#F0EEE5] p-10 text-center">
              <h2 className="font-display text-2xl font-bold text-[#183D32]">
                No matching dishes found
              </h2>
              <p className="mt-2 font-body text-sm text-[#657068]">
                Try clearing your search or choosing &ldquo;All Categories&rdquo; to view the full
                menu.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('all');
                }}
                className="mt-5 rounded-full bg-[#183D32] px-6 py-2.5 font-nav text-xs font-semibold text-[#FAF7F0]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            visibleCategories.map((cat) => (
              <MenuCategory key={cat.id} category={cat} showCallCta />
            ))
          )}

          {/* Dedicated Pizza Category Link Card */}
          <div className="my-10 overflow-hidden rounded-3xl border border-[#C6A15B]/40 bg-[#183D32] text-[#FAF7F0] shadow-xl">
            <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                  Pizza Category • Wednesday–Sunday 3:00 PM–7:00 PM
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#FAF7F0]">
                  Freshly Made Pizzas &amp; $59 Family Deal
                </h2>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#DCE2D8] sm:text-base">
                  Explore Medium 12-inch and Large 15-inch pizzas including Hawaiian, Supreme, Meat
                  Lovers, Yiros, Seafood, Vegetarian and Chicken—plus {pizzaFamilyDeal.heading}.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/pizza-menu"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 font-nav text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#B38D47]"
                  >
                    <span>Explore Complete Pizza Menu</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={businessData.phone.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F0]/30 px-6 py-3 font-nav text-sm font-semibold text-[#FAF7F0] hover:border-[#C6A15B]"
                  >
                    <Phone className="h-4 w-4 text-[#C6A15B]" />
                    <span>Call {businessData.phone.display}</span>
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#FAF7F0]/15">
                  <ResponsiveImage
                    image={pizzaHeroImage}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>
          </div>

          <MenuNotice className="pb-8" />
        </div>
      </section>
    </PageTransition>
  );
}
