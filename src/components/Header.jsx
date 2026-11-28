import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FaInstagram, FaTelegramPlane } from 'react-icons/fa';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import Logo from './Logo';
import { CONTACT, NAV_LINKS } from '../data/site';

const SUGGESTIONS = ['Pushti ayiq', 'Shokolat Box', 'Panda'];

export default function Header({
  searchQuery,
  onSearchChange,
  onSearchNavigate,
  onTelegramOrder,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchPanelRef = useRef(null);
  const searchInputRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!searchOpen) return undefined;
    searchInputRef.current?.focus();

    const onPointerDown = (event) => {
      const isToggle = event.target.closest?.('[data-search-toggle]');
      if (!isToggle && searchPanelRef.current && !searchPanelRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (id) =>
    id === 'home' ? !location.hash || location.hash === '#home' : location.hash === `#${id}`;

  const goToSearch = () => {
    setSearchOpen(false);
    setMobileOpen(false);
    onSearchNavigate();
  };

  const iconButton =
    'grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-cream-soft text-cocoa-dark transition-colors hover:border-cocoa/40 hover:bg-cream sm:h-11 sm:w-11';

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between gap-1.5 px-3 sm:h-[76px] sm:gap-3 sm:px-8 lg:px-12">
        <Logo imageClassName="h-12 w-12 sm:h-16 sm:w-16" />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Asosiy menyu">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              to={`/#${link.id}`}
              className={`relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-300 ${
                isActive(link.id)
                  ? 'text-cocoa'
                  : 'text-cocoa-dark/70 hover:bg-cream-soft hover:text-cocoa-dark'
              }`}
            >
              {link.label}
              {isActive(link.id) && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blush"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            data-search-toggle
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen((open) => !open);
            }}
            className={`${iconButton} ${searchOpen ? 'border-cocoa bg-cocoa text-cream-soft hover:bg-cocoa-deep' : ''}`}
            aria-label={searchOpen ? 'Qidiruvni yopish' : 'Mahsulot qidirish'}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <a
            href={CONTACT.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className={iconButton}
            aria-label="Instagram sahifamiz"
            title="Instagram"
          >
            <FaInstagram className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen(false);
              onTelegramOrder();
            }}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-cocoa px-3 text-[10px] font-bold text-cream-soft shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-cocoa-deep sm:h-11 sm:px-5 sm:text-sm"
            aria-label="Admin bilan Telegram orqali buyurtma berish"
          >
            <FaTelegramPlane className="h-4 w-4" />
            <span className="hidden sm:inline">Buyurtma berish</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen((open) => !open);
            }}
            className={`${iconButton} lg:hidden`}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            ref={searchPanelRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full border-b border-line bg-canvas/95 px-3 py-4 shadow-soft backdrop-blur-xl sm:px-8 lg:px-12"
          >
            <div className="mx-auto max-w-[1240px]">
              <label htmlFor="header-search" className="mb-2 block text-[11px] font-bold text-cocoa">
                Mahsulot qidiring
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa" />
                  <input
                    id="header-search"
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') goToSearch();
                    }}
                    placeholder="Nomi, kategoriyasi yoki tavsifi bo‘yicha..."
                    className="w-full rounded-full border border-line bg-cream-soft py-2.5 pl-11 pr-4 text-sm text-cocoa-dark placeholder:text-cocoa-muted focus:border-cocoa"
                  />
                </div>
                <button type="button" onClick={goToSearch} className="btn-primary shrink-0">
                  Natijalarni ko‘rish <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-cocoa-muted">
                <span>Mashhur:</span>
                {SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      onSearchChange(item);
                      goToSearch();
                    }}
                    className="rounded-full border border-line bg-cream-soft px-3 py-1 font-semibold text-cocoa-dark transition-colors hover:border-cocoa/40"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobil menyu"
            className="absolute inset-x-0 top-full max-h-[calc(100vh-68px)] overflow-y-auto border-b border-line bg-canvas/95 px-3 py-5 shadow-card backdrop-blur-xl sm:max-h-[calc(100vh-76px)] sm:px-8 lg:hidden"
          >
            <div className="mx-auto flex max-w-[1240px] flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.id}
                  to={`/#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                    isActive(link.id)
                      ? 'bg-cocoa text-cream-soft'
                      : 'text-cocoa-dark hover:bg-cream-soft'
                  }`}
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 opacity-60" />
                </Link>
              ))}
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSearchNavigate();
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-cream-soft px-4 py-2.5 text-xs font-bold text-cocoa-dark"
                >
                  <Search className="h-4 w-4" /> Qidirish
                </button>
                <a
                  href={CONTACT.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-cream-soft text-cocoa-dark"
                  aria-label="Instagram sahifamiz"
                >
                  <FaInstagram className="h-4 w-4" />
                </a>
                <a
                  href={CONTACT.telegramChannelHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-cream-soft text-cocoa-dark"
                  aria-label="Telegram kanalimiz"
                >
                  <FaTelegramPlane className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
