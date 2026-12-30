import type {
  CoordinationTimingData,
  FleetVehicle,
  PoliciesData,
  PricingGuideData,
  RoutePackage,
  ShowcaseItem,
} from '../types';

export const BUSINESS_INFO = {
  name: 'Adinath Travels',
  phoneDisplay: '062059 58735',
  phoneIntl: '+91 62059 58735',
  phoneTel: 'tel:+916205958735',
  whatsappNumber: '916205958735',
  rating: '4.8',
  reviewCount: 12,
  addressLine1: 'Opposite 20 Panthi Kothi Gate',
  addressLine2: 'Shikharji, Madhuban, Giridih',
  addressLine3: 'Jharkhand 825329, India',
  fullAddress:
    'Adinath Travels, Opposite 20 Panthi Kothi Gate, Shikharji, Madhuban, Giridih, Jharkhand 825329',
  availability: 'Open 24 hours · 7 days a week',
  existingDomain: 'adinathtravels.com',
  emailPlaceholder: 'Pending confirmation (official email to be updated)',
  socials: [
    { platform: 'Instagram', status: 'Profile link pending confirmation' },
    { platform: 'Facebook', status: 'Profile link pending confirmation' },
    { platform: 'YouTube', status: 'Channel link pending confirmation' },
  ],
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Adinath+Travels+Opposite+20+Panthi+Kothi+Gate+Madhuban+Giridih+Jharkhand+825329',
  // Approximate Madhuban / Shikharji region center used only if live Places lookup returns empty.
  fallbackMapCenter: { lat: 23.9873, lng: 86.1355 },
};

export const IMAGES = {
  heroShikharji: '/src/assets/images/hero_shikharji_hills_1798621935464.jpg',
  sedan: '/src/assets/images/fleet_executive_sedan_1798621935785.jpg',
  suv: '/src/assets/images/fleet_family_suv_1798621935846.jpg',
  traveller: '/src/assets/images/fleet_tempo_traveller_1798621936647.jpg',
  routeRoad: '/src/assets/images/route_parasnath_road_1798621936830.jpg',
  madhubanCourtyard: '/src/assets/images/service_madhuban_courtyard_1798621935716.jpg',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Namaste Adinath Travels, I would like to inquire about travel coordination in Shikharji / Madhuban.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'local',
    tabLabel: 'Local Shikharji Transfers',
    title: 'Prompt pickups around Madhuban & 20 Panthi Kothi Gate',
    description:
      'Coordinated local rides between dharamshalas, temple gateways, Parasnath foothills, and nearby Giridih drop points with flexible waiting.',
    image: IMAGES.madhubanCourtyard,
    imageAlt: 'Calm white marble temple gateway and courtyard in Madhuban at dawn',
    points: [
      'Direct coordination opposite 20 Panthi Kothi Gate',
      'Early morning and late-night Pahad yatra drops',
      'Station transfers to and from Parasnath Junction',
    ],
    defaultServiceType: 'Local Shikharji / Madhuban Transfer',
    defaultVehicle: 'Sedan (4 passengers)',
  },
  {
    id: 'yatra',
    tabLabel: 'Custom Yatra Itineraries',
    title: 'Paced pilgrimage planning across Jharkhand & Bihar circuits',
    description:
      'Thoughtfully sequenced multi-day travel plans tailored for families, elders, and sangh groups visiting sacred Jain tirths across the region.',
    image: IMAGES.heroShikharji,
    imageAlt: 'Sunrise over the sacred forested hills of Shikharji with distant temple spires',
    points: [
      'Flexible darshan halts with realistic drive windows',
      'Support for Rijuvalika, Lachhuar, Pawapuri, and Rajgir routes',
      'Single point of coordination for multi-vehicle groups',
    ],
    defaultServiceType: 'Custom Yatra Itinerary',
    defaultVehicle: 'Family SUV / MPV (6–7 passengers)',
  },
  {
    id: 'outstation',
    tabLabel: 'Outstation Travel',
    title: 'Reliable highway transfers across eastern India',
    description:
      'Comfortable one-way and round-trip highway travel connecting Madhuban to Ranchi, Dhanbad, Deoghar, Gaya, Patna, and Kolkata.',
    image: IMAGES.routeRoad,
    imageAlt: 'Clean highway curving through lush green forested hills of Giridih in morning light',
    points: [
      'Well-maintained AC sedans, SUVs, and group travellers',
      '24-hour dispatch for night trains and early flights',
      'Clear advance confirmation of route, tolls, and allowances',
    ],
    defaultServiceType: 'Outstation One-Way / Round Trip',
    defaultVehicle: 'Family SUV / MPV (6–7 passengers)',
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'sedan',
    category: 'sedan',
    categoryLabel: 'Sedan',
    name: 'Executive & Standard Sedan',
    examples: 'Dzire / Etios / Amaze class',
    seats: 'Up to 4 passengers',
    luggage: '2 medium bags + cabin totes',
    acOption: 'AC / Non-AC on request',
    idealFor: 'Couples, solo pilgrims, railway station transfers, and compact town visits.',
    image: IMAGES.sedan,
    imageAlt: 'Spotless white executive sedan parked on a stone driveway',
    indicativePerKm: 'From ₹11–₹13 / km (indicative)',
  },
  {
    id: 'suv',
    category: 'suv',
    categoryLabel: 'SUV & MPV',
    name: 'Spacious Family SUV / MPV',
    examples: 'Ertiga / Innova / Crysta class',
    seats: '6–7 passengers',
    luggage: '4–5 bags with roof carrier option',
    acOption: 'Dual-zone / rear AC options',
    idealFor: 'Joint families, elder-friendly pacing, airport pickups, and multi-day yatra circuits.',
    image: IMAGES.suv,
    imageAlt: 'Spacious silver-white family SUV parked at a calm stone courtyard',
    indicativePerKm: 'From ₹16–₹20 / km (indicative)',
  },
  {
    id: 'traveller',
    category: 'group',
    categoryLabel: 'Group Traveller',
    name: 'Group Touring Traveller',
    examples: '12 / 17 / 20-seater Tempo Traveller class',
    seats: '12–20 passengers',
    luggage: 'Dedicated rear luggage bay + carrier',
    acOption: 'Push-back seating with AC option',
    idealFor: 'Sangh yatras, extended family gatherings, and coordinated multi-stop pilgrimages.',
    image: IMAGES.traveller,
    imageAlt: 'Clean white group touring traveller van parked along a forested hill road',
    indicativePerKm: 'From ₹26–₹34 / km (indicative)',
  },
];

export const CORE_SERVICES = [
  {
    index: '01.',
    title: 'Local Madhuban & Temple Transfers',
    description:
      'Point-to-point transport covering dharamshalas, 20 Panthi Kothi Gate, foothill entry points, and nearby local shrines.',
  },
  {
    index: '02.',
    title: 'Railway & Airport Pickups',
    description:
      'Scheduled meet-and-greet transfers for Parasnath Junction, Giridih Station, Dhanbad Junction, Deoghar Airport, and Ranchi Airport.',
  },
  {
    index: '03.',
    title: 'Multi-Day Outstation Coordination',
    description:
      'End-to-end itinerary routing with clear daily distance plans, night-halt scheduling, and standby driver coordination.',
  },
  {
    index: '04.',
    title: 'Family & Group Yatra Logistics',
    description:
      'Multi-vehicle convoy coordination for sangh tours, senior citizen comfort stops, and structured luggage handling.',
  },
];

export const ROUTE_PACKAGES: RoutePackage[] = [
  {
    id: 'parasnath-station',
    category: 'local',
    categoryLabel: 'Local & Station',
    title: 'Parasnath Junction ↔ Madhuban',
    distanceNote: 'Approx. 18–22 km one way',
    durationNote: '35–50 mins depending on traffic',
    recommendedVehicle: 'Sedan / SUV / Traveller',
    highlights: [
      '24-hour coverage aligned to train arrivals and delays',
      'Direct drop to 20 Panthi Kothi Gate or assigned dharamshala',
      'Luggage loading assistance at pickup',
    ],
    summary:
      'Our most frequently requested transfer connecting rail travelers directly to the Shikharji foothills.',
  },
  {
    id: 'giridih-town',
    category: 'local',
    categoryLabel: 'Local & Station',
    title: 'Giridih Town ↔ Shikharji',
    distanceNote: 'Approx. 28–32 km one way',
    durationNote: '55–75 mins',
    recommendedVehicle: 'Sedan / Family SUV',
    highlights: [
      'Flexible local errand and market stopovers',
      'Round-trip or single drop options',
      'Available for early morning departures',
    ],
    summary:
      'Reliable road transfers linking Giridih railway station, residential localities, and Madhuban.',
  },
  {
    id: 'ranchi-transfer',
    category: 'outstation',
    categoryLabel: 'Outstation',
    title: 'Ranchi Airport / Station ↔ Madhuban',
    distanceNote: 'Approx. 170–185 km one way',
    durationNote: '4.5–5.5 hours',
    recommendedVehicle: 'Executive Sedan / Family SUV',
    highlights: [
      'Flight arrival tracking and buffer wait coordination',
      'Comfortable highway rest stops along the route',
      'One-way or return stay bookings available',
    ],
    summary:
      'Seamless air-to-foothill road transfer ideal for families traveling into Jharkhand from other states.',
  },
  {
    id: 'dhanbad-deoghar',
    category: 'pilgrimage',
    categoryLabel: 'Regional Pilgrimage',
    title: 'Dhanbad, Bokaro & Deoghar Airport Link',
    distanceNote: 'Approx. 55–125 km one way',
    durationNote: '1.5–3.5 hours',
    recommendedVehicle: 'Sedan / SUV / Traveller',
    highlights: [
      'Direct links to Deoghar Airport and Baidyanath corridor',
      'Smooth coordination for Dhanbad rail connections',
      'Custom half-day or multi-day options',
    ],
    summary:
      'Practical regional road corridors covering major rail hubs, cities, and airport approaches around Giridih.',
  },
  {
    id: 'jain-tirth-circuit',
    category: 'pilgrimage',
    categoryLabel: 'Regional Pilgrimage',
    title: 'Custom Jain Tirth Circuit (Bihar & Jharkhand)',
    distanceNote: 'Custom multi-day mileage',
    durationNote: '2–5 days (flexible)',
    recommendedVehicle: 'Family SUV / Group Traveller',
    highlights: [
      'Rijuvalika, Lachhuar, and Gunawan options',
      'Pawapuri, Rajgir, Kundalpur, and Champapur extensions',
      'Custom temple-timing sequencing for elders and groups',
    ],
    summary:
      'Tailored multi-day pilgrimage journeys built around your group size, preferred pace, and overnight halts.',
  },
  {
    id: 'east-india-outstation',
    category: 'outstation',
    categoryLabel: 'Outstation',
    title: 'Gaya, Patna & Kolkata Outstation Drops',
    distanceNote: 'Approx. 180–320 km one way',
    durationNote: '4.5–8 hours',
    recommendedVehicle: 'Family SUV / Sedan',
    highlights: [
      'Advance confirmation of interstate tolls and permits',
      'Daytime or overnight departures available',
      'Multi-vehicle coordination for larger family departures',
    ],
    summary:
      'Long-distance highway travel coordinated directly from Madhuban with transparent advance terms.',
  },
];

export const AMENITIES_LIST = [
  {
    title: '24-Hour Availability',
    description:
      'Day and night dispatch support for late-night train arrivals, early morning hill ascents, and flexible departure changes.',
  },
  {
    title: 'Trip Planning Assistance',
    description:
      'Route sequencing, realistic drive-time guidance, and darshan schedule coordination across Madhuban and regional tirth sites.',
  },
  {
    title: 'Luggage Coordination',
    description:
      'Careful handling, roof-carrier arrangements for larger suitcases, and drop-off right at dharamshala or hotel entrances where accessible.',
  },
  {
    title: 'Station & Temple Transfer Support',
    description:
      'Dedicated pickup coordination at Parasnath Junction, Giridih, Dhanbad, Deoghar Airport, Ranchi Airport, and key temple gates.',
  },
  {
    title: 'Family & Group Travel Options',
    description:
      'Sedans, spacious SUVs, and group travellers arranged individually or as coordinated convoys with elder-friendly rest pacing.',
  },
  {
    title: 'Customizable Service Features',
    description:
      'AC preferences, custom sightseeing stops, return standby waiting, and tailored itineraries agreed upon prior to departure.',
  },
];

export const DEFAULT_PRICING_GUIDE: PricingGuideData = {
  disclaimerHeading: 'Indicative Pricing — Subject to Confirmation',
  disclaimerNote:
    'All figures below are sample indicative ranges for demo planning purposes only. Final fares are confirmed via phone or WhatsApp based on exact travel dates, route distance, vehicle availability, peak yatra seasons, and custom requirements.',
  generalNotes: {
    perKmSummary:
      'Per-kilometre rates are calculated garage-to-garage or pickup-to-drop as agreed prior to trip confirmation. AC and seasonal surcharges may apply during major festivals.',
    driverAllowanceSummary:
      'Standard day/night driver allowance applies on outstation and multi-day trips (typically per calendar day or overnight stay beyond agreed local slots).',
    tollSummary:
      'Highway tolls, state border entry taxes, dharamshala/airport parking fees, and permits are billed at actual receipts unless explicitly bundled into a confirmed package.',
    waitingSummary:
      'A short grace buffer is provided for train or flight arrivals. Extended unscheduled waiting hours beyond the agreed slot are chargeable at an hourly indicative rate.',
  },
  rows: [
    {
      id: 'sedan',
      vehicleClass: 'Sedan (Up to 4 pax)',
      perKmRate: 12,
      perKmNote: 'Indicative AC rate; Non-AC available on request',
      minDailyKm: '250 km / day (outstation)',
      driverAllowance: 300,
      driverAllowanceNote: 'Per day on outstation/multi-day trips',
      tollNote: 'Tolls, parking & permits at actuals',
      waitingCharge: 150,
      waitingChargeNote: 'Per hour after grace buffer',
    },
    {
      id: 'suv',
      vehicleClass: 'Family SUV / MPV (6–7 pax)',
      perKmRate: 18,
      perKmNote: 'Indicative for Ertiga / Innova class vehicles',
      minDailyKm: '250 km / day (outstation)',
      driverAllowance: 400,
      driverAllowanceNote: 'Per day on outstation/multi-day trips',
      tollNote: 'Tolls, parking & permits at actuals',
      waitingCharge: 200,
      waitingChargeNote: 'Per hour after grace buffer',
    },
    {
      id: 'traveller',
      vehicleClass: 'Group Traveller (12–20 pax)',
      perKmRate: 28,
      perKmNote: 'Varies by seating configuration & AC usage',
      minDailyKm: '300 km / day (outstation)',
      driverAllowance: 600,
      driverAllowanceNote: 'Per day on outstation/multi-day trips',
      tollNote: 'Tolls, parking & state permits at actuals',
      waitingCharge: 350,
      waitingChargeNote: 'Per hour after grace buffer',
    },
  ],
  lastUpdated: 'Default demo rates (edit anytime)',
};

export const DEFAULT_POLICIES: PoliciesData = {
  introNote:
    'These baseline terms are provided for clear coordination and can be edited directly below by the Adinath Travels team to reflect exact booking rules.',
  rules: [
    {
      id: 'govt-id',
      title: 'Valid Government ID Proof',
      summary: 'Required for primary booking confirmation and outstation checkpoints.',
      details:
        'At least one lead traveler must carry a valid government-issued photo ID (Aadhaar Card, Passport, Voter ID, or Driving Licence). For interstate or group trips, additional traveler ID copies may be requested during confirmation.',
    },
    {
      id: 'advance-confirmation',
      title: 'Advance Slot Confirmation',
      summary: 'Bookings are confirmed once vehicle availability and pickup timing are verified.',
      details:
        'Submitting the inquiry form does not automatically lock a vehicle. Slots are confirmed over phone or WhatsApp with final fare, pickup point, and vehicle category details. Early confirmation is recommended during peak yatra seasons and holidays.',
    },
    {
      id: 'fare-toll-terms',
      title: 'Fare, Toll & Waiting Terms',
      summary: 'Transparent confirmation of per-km terms, allowances, and actual road charges.',
      details:
        'Unless a fixed package quote is agreed in writing/WhatsApp, toll charges, state entry taxes, parking receipts, and applicable night driver allowances are payable separately at actuals. Route extensions or unscheduled halts are adjusted proportionally.',
    },
    {
      id: 'cancellation',
      title: 'Cancellation & Rescheduling Policy',
      summary: 'Flexible notice windows help reassign vehicles smoothly.',
      details:
        'Kindly notify us as early as possible on 062059 58735 for date changes or cancellations. Standard rescheduling before vehicle dispatch is accommodated subject to availability. Any advance/token adjustment terms during peak periods are shared at booking.',
    },
  ],
  lastUpdated: 'Default demo terms (edit anytime)',
};

export const DEFAULT_COORDINATION_TIMING: CoordinationTimingData = {
  dispatchNote:
    '24/7 pickup and drop-off coordination available. Early morning temple starts and midnight station arrivals can be scheduled in advance.',
  defaultPickupPoint: 'Opposite 20 Panthi Kothi Gate, Madhuban',
  bufferNotice:
    'Please share your train or flight number when scheduling airport or railway transfers so waiting buffers can be adjusted automatically.',
  lastUpdated: 'Default demo note (edit anytime)',
};
