/**
 * Yengil, qayta ishlatiladigan scroll animatsiyalari.
 * Framer Motion asosida; reduced motion uchun boshlang‘ich holat o‘tkazib yuboriladi.
 */

export const EASE = [0.22, 1, 0.36, 1];

export const viewportOnce = {
  once: true,
  amount: 0.16,
  margin: '0px 0px -6% 0px',
};

export const fadeUp = {
  hidden: ({ y = 22 } = {}) => ({ opacity: 0, y }),
  visible: ({ delay = 0, y = 22 } = {}) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, delay, ease: EASE },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: ({ stagger = 0.09, delay = 0.05 } = {}) => ({
    transition: { staggerChildren: stagger, delayChildren: delay },
  }),
};

export const cardReveal = {
  hidden: ({ y = 18 } = {}) => ({ opacity: 0, y, scale: 0.98 }),
  visible: ({ delay = 0, y = 18 } = {}) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, delay, ease: EASE },
  }),
  exit: { opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.2 } },
};

export const imageReveal = {
  hidden: { scale: 1.08, opacity: 0.7 },
  visible: (delay = 0) => ({
    scale: 1,
    opacity: 1,
    transition: { duration: 0.9, delay, ease: EASE },
  }),
};

export const hoverLift = {
  y: -4,
  transition: { duration: 0.25, ease: EASE },
};

export const revealProps = (reducedMotion) => ({
  initial: reducedMotion ? false : 'hidden',
  whileInView: 'visible',
  viewport: viewportOnce,
});
