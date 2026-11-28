import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { revealProps, staggerContainer } from '../animations/scroll';
import useParallax from '../hooks/useParallax';
import CategoryCard from './CategoryCard';
import Reveal from './Reveal';

export default function CategorySection({ activeCategory, onSelectCategory }) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const backgroundY = useParallax(60);

  const select = (id) => {
    onSelectCategory(id);
    navigate('/#catalog');
  };

  return (
    <section id="categories" className="relative overflow-hidden bg-cream py-12 sm:py-16 lg:py-20">
      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blush-soft/60 blur-3xl"
      />

      <div className="section-shell relative">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">KATEGORIYALAR</span>
          <h2 className="section-heading mt-4">Kongilga yoqadiganlar</h2>
          <p className="muted-text mt-3 max-w-xl">
            Ayiqlar, pandalar, yumshoq o‘yinchoqlar va shirin sovg‘alar — hammasi bir joyda.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          custom={{ stagger: 0.075, delay: 0.05 }}
          {...revealProps(reducedMotion)}
          className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-4"
        >
          {CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={index}
              count={PRODUCTS.filter((item) => item.categoryId === category.id).length}
              active={activeCategory === category.id}
              onSelect={select}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
