import { useMemo, useState } from 'react';
import { ArrowRight, Check, Pencil, RotateCcw } from 'lucide-react';
import type { InquiryPrefill, PageId, PricingGuideData } from '../types';

interface PricingPageProps {
  data: PricingGuideData;
  onSave: (next: PricingGuideData) => void;
  onReset: () => void;
  onNavigate: (page: PageId, prefill?: InquiryPrefill) => void;
}

export function PricingPage({ data, onSave, onReset, onNavigate }: PricingPageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<PricingGuideData>(data);
  const [savedNotice, setSavedNotice] = useState(false);

  // Interactive Indicative Trip Estimator state
  const [estRowId, setEstRowId] = useState(data.rows[0]?.id || 'sedan');
  const [estKm, setEstKm] = useState('120');
  const [estDays, setEstDays] = useState('1');
  const [estWaitHrs, setEstWaitHrs] = useState('0');

  const activeEstRow = data.rows.find((row) => row.id === estRowId) || data.rows[0];

  const estimateTotal = useMemo(() => {
    const km = Math.max(0, Number(estKm) || 0);
    const days = Math.max(1, Number(estDays) || 1);
    const wait = Math.max(0, Number(estWaitHrs) || 0);
    const distanceCost = km * (activeEstRow?.perKmRate || 0);
    const driverCost = days * (activeEstRow?.driverAllowance || 0);
    const waitCost = wait * (activeEstRow?.waitingCharge || 0);
    return {
      distanceCost,
      driverCost,
      waitCost,
      subtotal: distanceCost + driverCost + waitCost,
    };
  }, [estKm, estDays, estWaitHrs, activeEstRow]);

  const startEditing = () => {
    setDraft(data);
    setSavedNotice(false);
    setIsEditing(true);
  };

  const handleSave = () => {
    const stamped: PricingGuideData = {
      ...draft,
      lastUpdated: `Updated locally on ${new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}`,
    };
    onSave(stamped);
    setIsEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    onReset();
    setIsEditing(false);
    setSavedNotice(false);
  };

  const updateRowField = (
    index: number,
    field: keyof PricingGuideData['rows'][number],
    value: string | number
  ) => {
    setDraft((prev) => {
      const nextRows = prev.rows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      );
      return { ...prev, rows: nextRows };
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-16">
      {/* Header & Client Edit Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-forest mb-2">
            Pricing guide · Subject to confirmation
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink tracking-tight leading-tight">
            Indicative rates & editable fare notes.
          </h1>
          <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
            Use this guide to preview typical rate structures. As a client-ready demo, every
            per-kilometre figure and billing note can be edited directly below and saved in your
            browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!isEditing ? (
            <button
              type="button"
              onClick={startEditing}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-hairline-strong text-ink rounded-md hover:bg-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
              <span>Edit pricing notes</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-forest text-white rounded-md hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save changes</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Prominent Confirmation Disclaimer */}
      <div className="mt-8 p-5 md:p-6 bg-amber-soft border border-[#e7d8b9] rounded-lg">
        <p className="text-sm font-semibold text-amber-ink">{data.disclaimerHeading}</p>
        {!isEditing ? (
          <p className="mt-1.5 text-sm text-amber-ink/90 leading-relaxed">
            {data.disclaimerNote}
          </p>
        ) : (
          <textarea
            value={draft.disclaimerNote}
            onChange={(e) => setDraft({ ...draft, disclaimerNote: e.target.value })}
            rows={2}
            aria-label="Edit disclaimer note"
            className="mt-2 w-full p-3 text-sm bg-canvas border border-[#d6c299] rounded-md text-ink"
          />
        )}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-amber-ink/80">
          <span>Status: {data.lastUpdated}</span>
          {savedNotice && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-forest">Changes saved locally</span>
            </>
          )}
        </div>
      </div>

      {/* Indicative Rate Matrix Table */}
      <section className="mt-12">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight mb-6">
          Indicative vehicle rate table
        </h2>
        <div className="overflow-x-auto border border-hairline rounded-xl bg-canvas">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-hairline bg-surface text-xs font-semibold text-ink-secondary">
                <th className="py-4 px-5">Vehicle category</th>
                <th className="py-4 px-5">Per-km rate (indicative)</th>
                <th className="py-4 px-5">Driver allowance</th>
                <th className="py-4 px-5">Tolls & parking</th>
                <th className="py-4 px-5">Waiting charges</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline text-sm">
              {(isEditing ? draft.rows : data.rows).map((row, idx) => (
                <tr key={row.id} className="align-top">
                  <td className="py-5 px-5 font-semibold text-ink">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={row.vehicleClass}
                          onChange={(e) => updateRowField(idx, 'vehicleClass', e.target.value)}
                          className="w-full px-2.5 py-1.5 text-sm border border-hairline-strong rounded-md"
                        />
                        <input
                          type="text"
                          value={row.minDailyKm}
                          onChange={(e) => updateRowField(idx, 'minDailyKm', e.target.value)}
                          placeholder="Min daily km"
                          className="w-full px-2.5 py-1.5 text-xs font-normal border border-hairline-strong rounded-md"
                        />
                      </div>
                    ) : (
                      <>
                        <p>{row.vehicleClass}</p>
                        <p className="mt-1 text-xs font-normal text-ink-muted tabular-nums">
                          {row.minDailyKm}
                        </p>
                      </>
                    )}
                  </td>
                  <td className="py-5 px-5 tabular-nums">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="number"
                          min={0}
                          value={row.perKmRate}
                          onChange={(e) =>
                            updateRowField(idx, 'perKmRate', Number(e.target.value) || 0)
                          }
                          className="w-28 px-2.5 py-1.5 text-sm border border-hairline-strong rounded-md"
                        />
                        <input
                          type="text"
                          value={row.perKmNote}
                          onChange={(e) => updateRowField(idx, 'perKmNote', e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs border border-hairline-strong rounded-md"
                        />
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-ink">₹{row.perKmRate} / km</p>
                        <p className="mt-1 text-xs text-ink-muted">{row.perKmNote}</p>
                      </>
                    )}
                  </td>
                  <td className="py-5 px-5 tabular-nums">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="number"
                          min={0}
                          value={row.driverAllowance}
                          onChange={(e) =>
                            updateRowField(idx, 'driverAllowance', Number(e.target.value) || 0)
                          }
                          className="w-28 px-2.5 py-1.5 text-sm border border-hairline-strong rounded-md"
                        />
                        <input
                          type="text"
                          value={row.driverAllowanceNote}
                          onChange={(e) =>
                            updateRowField(idx, 'driverAllowanceNote', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-hairline-strong rounded-md"
                        />
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-ink">₹{row.driverAllowance} / day</p>
                        <p className="mt-1 text-xs text-ink-muted">{row.driverAllowanceNote}</p>
                      </>
                    )}
                  </td>
                  <td className="py-5 px-5">
                    {isEditing ? (
                      <textarea
                        rows={2}
                        value={row.tollNote}
                        onChange={(e) => updateRowField(idx, 'tollNote', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs border border-hairline-strong rounded-md"
                      />
                    ) : (
                      <p className="text-ink-secondary">{row.tollNote}</p>
                    )}
                  </td>
                  <td className="py-5 px-5 tabular-nums">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="number"
                          min={0}
                          value={row.waitingCharge}
                          onChange={(e) =>
                            updateRowField(idx, 'waitingCharge', Number(e.target.value) || 0)
                          }
                          className="w-28 px-2.5 py-1.5 text-sm border border-hairline-strong rounded-md"
                        />
                        <input
                          type="text"
                          value={row.waitingChargeNote}
                          onChange={(e) =>
                            updateRowField(idx, 'waitingChargeNote', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-hairline-strong rounded-md"
                        />
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-ink">₹{row.waitingCharge} / hr</p>
                        <p className="mt-1 text-xs text-ink-muted">{row.waitingChargeNote}</p>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Editable Explanatory Notes */}
      <section className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { key: 'perKmSummary' as const, label: 'Per-kilometre rate notes' },
          { key: 'driverAllowanceSummary' as const, label: 'Driver allowance notes' },
          { key: 'tollSummary' as const, label: 'Tolls, parking & permit notes' },
          { key: 'waitingSummary' as const, label: 'Waiting charge notes' },
        ].map((item) => (
          <div key={item.key} className="pb-6 border-b border-hairline">
            <h3 className="text-base font-semibold text-ink mb-2">{item.label}</h3>
            {isEditing ? (
              <textarea
                rows={3}
                value={draft.generalNotes[item.key]}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    generalNotes: {
                      ...draft.generalNotes,
                      [item.key]: e.target.value,
                    },
                  })
                }
                className="w-full p-3 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
              />
            ) : (
              <p className="text-sm text-ink-secondary leading-relaxed">
                {data.generalNotes[item.key]}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* Interactive Indicative Trip Estimator */}
      <section className="mt-16 bg-surface border border-hairline rounded-xl p-6 md:p-9">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <div className="flex-1">
            <p className="text-xs font-medium text-forest mb-1.5">Indicative estimator</p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
              Preview a rough trip estimate
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Uses the live per-km, driver allowance, and waiting rates shown above. Excludes
              tolls, parking, and state permits at actuals.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div>
                <label
                  htmlFor="est-vehicle"
                  className="block text-xs font-medium text-ink-secondary mb-1.5"
                >
                  Vehicle class
                </label>
                <select
                  id="est-vehicle"
                  value={estRowId}
                  onChange={(e) => setEstRowId(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
                >
                  {data.rows.map((row) => (
                    <option key={row.id} value={row.id}>
                      {row.vehicleClass}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="est-km"
                  className="block text-xs font-medium text-ink-secondary mb-1.5"
                >
                  Estimated distance (km)
                </label>
                <input
                  id="est-km"
                  type="number"
                  min={0}
                  value={estKm}
                  onChange={(e) => setEstKm(e.target.value)}
                  className="w-full h-11 px-3 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="est-days"
                  className="block text-xs font-medium text-ink-secondary mb-1.5"
                >
                  Trip days
                </label>
                <input
                  id="est-days"
                  type="number"
                  min={1}
                  value={estDays}
                  onChange={(e) => setEstDays(e.target.value)}
                  className="w-full h-11 px-3 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="est-wait"
                  className="block text-xs font-medium text-ink-secondary mb-1.5"
                >
                  Extra waiting hours
                </label>
                <input
                  id="est-wait"
                  type="number"
                  min={0}
                  value={estWaitHrs}
                  onChange={(e) => setEstWaitHrs(e.target.value)}
                  className="w-full h-11 px-3 text-sm tabular-nums bg-canvas border border-hairline-strong rounded-md text-ink"
                />
              </div>
            </div>
          </div>

          <div className="lg:w-80 bg-canvas border border-hairline rounded-lg p-6 shrink-0">
            <p className="text-xs font-medium text-ink-muted">Indicative subtotal (excl. tolls)</p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink tabular-nums">
              ₹{estimateTotal.subtotal.toLocaleString('en-IN')}
            </p>
            <dl className="mt-4 pt-4 border-t border-hairline space-y-2 text-xs text-ink-secondary tabular-nums">
              <div className="flex justify-between">
                <dt>Distance charge</dt>
                <dd>₹{estimateTotal.distanceCost.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Driver allowance</dt>
                <dd>₹{estimateTotal.driverCost.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Waiting charge</dt>
                <dd>₹{estimateTotal.waitCost.toLocaleString('en-IN')}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-ink-muted leading-relaxed">
              Subject to confirmation on call or WhatsApp before departure.
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate('contact', {
                  vehicle: activeEstRow?.vehicleClass,
                  notes: `Indicative estimator reference: ~${estKm} km, ${estDays} day(s), ${estWaitHrs} extra waiting hr(s). Indicative subtotal ₹${estimateTotal.subtotal.toLocaleString('en-IN')} excl. tolls. Please confirm final fare.`,
                })
              }
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-ink text-white rounded-md hover:bg-forest transition-colors cursor-pointer"
            >
              <span>Confirm quote via inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
