import { Link } from 'react-router-dom';
import { ArrowRight, Award, Coffee, HeartHandshake, MapPin, Phone, Smile, Sparkles, Utensils } from 'lucide-react';
import { businessData } from '../data/businessData';
import { cafeImages } from '../data/images';
import { featuredDishes } from '../data/menuData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import RevealText from '../components/animations/RevealText';
import RevealImage from '../components/animations/RevealImage';
import ResponsiveImage from '../components/common/ResponsiveImage';
import MagneticButton from '../components/animations/MagneticButton';

const ourPromises = [
  { icon: Utensils, label: 'Freshly Prepared Food' },
  { icon: Award, label: 'Quality Ingredients' },
  { icon: HeartHandshake, label: 'Friendly Country Hospitality' },
  { icon: Coffee, label: 'Great Coffee' },
  { icon: Sparkles, label: 'Delicious Meals for Everyone' },
  { icon: Smile, label: 'Comfortable & Welcoming Atmosphere' },
];

export default function About() {
  return (
    <PageTransition>
      <SEO
        title="About Us | Cummins Corner Café — Country Hospitality in Cummins SA"
        description="Learn about Cummins Corner Café at 62 Bruce Terrace, Cummins SA. Serving freshly prepared breakfast, burgers, bakery favourites, coffee and pizza with friendly country service."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      {/* Hero */}
      <section className="paper-texture border-b border-[#DCE2D8] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              About Cummins Corner Café
            </p>
            <RevealText
              as="h1"
              immediate
              className="mt-3 font-display font-bold leading-[1.1] text-[#183D32]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              Fresh Food. Good Service. Great Moments.
            </RevealText>
            <p className="mt-5 font-body text-base leading-relaxed text-[#657068] sm:text-lg">
              At Cummins Corner Café, our goal is simple: to serve delicious food and make every visit
              enjoyable.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <MagneticButton to="/menu" variant="primary">
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton to="/contact" variant="outline">
                <span>Visit Us</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] shadow-xl aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.cafeInterior}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Our Introduction & Philosophy */}
      <section className="bg-[#F0EEE5] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 space-y-5 font-body text-base leading-relaxed text-[#657068] sm:text-[17px]">
            <SectionHeading
              align="left"
              eyebrow="Our Introduction"
              title="A Welcoming Local Place to Dine, Eat & Relax"
            />
            <p>
              We offer a variety of breakfast favourites, café meals, burgers, sandwiches, wraps,
              bakery products, seafood, hot meals and freshly prepared pizzas.
            </p>
            <p>
              Whether you&apos;re starting your morning with breakfast, meeting friends for coffee
              or enjoying a meal with family, we&apos;re here to make you feel welcome.
            </p>
            <p>
              We value our local community and look forward to serving Cummins and the surrounding
              areas.
            </p>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-6 shadow-xs">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                Our Vision
              </p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug text-[#183D32]">
                To be a welcoming local café where people can enjoy delicious food, quality coffee
                and friendly country hospitality.
              </p>
            </div>

            <div className="rounded-3xl border border-[#DCE2D8] bg-[#183D32] p-6 text-[#FAF7F0] shadow-xs">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                Our Mission
              </p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug text-[#FAF7F0]">
                To provide freshly prepared meals, great coffee and an enjoyable café experience for
                locals and visitors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Food Philosophy & Country Hospitality */}
      <section className="bg-[#FAF7F0] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] shadow-lg aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.bigCountryBreakfast}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Our Food Philosophy"
              title="Country Hospitality & Honest Food"
            />
            <p className="mt-4 font-body text-base leading-relaxed text-[#657068] sm:text-[17px]">
              Good country hospitality starts with a warm greeting and meals prepared with care.
              From early-morning coffees and all day breakfast to quick takeaway bites and evening
              pizza nights, everything we serve is geared around comfort, generous portions and
              dependable local service.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ourPromises.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-[#DCE2D8] bg-[#F0EEE5] px-4 py-3"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#C6A15B]" />
                    <span className="font-body text-sm font-medium text-[#183D32]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights & Community Connection */}
      <section className="bg-[#F0EEE5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Menu Highlights"
            title="Prepared for Locals, Families & Travellers"
            showDivider
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDishes.slice(0, 3).map((dish) => (
              <Link
                key={dish.id}
                to={dish.to}
                className="group overflow-hidden rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] shadow-xs transition-all hover:-translate-y-1 hover:border-[#C6A15B] hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ResponsiveImage
                    image={dish.image}
                    alt={dish.name}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C6A15B]">
                      {dish.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#183D32]">
                      {dish.name}
                    </h3>
                  </div>
                  <span className="font-body text-base font-semibold text-[#2D5949]">
                    {dish.priceLabel}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Community & Visit Us CTA */}
          <div className="mt-14 rounded-3xl border border-[#DCE2D8] bg-[#183D32] p-8 text-[#FAF7F0] sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                  Community Connection
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#FAF7F0] sm:text-3xl">
                  Come Visit Us on Bruce Terrace
                </h2>
                <p className="mt-3 font-body text-base leading-relaxed text-[#DCE2D8]">
                  Whether you live in Cummins, farm nearby on the Eyre Peninsula or are passing
                  through town, drop in for a hot meal, coffee or takeaway order.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <MagneticButton href={businessData.phone.href} variant="primary">
                  <Phone className="h-4 w-4" />
                  <span>{businessData.phone.display}</span>
                </MagneticButton>
                <MagneticButton
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineLight"
                >
                  <MapPin className="h-4 w-4 text-[#C6A15B]" />
                  <span>Directions</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
