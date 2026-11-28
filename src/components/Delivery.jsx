import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Truck } from 'lucide-react';
import { DELIVERY_STEPS } from '../data/site';
import { askAboutDelivery } from '../utils/order';
import Reveal from './Reveal';

const ICONS = {
  message: MessageCircle,
  check: CheckCircle2,
  truck: Truck,
};

export default function Delivery() {
  const navigate = useNavigate();

  return (
    <section id="delivery" className="relative py-14 sm:py-16 lg:py-20">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-5xl bg-gradient-to-br from-cocoa-deep via-cocoa to-cocoa-soft p-8 text-cream-soft shadow-float sm:p-10">
              <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full border border-cream/15" />
              <div className="pointer-events-none absolute -bottom-24 -right-10 h-64 w-64 rounded-full border border-cream/15" />
              <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em]">
                  <Truck className="h-3.5 w-3.5" /> Yetkazib berish
                </span>
                <h2 className="mt-6 font-display text-3xl font-semibold leading-tight text-balance sm:text-4xl">
                  O‘zbekiston bo‘ylab yetkazib berish
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-cream-soft/85">
                  Buyurtmangizni Chilonzordagi do‘konimizdan olishingiz yoki mamlakatning istalgan
                  hududiga yuborishimiz mumkin.
                </p>
                <div className="mt-7 inline-flex items-start gap-3 rounded-2xl bg-cream/10 px-4 py-3 text-xs leading-6">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-blush" />
                  Chilonzor metro, Chilonzor dehqon bozori, 11-do‘kon.
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={askAboutDelivery} className="btn-secondary border-transparent bg-cream text-cocoa-dark hover:bg-cream">
                    <MessageCircle className="h-4 w-4" /> So‘rash
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/#catalog')}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold text-cream-soft transition-colors hover:text-white"
                  >
                    Katalog <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {DELIVERY_STEPS.map((step, index) => {
              const Icon = ICONS[step.icon];
              return (
                <Reveal key={step.number} delay={index * 0.1}>
                  <div className="group flex gap-4 rounded-4xl border border-line bg-cream-soft/70 p-5 shadow-soft transition-all duration-500 hover:translate-x-1 hover:bg-cream hover:shadow-card sm:gap-6 sm:p-6">
                    <div className="flex flex-col items-center gap-3">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blush-soft text-cocoa transition-transform duration-500 group-hover:scale-110">
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      {index < DELIVERY_STEPS.length - 1 && (
                        <span className="h-9 w-px bg-cocoa/15 sm:h-10" />
                      )}
                    </div>
                    <div className="pt-0.5">
                      <span className="text-[11px] font-extrabold tracking-[0.2em] text-cocoa">
                        QADAM {step.number}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-cocoa-dark">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-cocoa-muted sm:text-sm">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
