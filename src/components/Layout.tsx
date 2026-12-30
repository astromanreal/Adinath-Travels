import { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';
import type { PageId } from '../types';

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  quotaExceeded: boolean;
  children: ReactNode;
}

const NAV_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'routes', label: 'Routes' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'support', label: 'Support' },
  { id: 'policies', label: 'Policies' },
];

export function Layout({
  activePage,
  onNavigate,
  quotaExceeded,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink pb-16 md:pb-0">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Clean 3-zone Top Bar */}
      <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            {BUSINESS_INFO.name}
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink-secondary"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-ink font-semibold'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-forest"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-forest text-white hover:bg-forest-hover'
                  : 'bg-ink text-white hover:bg-forest'
              }`}
            >
              Contact & Inquiry
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-hairline text-ink hover:bg-surface transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-hairline bg-canvas">
            <nav
              aria-label="Mobile navigation"
              className="max-w-7xl mx-auto px-5 py-3 flex flex-col divide-y divide-hairline"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`py-3 text-left text-base flex items-center justify-between cursor-pointer ${
                      isActive ? 'text-forest font-semibold' : 'text-ink-secondary'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="text-xs text-forest">Current</span>}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="py-3 text-left text-base font-semibold text-forest cursor-pointer"
              >
                Contact & Inquiry
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main page content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-hairline bg-surface mt-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <div className="font-display text-2xl font-semibold text-ink tracking-tight">
                {BUSINESS_INFO.name}
              </div>
              <p className="mt-3 text-sm text-ink-secondary leading-relaxed max-w-sm">
                24/7 travel and pilgrimage coordination opposite 20 Panthi Kothi Gate in
                Shikharji, Madhuban, Giridih, Jharkhand 825329.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted tabular-nums">
                <span>
                  {BUSINESS_INFO.rating}/5 Google Maps ({BUSINESS_INFO.reviewCount} reviews)
                </span>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS_INFO.existingDomain}</span>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-ink mb-3">Pages</h3>
              <ul className="space-y-2 text-sm text-ink-secondary">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className="hover:text-ink hover:underline transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('contact')}
                    className="hover:text-ink hover:underline transition-colors cursor-pointer"
                  >
                    Contact & Inquiry
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-ink mb-3">Direct Desk</h3>
              <div className="space-y-2 text-sm text-ink-secondary">
                <p className="tabular-nums font-medium text-ink">
                  <a href={BUSINESS_INFO.phoneTel} className="hover:underline">
                    {BUSINESS_INFO.phoneIntl}
                  </a>
                </p>
                <p>{BUSINESS_INFO.addressLine1}</p>
                <p>{BUSINESS_INFO.addressLine2}, {BUSINESS_INFO.addressLine3}</p>
                <p className="text-xs text-ink-muted pt-1">
                  Email & social links pending confirmation · See Contact page
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. Demo preview prepared for client confirmation.</p>
            <p>All rates shown are indicative and subject to confirmation.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call & WhatsApp Bar (56px height, <=15% viewport cap) */}
      <div
        aria-label="Quick contact actions"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 h-14 bg-canvas border-t border-hairline-strong grid grid-cols-2"
      >
        <a
          href={BUSINESS_INFO.phoneTel}
          className="flex items-center justify-center gap-2 text-sm font-semibold text-ink active:bg-surface transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0" strokeWidth={2} />
          <span className="tabular-nums whitespace-nowrap">Call · {BUSINESS_INFO.phoneDisplay}</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-sm font-semibold text-white bg-forest active:bg-forest-hover transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
          <span className="whitespace-nowrap">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
