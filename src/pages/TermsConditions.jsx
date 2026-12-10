import { businessData } from '../data/businessData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';

export default function TermsConditions() {
  return (
    <PageTransition>
      <SEO
        title="Terms & Conditions | Cummins Corner Café"
        description="Draft Terms and Conditions for the Cummins Corner Café website, menu pricing and trading hours."
        path="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ]}
      />

      <section className="bg-[#FAF7F0] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
            Draft Terms (Subject to Client Approval)
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#183D32] sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 font-body text-sm text-[#657068]">
            {businessData.name} • {businessData.address.full}
          </p>

          <div className="mt-8 space-y-6 rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-6 font-body text-sm leading-relaxed text-[#657068] sm:p-8 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">
                1. Menu Pricing &amp; Availability
              </h2>
              <p className="mt-2">{businessData.notices.pricingAndAvailability}</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">
                2. Food Allergies &amp; Dietary Requirements
              </h2>
              <p className="mt-2">{businessData.notices.allergens}</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">
                3. Trading &amp; Pizza Hours
              </h2>
              <p className="mt-2">
                General café trading hours are Monday–Friday 7:00 AM–8:00 PM and Saturday–Sunday
                8:00 AM–8:00 PM (South Australian local time). The kitchen closes at 7:30 PM daily.
                Pizzas are available Wednesday–Sunday from 3:00 PM to 7:00 PM. Hours may vary on
                public holidays or special occasions.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">4. Phone Orders</h2>
              <p className="mt-2">
                Phone orders are welcome on{' '}
                <a href={businessData.phone.href} className="font-semibold text-[#2D5949] underline">
                  {businessData.phone.display}
                </a>{' '}
                during trading hours, subject to kitchen and pizza availability.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">5. Website Content</h2>
              <p className="mt-2">
                Temporary licensed photography is used on this website during development until
                original café photographs are supplied by {businessData.name}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
