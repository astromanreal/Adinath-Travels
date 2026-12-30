import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { IMAGES, ROUTE_PACKAGES } from '../data/siteData';
import type { InquiryPrefill, PageId } from '../types';

interface RoutesPageProps {
  onNavigate: (page: PageId, prefill?: InquiryPrefill) => void;
}

const ROUTE_FILTERS: Array<{
  id: 'all' | 'local' | 'pilgrimage' | 'outstation';
  label: string;
}> = [
  { id: 'all', label: 'All Routes' },
  { id: 'local', label: 'Local & Station' },
  { id: 'pilgrimage', label: 'Regional Pilgrimage' },
  { id: 'outstation', label: 'Outstation' },
];

export function RoutesPage({ onNavigate }: RoutesPageProps) {
  const [filter, setFilter] = useState<'all' | 'local' | 'pilgrimage' | 'outstation'>('all');

  const visibleRoutes =
    filter === 'all'
      ? ROUTE_PACKAGES
      : ROUTE_PACKAGES.filter((route) => route.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-hairline items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-sm font-medium text-forest mb-2">Routes & packages</p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink tracking-tight leading-tight">
            Direct corridors from Madhuban across Jharkhand & Bihar.
          </h1>
          <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
            Browse common transfer routes and multi-day pilgrimage circuits. Every itinerary can
            be adjusted for your arrival timing, group size, and return schedule.
          </p>
        </div>
        <div className="lg:col-span-6">
          <div className="w-full h-[240px] sm:h-[300px] lg:h-full rounded-xl overflow-hidden bg-surface">
            <SafeImage
              src={IMAGES.routeRoad}
              alt="Smooth highway winding through forested green hills in Giridih, Jharkhand"
              fallbackTitle="Regional Routes"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-8">
        <p className="text-sm text-ink-muted tabular-nums">
          Showing {visibleRoutes.length} {visibleRoutes.length === 1 ? 'route' : 'routes'} ·
          Custom destinations available on request
        </p>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-surface border border-hairline rounded-lg">
          {ROUTE_FILTERS.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'bg-canvas text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleRoutes.map((route) => (
          <article
            key={route.id}
            className="flex flex-col justify-between p-6 md:p-8 bg-canvas border border-hairline rounded-xl hover:border-hairline-strong transition-colors"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted mb-2">
                <span>{route.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{route.distanceNote}</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-ink tracking-tight">
                {route.title}
              </h2>
              <p className="mt-3 text-sm md:text-base text-ink-secondary leading-relaxed">
                {route.summary}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-ink">
                {route.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-forest font-semibold">—</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-ink-muted tabular-nums space-y-0.5">
                <p>Duration: {route.durationNote}</p>
                <p>Suggested: {route.recommendedVehicle}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate('contact', {
                    serviceType:
                      route.category === 'local'
                        ? 'Local Shikharji / Madhuban Transfer'
                        : route.category === 'pilgrimage'
                        ? 'Custom Yatra Itinerary'
                        : 'Outstation One-Way / Round Trip',
                    route: route.title,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium bg-ink text-white rounded-md hover:bg-forest transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inquire route</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
