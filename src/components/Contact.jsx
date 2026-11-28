import { FaInstagram, FaTelegramPlane } from 'react-icons/fa';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { CONTACT } from '../data/site';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="relative py-14 sm:py-16 lg:py-20">
      <div className="section-shell">
        <Reveal className="text-center">
          <span className="eyebrow">ALOQA</span>
          <h2 className="section-heading mx-auto mt-5">Biz bilan bog‘laning</h2>
          <p className="muted-text mx-auto mt-4 max-w-xl">
            Savolingiz bormi yoki buyurtma bermoqchimisiz? Quyidagi kanallar orqali bizga yozing
            yoki qo‘ng‘iroq qiling.
          </p>
        </Reveal>

        <div className="mt-11 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="grid h-full gap-4 sm:grid-cols-2">
              <a
                href={CONTACT.phoneHref}
                className="group flex flex-col rounded-4xl border border-line bg-cream-soft/75 p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-cream hover:shadow-card"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-deep text-cocoa">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-cocoa">
                  Telefon
                </span>
                <strong className="mt-1 font-display text-lg font-semibold text-cocoa-dark">
                  {CONTACT.phone}
                </strong>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-cocoa-muted transition-colors group-hover:text-cocoa">
                  Qo‘ng‘iroq qilish <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <div className="group flex flex-col rounded-4xl border border-line bg-cream-soft/75 p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-cream hover:shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush-soft text-cocoa">
                  <FaTelegramPlane className="h-5 w-5" />
                </span>
                <span className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-cocoa">
                  Telegram · admin
                </span>
                <strong className="mt-1 font-display text-lg font-semibold text-cocoa-dark">
                  {CONTACT.telegramAdmin}
                </strong>
                <a
                  href={CONTACT.telegramAdminHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-cocoa-muted transition-colors hover:text-cocoa"
                >
                  Buyurtma uchun yozish <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={CONTACT.telegramChannelHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-cocoa-muted transition-colors hover:text-cocoa"
                >
                  Kanal: {CONTACT.telegramChannel} <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <a
                href={CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-4xl border border-line bg-cream-soft/75 p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-cream hover:shadow-card"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cocoa text-cream-soft">
                  <FaInstagram className="h-5 w-5" />
                </span>
                <span className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-cocoa">
                  Instagram
                </span>
                <strong className="mt-1 font-display text-lg font-semibold text-cocoa-dark">
                  {CONTACT.instagram}
                </strong>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-cocoa-muted transition-colors group-hover:text-cocoa">
                  Profilni ko‘rish <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <a
                href={CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-4xl border border-line bg-cream-soft/75 p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-cream hover:shadow-card"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush/50 text-cocoa">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-cocoa">
                  Manzil
                </span>
                <strong className="mt-1 font-display text-sm font-semibold leading-6 text-cocoa-dark">
                  {CONTACT.address}
                </strong>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-cocoa-muted transition-colors group-hover:text-cocoa">
                  Xaritada ko‘rish <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-5xl border border-line bg-gradient-to-br from-cream-deep via-blush-soft to-cream p-8 shadow-card sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-cocoa/10" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-cocoa/10" />
              <div className="relative">
                <span className="eyebrow bg-cream-soft/70">DO‘KONIMIZ</span>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-cocoa-dark sm:text-3xl">
                  Chilonzorda kutib olamiz
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-cocoa-muted">
                  Chilonzor metroy yaqinidagi dehqon bozorida, 11-do‘konda. Kelishdan oldin
                  Telegram yoki telefon orqali mavjudlikni tasdiqlang.
                </p>
              </div>

              <div className="relative mt-10 flex items-end justify-between gap-4">
                <div className="flex -space-x-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-4 border-line bg-blush-soft text-cocoa">
                    <FaTelegramPlane className="h-4 w-4" />
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border-4 border-line bg-cream-deep text-cocoa">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border-4 border-line bg-cocoa text-cream-soft">
                    <MapPin className="h-4 w-4" />
                  </span>
                </div>
                <span className="rounded-full bg-cream-soft/70 px-4 py-2 text-[11px] font-bold text-cocoa-dark backdrop-blur">
                  Chilonzor · Toshkent
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
