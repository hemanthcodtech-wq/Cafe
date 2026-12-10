import { businessData } from '../data/businessData';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';

export default function PrivacyPolicy() {
  return (
    <PageTransition>
      <SEO
        title="Privacy Policy | Cummins Corner Café"
        description="Draft Privacy Policy for the Cummins Corner Café website at 62 Bruce Terrace, Cummins SA 5631."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <section className="bg-[#FAF7F0] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
            Draft Policy (Subject to Client Approval)
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#183D32] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 font-body text-sm text-[#657068]">
            {businessData.name} • {businessData.address.full}
          </p>

          <div className="mt-8 space-y-6 rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-6 font-body text-sm leading-relaxed text-[#657068] sm:p-8 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">1. Overview</h2>
              <p className="mt-2">
                {businessData.name} respects your privacy and handles personal information in
                accordance with the Australian Privacy Principles (APPs) under the Privacy Act 1988
                (Cth), as applicable.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">
                2. Information We Collect
              </h2>
              <p className="mt-2">
                When you contact us via phone, email or our website contact form, we may collect
                your name, email address, phone number and enquiry details solely so our team can
                respond to your request. This website does not process online payments or store
                payment card details.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">
                3. How We Use Information
              </h2>
              <p className="mt-2">
                Information you provide is used only to respond to menu enquiries, dietary questions,
                feedback or general customer communications. We do not sell or rent your personal
                information to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">
                4. Third-Party Embeds &amp; Links
              </h2>
              <p className="mt-2">
                Our website includes embedded Google Maps to help visitors locate our café at{' '}
                {businessData.address.short}. Interacting with Google Maps is subject to
                Google&apos;s own privacy terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#183D32]">5. Contact Us</h2>
              <p className="mt-2">
                If you have questions about this draft Privacy Policy or wish to request access or
                correction to your information, please email{' '}
                <a href={businessData.email.href} className="font-semibold text-[#2D5949] underline">
                  {businessData.email.display}
                </a>{' '}
                or call{' '}
                <a href={businessData.phone.href} className="font-semibold text-[#2D5949] underline">
                  {businessData.phone.display}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
