import { formatPrice } from '../../utils/formatPrice';

export default function MenuPriceTable({ items = [], dark = false }) {
  return (
    <div
      className={`overflow-hidden rounded-3xl border ${
        dark
          ? 'border-[#C6A15B]/30 bg-[#183D32] text-[#FAF7F0]'
          : 'border-[#DCE2D8] bg-[#FFFFFF] text-[#202923]'
      }`}
    >
      <div
        className={`grid grid-cols-[1fr_auto_auto] gap-2.5 border-b px-4 py-3.5 font-nav text-[11px] font-semibold uppercase tracking-wider sm:gap-4 sm:px-6 sm:text-xs ${
          dark
            ? 'border-[#C6A15B]/25 bg-[#102B23] text-[#C6A15B]'
            : 'border-[#DCE2D8] bg-[#183D32] text-[#C6A15B]'
        }`}
      >
        <span>Drink</span>
        <span className="w-16 text-right sm:w-20">Regular</span>
        <span className="w-16 text-right sm:w-20">Large</span>
      </div>

      <ul className={`divide-y ${dark ? 'divide-[#FAF7F0]/10' : 'divide-[#DCE2D8]'}`}>
        {items.map((item) => (
          <li
            key={item.id}
            className={`grid grid-cols-[1fr_auto_auto] items-center gap-2.5 px-4 py-3.5 transition-colors sm:gap-4 sm:px-6 ${
              dark ? 'hover:bg-[#FAF7F0]/5' : 'hover:bg-[#F0EEE5]/70'
            }`}
          >
            <span className="min-w-0 font-body text-sm font-medium text-[#183D32] sm:text-base">
              {item.name}
            </span>
            <span className="w-16 text-right font-body text-sm font-semibold tabular-nums text-[#183D32] sm:w-20 sm:text-base">
              {formatPrice(item.regularPrice)}
            </span>
            <span
              className={`w-16 text-right font-body text-sm font-semibold tabular-nums text-[#183D32] sm:w-20 sm:text-base ${
                item.largePrice === null ? 'opacity-45' : ''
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
