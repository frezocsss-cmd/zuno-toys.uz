import { motion, useReducedMotion } from 'framer-motion';
import { fadeUp, revealProps } from '../animations/scroll';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      custom={{ delay, y }}
      {...revealProps(reducedMotion)}
      className={className}
    >
      {children}
    </motion.div>
  );
}
