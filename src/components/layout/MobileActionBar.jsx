import { Link } from 'react-router-dom';
import { MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { businessData } from '../../data/businessData';

export default function MobileActionBar() {
  return (
    <div
      aria-label="Quick Mobile Actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C58D49]/30 bg-[#302018]/95 px-3 py-2 text-[#FFF8EE] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={businessData.phone.href}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#C58D49] px-2 py-2 font-nav text-xs font-semibold text-[#FFFFFF]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call Us</span>
        </a>
        <Link
          to="/menu"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#FFF8EE]/10 px-2 py-2 font-nav text-xs font-semibold text-[#FFF8EE] transition-colors hover:bg-[#FFF8EE]/20"
        >
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#C58D49]" />
          <span>View Menu</span>
        </Link>
        <a
          href={businessData.maps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#FFF8EE]/10 px-2 py-2 font-nav text-xs font-semibold text-[#FFF8EE] transition-colors hover:bg-[#FFF8EE]/20"
        >
          <MapPin className="h-3.5 w-3.5 text-[#C58D49]" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
