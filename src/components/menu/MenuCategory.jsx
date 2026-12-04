import { Phone } from 'lucide-react';
import { businessData } from '../../data/businessData';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MenuCard from './MenuCard';
import MenuPriceTable from './MenuPriceTable';

export default function MenuCategory({ category, showCallCta = false }) {
  return (
    <section
      id={category.id}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-36 border-b border-[#E8D8C4]/80 py-10 last:border-b-0 sm:py-12"
    >
      <div className="mb-8 grid items-center gap-6 lg:grid-cols-[1fr_280px]">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id={`heading-${category.id}`}
              className="font-display text-2xl font-bold text-[#302018] sm:text-3xl"
            >
              {category.name}
            </h2>
            {showCallCta && (
              <a
                href={businessData.phone.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C58D49]/50 bg-[#FAF5EB] px-4 py-1.5 font-nav text-xs font-semibold text-[#6F4E37] transition-colors hover:bg-[#C58D49] hover:text-[#FFFFFF]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call to Order</span>
              </a>
            )}
          </div>
          {category.description && (
            <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-[#78695D] sm:text-base">
              {category.description}
            </p>
          )}
        </div>

        {category.image && (
          <RevealImage className="overflow-hidden rounded-2xl border border-[#E8D8C4] shadow-sm aspect-[16/10]">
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
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {category.items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
