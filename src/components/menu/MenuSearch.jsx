import { Search, X } from 'lucide-react';

export default function MenuSearch({
  value,
  onChange,
  placeholder = 'Search menu items by name...',
}) {
  return (
    <div className="relative w-full">
      <label htmlFor="menu-search-input" className="sr-only">
        Search menu items
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#183D32]"
      />
      <input
        id="menu-search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-[#DCE2D8] bg-[#FFFFFF] py-3 pr-11 pl-11 font-body text-sm text-[#202923] placeholder:text-[#657068] transition-colors focus:border-[#C6A15B] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#657068] hover:bg-[#F0EEE5] hover:text-[#183D32]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
