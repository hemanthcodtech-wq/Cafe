import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cafeImages } from '../../data/images';
import { galleryItems } from '../../data/galleryData';
import SectionHeading from '../common/SectionHeading';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MagneticButton from '../animations/MagneticButton';

export function TestimonialsSection({ reviews = [] }) {
  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F0EEE5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Guest Words" title="What Our Community Says" editorial showDivider />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <blockquote
              key={review.id}
              className="rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] p-6"
            >
              <p className="font-body text-base leading-relaxed text-[#202923]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="mt-4 font-nav text-xs font-semibold text-[#183D32]">
                — {review.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CumminsAndGallery() {
  const previewItems = galleryItems.slice(0, 6);

  return (
    <>
      {/* Section 13 — About Cummins */}
      <section className="bg-[#F0EEE5] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Eyre Peninsula, South Australia"
              title="Proud to Be Part of Cummins"
              editorial
            />
            <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-[#657068] sm:text-[17px]">
              <p>
                Cummins is a beautiful agricultural town on the Eyre Peninsula, surrounded by
                productive farming country and known for its strong rural community, local
                businesses and friendly country lifestyle.
              </p>
              <p>
                Cummins Corner Café is proud to provide a welcoming place for locals and visitors to enjoy
                good food, great coffee and friendly service.
              </p>
            </div>
            <div className="mt-8">
              <MagneticButton to="/about-cummins" variant="primary" data-cursor="DISCOVER">
                <span>Discover Cummins</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
              </MagneticButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <RevealImage
              variant="fade-right"
              cursorLabel="DISCOVER"
              className="overflow-hidden rounded-[2rem] border border-[#DCE2D8] aspect-[16/11]"
            >
              <ResponsiveImage
                image={cafeImages.eyrePeninsula}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
            <p className="mt-2.5 text-right font-body text-xs italic text-[#657068]">
              Illustrative regional South Australian agricultural landscape photography.
            </p>
          </div>
        </div>
      </section>

      {/* Section 14 — Gallery Preview */}
      <section className="paper-texture bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Gallery"
              title="A Taste of Cummins Corner Café"
              description="Explore breakfast plates, burgers, bakery favourites, coffee, freshly made pizzas and café specials."
              editorial
            />
            <MagneticButton to="/gallery" variant="gold" className="shrink-0 self-start">
              <span>Explore Our Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {previewItems.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                data-cursor="VIEW"
                className="group relative block break-inside-avoid overflow-hidden rounded-3xl border border-[#DCE2D8] transition-all duration-300 hover:border-[#C6A15B]"
              >
                <div
                  className={
                    item.aspect === 'tall'
                      ? 'aspect-[3/4]'
                      : item.aspect === 'wide'
                        ? 'aspect-[4/3]'
                        : 'aspect-square'
                  }
                >
                  <ResponsiveImage
                    image={item.image}
                    alt={item.title}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102B23]/88 via-[#102B23]/40 to-transparent p-5 text-[#FAF7F0]">
                  <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#FAF7F0]">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection reviews={[]} />
    </>
  );
}
