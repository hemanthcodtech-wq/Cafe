import { formatPrice } from '../../utils/formatPrice';

export default function MenuCard({ item, className = '' }) {
  return (
    <div
      data-cursor="MENU"
      className={`group flex justify-between gap-4 rounded-2xl border border-[#E8D8C4] bg-[#FFFFFF] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C58D49] hover:shadow-md ${
        item.note ? 'items-start' : 'items-center'
      } ${className}`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-body text-base font-medium text-[#302018] transition-colors group-hover:text-[#6F4E37]">
            {item.name}
          </h3>
          {item.isExtra && (
            <span className="rounded-full bg-[#FAF5EB] px-2.5 py-0.5 font-nav text-[10px] font-semibold uppercase tracking-wider text-[#6F4E37]">
              Extra
            </span>
          )}
        </div>
        {item.note && (
          <p className="mt-1 text-xs leading-relaxed text-[#78695D]">{item.note}</p>
        )}
      </div>

      <span className="shrink-0 font-body text-base font-semibold tabular-nums text-[#302018]">
        {formatPrice(item.price)}
      </span>
    </div>
  );
}
