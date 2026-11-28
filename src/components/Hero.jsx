import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Heart, Ruler, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import useParallax from '../hooks/useParallax';

const TRUST_PILLS = [
  { icon: ShieldCheck, label: 'Sifatli mahsulotlar' },
  { icon: Truck, label: 'O‘zbekiston bo‘ylab' },
  { icon: Gift, label: 'Chiroyli sovg‘alar' },
];

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const leftBlobY = useParallax(45);
  const rightBlobY = useParallax(-35);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 140,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), {
    stiffness: 140,
    damping: 20,
  });

  const handlePointerMove = (event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const floatAnimation = (distance, duration, delay = 0) =>
    reducedMotion ? undefined : { y: [0, -distance, 0], transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' } };

  return (
    <section id="home" className="relative overflow-hidden pb-14 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
      <motion.div
        style={{ y: leftBlobY }}
        className="pointer-events-none absolute -left-24 top-16 h-64 w-64 rounded-full bg-blush-soft blur-3xl"
      />
      <motion.div
        style={{ y: rightBlobY }}
        className="pointer-events-none absolute -right-28 bottom-0 h-72 w-72 rounded-full bg-line/60 blur-3xl"
      />

      <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" /> ZUNO TOYS · CHILONZOR
          </span>

          <h1 className="mt-5 font-display text-[2.45rem] font-semibold leading-[1.1] tracking-tight text-cocoa-dark text-balance sm:text-5xl lg:text-[3.5rem]">
            Yaqin insonlaringiz uchun{' '}
            <span className="relative inline-block italic text-cocoa">
              eng yaxshi sovg'alar!
              <svg
                className="absolute -bottom-2 left-0 w-full text-blush"
                viewBox="0 0 320 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10C70 3 190 2 317 7"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-cocoa-muted sm:text-lg">
            Sevgi bilan tanlangan o'yinchoqlar va sovg'alar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/#catalog" className="btn-primary">
              Katalogni ko‘rish <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/#contact" className="btn-secondary">
              Biz bilan bog‘lanish
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3 border-t border-line pt-5">
            {TRUST_PILLS.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 text-[11px] font-semibold text-cocoa-muted">
                <Icon className="h-4 w-4 text-cocoa" strokeWidth={1.9} />
                {label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          style={{ perspective: 1000 }}
          className="relative mx-auto w-full max-w-[500px]"
        >
          <motion.div
            style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative"
          >
            <div className="absolute -inset-5 rounded-[46%_46%_34%_34%/38%_38%_26%_26%] border border-line" />
            <div className="absolute -inset-2 rotate-3 rounded-[46%_46%_34%_34%/38%_38%_26%_26%] bg-blush-soft" />
            <div className="relative overflow-hidden rounded-[46%_46%_34%_34%/38%_38%_26%_26%] bg-cream-deep shadow-float">
              <img
                src="/images/hero-teddy.jpg"
                alt="Katta yumshoq ayiq o‘yinchog‘i"
                width="1200"
                height="1800"
                fetchpriority="high"
                className="h-[380px] w-full object-cover object-[center_28%] sm:h-[480px] lg:h-[540px]"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cocoa-deep/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-cream-soft">
                <p className="font-display text-xl font-semibold">Quchoqlashga tayyor</p>
                <p className="text-[11px] text-cream-soft/80">Har bir sovg‘a — o‘ziga xos hikoya</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={floatAnimation(10, 5)}
            className="absolute -left-3 top-10 flex items-center gap-2.5 rounded-2xl border border-line bg-cream-soft/95 px-3.5 py-2.5 shadow-card backdrop-blur-sm sm:-left-8"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blush-soft text-cocoa">
              <Ruler className="h-4 w-4" />
            </span>
            <span>
              <strong className="block text-xs text-cocoa-dark">1.5 metrgacha</strong>
              <span className="text-[9px] font-semibold text-cocoa-muted">katta o‘yinchoqlar</span>
            </span>
          </motion.div>

          <motion.div
            animate={floatAnimation(12, 6, 0.4)}
            className="absolute -right-2 bottom-24 flex items-center gap-2.5 rounded-2xl border border-line bg-cream-soft/95 px-3.5 py-2.5 shadow-card backdrop-blur-sm sm:-right-6"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-cream-deep text-cocoa">
              <Heart className="h-4 w-4 fill-current" />
            </span>
            <span>
              <strong className="block text-xs text-cocoa-dark">Sevgi bilan</strong>
              <span className="text-[9px] font-semibold text-cocoa-muted">tanlangan sovg‘alar</span>
            </span>
          </motion.div>

          <span className="absolute right-8 top-6 hidden h-7 w-7 animate-float-slow text-cocoa/60 sm:block" aria-hidden="true">
            <Sparkles className="h-full w-full" strokeWidth={1.3} />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
