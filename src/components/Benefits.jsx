import { Gift, Headphones, ShieldCheck, Truck } from 'lucide-react';
import { BENEFITS } from '../data/site';
import Reveal from './Reveal';

const ICONS = {
  shield: ShieldCheck,
  truck: Truck,
  gift: Gift,
  support: Headphones,
};

export default function Benefits() {
  return (
    <section id="benefits" className="relative overflow-hidden py-14 sm:py-16 lg:py-20">
      <div className="section-shell">
        <Reveal className="text-center">
          <span className="eyebrow">NIMA UCHUN BIZ?</span>
          <h2 className="section-heading mx-auto mt-5 max-w-2xl">
            Har bir sovg‘a orqasida g‘amxo‘rlik bor
          </h2>
          <p className="muted-text mx-auto mt-4 max-w-xl">
            ZUNO TOYSda tanlashdan tortib yetkazib berishgacha bo‘lgan har bir bosqich siz uchun
            qulay va yoqimli bo‘lishi uchun yaratilgan.
          </p>
        </Reveal>

        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, index) => {
            const Icon = ICONS[benefit.icon];
            return (
              <Reveal key={benefit.title} delay={index * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-4xl border border-line bg-cream-soft/75 p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:bg-cream hover:shadow-card sm:p-7">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blush-soft/45 transition-transform duration-500 group-hover:scale-150" />
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-cream-deep text-cocoa transition-transform duration-500 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="relative mt-6 font-display text-lg font-semibold leading-snug text-cocoa-dark">
                    {benefit.title}
                  </h3>
                  <p className="relative mt-2.5 text-xs leading-6 text-cocoa-muted sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
