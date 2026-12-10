import { ArrowRight, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { faqData } from '../../data/faqData';
import SectionHeading from '../common/SectionHeading';
import FAQAccordion from '../common/FAQAccordion';
import TradingHoursCard from '../common/TradingHoursCard';
import MagneticButton from '../animations/MagneticButton';

export default function FaqFindUsCta() {
  return (
    <>
      {/* Section 16 — Frequently Asked Questions */}
      <section className="bg-[#F0EEE5] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Helpful Information"
            title="Frequently Asked Questions"
            editorial
            showDivider
          />
          <div className="mt-10">
            <FAQAccordion items={faqData} />
          </div>
        </div>
      </section>

      {/* Section 17 — Find Us */}
      <section className="paper-texture bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visit Cummins Corner Café"
            title="Come Dine, Eat & Relax With Us"
            editorial
            showDivider
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Map Embed */}
            <div className="min-w-0 min-h-[320px] overflow-hidden rounded-3xl border border-[#DCE2D8] bg-[#F0EEE5] sm:min-h-[360px] lg:col-span-6">
              <iframe
                title="Cummins Corner Café Google Maps Location"
                src={businessData.maps.embedUrl}
                className="h-full min-h-[320px] w-full border-0 sm:min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Address, Contact & Trading Hours */}
            <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-6 sm:p-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                    <div>
                      <p className="font-nav text-xs font-semibold uppercase tracking-wider text-[#2D5949]">
                        Address
                      </p>
                      <p className="mt-1 font-body text-sm text-[#202923]">
                        {businessData.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                    <div>
                      <p className="font-nav text-xs font-semibold uppercase tracking-wider text-[#2D5949]">
                        Phone
                      </p>
                      <a
                        href={businessData.phone.href}
                        className="mt-1 block font-body text-sm font-semibold text-[#183D32] hover:text-[#2D5949]"
                      >
                        {businessData.phone.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                    <div>
                      <p className="font-nav text-xs font-semibold uppercase tracking-wider text-[#2D5949]">
                        Email
                      </p>
                      <a
                        href={businessData.email.href}
                        className="mt-1 block font-body text-sm text-[#202923] hover:text-[#183D32]"
                      >
                        {businessData.email.display}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <MagneticButton
                    href={businessData.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                  >
                    <Navigation className="h-4 w-4 text-[#C6A15B]" />
                    <span>Get Directions</span>
                  </MagneticButton>
                  <MagneticButton href={businessData.phone.href} variant="primary">
                    <Phone className="h-4 w-4 text-[#C6A15B]" />
                    <span>Call Now</span>
                  </MagneticButton>
                </div>
              </div>

              <TradingHoursCard compact={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 18 — Final CTA */}
      <section className="border-t border-[#DCE2D8] bg-[#F0EEE5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-hand text-3xl font-semibold text-[#C6A15B]">
            {businessData.tagline}
          </p>
          <h2
            className="mt-2 font-editorial font-bold text-[#183D32]"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.3rem)' }}
          >
            Something Delicious Is Waiting for You
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base leading-relaxed text-[#657068] sm:text-lg">
            Whether you&apos;re joining us for breakfast, stopping by for coffee or sharing a pizza
            with family, we look forward to welcoming you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/menu" variant="primary">
              <span>Explore Our Menu</span>
              <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
            </MagneticButton>
            <MagneticButton href={businessData.phone.href} variant="gold">
              <Phone className="h-4 w-4" />
              <span>Call to Order</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
