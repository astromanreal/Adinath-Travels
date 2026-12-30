import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';
import type { InquiryPrefill } from '../types';

interface ContactPageProps {
  prefill: InquiryPrefill | null;
  onClearPrefill: () => void;
}

interface InquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  vehicle: string;
  passengers: string;
  pickupLocation: string;
  route: string;
  pickupDateTime: string;
  dropoffDateTime: string;
  notes: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  phone: '',
  email: '',
  serviceType: 'Local Shikharji / Madhuban Transfer',
  vehicle: 'Family SUV / MPV (6–7 passengers)',
  passengers: '4',
  pickupLocation: 'Opposite 20 Panthi Kothi Gate, Madhuban',
  route: '',
  pickupDateTime: '',
  dropoffDateTime: '',
  notes: '',
};

interface SubmittedInquiry {
  refId: string;
  summaryText: string;
  whatsappUrl: string;
  submittedAt: string;
}

export function ContactPage({ prefill, onClearPrefill }: ContactPageProps) {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      serviceType: prefill.serviceType || prev.serviceType,
      vehicle: prefill.vehicle || prev.vehicle,
      route: prefill.route || prev.route,
      pickupLocation: prefill.pickupLocation || prev.pickupLocation,
      pickupDateTime: prefill.pickupDateTime || prev.pickupDateTime,
      dropoffDateTime: prefill.dropoffDateTime || prev.dropoffDateTime,
      passengers: prefill.passengers || prev.passengers,
      notes: prefill.notes || prev.notes,
    }));
    setSubmitted(null);
    onClearPrefill();
  }, [prefill, onClearPrefill]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (form.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
      if (!emailOk) {
        nextErrors.email = 'Please enter a valid email address or leave this field blank.';
      }
    }
    if (form.pickupDateTime && form.dropoffDateTime) {
      if (new Date(form.dropoffDateTime).getTime() <= new Date(form.pickupDateTime).getTime()) {
        nextErrors.dropoffDateTime = 'Drop-off time must be after pickup time.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const refId = `AT-${String(Date.now()).slice(-6)}`;
    const lines = [
      `Namaste Adinath Travels,`,
      `Inquiry Ref: ${refId}`,
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Service: ${form.serviceType}`,
      `Vehicle: ${form.vehicle}`,
      `Passengers: ${form.passengers || 'Not specified'}`,
      `Pickup Point: ${form.pickupLocation.trim() || 'To be confirmed'}`,
      form.route.trim() ? `Route / Package: ${form.route.trim()}` : null,
      form.pickupDateTime ? `Pickup Time: ${form.pickupDateTime.replace('T', ' ')}` : null,
      form.dropoffDateTime ? `Drop-off Time: ${form.dropoffDateTime.replace('T', ' ')}` : null,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
    ].filter(Boolean);

    const summaryText = lines.join('\n');
    setSubmitted({
      refId,
      summaryText,
      whatsappUrl: buildWhatsAppUrl(summaryText),
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-16">
      <div className="max-w-3xl pb-10 border-b border-hairline">
        <p className="text-sm font-medium text-forest mb-2">Contact & inquiry</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink tracking-tight leading-tight">
          Reach our desk 24/7 for slot availability and quotes.
        </h1>
        <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
          Send your travel plan using the form below, or call and WhatsApp us directly on{' '}
          <a
            href={BUSINESS_INFO.phoneTel}
            className="font-semibold text-ink tabular-nums underline underline-offset-4"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
          .
        </p>
      </div>

      {/* Main Split: Inquiry Form + Direct Business Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mt-12 items-start">
        {/* Left: Inquiry Form */}
        <section className="lg:col-span-7 bg-canvas border border-hairline rounded-xl p-6 md:p-8">
          {submitted ? (
            <div className="py-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-forest shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Inquiry prepared ({submitted.refId})
                  </h2>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                    Your travel details have been formatted cleanly on {submitted.submittedAt}.
                    As this is a demo website without a live booking server yet, please forward
                    your inquiry directly via WhatsApp or call {BUSINESS_INFO.phoneIntl} to
                    confirm your vehicle slot.
                  </p>
                </div>
              </div>

              <pre className="mt-6 p-4 bg-surface border border-hairline rounded-lg text-xs text-ink-secondary whitespace-pre-wrap font-sans leading-relaxed">
                {submitted.summaryText}
              </pre>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-forest text-white rounded-md hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send inquiry on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium border border-hairline-strong text-ink rounded-md hover:bg-surface transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="text-sm font-medium text-ink-muted hover:text-ink underline underline-offset-4 ml-1 cursor-pointer"
                >
                  Edit details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink tracking-tight">
                  Travel & package inquiry form
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Fields marked * are required. All bookings remain subject to confirmation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-sm font-medium text-ink mb-1.5">
                    Full name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink placeholder:text-ink-muted"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-sm font-medium text-ink mb-1.5">
                    Phone / WhatsApp number *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 98765 43210"
                    className="w-full h-11 px-3.5 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink placeholder:text-ink-muted"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-email" className="block text-sm font-medium text-ink mb-1.5">
                    Email address (optional)
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink placeholder:text-ink-muted"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inq-passengers"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Number of passengers
                  </label>
                  <input
                    id="inq-passengers"
                    type="number"
                    min={1}
                    max={60}
                    value={form.passengers}
                    onChange={(e) => setForm({ ...form, passengers: e.target.value })}
                    className="w-full h-11 px-3.5 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-service"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Service type
                  </label>
                  <select
                    id="inq-service"
                    value={form.serviceType}
                    onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                    className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
                  >
                    <option value="Local Shikharji / Madhuban Transfer">
                      Local Shikharji / Madhuban Transfer
                    </option>
                    <option value="Railway / Airport Pickup & Drop">
                      Railway / Airport Pickup & Drop
                    </option>
                    <option value="Custom Yatra Itinerary">Custom Yatra Itinerary</option>
                    <option value="Outstation One-Way / Round Trip">
                      Outstation One-Way / Round Trip
                    </option>
                    <option value="Group / Sangh Convoy Coordination">
                      Group / Sangh Convoy Coordination
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-vehicle"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Vehicle preference
                  </label>
                  <select
                    id="inq-vehicle"
                    value={form.vehicle}
                    onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                    className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
                  >
                    <option value="Sedan (4 passengers)">Sedan (4 passengers)</option>
                    <option value="Executive & Standard Sedan (Up to 4 passengers)">
                      Executive & Standard Sedan (Up to 4 passengers)
                    </option>
                    <option value="Family SUV / MPV (6–7 passengers)">
                      Family SUV / MPV (6–7 passengers)
                    </option>
                    <option value="Spacious Family SUV / MPV (6–7 passengers)">
                      Spacious Family SUV / MPV (6–7 passengers)
                    </option>
                    <option value="Group Traveller (12–20 passengers)">
                      Group Traveller (12–20 passengers)
                    </option>
                    <option value="Need recommendation">Need recommendation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-pickup-loc"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Pickup point
                  </label>
                  <input
                    id="inq-pickup-loc"
                    type="text"
                    value={form.pickupLocation}
                    onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                    placeholder="Station, airport, or dharamshala"
                    className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink placeholder:text-ink-muted"
                  />
                </div>

                <div>
                  <label htmlFor="inq-route" className="block text-sm font-medium text-ink mb-1.5">
                    Route or destination
                  </label>
                  <input
                    id="inq-route"
                    type="text"
                    value={form.route}
                    onChange={(e) => setForm({ ...form, route: e.target.value })}
                    placeholder="e.g. Parasnath Station, Pawapuri, Ranchi"
                    className="w-full h-11 px-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink placeholder:text-ink-muted"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-pickup-dt"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Pickup date & time
                  </label>
                  <input
                    id="inq-pickup-dt"
                    type="datetime-local"
                    value={form.pickupDateTime}
                    onChange={(e) => setForm({ ...form, pickupDateTime: e.target.value })}
                    className="w-full h-11 px-3.5 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-dropoff-dt"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Drop-off date & time
                  </label>
                  <input
                    id="inq-dropoff-dt"
                    type="datetime-local"
                    value={form.dropoffDateTime}
                    onChange={(e) => setForm({ ...form, dropoffDateTime: e.target.value })}
                    className="w-full h-11 px-3.5 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink"
                  />
                  {errors.dropoffDateTime && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.dropoffDateTime}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="inq-notes" className="block text-sm font-medium text-ink mb-1.5">
                  Additional notes (luggage, train/flight number, senior assistance)
                </label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Share any special timing, luggage, or stopover preferences..."
                  className="w-full p-3.5 text-sm bg-canvas border border-hairline-strong rounded-md text-ink placeholder:text-ink-muted"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-ink text-white rounded-md hover:bg-forest transition-colors cursor-pointer"
              >
                Prepare travel inquiry
              </button>
            </form>
          )}
        </section>

        {/* Right: Direct Actions, Address, Domain Reference & Pending Placeholders */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-surface border border-hairline rounded-xl p-6 md:p-7">
            <p className="text-xs font-medium text-forest mb-1.5">Direct contact</p>
            <h2 className="font-display text-2xl font-semibold text-ink tabular-nums">
              {BUSINESS_INFO.phoneIntl}
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">{BUSINESS_INFO.availability}</p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-ink text-white rounded-md hover:bg-forest transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-forest text-white rounded-md hover:bg-forest-hover transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-hairline space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-forest shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-ink">{BUSINESS_INFO.addressLine1}</p>
                  <p className="text-ink-secondary">
                    {BUSINESS_INFO.addressLine2}, {BUSINESS_INFO.addressLine3}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Star className="w-4 h-4 text-forest fill-forest shrink-0" />
                <p className="text-ink-secondary tabular-nums">
                  {BUSINESS_INFO.rating}/5 rating from {BUSINESS_INFO.reviewCount} Google Maps
                  reviews
                </p>
              </div>
            </div>
          </div>

          {/* Domain Reference Slot & Clearly Labeled Pending Placeholders */}
          <div className="bg-canvas border border-hairline rounded-xl p-6 md:p-7 space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
                <Globe className="w-4 h-4 text-forest" />
                <span>Existing Domain Reference</span>
              </h3>
              <p className="mt-1.5 text-sm font-medium text-ink">
                {BUSINESS_INFO.existingDomain}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                Reference slot reserved for live domain connection after client approval.
              </p>
            </div>

            <div className="pt-4 border-t border-hairline">
              <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
                <Mail className="w-4 h-4 text-forest" />
                <span>Official Email Address</span>
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted italic">
                {BUSINESS_INFO.emailPlaceholder}
              </p>
            </div>

            <div className="pt-4 border-t border-hairline">
              <h3 className="text-sm font-semibold text-ink mb-2.5">
                Social Media Profiles (Pending Confirmation)
              </h3>
              <dl className="divide-y divide-hairline text-sm">
                {BUSINESS_INFO.socials.map((social) => (
                  <div
                    key={social.platform}
                    className="py-2 flex items-center justify-between gap-4"
                  >
                    <dt className="font-medium text-ink">{social.platform}</dt>
                    <dd className="text-xs text-ink-muted text-right">{social.status}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>
      </div>

      {/* Embedded Interactive Google Map Section */}
      <section className="mt-16 pt-12 border-t border-hairline">
        <div className="mb-6">
          <p className="text-sm font-medium text-forest mb-1.5">Location map</p>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
            Find Adinath Travels in Madhuban
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Located opposite 20 Panthi Kothi Gate in Shikharji, Madhuban, Giridih, Jharkhand
            825329.
          </p>
        </div>
        <GoogleMapEmbed />
      </section>
    </div>
  );
}
