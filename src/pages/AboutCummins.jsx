import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { businessData } from '../data/businessData';
import { cafeImages } from '../data/images';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import RevealImage from '../components/animations/RevealImage';
import ResponsiveImage from '../components/common/ResponsiveImage';
import SectionHeading from '../components/common/SectionHeading';
import MagneticButton from '../components/animations/MagneticButton';

export default function AboutCummins() {
  return (
    <PageTransition>
      <SEO
        title="About Cummins | Eyre Peninsula Café in Cummins SA"
        description="Discover Cummins on the Eyre Peninsula, South Australia, and how Cummins Corner Café serves the local farming community, families and travellers."
        path="/about-cummins"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Cummins', path: '/about-cummins' },
        ]}
      />

      {/* Hero */}
      <section className="paper-texture border-b border-[#DCE2D8] bg-[#FAF7F0] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              Eyre Peninsula, South Australia
            </p>
            <RevealText
              as="h1"
              immediate
              className="mt-3 font-display font-bold leading-[1.1] text-[#183D32]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              Discover the Heart of the Eyre Peninsula
            </RevealText>
            <p className="mt-5 font-body text-base leading-relaxed text-[#657068] sm:text-lg">
              Cummins is a beautiful agricultural town on the Eyre Peninsula, surrounded by
              productive farming country and known for its strong rural community, local businesses
              and friendly country lifestyle.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <MagneticButton to="/menu" variant="primary">
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton to="/contact" variant="dark">
                <MapPin className="h-4 w-4 text-[#C6A15B]" />
                <span>Find Us on Bruce Terrace</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] shadow-xl aspect-[16/11]">
              <ResponsiveImage
                image={cafeImages.eyrePeninsula}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
            <p className="mt-2.5 text-right font-body text-xs italic text-[#657068]">
              Illustrative regional South Australian agricultural country photography.
            </p>
          </div>
        </div>
      </section>

      {/* Regional & Local Café Experience */}
      <section className="bg-[#F0EEE5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <article className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-7 shadow-xs">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                Regional Farming Community
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#183D32]">
                Rooted in Country Life
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#657068] sm:text-base">
                Surrounded by productive agricultural country on South Australia&apos;s Eyre
                Peninsula, Cummins brings together farming families, local trades, professionals and
                visitors passing through the region.
              </p>
            </article>

            <article className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-7 shadow-xs">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                Country Hospitality
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#183D32]">
                Friendly Service Every Day
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#657068] sm:text-base">
                Cummins Corner Café is proud to provide a welcoming place for locals and visitors to enjoy
                good food, great coffee and friendly service in a relaxed town setting.
              </p>
            </article>

            <article className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-7 shadow-xs">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                Local Café Experience
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#183D32]">
                Meals From Morning to Night
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#657068] sm:text-base">
                From early-morning coffees and all day breakfast to hearty burgers, hot meals,
                bakery favourites and Wednesday-to-Sunday pizzas, we are here to serve Cummins and
                visitors alike.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Visit Cummins Corner Café CTA */}
      <section className="bg-[#FAF7F0] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <RevealImage className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] shadow-lg aspect-[4/3]">
              <ResponsiveImage
                image={cafeImages.flatWhiteCoffee}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Visit Cummins Corner Café"
              title="Stop By 62 Bruce Terrace"
            />
            <p className="mt-4 font-body text-base leading-relaxed text-[#657068] sm:text-[17px]">
              Join us for dine-in comfort or call ahead for quick phone orders on{' '}
              <a href={businessData.phone.href} className="font-semibold text-[#2D5949] underline">
                {businessData.phone.display}
              </a>
              . We look forward to welcoming you to Cummins Corner Café.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <MagneticButton href={businessData.phone.href} variant="primary">
                <Phone className="h-4 w-4" />
                <span>Call to Order</span>
              </MagneticButton>
              <MagneticButton
                href={businessData.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark"
              >
                <MapPin className="h-4 w-4 text-[#C6A15B]" />
                <span>Get Directions</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
