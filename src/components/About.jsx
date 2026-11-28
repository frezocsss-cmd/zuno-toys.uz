import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-14 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute -right-32 top-1/4 h-72 w-72 rounded-full bg-blush-soft/50 blur-3xl" />
      <div className="section-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="absolute -inset-4 rounded-[44%_44%_30%_30%/36%_36%_22%_22%] border border-cocoa/15" />
              <div className="absolute -inset-2 rotate-2 rounded-[44%_44%_30%_30%/36%_36%_22%_22%] bg-blush-soft/55" />
              <div className="relative overflow-hidden rounded-[44%_44%_30%_30%/36%_36%_22%_22%] shadow-card">
                <img
                  src="/images/about-toys.jpg"
                  alt="Yumshoq o‘yinchoq va sovg‘alar"
                  width="900"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="h-[360px] w-full object-cover sm:h-[460px]"
                />
              </div>
              <div className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-line bg-cream-soft/95 px-4 py-3 shadow-card backdrop-blur sm:left-8">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blush-soft text-cocoa">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <span>
                  <strong className="block text-sm text-cocoa-dark">Sevgi bilan tanlanadi</strong>
                  <span className="text-[10px] font-semibold text-cocoa-muted">Har bir sovg‘a</span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> BIZ HAQIMIZDA
            </span>
            <h2 className="section-heading mt-5">ZUNO TOYS — quvonch ulashamiz</h2>
            <p className="muted-text mt-6">
              ZUNO TOYS — Chilonzorda joylashgan o‘yinchoq va sovg‘alar do‘koni. Biz yaqin
              insonlaringizni quvontirish uchun yumshoq ayiqlar, pandalar, shirin shokolad
              qutilari va chiroyli sovg‘alarni bir joyga to‘pladik.
            </p>
            <p className="muted-text mt-4">
              Har bir mahsulot e’tibor bilan tanlanadi: u quchoqlashga yoqimli bo‘lsin, ko‘rinishi
              chiroyli bo‘lsin va sovg‘a qilingan kuni albatta tabassum olib kelsin.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/#catalog" className="btn-primary">
                Katalogni ko‘rish <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/#contact" className="btn-secondary">
                Manzilimiz
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-cocoa/10 pt-7">
              {[
                ['Chilonzor', 'do‘konimiz'],
                ['Sevgi bilan', 'tanlanadi'],
                ['Har kuni', 'yordam beramiz'],
              ].map(([title, caption]) => (
                <div key={title}>
                  <p className="font-display text-base font-semibold text-cocoa-dark sm:text-lg">
                    {title}
                  </p>
                  <p className="text-[11px] font-medium text-cocoa-muted">{caption}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
