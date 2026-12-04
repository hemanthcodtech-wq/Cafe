export default function MenuFilters({
  categories = [],
  activeCategory,
  onSelectCategory,
  onAnchorClick,
  showAllOption = true,
  className = '',
}) {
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
          className={`shrink-0 rounded-full px-4 py-2 font-nav text-xs font-semibold transition-all duration-200 ${
            activeCategory === 'all'
              ? 'bg-[#302018] text-[#FFF8EE] shadow-sm'
              : 'border border-[#E8D8C4] bg-[#FFFFFF] text-[#302018] hover:border-[#C58D49] hover:bg-[#FAF5EB]'
          }`}
        >
          All Categories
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
            className={`shrink-0 rounded-full px-4 py-2 font-nav text-xs font-semibold transition-all duration-200 ${
              isActive
                ? 'bg-[#C58D49] text-[#FFFFFF] shadow-sm'
                : 'border border-[#E8D8C4] bg-[#FFFFFF] text-[#302018] hover:border-[#C58D49] hover:bg-[#FAF5EB]'
            }`}
          >
            {cat.shortName || cat.name}
          </button>
        );
      })}
    </div>
  );
}
