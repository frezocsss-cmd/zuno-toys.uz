import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductCatalog from '../components/ProductCatalog';
import Benefits from '../components/Benefits';
import Delivery from '../components/Delivery';
import About from '../components/About';
import Contact from '../components/Contact';

export default function Home({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onDetails,
  onOrder,
  favorites,
  onToggleFavorite,
}) {
  return (
    <main>
      <Hero />
      <CategorySection
        activeCategory={activeCategory}
        onSelectCategory={onCategoryChange}
      />
      <ProductCatalog
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        searchInputRef={searchInputRef}
        onDetails={onDetails}
        onOrder={onOrder}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
      <Benefits />
      <Delivery />
      <About />
      <Contact />
    </main>
  );
}
