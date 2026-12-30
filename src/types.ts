export type PageId =
  | 'home'
  | 'services'
  | 'routes'
  | 'pricing'
  | 'support'
  | 'policies'
  | 'contact';

export interface InquiryPrefill {
  serviceType?: string;
  vehicle?: string;
  route?: string;
  pickupLocation?: string;
  pickupDateTime?: string;
  dropoffDateTime?: string;
  passengers?: string;
  notes?: string;
}

export interface FleetVehicle {
  id: string;
  category: 'sedan' | 'suv' | 'group';
  categoryLabel: string;
  name: string;
  examples: string;
  seats: string;
  luggage: string;
  acOption: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  indicativePerKm: string;
}

export interface RoutePackage {
  id: string;
  category: 'local' | 'pilgrimage' | 'outstation';
  categoryLabel: string;
  title: string;
  distanceNote: string;
  durationNote: string;
  recommendedVehicle: string;
  highlights: string[];
  summary: string;
}

export interface ShowcaseItem {
  id: 'local' | 'yatra' | 'outstation';
  tabLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  points: string[];
  defaultServiceType: string;
  defaultVehicle: string;
}

export interface IndicativeRateRow {
  id: string;
  vehicleClass: string;
  perKmRate: number;
  perKmNote: string;
  minDailyKm: string;
  driverAllowance: number;
  driverAllowanceNote: string;
  tollNote: string;
  waitingCharge: number;
  waitingChargeNote: string;
}

export interface PricingGuideData {
  disclaimerHeading: string;
  disclaimerNote: string;
  generalNotes: {
    perKmSummary: string;
    driverAllowanceSummary: string;
    tollSummary: string;
    waitingSummary: string;
  };
  rows: IndicativeRateRow[];
  lastUpdated: string;
}

export interface PolicyRule {
  id: string;
  title: string;
  summary: string;
  details: string;
}

export interface PoliciesData {
  introNote: string;
  rules: PolicyRule[];
  lastUpdated: string;
}

export interface CoordinationTimingData {
  dispatchNote: string;
  defaultPickupPoint: string;
  bufferNotice: string;
  lastUpdated: string;
}
