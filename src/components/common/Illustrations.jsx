export function WheatDivider({ className = '', tone = 'dark' }) {
  const stroke = tone === 'light' ? '#C58D49' : '#6F4E37';
  const line = tone === 'light' ? 'rgba(255,248,238,0.2)' : 'rgba(111,78,55,0.2)';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-14 sm:w-24" style={{ backgroundColor: line }} />
      <svg width="40" height="24" viewBox="0 0 40 24" fill="none">
        <path d="M4 12h32" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        <ellipse cx="14" cy="8.5" rx="3" ry="1.8" transform="rotate(-28 14 8.5)" stroke={stroke} strokeWidth="1.3" />
        <ellipse cx="20" cy="7.5" rx="3" ry="1.8" transform="rotate(-22 20 7.5)" stroke={stroke} strokeWidth="1.3" />
        <ellipse cx="26" cy="8.5" rx="3" ry="1.8" transform="rotate(-18 26 8.5)" stroke={stroke} strokeWidth="1.3" />
        <ellipse cx="14" cy="15.5" rx="3" ry="1.8" transform="rotate(28 14 15.5)" stroke={stroke} strokeWidth="1.3" />
        <ellipse cx="20" cy="16.5" rx="3" ry="1.8" transform="rotate(22 20 16.5)" stroke={stroke} strokeWidth="1.3" />
        <ellipse cx="26" cy="15.5" rx="3" ry="1.8" transform="rotate(18 26 15.5)" stroke={stroke} strokeWidth="1.3" />
      </svg>
      <span className="h-px w-14 sm:w-24" style={{ backgroundColor: line }} />
    </div>
  );
}

export function CoffeeBeanAccent({ className = '' }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="14" cy="14" rx="9" ry="11.5" transform="rotate(-25 14 14)" fill="currentColor" />
      <path
        d="M10.5 6.5c2.6 4.5 2.6 10.5 0 15"
        stroke="#FFF8EE"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandDrawnWheat({ className = '' }) {
  return (
    <svg
      width="44"
      height="84"
      viewBox="0 0 44 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 80V12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M22 20c-6-2-9-7-7-11 4 1 7 5 7 11ZM22 20c6-2 9-7 7-11-4 1-7 5-7 11Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 33c-7-2-10-8-8-12 5 1 8 6 8 12ZM22 33c7-2 10-8 8-12-5 1-8 6-8 12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 46c-7-2-10-8-8-12 5 1 8 6 8 12ZM22 46c7-2 10-8 8-12-5 1-8 6-8 12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 59c-6-2-9-7-7-11 4 1 7 5 7 11ZM22 59c6-2 9-7 7-11-4 1-7 5-7 11Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
