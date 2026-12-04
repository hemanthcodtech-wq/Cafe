import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { businessData } from '../data/businessData';
import { summaryHours } from '../data/tradingHours';
import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import RevealText from '../components/animations/RevealText';
import ContactForm from '../components/contact/ContactForm';
import TradingHoursCard from '../components/common/TradingHoursCard';
import MagneticButton from '../components/animations/MagneticButton';

export default function Contact() {
  return (
    <PageTransition>
      <SEO
        title="Contact Us | Cummins Café — 62 Bruce Terrace, Cummins SA 5631"
        description="Get in touch with Cummins Café at 62 Bruce Terrace, Cummins SA 5631. Phone orders welcome on 08 8676 2011 or email cumminscafe9@gmail.com."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      {/* Hero */}
      <section className="paper-texture border-b border-[#E8D8C4] bg-[#FFF8EE] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-[#C58D49]">
            Contact Cummins Café
          </p>
          <RevealText
            as="h1"
            immediate
            className="mt-2 font-display font-bold leading-[1.1] text-[#302018]"
            style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
          >
            We&apos;d Love to Hear From You!
          </RevealText>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-[#78695D] sm:text-lg">
            Have a question about our menu, pizza availability or visiting Cummins Café? Get in
            touch with our friendly team. Phone orders welcome.
          </p>

          {/* 4 Contact Info Cards */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={businessData.phone.href}
              className="group rounded-3xl border border-[#E8D8C4] bg-[#FFFFFF] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#C58D49] hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
                <Phone className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#302018]">Call Us</h2>
              <p className="mt-1 font-body text-base font-semibold text-[#6F4E37] group-hover:text-[#C58D49]">
                {businessData.phone.display}
              </p>
              <p className="mt-1 font-body text-xs text-[#78695D]">Phone orders welcome</p>
            </a>

            <a
              href={businessData.email.href}
              className="group rounded-3xl border border-[#E8D8C4] bg-[#FFFFFF] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#C58D49] hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
                <Mail className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#302018]">Email Us</h2>
              <p className="mt-1 break-all font-body text-sm font-semibold text-[#6F4E37] group-hover:text-[#C58D49]">
                {businessData.email.display}
              </p>
              <p className="mt-1 font-body text-xs text-[#78695D]">General enquiries &amp; feedback</p>
            </a>

            <a
              href={businessData.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-[#E8D8C4] bg-[#FFFFFF] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#C58D49] hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#302018]">Visit Our Café</h2>
              <p className="mt-1 font-body text-sm text-[#302018]">{businessData.address.short}</p>
              <p className="mt-1 font-body text-xs text-[#78695D]">South Australia, Australia</p>
            </a>

            <div className="rounded-3xl border border-[#E8D8C4] bg-[#FFFFFF] p-6 shadow-xs">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#302018] text-[#C58D49]">
                <Clock className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#302018]">Trading Hours</h2>
              <p className="mt-1 font-body text-xs leading-relaxed text-[#302018]">
                {summaryHours.weekdays}
                <br />
                {summaryHours.weekends}
              </p>
              <p className="mt-1 font-body text-xs text-[#C58D49]">{summaryHours.kitchen}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Trading Hours / Map */}
      <section className="bg-[#FAF5EB] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-7">
            <ContactForm />
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-5">
            <TradingHoursCard />

            <div className="overflow-hidden rounded-3xl border border-[#E8D8C4] bg-[#FFFFFF] shadow-sm">
              <iframe
                title="Cummins Café Location Map"
                src={businessData.maps.embedUrl}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-display text-lg font-bold text-[#302018]">
                    {businessData.name}
                  </p>
                  <p className="font-body text-xs text-[#78695D]">{businessData.address.full}</p>
                </div>
                <MagneticButton
                  href={businessData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark"
                  className="!px-4 !py-2 !text-xs"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#C58D49]" />
                  <span>Get Directions</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
