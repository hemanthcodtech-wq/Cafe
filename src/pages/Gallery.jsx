import { Phone } from 'lucide-react';
import { businessData } from '../data/businessData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import GalleryMasonry from '../components/gallery/GalleryMasonry';
import MagneticButton from '../components/animations/MagneticButton';

export default function Gallery() {
  return (
    <PageTransition>
      <SEO
        title="Gallery | A Taste of Cummins Corner Café — Cummins SA"
        description="Browse photographs of breakfast, burgers, sandwiches, bakery favourites, coffee, freshly made pizzas and Cummins Corner Café interior."
        path="/gallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
      />

      <section className="paper-texture border-b border-[#DCE2D8] bg-[#FAF7F0] py-12 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-end lg:px-8">
          <div className="max-w-2xl">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              Cummins Corner Café Gallery
            </p>
            <RevealText
              as="h1"
              immediate
              className="mt-2 font-display font-bold leading-[1.1] text-[#183D32]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              A Taste of Cummins Corner Café
            </RevealText>
            <p className="mt-3 font-body text-base text-[#657068] sm:text-lg">
              Browse dishes from our kitchen—filter by category or tap any photograph for
              full-screen view.
            </p>
          </div>

          <MagneticButton href={businessData.phone.href} variant="primary" className="self-start">
            <Phone className="h-4 w-4" />
            <span>Call to Order</span>
          </MagneticButton>
        </div>
      </section>

      <section className="bg-[#FAF7F0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryMasonry />
        </div>
      </section>
    </PageTransition>
  );
}
