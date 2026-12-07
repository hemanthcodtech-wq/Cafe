import { Link } from 'react-router-dom';
import { MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { businessData } from '../../data/businessData';

export default function MobileActionBar() {
  return (
    <div
      aria-label="Quick Mobile Actions"
      data-dark-section="true"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C6A15B]/35 bg-[#183D32]/96 px-3 py-2 text-[#FAF7F0] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={businessData.phone.href}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#C6A15B] px-2 py-2 font-nav text-xs font-semibold text-[#102B23]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call Us</span>
        </a>
        <Link
          to="/menu"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#FAF7F0]/15 bg-[#102B23] px-2 py-2 font-nav text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#2D5949]"
        >
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#C6A15B]" />
          <span>View Menu</span>
        </Link>
        <a
          href={businessData.maps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#FAF7F0]/15 bg-[#102B23] px-2 py-2 font-nav text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#2D5949]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
