import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Send } from 'lucide-react';
import { cardReveal, hoverLift, viewportOnce } from '../animations/scroll';
import { formatPrice } from '../utils/order';

export default function ProductCard({
  product,
  index = 0,
  onDetails,
  onOrder,
  isFavorite,
  onToggleFavorite,
}) {
  const reducedMotion = useReducedMotion();
  const badge = product.badge ?? (product.isDemo ? 'Demo' : null);

  return (
    <motion.article
      variants={cardReveal}
      custom={{ delay: Math.min((index % 5) * 0.055, 0.25), y: 16 }}
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
      exit="exit"
      whileHover={reducedMotion ? undefined : hoverLift}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-cream-soft shadow-[0_10px_28px_-20px_rgba(87,53,31,0.35)] transition-shadow duration-300 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
        <button
          type="button"
          onClick={() => onDetails(product)}
          className="absolute inset-0 block h-full w-full"
          aria-label={`${product.name} haqida batafsil`}
        >
          <img
            src={product.image}
            alt={product.name}
            width="900"
            height="675"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        </button>

        {badge && (
          <span className="pointer-events-none absolute left-1.5 top-1.5 z-10 rounded-md bg-cocoa-deep/90 px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-cream-soft">
            {badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={`absolute right-1.5 top-1.5 z-10 grid h-6 w-6 place-items-center rounded-full border border-line backdrop-blur-sm transition-transform duration-300 hover:scale-110 ${
            isFavorite ? 'bg-blush text-cocoa-deep' : 'bg-cream-soft/90 text-cocoa-muted'
          }`}
          aria-label={
            isFavorite
              ? `${product.name} saqlanganlardan olib tashlash`
              : `${product.name} ni saqlash`
          }
          aria-pressed={isFavorite}
          title={isFavorite ? 'Saqlanganlardan olib tashlash' : 'Saqlash'}
        >
          <Heart className={`h-3 w-3 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <button
          type="button"
          onClick={() => onDetails(product)}
          className="line-clamp-2 min-h-[2rem] text-left text-[11px] font-bold leading-4 text-cocoa-dark transition-colors hover:text-cocoa sm:text-xs"
        >
          {product.name}
        </button>

        <p className="mt-1.5 text-xs font-extrabold text-cocoa sm:text-sm">
          {formatPrice(product.price)}
        </p>

        <button
          type="button"
          onClick={() => onOrder(product)}
          className="mt-auto inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-cocoa px-2 text-[10px] font-bold text-cream-soft transition-colors duration-300 hover:bg-cocoa-deep active:scale-[0.98]"
        >
          <span className="truncate">Buyurtma berish</span>
          <Send className="h-3 w-3 shrink-0" />
        </button>
      </div>
    </motion.article>
  );
}
