import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { CORE_SERVICES, FLEET_VEHICLES } from '../data/siteData';
import type { InquiryPrefill, PageId } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageId, prefill?: InquiryPrefill) => void;
}

const FILTERS: Array<{ id: 'all' | 'sedan' | 'suv' | 'group'; label: string }> = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'sedan', label: 'Sedan' },
  { id: 'suv', label: 'SUV & MPV' },
  { id: 'group', label: 'Group Traveller' },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [filter, setFilter] = useState<'all' | 'sedan' | 'suv' | 'group'>('all');

  const visibleFleet =
    filter === 'all'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((vehicle) => vehicle.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-16">
      {/* Page Header */}
      <div className="max-w-3xl pb-10 border-b border-hairline">
        <p className="text-sm font-medium text-forest mb-2">Services & fleet</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink tracking-tight leading-tight">
          Well-maintained vehicles for calm local and outstation journeys.
        </h1>
        <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
          Choose the right vehicle category for your passengers and luggage. All fleet options
          are arranged with advance slot confirmation and indicative pricing discussed upfront.
        </p>
      </div>

      {/* Fleet Filter Controls */}
      <section className="pt-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
            Available vehicle categories
          </h2>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-surface border border-hairline rounded-lg">
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-canvas text-ink shadow-xs'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          {visibleFleet.map((vehicle) => (
            <article
              key={vehicle.id}
              className="grid grid-cols-1 lg:grid-cols-12 border border-hairline rounded-xl overflow-hidden bg-canvas items-stretch"
            >
              <div className="lg:col-span-5 h-[240px] sm:h-[300px] lg:h-auto lg:min-h-[290px] bg-surface">
                <SafeImage
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  fallbackTitle={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 md:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted mb-2">
                    <span>{vehicle.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vehicle.examples}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
                    {vehicle.name}
                  </h3>
                  <p className="mt-3 text-sm md:text-base text-ink-secondary leading-relaxed">
                    {vehicle.idealFor}
                  </p>

                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-hairline text-sm">
                    <div>
                      <dt className="text-ink-muted">Capacity</dt>
                      <dd className="mt-0.5 font-medium text-ink">{vehicle.seats}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Luggage</dt>
                      <dd className="mt-0.5 font-medium text-ink">{vehicle.luggage}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Comfort</dt>
                      <dd className="mt-0.5 font-medium text-ink">{vehicle.acOption}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 pt-5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm font-medium text-ink tabular-nums">
                    {vehicle.indicativePerKm}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', {
                        vehicle: `${vehicle.name} (${vehicle.seats})`,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-ink text-white rounded-md hover:bg-forest transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request this vehicle</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Core Coordination Services */}
      <section className="mt-20 pt-14 border-t border-hairline">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
            Core coordination services
          </h2>
          <p className="mt-3 text-base text-ink-secondary">
            Practical ground support structured around arrivals, darshan schedules, and family
            comfort.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 divide-y md:divide-y-0 border-t border-hairline">
          {CORE_SERVICES.map((service) => (
            <div key={service.index} className="py-8 border-b border-hairline">
              <h3 className="text-lg font-semibold text-ink">
                <span className="text-forest tabular-nums mr-2">{service.index}</span>
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm md:text-base text-ink-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
