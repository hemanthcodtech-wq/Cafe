import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { galleryCategories, galleryItems } from '../../data/galleryData';
import ResponsiveImage from '../common/ResponsiveImage';
import GalleryLightbox from './GalleryLightbox';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function GalleryMasonry() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReduced = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredItems.length,
    );
  };

  return (
    <div>
      {/* Animated Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Gallery Categories"
        className="mb-10 flex flex-wrap items-center justify-center gap-2"
      >
        {galleryCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`relative rounded-full px-4 py-2 font-nav text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'text-[#FAF7F0]'
                  : 'border border-[#DCE2D8] bg-[#FFFFFF] text-[#183D32] hover:border-[#C6A15B] hover:bg-[#F0EEE5]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-[#183D32]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Empty-state note when a category (e.g. Café Interior or Our Team) has no photos yet */}
      {filteredItems.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-[#DCE2D8] bg-[#F0EEE5] px-6 py-12 text-center">
          <Camera className="mx-auto h-10 w-10 text-[#C6A15B]" />
          <h3 className="mt-4 font-display text-2xl font-semibold text-[#183D32]">
            {selectedCategory} Photographs Coming Soon
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-[#657068]">
            Photographs for {selectedCategory} will appear here once supplied with permission by the
            Cummins Corner Café team.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === 'tall'
                ? 'aspect-[3/4]'
                : item.aspect === 'wide'
                  ? 'aspect-[4/3]'
                  : 'aspect-square';

            return (
              <motion.button
                key={item.id}
                type="button"
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(idx)}
                data-cursor="VIEW"
                aria-label={`View ${item.title} in full screen`}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl border border-[#DCE2D8] bg-[#F0EEE5] text-left transition-all duration-300 hover:border-[#C6A15B]"
              >
                <div className={`w-full overflow-hidden ${aspectClass}`}>
                  <ResponsiveImage
                    image={item.image}
                    alt={item.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102B23]/90 via-[#102B23]/45 to-transparent p-5 text-[#FAF7F0] opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#FAF7F0]">{item.title}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
