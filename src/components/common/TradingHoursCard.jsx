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
    ? 'bg-[#102B23] text-[#FAF7F0] border-[#C6A15B]/30'
    : 'bg-[#FFFFFF] text-[#202923] border-[#DCE2D8]';
  const mutedText = dark ? 'text-[#A8B5A2]' : 'text-[#657068]';
  const rowBorder = dark ? 'border-[#FAF7F0]/10' : 'border-[#DCE2D8]/80';

  return (
    <div
      {...(dark ? { 'data-dark-section': 'true' } : {})}
      className={`rounded-3xl border p-6 shadow-xs sm:p-8 ${cardBg} ${className}`}
    >
      {/* Live Status Badges calculated in Australia/Adelaide */}
      <div className="mb-6 flex flex-wrap items-center gap-2.5">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-nav text-xs font-semibold ${
            dark
              ? isCafeOpen
                ? 'border-[#C6A15B]/40 bg-[#183D32] text-[#FAF7F0]'
                : 'border-[#A8B5A2]/30 bg-[#183D32] text-[#A8B5A2]'
              : isCafeOpen
                ? 'border-[#183D32]/20 bg-[#183D32] text-[#FAF7F0]'
                : 'border-[#DCE2D8] bg-[#F0EEE5] text-[#657068]'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isCafeOpen ? 'bg-[#C6A15B]' : 'bg-[#A8B5A2]'
            }`}
          />
          {cafeStatusLabel}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-nav text-xs font-semibold ${
            dark
              ? isKitchenOpen
                ? 'border-[#C6A15B]/30 bg-[#183D32] text-[#FAF7F0]'
                : 'border-[#FAF7F0]/15 bg-[#183D32]/60 text-[#A8B5A2]'
              : isKitchenOpen
                ? 'border-[#DCE2D8] bg-[#F0EEE5] text-[#183D32]'
                : 'border-[#DCE2D8] bg-[#FAF7F0] text-[#657068]'
          }`}
        >
          <Flame className="h-3.5 w-3.5 text-[#C6A15B]" />
          {kitchenStatusLabel}
        </span>

        {showPizza && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-nav text-xs font-semibold ${
              isPizzaAvailable
                ? 'bg-[#C6A15B] text-[#102B23]'
                : dark
                  ? 'border border-[#FAF7F0]/15 bg-[#183D32]/60 text-[#A8B5A2]'
                  : 'border border-[#DCE2D8] bg-[#FAF7F0] text-[#657068]'
            }`}
          >
            <Pizza className="h-3.5 w-3.5" />
            {pizzaStatusLabel}
          </span>
        )}
      </div>

      {override?.note && (
        <div className="mb-5 rounded-xl border border-[#C6A15B]/45 bg-[#C6A15B]/15 px-4 py-2.5 text-sm font-medium text-[#C6A15B]">
          {override.note}
        </div>
      )}

      <div className={`grid gap-8 ${showGeneral && showPizza && !compact ? 'md:grid-cols-2' : ''}`}>
        {showGeneral && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#C6A15B]" />
              <h3
                className={`font-display text-xl font-semibold ${
                  dark ? 'text-[#FAF7F0]' : 'text-[#183D32]'
                }`}
              >
                General Café Hours
              </h3>
            </div>
            <ul className="space-y-1.5 text-sm">
              {generalTradingHours.map((item) => {
                const isToday = item.dayIndex === adelaideNow.dayIndex;
                return (
                  <li
                    key={item.day}
                    className={`flex items-center justify-between border-b py-1.5 ${rowBorder} ${
                      isToday
                        ? dark
                          ? 'font-semibold text-[#C6A15B]'
                          : 'font-semibold text-[#183D32]'
                        : ''
                    }`}
                  >
                    <span>
                      {item.day}
                      {isToday && (
                        <span className="ml-2 rounded bg-[#C6A15B]/20 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[#C6A15B]">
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
              <Pizza className="h-4 w-4 text-[#C6A15B]" />
              <h3
                className={`font-display text-xl font-semibold ${
                  dark ? 'text-[#FAF7F0]' : 'text-[#183D32]'
                }`}
              >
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
                      isToday
                        ? dark
                          ? 'font-semibold text-[#C6A15B]'
                          : 'font-semibold text-[#183D32]'
                        : ''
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
