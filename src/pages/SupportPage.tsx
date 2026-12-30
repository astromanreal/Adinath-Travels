import { useState } from 'react';
import { Check, Pencil, RotateCcw } from 'lucide-react';
import { ScheduleSelector } from '../components/ScheduleSelector';
import { AMENITIES_LIST } from '../data/siteData';
import type { CoordinationTimingData, InquiryPrefill, PageId } from '../types';

interface SupportPageProps {
  timingData: CoordinationTimingData;
  onSaveTiming: (next: CoordinationTimingData) => void;
  onResetTiming: () => void;
  onNavigate: (page: PageId, prefill?: InquiryPrefill) => void;
}

export function SupportPage({
  timingData,
  onSaveTiming,
  onResetTiming,
  onNavigate,
}: SupportPageProps) {
  const [editingNote, setEditingNote] = useState(false);
  const [draft, setDraft] = useState<CoordinationTimingData>(timingData);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleEditStart = () => {
    setDraft(timingData);
    setEditingNote(true);
    setSavedNotice(false);
  };

  const handleSave = () => {
    onSaveTiming({
      ...draft,
      lastUpdated: `Updated locally on ${new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}`,
    });
    setEditingNote(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-16">
      <div className="max-w-3xl pb-10 border-b border-hairline">
        <p className="text-sm font-medium text-forest mb-2">Amenities & support</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink tracking-tight leading-tight">
          Thoughtful support across every stage of your pilgrimage.
        </h1>
        <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
          From late-night train arrivals to multi-day family itineraries, Adinath Travels
          coordinates practical details so you can focus on your visit.
        </p>
      </div>

      {/* Six Amenities Pillars */}
      <section className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
        {AMENITIES_LIST.map((amenity, index) => (
          <div key={amenity.title} className="pt-5 border-t border-hairline">
            <p className="text-xs font-medium text-forest tabular-nums mb-2">
              {String(index + 1).padStart(2, '0')}.
            </p>
            <h2 className="text-lg font-semibold text-ink">{amenity.title}</h2>
            <p className="mt-2.5 text-sm md:text-base text-ink-secondary leading-relaxed">
              {amenity.description}
            </p>
          </div>
        ))}
      </section>

      {/* Dynamic Pickup & Drop-off Date/Time Selector */}
      <section className="mt-6">
        <ScheduleSelector
          defaultPickupPoint={timingData.defaultPickupPoint}
          onCarryToInquiry={(prefill) => onNavigate('contact', prefill)}
        />
      </section>

      {/* Editable Coordination Timing Notes for Client Demo */}
      <section className="mt-14 bg-surface border border-hairline rounded-xl p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-hairline">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink tracking-tight">
              Coordination timing notes
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              {timingData.lastUpdated}
              {savedNotice ? ' · Changes saved locally' : ''}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {!editingNote ? (
              <button
                type="button"
                onClick={handleEditStart}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-canvas border border-hairline-strong text-ink rounded-md hover:bg-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
                <span>Adjust notes</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setEditingNote(false)}
                  className="px-3 py-2 text-sm font-medium text-ink-secondary hover:text-ink cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-forest text-white rounded-md hover:bg-forest-hover cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Save</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                onResetTiming();
                setEditingNote(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-ink-muted hover:text-ink cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <p className="text-sm font-semibold text-ink mb-2">Dispatch availability note</p>
            {editingNote ? (
              <textarea
                rows={3}
                value={draft.dispatchNote}
                onChange={(e) => setDraft({ ...draft, dispatchNote: e.target.value })}
                className="w-full p-3 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
              />
            ) : (
              <p className="text-sm text-ink-secondary leading-relaxed">
                {timingData.dispatchNote}
              </p>
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-ink mb-2">Arrival buffer guidance</p>
            {editingNote ? (
              <textarea
                rows={3}
                value={draft.bufferNotice}
                onChange={(e) => setDraft({ ...draft, bufferNotice: e.target.value })}
                className="w-full p-3 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
              />
            ) : (
              <p className="text-sm text-ink-secondary leading-relaxed">
                {timingData.bufferNotice}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
