import { useMemo, useState } from 'react';
import { ArrowRight, CalendarClock, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData';
import type { InquiryPrefill } from '../types';

interface ScheduleSelectorProps {
  defaultPickupPoint: string;
  onCarryToInquiry: (prefill: InquiryPrefill) => void;
}

const PICKUP_PRESETS = [
  'Opposite 20 Panthi Kothi Gate, Madhuban',
  'Parasnath Railway Station',
  'Giridih Town / Station',
  'Deoghar Airport',
  'Ranchi Airport',
  'Custom pickup location',
];

function formatDateInput(offsetDays: number, hour: string): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}T${hour}`;
}

export function ScheduleSelector({
  defaultPickupPoint,
  onCarryToInquiry,
}: ScheduleSelectorProps) {
  const [pickupPoint, setPickupPoint] = useState<string>(defaultPickupPoint);
  const [customPickup, setCustomPickup] = useState<string>('');
  const [pickupDateTime, setPickupDateTime] = useState<string>(() =>
    formatDateInput(1, '06:00')
  );
  const [dropoffDateTime, setDropoffDateTime] = useState<string>(() =>
    formatDateInput(2, '18:00')
  );
  const [vehicle, setVehicle] = useState<string>('Family SUV / MPV (6–7 passengers)');
  const [passengers, setPassengers] = useState<string>('4');

  const resolvedPickup =
    pickupPoint === 'Custom pickup location'
      ? customPickup.trim() || 'Madhuban (custom address to confirm)'
      : pickupPoint;

  const durationAnalysis = useMemo(() => {
    const start = new Date(pickupDateTime);
    const end = new Date(dropoffDateTime);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return { valid: false, message: 'Select valid pickup and drop-off date and time values.' };
    }
    const diffMs = end.getTime() - start.getTime();
    if (diffMs <= 0) {
      return {
        valid: false,
        message: 'Drop-off time must be later than the selected pickup time.',
      };
    }
    const totalHours = Math.round(diffMs / (1000 * 60 * 60));
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    const parts: string[] = [];
    if (days > 0) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
    if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'hr' : 'hrs'}`);
    return {
      valid: true,
      message: parts.length ? parts.join(' ') : 'Under 1 hour',
    };
  }, [pickupDateTime, dropoffDateTime]);

  const handleCarry = () => {
    onCarryToInquiry({
      serviceType: 'Custom Yatra Itinerary',
      vehicle,
      pickupLocation: resolvedPickup,
      pickupDateTime,
      dropoffDateTime,
      passengers,
      notes: durationAnalysis.valid
        ? `Estimated window: ${durationAnalysis.message}. Please confirm availability and final fare.`
        : undefined,
    });
  };

  const whatsappMessage = `Namaste Adinath Travels, I would like to check availability:\nPickup: ${resolvedPickup}\nPickup time: ${pickupDateTime.replace('T', ' ')}\nDrop-off time: ${dropoffDateTime.replace('T', ' ')}\nVehicle: ${vehicle}\nPassengers: ${passengers}`;

  return (
    <div className="bg-canvas border border-hairline rounded-xl p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-hairline">
        <div>
          <p className="text-xs font-medium text-forest mb-1.5">Interactive timing tool</p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
            Pickup & drop-off schedule selector
          </h3>
        </div>
        <div className="flex items-center gap-2 text-sm text-ink-secondary tabular-nums">
          <CalendarClock className="w-4 h-4 text-forest shrink-0" />
          <span>24/7 dispatch · Flexible timings</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        <div className="lg:col-span-2">
          <label
            htmlFor="schedule-pickup-preset"
            className="block text-sm font-medium text-ink mb-2"
          >
            Pickup location
          </label>
          <select
            id="schedule-pickup-preset"
            value={pickupPoint}
            onChange={(e) => setPickupPoint(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink focus:border-forest"
          >
            {PICKUP_PRESETS.map((preset) => (
              <option key={preset} value={preset}>
                {preset}
              </option>
            ))}
          </select>
          {pickupPoint === 'Custom pickup location' && (
            <input
              type="text"
              value={customPickup}
              onChange={(e) => setCustomPickup(e.target.value)}
              placeholder="Enter hotel, dharamshala, or landmark"
              className="mt-2.5 w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink placeholder:text-ink-muted focus:border-forest"
            />
          )}
        </div>

        <div>
          <label
            htmlFor="schedule-passengers"
            className="block text-sm font-medium text-ink mb-2"
          >
            Passengers
          </label>
          <input
            id="schedule-passengers"
            type="number"
            min={1}
            max={40}
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="w-full h-11 px-3.5 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink focus:border-forest"
          />
        </div>

        <div>
          <label
            htmlFor="schedule-pickup-dt"
            className="block text-sm font-medium text-ink mb-2"
          >
            Pickup date & time
          </label>
          <input
            id="schedule-pickup-dt"
            type="datetime-local"
            value={pickupDateTime}
            onChange={(e) => setPickupDateTime(e.target.value)}
            className="w-full h-11 px-3.5 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink focus:border-forest"
          />
        </div>

        <div>
          <label
            htmlFor="schedule-dropoff-dt"
            className="block text-sm font-medium text-ink mb-2"
          >
            Drop-off date & time
          </label>
          <input
            id="schedule-dropoff-dt"
            type="datetime-local"
            value={dropoffDateTime}
            onChange={(e) => setDropoffDateTime(e.target.value)}
            className="w-full h-11 px-3.5 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink focus:border-forest"
          />
        </div>

        <div>
          <label
            htmlFor="schedule-vehicle"
            className="block text-sm font-medium text-ink mb-2"
          >
            Preferred vehicle
          </label>
          <select
            id="schedule-vehicle"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink focus:border-forest"
          >
            <option value="Sedan (4 passengers)">Sedan (4 passengers)</option>
            <option value="Family SUV / MPV (6–7 passengers)">
              Family SUV / MPV (6–7 passengers)
            </option>
            <option value="Group Traveller (12–20 passengers)">
              Group Traveller (12–20 passengers)
            </option>
            <option value="Need recommendation">Need recommendation</option>
          </select>
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-hairline flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="text-sm">
          {durationAnalysis.valid ? (
            <p className="text-ink-secondary">
              Planned travel window:{' '}
              <span className="font-semibold text-ink tabular-nums">
                {durationAnalysis.message}
              </span>{' '}
              · Slot subject to confirmation.
            </p>
          ) : (
            <p className="text-red-700 font-medium" role="alert">
              {durationAnalysis.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!durationAnalysis.valid}
            onClick={handleCarry}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-forest text-white rounded-md hover:bg-forest-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Carry timing to inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium border border-hairline-strong text-ink rounded-md hover:bg-surface transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-forest" />
            <span>Share on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
