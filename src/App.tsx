import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import {
  DEFAULT_COORDINATION_TIMING,
  DEFAULT_POLICIES,
  DEFAULT_PRICING_GUIDE,
} from './data/siteData';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PoliciesPage } from './pages/PoliciesPage';
import { PricingPage } from './pages/PricingPage';
import { RoutesPage } from './pages/RoutesPage';
import { ServicesPage } from './pages/ServicesPage';
import { SupportPage } from './pages/SupportPage';
import type {
  CoordinationTimingData,
  InquiryPrefill,
  PageId,
  PoliciesData,
  PricingGuideData,
} from './types';
import { loadFromStorage, removeFromStorage, saveToStorage } from './utils/storage';

const STORAGE_KEYS = {
  pricing: 'adinath_pricing_guide_v1',
  policies: 'adinath_policies_v1',
  timing: 'adinath_timing_notes_v1',
};

const VALID_PAGES: PageId[] = [
  'home',
  'services',
  'routes',
  'pricing',
  'support',
  'policies',
  'contact',
];

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_PAGES.includes(hash as PageId)) {
    return hash as PageId;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readPageFromHash());
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const [pricingData, setPricingData] = useState<PricingGuideData>(() =>
    loadFromStorage(STORAGE_KEYS.pricing, DEFAULT_PRICING_GUIDE)
  );
  const [policiesData, setPoliciesData] = useState<PoliciesData>(() =>
    loadFromStorage(STORAGE_KEYS.policies, DEFAULT_POLICIES)
  );
  const [timingData, setTimingData] = useState<CoordinationTimingData>(() =>
    loadFromStorage(STORAGE_KEYS.timing, DEFAULT_COORDINATION_TIMING)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(readPageFromHash());
    };
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const navigate = useCallback((page: PageId, prefill?: InquiryPrefill) => {
    if (prefill) {
      setInquiryPrefill(prefill);
    }
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearPrefill = useCallback(() => {
    setInquiryPrefill(null);
  }, []);

  const handleSavePricing = (next: PricingGuideData) => {
    setPricingData(next);
    saveToStorage(STORAGE_KEYS.pricing, next);
  };

  const handleResetPricing = () => {
    setPricingData(DEFAULT_PRICING_GUIDE);
    removeFromStorage(STORAGE_KEYS.pricing);
  };

  const handleSavePolicies = (next: PoliciesData) => {
    setPoliciesData(next);
    saveToStorage(STORAGE_KEYS.policies, next);
  };

  const handleResetPolicies = () => {
    setPoliciesData(DEFAULT_POLICIES);
    removeFromStorage(STORAGE_KEYS.policies);
  };

  const handleSaveTiming = (next: CoordinationTimingData) => {
    setTimingData(next);
    saveToStorage(STORAGE_KEYS.timing, next);
  };

  const handleResetTiming = () => {
    setTimingData(DEFAULT_COORDINATION_TIMING);
    removeFromStorage(STORAGE_KEYS.timing);
  };

  return (
    <Layout
      activePage={activePage}
      onNavigate={(page) => navigate(page)}
      quotaExceeded={quotaExceeded}
    >
      <div key={activePage} className="transition-opacity duration-200">
        {activePage === 'home' && <HomePage onNavigate={navigate} />}
        {activePage === 'services' && <ServicesPage onNavigate={navigate} />}
        {activePage === 'routes' && <RoutesPage onNavigate={navigate} />}
        {activePage === 'pricing' && (
          <PricingPage
            data={pricingData}
            onSave={handleSavePricing}
            onReset={handleResetPricing}
            onNavigate={navigate}
          />
        )}
        {activePage === 'support' && (
          <SupportPage
            timingData={timingData}
            onSaveTiming={handleSaveTiming}
            onResetTiming={handleResetTiming}
            onNavigate={navigate}
          />
        )}
        {activePage === 'policies' && (
          <PoliciesPage
            data={policiesData}
            onSave={handleSavePolicies}
            onReset={handleResetPolicies}
          />
        )}
        {activePage === 'contact' && (
          <ContactPage prefill={inquiryPrefill} onClearPrefill={handleClearPrefill} />
        )}
      </div>
    </Layout>
  );
}
