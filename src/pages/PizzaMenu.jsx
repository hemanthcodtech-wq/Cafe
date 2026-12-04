import { Check, Clock, MapPin, Phone, Pizza } from 'lucide-react';
import { businessData } from '../data/businessData';
import { cafeImages } from '../data/images';
import { pizzaFamilyDeal, pizzaHeroImage } from '../data/pizzaData';
import { faqData } from '../data/faqData';
import { useTradingHours } from '../hooks/useTradingHours';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import RevealImage from '../components/animations/RevealImage';
import ResponsiveImage from '../components/common/ResponsiveImage';
import SectionHeading from '../components/common/SectionHeading';
import PizzaSizeSelector from '../components/menu/PizzaSizeSelector';
import TradingHoursCard from '../components/common/TradingHoursCard';
import FAQAccordion from '../components/common/FAQAccordion';
import MenuNotice from '../components/menu/MenuNotice';
import MagneticButton from '../components/animations/MagneticButton';

export default function PizzaMenu() {
  const { isPizzaAvailable, pizzaStatusLabel } = useTradingHours();
  const pizzaFaqs = faqData.filter(
    (f) => f.category === 'pizza' || ['phone-orders', 'location', 'dietary-allergens'].includes(f.id),
  );

  return (
    <PageTransition>
      <SEO
        title="Pizza Menu | Freshly Made Pizzas & $59 Family Deal — Cummins Café"
        description="Freshly made pizzas at Cummins Café, Wednesday to Sunday 3:00 PM–7:00 PM. Medium 12-inch and Large 15-inch pizzas plus our $59 Pizza Family Deal."
        path="/pizza-menu"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Menu', path: '/menu' },
          { name: 'Pizza Menu', path: '/pizza-menu' },
        ]}
      />

      {/* Dark Chocolate Pizza Hero */}
      <section className="relative overflow-hidden border-b border-[#FFF8EE]/10 bg-[#302018] py-14 text-[#FFF8EE] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C58D49]/40 bg-[#C58D49]/15 px-4 py-1.5">
              <Pizza className="h-3.5 w-3.5 text-[#C58D49]" />
              <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C58D49]">
                Freshly Made Pizzas
              </span>
            </div>

            <RevealText
              as="h1"
              immediate
              className="mt-4 font-display font-bold leading-[1.08] text-[#FFF8EE]"
              style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.75rem)' }}
            >
              Great Pizza. Great Company.
            </RevealText>

            <p className="mt-4 font-body text-base leading-relaxed text-[#E8D8C4] sm:text-lg">
              Share delicious pizza with family and friends at Cummins Café.
            </p>

            <div className="mt-6 space-y-2 text-sm text-[#E8D8C4]">
              <p className="font-semibold text-[#FFF8EE]">Medium 12-inch | Large 15-inch</p>
              <p>Available Wednesday to Sunday.</p>
              <p>Pizza trading hours: 3:00 PM–7:00 PM.</p>
              <p className="pt-1">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-nav text-xs font-semibold ${
                    isPizzaAvailable
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : 'bg-[#FFF8EE]/10 text-[#E8D8C4]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isPizzaAvailable ? 'bg-emerald-400' : 'bg-[#C58D49]'
                    }`}
                  />
                  {pizzaStatusLabel} (Adelaide time)
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <MagneticButton href={businessData.phone.href} variant="primary">
                <Phone className="h-4 w-4" />
                <span>Call to Order</span>
              </MagneticButton>
              <MagneticButton href="#pizza-family-deal" variant="outlineLight">
                <span>$59 Family Deal</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#C58D49]/35 shadow-2xl aspect-[4/3]">
              <ResponsiveImage
                image={pizzaHeroImage}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Interactive Pizza Menu & Size Selector */}
      <section className="bg-[#302018] py-14 text-[#FFF8EE] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="Pizza Menu"
            title="Choose Your Size & Favourite Pizza"
            description="Compare Medium 12-inch and Large 15-inch prices below. Garlic Bread is available as a single size ($3.00)."
            showDivider
          />

          <div className="mt-10">
            <PizzaSizeSelector />
          </div>
        </div>
      </section>

      {/* Pizza Family Deal */}
      <section id="pizza-family-deal" className="border-y border-[#C58D49]/30 bg-[#3a271d] py-14 text-[#FFF8EE] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#C58D49]/35 shadow-2xl aspect-[4/3]">
              <ResponsiveImage
                image={pizzaFamilyDeal.image}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
          <div className="lg:col-span-6">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C58D49]">
              Pizza Family Deal
            </p>
            <h2
              className="mt-2 font-display font-bold text-[#FFF8EE]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
            >
              {pizzaFamilyDeal.heading}
            </h2>
            <ul className="mt-6 space-y-3">
              {pizzaFamilyDeal.includes.map((item) => (
                <li key={item} className="flex items-center gap-3 font-body text-lg text-[#FFF8EE]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C58D49]/25 text-[#C58D49]">
                    <Check className="h-4 w-4" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-[#E8D8C4]">
              <Clock className="h-4 w-4 text-[#C58D49]" />
              <span>Available {pizzaFamilyDeal.hoursLabel}.</span>
            </p>
            <div className="mt-7">
              <MagneticButton href={businessData.phone.href} variant="primary">
                <Phone className="h-4 w-4" />
                <span>Call to Order • {businessData.phone.display}</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Pizza Hours, Size Info, Phone Ordering & Gallery */}
      <section className="bg-[#FFF8EE] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <TradingHoursCard />
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E8D8C4] bg-[#FAF5EB] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C58D49]">
                  Pizza Sizes &amp; Ordering
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#302018]">
                  How to Order Pizza
                </h3>
                <ul className="mt-4 space-y-3 font-body text-sm leading-relaxed text-[#78695D]">
                  <li>
                    <strong className="text-[#302018]">Pizza Sizes:</strong> Choose from Medium
                    12-inch or Large 15-inch pizzas.
                  </li>
                  <li>
                    <strong className="text-[#302018]">Pizza Availability:</strong> Wednesday to
                    Sunday from 3:00 PM to 7:00 PM. Unavailable Monday and Tuesday.
                  </li>
                  <li>
                    <strong className="text-[#302018]">Phone Orders:</strong> Call us on{' '}
                    <a
                      href={businessData.phone.href}
                      className="font-semibold text-[#6F4E37] underline"
                    >
                      {businessData.phone.display}
                    </a>{' '}
                    and collect from 62 Bruce Terrace, Cummins SA 5631.
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton href={businessData.phone.href} variant="primary">
                  <Phone className="h-4 w-4" />
                  <span>Call {businessData.phone.display}</span>
                </MagneticButton>
                <MagneticButton
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark"
                >
                  <MapPin className="h-4 w-4 text-[#C58D49]" />
                  <span>Get Directions</span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Pizza Gallery */}
          <div>
            <SectionHeading eyebrow="Pizza Gallery" title="Fresh From Our Pizza Oven" />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <RevealImage className="overflow-hidden rounded-3xl border border-[#E8D8C4] shadow-sm aspect-[16/10]">
                <ResponsiveImage
                  image={cafeImages.supremePizza}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </RevealImage>
              <RevealImage className="overflow-hidden rounded-3xl border border-[#E8D8C4] shadow-sm aspect-[16/10]">
                <ResponsiveImage
                  image={cafeImages.garlicBreadFeast}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </RevealImage>
            </div>
          </div>

          {/* Pizza FAQs */}
          <div className="mx-auto max-w-4xl">
            <SectionHeading eyebrow="Pizza Information" title="Pizza FAQs" />
            <div className="mt-8">
              <FAQAccordion items={pizzaFaqs} />
            </div>
          </div>

          <MenuNotice />
        </div>
      </section>
    </PageTransition>
  );
}
