import { AlertCircle, Info } from 'lucide-react';
import { businessData } from '../../data/businessData';

export default function MenuNotice({ dark = false, className = '' }) {
  return (
    <div className={`grid gap-4 md:grid-cols-2 ${className}`}>
      <div
        className={`flex items-start gap-3 rounded-2xl border p-4 sm:p-5 ${
          dark
            ? 'border-[#C6A15B]/25 bg-[#183D32] text-[#A8B5A2]'
            : 'border-[#DCE2D8] bg-[#F0EEE5] text-[#657068]'
        }`}
      >
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
        <p className="font-body text-xs leading-relaxed sm:text-sm">
          {businessData.notices.pricingAndAvailability}
        </p>
      </div>

      <div
        className={`flex items-start gap-3 rounded-2xl border p-4 sm:p-5 ${
          dark
            ? 'border-[#C6A15B]/45 bg-[#183D32] text-[#FAF7F0]'
            : 'border-[#C6A15B]/50 bg-[#FFFFFF] text-[#202923]'
        }`}
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
        <p className="font-body text-xs leading-relaxed sm:text-sm">
          {businessData.notices.allergens}
        </p>
      </div>
    </div>
  );
}
