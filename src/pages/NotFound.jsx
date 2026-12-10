import { ArrowLeft, Phone, UtensilsCrossed } from 'lucide-react';
import { businessData } from '../data/businessData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import MagneticButton from '../components/animations/MagneticButton';

export default function NotFound() {
  return (
    <PageTransition>
      <SEO
        title="Page Not Found | Cummins Corner Café"
        description="The page you requested could not be found. Return to Cummins Corner Café home or explore our menu."
        path="/404"
      />

      <section className="paper-texture flex min-h-[65vh] items-center justify-center bg-[#FAF7F0] px-4 py-20 text-center">
        <div className="mx-auto max-w-xl">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.25em] text-[#C6A15B]">
            404 • Page Not Found
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#183D32] sm:text-5xl">
            Looks Like You Took a Country Detour
          </h1>
          <p className="mt-4 font-body text-base leading-relaxed text-[#657068]">
            The page you&apos;re looking for isn&apos;t here—but fresh food, great coffee and
            friendly service are waiting back at Cummins Corner Café.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </MagneticButton>
            <MagneticButton to="/menu" variant="dark">
              <UtensilsCrossed className="h-4 w-4 text-[#C6A15B]" />
              <span>Explore Our Menu</span>
            </MagneticButton>
            <MagneticButton href={businessData.phone.href} variant="outline">
              <Phone className="h-4 w-4 text-[#C6A15B]" />
              <span>{businessData.phone.display}</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
