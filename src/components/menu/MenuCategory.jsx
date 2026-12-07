import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MenuCard from './MenuCard';
import MenuPriceTable from './MenuPriceTable';

gsap.registerPlugin(ScrollTrigger);

export default function MenuCategory({ category, showCallCta = false }) {
  const gridRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    if (prefersReduced || !isDesktop || !gridRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.menu-row-item', {
        opacity: 0,
        y: 14,
        stagger: 0.03,
        duration: 0.45,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, gridRef);
    return () => ctx.revert();
  }, [prefersReduced, isDesktop]);

  return (
    <section
      id={category.id}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-36 border-b border-[#DCE2D8] py-10 last:border-b-0 sm:py-12"
    >
      <div className="mb-8 grid items-center gap-6 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id={`heading-${category.id}`}
              className="font-editorial text-3xl font-bold text-[#183D32] sm:text-4xl"
            >
              {category.name}
            </h2>
            {showCallCta && (
              <a
                href={businessData.phone.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#183D32] bg-transparent px-4 py-1.5 font-nav text-xs font-semibold text-[#183D32] transition-colors hover:bg-[#183D32] hover:text-[#FFFFFF]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
                <span>Call to Order</span>
              </a>
            )}
          </div>
          {category.description && (
            <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-[#657068] sm:text-base">
              {category.description}
            </p>
          )}
        </div>

        {category.image && (
          <RevealImage className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#DCE2D8]">
            <ResponsiveImage
              image={category.image}
              sizes="(max-width: 1024px) 100vw, 280px"
              imgClassName="transition-transform duration-500 hover:scale-105"
            />
          </RevealImage>
        )}
      </div>

      {category.isSizedTable ? (
        <MenuPriceTable items={category.items} />
      ) : (
        <div ref={gridRef} className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {category.items.map((item) => (
            <MenuCard key={item.id} item={item} className="menu-row-item" />
          ))}
        </div>
      )}
    </section>
  );
}
