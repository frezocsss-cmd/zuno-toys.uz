import { motion, useReducedMotion } from 'framer-motion';
import { cardReveal, hoverLift, imageReveal } from '../animations/scroll';

export default function CategoryCard({ category, count, index, active, onSelect }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      variants={cardReveal}
      custom={{ delay: (index % 4) * 0.06, y: 14 }}
      whileHover={reducedMotion ? undefined : hoverLift}
      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      onClick={() => onSelect(category.id)}
      aria-pressed={active}
      className={`group flex h-full w-full flex-col items-center rounded-2xl border p-3 text-center shadow-soft transition-colors duration-300 ${
        active
          ? 'border-cocoa/45 bg-blush-soft'
          : 'border-line bg-canvas hover:border-cocoa/35 hover:bg-cream-deep'
      }`}
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-cream-soft ring-1 ring-line sm:h-[72px] sm:w-[72px]">
        <div className={`absolute inset-0 bg-gradient-to-br ${category.tint}`} />
        <motion.img
          src={category.image}
          alt={category.name}
          width="300"
          height="300"
          loading="lazy"
          decoding="async"
          variants={imageReveal}
          custom={0.06 + (index % 4) * 0.04}
          className="relative h-full w-full object-cover"
        />
      </div>

      <h3 className="mt-2.5 line-clamp-2 min-h-[2rem] font-display text-[12px] font-semibold leading-4 text-cocoa-dark sm:text-[13px]">
        {category.name}
      </h3>

      <p className="mt-1 line-clamp-2 min-h-[1.8rem] text-[9px] leading-[0.9rem] text-cocoa-muted sm:text-[10px]">
        {category.caption}
      </p>

      <p className="mt-auto pt-2 text-[9px] font-bold text-cocoa sm:text-[10px]">
        {count} ta mahsulot
      </p>
    </motion.button>
  );
}
