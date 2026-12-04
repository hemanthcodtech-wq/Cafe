import { Clock, Flame, Pizza } from 'lucide-react';
import {
  generalTradingHours,
  KITCHEN_CLOSE_LABEL,
  pizzaTradingHours,
} from '../../data/tradingHours';
import { useTradingHours } from '../../hooks/useTradingHours';

export default function TradingHoursCard({
  compact = false,
  showPizza = true,
  showGeneral = true,
  dark = false,
  className = '',
}) {
  const {
    adelaideNow,
    isCafeOpen,
    isKitchenOpen,
    isPizzaAvailable,
    cafeStatusLabel,
    kitchenStatusLabel,
    pizzaStatusLabel,
    override,
  } = useTradingHours();

  const cardBg = dark
    ? 'bg-[#302018] text-[#FFF8EE] border-[#6F4E37]/45'
    : 'bg-[#FFFFFF] text-[#302018] border-[#E8D8C4]';
  const mutedText = dark ? 'text-[#E8D8C4]' : 'text-[#78695D]';
  const rowBorder = dark ? 'border-[#FFF8EE]/10' : 'border-[#E8D8C4]/70';

  return (
    <div className={`rounded-3xl border p-6 shadow-sm sm:p-8 ${cardBg} ${className}`}>
      {/* Live Status Badges calculated in Australia/Adelaide */}
      <div className="mb-6 flex flex-wrap items-center gap-2.5">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-nav text-xs font-semibold ${
            isCafeOpen
              ? 'bg-emerald-900/15 text-emerald-800 dark:text-emerald-300'
              : 'bg-rose-900/15 text-rose-800 dark:text-rose-300'
          } ${dark ? (isCafeOpen ? '!bg-emerald-500/20 !text-emerald-200' : '!bg-rose-500/20 !text-rose-200') : ''}`}
        >
          <span
            className={`h-2 w-2 rounded-full ${isCafeOpen ? 'bg-emerald-500' : 'bg-rose-500'}`}
          />
          {cafeStatusLabel}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-nav text-xs font-semibold ${
            dark
              ? isKitchenOpen
                ? 'bg-[#C58D49]/20 text-[#FFF8EE]'
                : 'bg-[#FFF8EE]/10 text-[#E8D8C4]'
              : isKitchenOpen
                ? 'bg-[#FAF5EB] text-[#6F4E37] border border-[#E8D8C4]'
                : 'bg-amber-900/10 text-amber-900'
          }`}
        >
          <Flame className="h-3.5 w-3.5 text-[#C58D49]" />
          {kitchenStatusLabel}
        </span>

        {showPizza && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-nav text-xs font-semibold ${
              dark
                ? isPizzaAvailable
                  ? 'bg-[#C58D49] text-[#FFFFFF]'
                  : 'bg-[#FFF8EE]/10 text-[#E8D8C4]'
                : isPizzaAvailable
                  ? 'bg-[#C58D49] text-[#FFFFFF]'
                  : 'bg-[#FAF5EB] text-[#78695D] border border-[#E8D8C4]'
            }`}
          >
            <Pizza className="h-3.5 w-3.5" />
            {pizzaStatusLabel}
          </span>
        )}
      </div>

      {override?.note && (
        <div className="mb-5 rounded-xl border border-[#C58D49]/40 bg-[#C58D49]/15 px-4 py-2.5 text-sm font-medium text-[#C58D49]">
          {override.note}
        </div>
      )}

      <div className={`grid gap-8 ${showGeneral && showPizza && !compact ? 'md:grid-cols-2' : ''}`}>
        {showGeneral && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#C58D49]" />
              <h3 className={`font-display text-xl font-semibold ${dark ? 'text-[#FFF8EE]' : 'text-[#302018]'}`}>
                General Café Hours
              </h3>
            </div>
            <ul className="divide-y divide-transparent space-y-1.5 text-sm">
              {generalTradingHours.map((item) => {
                const isToday = item.dayIndex === adelaideNow.dayIndex;
                return (
                  <li
                    key={item.day}
                    className={`flex items-center justify-between border-b py-1.5 ${rowBorder} ${
                      isToday ? 'font-semibold text-[#C58D49]' : ''
                    }`}
                  >
                    <span>
                      {item.day}
                      {isToday && (
                        <span className="ml-2 rounded bg-[#C58D49]/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[#C58D49]">
                          Today
                        </span>
                      )}
                    </span>
                    <span className={isToday ? '' : mutedText}>{item.label}</span>
                  </li>
                );
              })}
            </ul>
            <p className={`mt-3 text-xs font-medium ${mutedText}`}>{KITCHEN_CLOSE_LABEL}</p>
          </div>
        )}

        {showPizza && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Pizza className="h-4 w-4 text-[#C58D49]" />
              <h3 className={`font-display text-xl font-semibold ${dark ? 'text-[#FFF8EE]' : 'text-[#302018]'}`}>
                Pizza Trading Hours
              </h3>
            </div>
            <ul className="space-y-1.5 text-sm">
              {pizzaTradingHours.map((item) => {
                const isToday = item.dayIndex === adelaideNow.dayIndex;
                return (
                  <li
                    key={item.day}
                    className={`flex items-center justify-between border-b py-1.5 ${rowBorder} ${
                      isToday ? 'font-semibold text-[#C58D49]' : ''
                    }`}
                  >
                    <span>{item.day}</span>
                    <span
                      className={
                        !item.available
                          ? 'text-xs italic opacity-75'
                          : isToday
                            ? ''
                            : mutedText
                      }
                    >
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className={`mt-3 text-xs ${mutedText}`}>
              Times shown in South Australian local time (ACST/ACDT).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
