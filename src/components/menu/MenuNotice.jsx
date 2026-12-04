import { AlertCircle, Info } from 'lucide-react';
import { businessData } from '../../data/businessData';

export default function MenuNotice({ dark = false, className = '' }) {
  return (
    <div className={`grid gap-4 md:grid-cols-2 ${className}`}>
      <div
        className={`flex items-start gap-3 rounded-2xl border p-4 sm:p-5 ${
          dark
            ? 'border-[#FFF8EE]/15 bg-[#3a271d] text-[#E8D8C4]'
            : 'border-[#E8D8C4] bg-[#FAF5EB] text-[#78695D]'
        }`}
      >
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C58D49]" />
        <p className="font-body text-xs leading-relaxed sm:text-sm">
          {businessData.notices.pricingAndAvailability}
        </p>
      </div>

      <div
        className={`flex items-start gap-3 rounded-2xl border p-4 sm:p-5 ${
          dark
            ? 'border-[#C58D49]/35 bg-[#3a271d] text-[#FFF8EE]'
            : 'border-[#C58D49]/40 bg-[#FFFFFF] text-[#302018]'
        }`}
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C58D49]" />
        <p className="font-body text-xs leading-relaxed sm:text-sm">
          {businessData.notices.allergens}
        </p>
      </div>
    </div>
  );
}
