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
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#FFF8EE]/15 bg-[#3a271d] p-5 sm:flex-row sm:px-7">
        <div>
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C58D49]">
            Select Pizza Size
          </p>
          <p className="mt-1 font-body text-sm text-[#E8D8C4]">
            Switch between Medium 12-inch and Large 15-inch prices below.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Pizza Size Selector"
          className="inline-flex rounded-full border border-[#FFF8EE]/15 bg-[#302018] p-1"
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
                  active ? 'text-[#FFFFFF]' : 'text-[#E8D8C4] hover:text-[#FFF8EE]'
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
                    className="absolute inset-0 rounded-full bg-[#C58D49]"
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
              className="group flex items-center justify-between gap-4 rounded-2xl border border-[#FFF8EE]/15 bg-[#3a271d] px-5 py-4 transition-all duration-300 hover:border-[#C58D49]"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#FFF8EE]">
                  {pizza.name}
                </h3>
                <p className="mt-0.5 font-nav text-xs text-[#E8D8C4]/80">
                  {selectedSize === 'medium' ? 'Medium 12-inch' : 'Large 15-inch'}
                </p>
              </div>
              <motion.span
                key={`${pizza.id}-${selectedSize}`}
                initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="font-body text-lg font-semibold tabular-nums text-[#C58D49]"
              >
                {formatPrice(price)}
              </motion.span>
            </div>
          );
        })}

        {garlicBread && (
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#C58D49]/35 bg-[#302018] px-5 py-4 md:col-span-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#FFF8EE]">
                {garlicBread.name}
              </h3>
              <p className="mt-0.5 font-body text-xs text-[#E8D8C4]">
                {garlicBread.note}
              </p>
            </div>
            <span className="font-body text-lg font-semibold tabular-nums text-[#C58D49]">
              {formatPrice(garlicBread.mediumPrice)}
            </span>
          </div>
        )}
      </div>

      {/* Complete Comparison Table (Medium 12-inch & Large 15-inch; Garlic Bread without Large price) */}
      <div className="overflow-hidden rounded-3xl border border-[#FFF8EE]/15 bg-[#3a271d]">
        <div className="grid grid-cols-[1fr_auto_auto] gap-2 border-b border-[#FFF8EE]/15 bg-[#302018] px-4 py-3.5 font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C58D49] sm:gap-4 sm:px-6 sm:text-xs">
          <span>Complete Pizza Price Guide</span>
          <span className="w-18 text-right sm:w-24">Med 12"</span>
          <span className="w-18 text-right sm:w-24">Large 15"</span>
        </div>
        <ul className="divide-y divide-[#FFF8EE]/10">
          {pizzaItems.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-2 px-4 py-3.5 text-sm sm:gap-4 sm:px-6 sm:text-base"
            >
              <span className="min-w-0 font-body font-medium text-[#FFF8EE]">{item.name}</span>
              <span
                className={`w-18 text-right font-body font-semibold tabular-nums sm:w-24 ${
                  selectedSize === 'medium' ? 'text-[#C58D49]' : 'text-[#FFF8EE]'
                }`}
              >
                {formatPrice(item.mediumPrice)}
              </span>
              <span
                className={`w-18 text-right font-body font-semibold tabular-nums sm:w-24 ${
                  item.largePrice === null
                    ? 'text-[#E8D8C4]/45'
                    : selectedSize === 'large'
                      ? 'text-[#C58D49]'
                      : 'text-[#FFF8EE]'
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
