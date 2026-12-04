import { formatPrice } from '../../utils/formatPrice';

export default function MenuPriceTable({ items = [], dark = false }) {
  return (
    <div
      className={`overflow-hidden rounded-3xl border ${
        dark
          ? 'border-[#FFF8EE]/15 bg-[#3a271d] text-[#FFF8EE]'
          : 'border-[#E8D8C4] bg-[#FFFFFF] text-[#302018]'
      }`}
    >
      <div
        className={`grid grid-cols-[1fr_auto_auto] gap-2.5 border-b px-4 py-3.5 font-nav text-[11px] font-semibold uppercase tracking-wider sm:gap-4 sm:px-6 sm:text-xs ${
          dark
            ? 'border-[#FFF8EE]/15 bg-[#302018] text-[#C58D49]'
            : 'border-[#E8D8C4] bg-[#FAF5EB] text-[#6F4E37]'
        }`}
      >
        <span>Drink</span>
        <span className="w-16 text-right sm:w-20">Regular</span>
        <span className="w-16 text-right sm:w-20">Large</span>
      </div>

      <ul className={`divide-y ${dark ? 'divide-[#FFF8EE]/10' : 'divide-[#E8D8C4]/70'}`}>
        {items.map((item) => (
          <li
            key={item.id}
            className={`grid grid-cols-[1fr_auto_auto] items-center gap-2.5 px-4 py-3.5 transition-colors sm:gap-4 sm:px-6 ${
              dark ? 'hover:bg-[#FFF8EE]/5' : 'hover:bg-[#FAF5EB]/70'
            }`}
          >
            <span className="min-w-0 font-body text-sm font-medium sm:text-base">{item.name}</span>
            <span className="w-16 text-right font-body text-sm font-semibold tabular-nums sm:w-20 sm:text-base">
              {formatPrice(item.regularPrice)}
            </span>
            <span
              className={`w-16 text-right font-body text-sm font-semibold tabular-nums sm:w-20 sm:text-base ${
                item.largePrice === null ? 'opacity-50' : ''
              }`}
            >
              {formatPrice(item.largePrice)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
