import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function MenuFilters({
  categories = [],
  activeCategory,
  onSelectCategory,
  onAnchorClick,
  showAllOption = true,
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`no-scrollbar flex items-center gap-2 overflow-x-auto py-1 ${className}`}
      role="tablist"
      aria-label="Menu Categories"
    >
      {showAllOption && (
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          className={`relative shrink-0 rounded-full px-4 py-2 font-nav text-xs font-semibold transition-colors duration-200 ${
            activeCategory === 'all'
              ? 'text-[#102B23]'
              : 'border border-[#DCE2D8] bg-[#FFFFFF] text-[#183D32] hover:border-[#C6A15B]'
          }`}
        >
          {activeCategory === 'all' && (
            <motion.span
              layoutId="menu-filter-pill"
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 420, damping: 32 }
              }
              className="absolute inset-0 rounded-full bg-[#C6A15B]"
            />
          )}
          <span className="relative z-10">All Categories</span>
        </button>
      )}

      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              onSelectCategory?.(cat.id);
              onAnchorClick?.(cat.id);
            }}
            className={`relative shrink-0 rounded-full px-4 py-2 font-nav text-xs font-semibold transition-colors duration-200 ${
              isActive
                ? 'text-[#102B23]'
                : 'border border-[#DCE2D8] bg-[#FFFFFF] text-[#183D32] hover:border-[#C6A15B]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="menu-filter-pill"
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-[#C6A15B]"
              />
            )}
            <span className="relative z-10">{cat.shortName || cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
