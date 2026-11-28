import { MapPin, Sparkles, Truck } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="relative z-40 overflow-hidden bg-cocoa-deep text-cream-soft">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-[0.08]" />
      <div className="section-shell relative flex min-h-[42px] flex-wrap items-center justify-center gap-x-8 gap-y-1 py-2 text-center text-[11px] font-semibold tracking-wide sm:text-xs">
        <span className="inline-flex items-center gap-2">
          <Truck className="h-3.5 w-3.5 text-blush" strokeWidth={2.2} />
          O‘zbekiston bo‘ylab yetkazib berish
        </span>
        <span className="hidden h-3 w-px bg-cream/25 sm:block" />
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-blush" strokeWidth={2.2} />
          Chilonzor, Toshkent
        </span>
        <Sparkles className="hidden h-3 w-3 text-blush/80 md:block" />
      </div>
    </div>
  );
}
