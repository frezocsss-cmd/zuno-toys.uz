import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaTelegramPlane } from 'react-icons/fa';
import { Info, Ruler, X } from 'lucide-react';
import { formatPrice } from '../utils/order';

export default function ProductModal({ product, onClose, onOrder }) {
  const closeButtonRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-cocoa-deep/55 p-4 backdrop-blur-sm sm:p-6"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.22 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-4xl border border-line bg-cream shadow-float"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-cream-soft/90 text-cocoa-dark shadow-soft backdrop-blur transition-colors hover:bg-cream"
          aria-label="Modalni yopish"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[280px] bg-cream-deep md:min-h-[440px]">
            <img
              src={product.image}
              alt={product.name}
              width="900"
              height="1200"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-cream-soft/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-cocoa backdrop-blur">
              {product.category}
            </span>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            {product.isDemo && (
              <div className="mb-4 flex items-start gap-2 rounded-xl bg-cream-deep px-3 py-2.5 text-[11px] leading-5 text-cocoa-dark">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cocoa" />
                Bu namunaviy demo mahsulot. Narx va mavjudlik haqida Telegram orqali so‘rang.
              </div>
            )}

            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-cocoa">
              ZUNO TOYS · {product.category}
            </span>
            <h2 id="product-modal-title" className="mt-3 font-display text-2xl font-semibold leading-tight text-cocoa-dark sm:text-3xl">
              {product.name}
            </h2>
            <p className="mt-4 text-sm leading-7 text-cocoa-muted">{product.details}</p>

            <div className="mt-6 space-y-3 rounded-2xl border border-cocoa/10 bg-cream-soft/70 p-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-cocoa-muted">Narxi</span>
                <strong className="font-display text-xl text-cocoa-dark">{formatPrice(product.price)}</strong>
              </div>
              {product.height && (
                <div className="flex items-center justify-between gap-4 border-t border-cocoa/10 pt-3">
                  <span className="inline-flex items-center gap-2 text-cocoa-muted">
                    <Ruler className="h-4 w-4 text-cocoa" /> Balandligi
                  </span>
                  <strong className="text-cocoa-dark">{product.height}</strong>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 border-t border-cocoa/10 pt-3">
                <span className="text-cocoa-muted">Kategoriya</span>
                <strong className="text-cocoa-dark">{product.category}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOrder(product)}
              className="btn-primary mt-auto w-full"
            >
              <FaTelegramPlane className="h-4 w-4" />
              Telegram orqali buyurtma berish
            </button>
            <p className="mt-3 text-center text-[11px] text-cocoa-muted">
              Buyurtma xabari mahsulot nomi va narxi bilan oldindan to‘ldiriladi.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
