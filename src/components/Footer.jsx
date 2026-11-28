import { Link } from 'react-router-dom';
import { FaInstagram, FaTelegramPlane } from 'react-icons/fa';
import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { CONTACT, NAV_LINKS } from '../data/site';
import { orderFromCatalog } from '../utils/order';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cocoa/10 bg-cream-deep/70">
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blush-soft/50 blur-3xl" />
      <div className="section-shell relative py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
          <div>
            <Logo imageClassName="h-20 w-20" />
            <p className="mt-3 max-w-xs text-sm leading-7 text-cocoa-muted">
              Sevgi bilan tanlangan o‘yinchoqlar va sovg‘alar. Chilonzordagi ZUNO TOYS do‘koni.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-cocoa/15 bg-cream-soft/70 text-cocoa-dark transition-all hover:-translate-y-0.5 hover:border-cocoa hover:bg-cream"
                aria-label="Instagram"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.telegramChannelHref}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-cocoa/15 bg-cream-soft/70 text-cocoa-dark transition-all hover:-translate-y-0.5 hover:border-cocoa hover:bg-cream"
                aria-label="Telegram kanalimiz"
                title="Telegram kanal"
              >
                <FaTelegramPlane className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.telegramAdminHref}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-cocoa/15 bg-cream-soft/70 text-cocoa-dark transition-all hover:-translate-y-0.5 hover:border-cocoa hover:bg-cream"
                aria-label="Telegram admin bilan buyurtma"
                title="Telegram admin"
              >
                <FaTelegramPlane className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.phoneHref}
                className="grid h-10 w-10 place-items-center rounded-full border border-cocoa/15 bg-cream-soft/70 text-cocoa-dark transition-all hover:-translate-y-0.5 hover:border-cocoa hover:bg-cream"
                aria-label="Telefon"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-cocoa">
              Menyu
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    className="text-sm font-medium text-cocoa-muted transition-colors hover:text-cocoa-dark"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-cocoa">
              Aloqa
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cocoa-muted">
              <li>
                <a href={CONTACT.phoneHref} className="transition-colors hover:text-cocoa-dark">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.telegramAdminHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cocoa-dark"
                >
                  {CONTACT.telegramAdmin}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.telegramChannelHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cocoa-dark"
                >
                  {CONTACT.telegramChannel}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cocoa-dark"
                >
                  {CONTACT.instagram}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-cocoa">
              Manzil
            </h3>
            <p className="mt-5 text-sm leading-7 text-cocoa-muted">{CONTACT.address}</p>
            <button
              type="button"
              onClick={orderFromCatalog}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-xs font-bold text-cream-soft transition-colors hover:bg-cocoa-deep"
            >
              Buyurtma berish <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cocoa/10 pt-6 text-[11px] text-cocoa-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ZUNO TOYS. Barcha huquqlar himoyalangan.</p>
          <p>Demo mahsulotlar namuna uchun bo‘lib, rasmiy taklif hisoblanmaydi.</p>
        </div>
      </div>
    </footer>
  );
}
