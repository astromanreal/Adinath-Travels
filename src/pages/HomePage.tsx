import { useState } from 'react';
import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  BUSINESS_INFO,
  IMAGES,
  SHOWCASE_ITEMS,
  buildWhatsAppUrl,
} from '../data/siteData';
import type { InquiryPrefill, PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, prefill?: InquiryPrefill) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeShowcaseId, setActiveShowcaseId] = useState<'local' | 'yatra' | 'outstation'>(
    'local'
  );
  const activeShowcase =
    SHOWCASE_ITEMS.find((item) => item.id === activeShowcaseId) || SHOWCASE_ITEMS[0];

  return (
    <div>
      {/* Hero Split */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-forest mb-4">
                Shikharji, Madhuban · Open 24/7
              </p>
              <h1
                className="font-display font-semibold text-ink tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
              >
                Calm, dependable travel for Shikharji and beyond.
              </h1>
              <p className="mt-6 text-base md:text-lg text-ink-secondary leading-relaxed max-w-xl">
                Local Madhuban transfers, paced Jain pilgrimage itineraries, and outstation
                highway travel coordinated directly from opposite 20 Panthi Kothi Gate.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-ink text-white rounded-md hover:bg-forest transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Plan your journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('routes')}
                className="text-sm font-medium text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore routes & packages
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-[300px] sm:h-[380px] lg:h-full lg:min-h-[440px] rounded-xl overflow-hidden bg-surface">
              <SafeImage
                src={IMAGES.heroShikharji}
                alt="Sunrise over the sacred forested hills of Shikharji in Giridih, Jharkhand"
                fallbackTitle="Shikharji & Madhuban"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width factual summary row below hero split */}
        <div className="mt-10 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-ink-muted">Google Maps Rating</p>
            <p className="mt-1 font-semibold text-ink tabular-nums flex items-center gap-1.5">
              <Star className="w-4 h-4 text-forest fill-forest shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.rating} / 5 ({BUSINESS_INFO.reviewCount} reviews)</span>
            </p>
          </div>
          <div>
            <p className="text-ink-muted">Direct Desk</p>
            <p className="mt-1 font-semibold text-ink tabular-nums">
              <a href={BUSINESS_INFO.phoneTel} className="hover:text-forest transition-colors">
                {BUSINESS_INFO.phoneIntl}
              </a>
            </p>
          </div>
          <div>
            <p className="text-ink-muted">Dispatch Hours</p>
            <p className="mt-1 font-semibold text-ink">24 hours · 7 days a week</p>
          </div>
          <div>
            <p className="text-ink-muted">Landmark</p>
            <p className="mt-1 font-semibold text-ink">Opposite 20 Panthi Kothi Gate</p>
          </div>
        </div>
      </section>

      {/* Interactive Showcase Selector */}
      <section className="border-y border-hairline bg-surface py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-forest mb-2">Interactive showcase</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink tracking-tight">
                Three ways we coordinate your trip
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Travel service showcase"
              className="flex flex-wrap items-center gap-1 p-1 bg-canvas border border-hairline rounded-lg"
            >
              {SHOWCASE_ITEMS.map((item) => {
                const isActive = item.id === activeShowcaseId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveShowcaseId(item.id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-forest text-white'
                        : 'text-ink-secondary hover:text-ink hover:bg-surface'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-canvas border border-hairline rounded-xl overflow-hidden"
          >
            <div className="lg:col-span-6 h-[280px] sm:h-[360px] lg:h-auto lg:min-h-[380px] bg-surface">
              <SafeImage
                src={activeShowcase.image}
                alt={activeShowcase.imageAlt}
                fallbackTitle={activeShowcase.tabLabel}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-ink-muted mb-2">
                  {activeShowcase.tabLabel} · Available 24/7
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight leading-snug">
                  {activeShowcase.title}
                </h3>
                <p className="mt-4 text-base text-ink-secondary leading-relaxed">
                  {activeShowcase.description}
                </p>
                <ul className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm text-ink">
                  {activeShowcase.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span aria-hidden="true" className="text-forest font-semibold mt-px">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      serviceType: activeShowcase.defaultServiceType,
                      vehicle: activeShowcase.defaultVehicle,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-forest text-white rounded-md hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inquire for this option</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="text-sm font-medium text-ink-secondary hover:text-ink underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  View indicative pricing
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Coordination Principles & Grounded Rating Proof */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-forest mb-2">Why travelers coordinate with us</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink tracking-tight leading-tight">
              Clear communication before every departure.
            </h2>
            <p className="mt-5 text-base text-ink-secondary leading-relaxed">
              Rated {BUSINESS_INFO.rating} out of 5 across {BUSINESS_INFO.reviewCount} Google
              Maps reviews, Adinath Travels serves families, solo pilgrims, and visiting sangh
              groups with straightforward scheduling and direct local knowledge of Madhuban.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink"
              >
                View listing on Google Maps
              </a>
              <span aria-hidden="true" className="text-hairline-strong">·</span>
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="text-sm font-medium text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink cursor-pointer"
              >
                Schedule pickup timing
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-semibold text-ink">01. Direct local presence</span>
              <p className="sm:col-span-8 text-sm md:text-base text-ink-secondary leading-relaxed">
                Situated right opposite 20 Panthi Kothi Gate in Madhuban for rapid coordination
                before early hill ascents and late arrivals.
              </p>
            </div>
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-semibold text-ink">02. Indicative upfront clarity</span>
              <p className="sm:col-span-8 text-sm md:text-base text-ink-secondary leading-relaxed">
                Per-kilometre terms, driver allowances, tolls, and waiting rules are discussed
                plainly prior to confirming your vehicle slot.
              </p>
            </div>
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-semibold text-ink">03. Flexible family pacing</span>
              <p className="sm:col-span-8 text-sm md:text-base text-ink-secondary leading-relaxed">
                Vehicles and stopovers adapt cleanly to senior citizens, luggage requirements,
                and multi-stop Jain tirth itineraries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Action Band */}
      <section className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="bg-ink text-white rounded-xl px-7 py-12 md:px-12 md:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
              Need a vehicle today or planning an upcoming yatra?
            </h2>
            <p className="mt-3 text-sm md:text-base text-white/75 leading-relaxed">
              Call or message us directly on {BUSINESS_INFO.phoneIntl} for slot availability and
              final fare confirmation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneTel}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-white text-ink rounded-md hover:bg-surface transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-forest text-white rounded-md hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
