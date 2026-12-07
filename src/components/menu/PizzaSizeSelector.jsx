import { useState } from 'react';
import { motion } from 'framer-motion';
import { pizzaItems, pizzaSizes } from '../../data/pizzaData';
import { formatPrice } from '../../utils/formatPrice';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function PizzaSizeSelector() {
  const [selectedSize, setSelectedSize] = useState('large');
  const prefersReduced = useReducedMotion();

  const pizzas = pizzaItems.filter((item) => !item.isSide);
  const garlicBread = pizzaItems.find((item) => item.isSide);

  return (
    <div className="space-y-8">
      {/* Interactive Size Toggle */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#C6A15B]/30 bg-[#183D32] p-5 sm:flex-row sm:px-7">
        <div>
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Select Pizza Size
          </p>
          <p className="mt-1 font-body text-sm text-[#A8B5A2]">
            Switch between Medium 12-inch and Large 15-inch prices below.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Pizza Size Selector"
          className="inline-flex rounded-full border border-[#C6A15B]/30 bg-[#102B23] p-1"
        >
          {pizzaSizes.map((size) => {
            const active = selectedSize === size.id;
            return (
              <button
                key={size.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedSize(size.id)}
                className={`relative rounded-full px-3.5 py-2 font-nav text-[11px] font-semibold transition-colors sm:px-5 sm:text-sm ${
                  active ? 'text-[#102B23]' : 'text-[#FAF7F0] hover:text-[#C6A15B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pizza-size-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[#C6A15B]"
                  />
                )}
                <span className="relative z-10">{size.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Selected Size Cards */}
      <div className="grid gap-3.5 md:grid-cols-2">
        {pizzas.map((pizza) => {
          const price = selectedSize === 'medium' ? pizza.mediumPrice : pizza.largePrice;
          return (
            <div
              key={pizza.id}
              data-cursor="MENU"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-[#C6A15B]/25 bg-[#183D32] px-5 py-4 transition-all duration-300 hover:border-[#C6A15B]"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#FAF7F0]">
                  {pizza.name}
                </h3>
                <p className="mt-0.5 font-nav text-xs text-[#A8B5A2]">
                  {selectedSize === 'medium' ? 'Medium 12-inch' : 'Large 15-inch'}
                </p>
              </div>
              <motion.span
                key={`${pizza.id}-${selectedSize}`}
                initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="font-body text-lg font-semibold tabular-nums text-[#C6A15B]"
              >
                {formatPrice(price)}
              </motion.span>
            </div>
          );
        })}

        {garlicBread && (
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#C6A15B]/45 bg-[#102B23] px-5 py-4 md:col-span-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#FAF7F0]">
                {garlicBread.name}
              </h3>
              <p className="mt-0.5 font-body text-xs text-[#A8B5A2]">{garlicBread.note}</p>
            </div>
            <span className="font-body text-lg font-semibold tabular-nums text-[#C6A15B]">
              {formatPrice(garlicBread.mediumPrice)}
            </span>
          </div>
        )}
      </div>

      {/* Complete Comparison Table (Medium 12-inch & Large 15-inch; Garlic Bread without Large price) */}
      <div className="overflow-hidden rounded-3xl border border-[#C6A15B]/25 bg-[#183D32]">
        <div className="grid grid-cols-[1fr_auto_auto] gap-2 border-b border-[#C6A15B]/25 bg-[#102B23] px-4 py-3.5 font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C6A15B] sm:gap-4 sm:px-6 sm:text-xs">
          <span>Complete Pizza Price Guide</span>
          <span className="w-18 text-right sm:w-24">Med 12&quot;</span>
          <span className="w-18 text-right sm:w-24">Large 15&quot;</span>
        </div>
        <ul className="divide-y divide-[#FAF7F0]/10">
          {pizzaItems.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-2 px-4 py-3.5 text-sm sm:gap-4 sm:px-6 sm:text-base"
            >
              <span className="min-w-0 font-body font-medium text-[#FAF7F0]">{item.name}</span>
              <span
                className={`w-18 text-right font-body font-semibold tabular-nums sm:w-24 ${
                  selectedSize === 'medium' ? 'text-[#C6A15B]' : 'text-[#FAF7F0]'
                }`}
              >
                {formatPrice(item.mediumPrice)}
              </span>
              <span
                className={`w-18 text-right font-body font-semibold tabular-nums sm:w-24 ${
                  item.largePrice === null
                    ? 'text-[#A8B5A2]/50'
                    : selectedSize === 'large'
                      ? 'text-[#C6A15B]'
                      : 'text-[#FAF7F0]'
                }`}
              >
                {item.largePrice === null ? '—' : formatPrice(item.largePrice)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
