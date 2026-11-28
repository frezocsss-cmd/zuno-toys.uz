import { useReducedMotion, useScroll, useTransform } from 'framer-motion';
import useMediaQuery from './useMediaQuery';

/**
 * Faqat desktop va harakat cheklanmagan foydalanuvchilar uchun yengil parallax.
 * Mobil qurilmalarda qiymat doim 0 bo‘ladi, shuning uchun GPU yuki yo‘q.
 */
export default function useParallax(distance = 80) {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const enabled = isDesktop && !reducedMotion;
  const { scrollY } = useScroll();

  return useTransform(scrollY, [0, 1200], [0, enabled ? distance : 0]);
}
