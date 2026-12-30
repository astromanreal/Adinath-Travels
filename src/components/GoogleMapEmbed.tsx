// Adapted from Google Maps Platform Code Assist patterns for @vis.gl/react-google-maps
import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

interface SearchByTextResponse {
  places?: Array<{
    displayName?: string;
    formattedAddress?: string;
    location?: { lat: () => number; lng: () => number } | { lat: number; lng: number };
    googleMapsURI?: string;
  }>;
}

interface PlacesLibraryLike {
  Place: {
    searchByText: (request: {
      textQuery: string;
      fields: string[];
      maxResultCount?: number;
      region?: string;
      language?: string;
    }) => Promise<SearchByTextResponse>;
  };
}

const SEARCH_QUERY =
  'Adinath Travels Opposite 20 Panthi Kothi Gate Madhuban Giridih Jharkhand 825329';

function extractCoords(
  loc: { lat: () => number; lng: () => number } | { lat: number; lng: number } | undefined
): { lat: number; lng: number } | null {
  if (!loc) return null;
  const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
  const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;
  return { lat, lng };
}

function AdinathMapContent() {
  const map = useMap();
  const placesLib = useMapsLibrary('places') as unknown as PlacesLibraryLike | null;
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolved, setResolved] = useState<ResolvedPlace>({
    lat: BUSINESS_INFO.fallbackMapCenter.lat,
    lng: BUSINESS_INFO.fallbackMapCenter.lng,
    displayName: BUSINESS_INFO.name,
    formattedAddress: `${BUSINESS_INFO.addressLine1}, ${BUSINESS_INFO.addressLine2}, ${BUSINESS_INFO.addressLine3}`,
    googleMapsURI: BUSINESS_INFO.mapsSearchUrl,
  });
  const [lookupStatus, setLookupStatus] = useState<'idle' | 'verified' | 'fallback'>('idle');
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib || !map) return;
    if (lastFetchedKeyRef.current === SEARCH_QUERY) return;

    let cancelled = false;

    const runLookup = async () => {
      try {
        const res = await placesLib.Place.searchByText({
          textQuery: SEARCH_QUERY,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          region: 'in',
          language: 'en-IN',
        });

        if (cancelled) return;
        lastFetchedKeyRef.current = SEARCH_QUERY;

        const match = res.places?.[0];
        const coords = extractCoords(match?.location);
        if (match && coords) {
          setResolved({
            lat: coords.lat,
            lng: coords.lng,
            displayName: match.displayName || BUSINESS_INFO.name,
            formattedAddress:
              match.formattedAddress ||
              `${BUSINESS_INFO.addressLine1}, ${BUSINESS_INFO.addressLine2}, ${BUSINESS_INFO.addressLine3}`,
            googleMapsURI: match.googleMapsURI || BUSINESS_INFO.mapsSearchUrl,
          });
          setLookupStatus('verified');
          map.panTo(coords);
          map.setZoom(15);
        } else {
          setLookupStatus('fallback');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedKeyRef.current = SEARCH_QUERY;
        setLookupStatus('fallback');
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    void runLookup();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: resolved.lat, lng: resolved.lng }}
        title={resolved.displayName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#1e4d3b" borderColor="#111613" glyphColor="#ffffff" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => setInfoOpen(false)}
          headerContent={
            <span className="font-semibold text-ink text-sm">{resolved.displayName}</span>
          }
        >
          <div className="text-xs text-ink-secondary leading-relaxed max-w-[230px] pt-1">
            <p>{resolved.formattedAddress}</p>
            <p className="mt-1 tabular-nums text-ink font-medium">{BUSINESS_INFO.phoneIntl}</p>
            <a
              href={resolved.googleMapsURI || BUSINESS_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-medium text-forest hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {lookupStatus === 'fallback' && (
              <p className="mt-1.5 text-[11px] text-ink-muted">
                Centered on Madhuban / Shikharji area.
              </p>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function GoogleMapEmbed() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="h-[380px] w-full rounded-xl border border-hairline bg-surface flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-forest mb-3" strokeWidth={1.5} />
        <h3 className="font-display text-xl font-semibold text-ink">
          {BUSINESS_INFO.name} — Madhuban
        </h3>
        <p className="mt-2 text-sm text-ink-secondary max-w-md">
          {BUSINESS_INFO.fullAddress}. Interactive map tiles require a configured Google Maps
          key.
        </p>
        <a
          href={BUSINESS_INFO.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-ink text-white rounded-md hover:bg-forest transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border border-hairline bg-surface">
      <div className="h-[420px] w-full">
        <APIProvider apiKey={apiKey} language="en" region="IN">
          <GoogleMap
            defaultCenter={BUSINESS_INFO.fallbackMapCenter}
            defaultZoom={14}
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            gestureHandling="greedy"
            disableDefaultUI={false}
          >
            <AdinathMapContent />
          </GoogleMap>
        </APIProvider>
      </div>
      <div className="px-5 py-3.5 bg-canvas border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-muted">
        <span>
          {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2},{' '}
          {BUSINESS_INFO.addressLine3}
        </span>
        <a
          href={BUSINESS_INFO.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-forest hover:underline whitespace-nowrap shrink-0"
        >
          <span>Get directions on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
