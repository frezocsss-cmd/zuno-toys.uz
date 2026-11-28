import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProductModal from './components/ProductModal';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import { orderFromCatalog, orderProduct } from './utils/order';

const FAVORITES_KEY = 'zuno-toys-favorites';

const readFavorites = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState(readFavorites);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((productId) => {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }, []);

  const closeModal = useCallback(() => setSelectedProduct(null), []);

  const focusCatalogSearch = () => {
    navigate('/#catalog');
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 500);
  };

  return (
    <>
      <ScrollManager />
      <AnnouncementBar />
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchNavigate={focusCatalogSearch}
        onTelegramOrder={orderFromCatalog}
      />

      <Home
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchInputRef={searchInputRef}
        onDetails={setSelectedProduct}
        onOrder={orderProduct}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />

      <Footer />
      <BackToTop />

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            key={selectedProduct.id}
            product={selectedProduct}
            onClose={closeModal}
            onOrder={orderProduct}
          />
        )}
      </AnimatePresence>
    </>
  );
}
