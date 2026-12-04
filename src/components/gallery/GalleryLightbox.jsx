import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import ResponsiveImage from '../common/ResponsiveImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef(null);
  const prefersReduced = useReducedMotion();

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  const handleClose = () => {
    setZoomed(false);
    onClose();
  };

  const handlePrevSlide = () => {
    setZoomed(false);
    onPrev();
  };

  const handleNextSlide = () => {
    setZoomed(false);
    onNext();
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      else if (e.key === 'ArrowLeft') handlePrevSlide();
      else if (e.key === 'ArrowRight') handleNextSlide();
      else if (e.key.toLowerCase() === 'z') setZoomed((z) => !z);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? null;
    if (endX === null) return;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handlePrevSlide();
      else handleNextSlide();
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#302018]/96 p-4 text-[#FFF8EE] backdrop-blur-md sm:p-6"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top controls */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs font-nav font-semibold uppercase tracking-[0.18em] text-[#C58D49]">
              {activeItem.category} • {activeIndex + 1} / {items.length}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF8EE]/20 bg-[#FFF8EE]/10 text-[#FFF8EE] transition-colors hover:border-[#C58D49] hover:text-[#C58D49]"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF8EE]/20 bg-[#FFF8EE]/10 text-[#FFF8EE] transition-colors hover:border-[#C58D49] hover:text-[#C58D49]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Image */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden py-4">
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous photograph"
              className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF8EE]/20 bg-[#302018]/75 text-[#FFF8EE] transition-colors hover:border-[#C58D49] hover:text-[#C58D49] sm:left-4"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={prefersReduced ? false : { opacity: 0.5, scale: 0.96 }}
              animate={{ opacity: 1, scale: zoomed ? 1.35 : 1 }}
              transition={{ duration: 0.25 }}
              onClick={() => setZoomed((z) => !z)}
              className={`max-h-[72vh] max-w-4xl overflow-hidden rounded-2xl shadow-2xl ${
                zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <ResponsiveImage
                image={activeItem.image}
                alt={activeItem.title}
                sizes="90vw"
                eager
                imgClassName="max-h-[72vh] w-auto object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next photograph"
              className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF8EE]/20 bg-[#302018]/75 text-[#FFF8EE] transition-colors hover:border-[#C58D49] hover:text-[#C58D49] sm:right-4"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Caption */}
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="font-display text-xl font-semibold text-[#FFF8EE]">
              {activeItem.title}
            </h3>
            {activeItem.caption && (
              <p className="mt-1 font-body text-sm text-[#E8D8C4]">{activeItem.caption}</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
