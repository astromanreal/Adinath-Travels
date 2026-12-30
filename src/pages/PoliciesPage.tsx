import { useState } from 'react';
import { Check, Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { PoliciesData, PolicyRule } from '../types';

interface PoliciesPageProps {
  data: PoliciesData;
  onSave: (next: PoliciesData) => void;
  onReset: () => void;
}

export function PoliciesPage({ data, onSave, onReset }: PoliciesPageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<PoliciesData>(data);
  const [savedNotice, setSavedNotice] = useState(false);

  const startEditing = () => {
    setDraft(data);
    setSavedNotice(false);
    setIsEditing(true);
  };

  const handleSave = () => {
    const cleanedRules = draft.rules.filter(
      (rule) => rule.title.trim().length > 0 || rule.details.trim().length > 0
    );
    onSave({
      ...draft,
      rules: cleanedRules,
      lastUpdated: `Updated locally on ${new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}`,
    });
    setIsEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleUpdateRule = (index: number, field: keyof PolicyRule, value: string) => {
    setDraft((prev) => ({
      ...prev,
      rules: prev.rules.map((rule, i) =>
        i === index ? { ...rule, [field]: value } : rule
      ),
    }));
  };

  const handleAddRule = () => {
    const nextRule: PolicyRule = {
      id: `custom-${Date.now()}`,
      title: 'Additional Travel Term',
      summary: 'Short summary for travelers.',
      details: 'Add exact policy guidance here.',
    };
    setDraft((prev) => ({ ...prev, rules: [...prev.rules, nextRule] }));
  };

  const handleRemoveRule = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      rules: prev.rules.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-forest mb-2">Policies & basic rules</p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink tracking-tight leading-tight">
            Clear terms for smooth coordination.
          </h1>
          {isEditing ? (
            <textarea
              rows={2}
              value={draft.introNote}
              onChange={(e) => setDraft({ ...draft, introNote: e.target.value })}
              className="mt-4 w-full p-3 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
            />
          ) : (
            <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
              {data.introNote}
            </p>
          )}
          <p className="mt-3 text-xs text-ink-muted">
            {data.lastUpdated}
            {savedNotice ? ' · Changes saved locally' : ''}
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
              <span>Edit terms</span>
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
                <span>Save terms</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => {
              onReset();
              setIsEditing(false);
            }}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Rules List */}
      <div className="divide-y divide-hairline border-b border-hairline">
        {(isEditing ? draft.rules : data.rules).map((rule, index) => (
          <section
            key={rule.id}
            className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-forest tabular-nums mb-1.5">
                {String(index + 1).padStart(2, '0')}.
              </p>
              {isEditing ? (
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={rule.title}
                    onChange={(e) => handleUpdateRule(index, 'title', e.target.value)}
                    placeholder="Rule heading"
                    className="w-full px-3 py-2 text-base font-semibold bg-canvas border border-hairline-strong rounded-md text-ink"
                  />
                  <input
                    type="text"
                    value={rule.summary}
                    onChange={(e) => handleUpdateRule(index, 'summary', e.target.value)}
                    placeholder="Brief one-line summary"
                    className="w-full px-3 py-2 text-sm bg-canvas border border-hairline-strong rounded-md text-ink"
                  />
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-semibold text-ink tracking-tight">
                    {rule.title}
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted">{rule.summary}</p>
                </>
              )}
            </div>

            <div className="lg:col-span-8 flex flex-col justify-between">
              {isEditing ? (
                <div className="space-y-3">
                  <textarea
                    rows={4}
                    value={rule.details}
                    onChange={(e) => handleUpdateRule(index, 'details', e.target.value)}
                    placeholder="Full policy details"
                    className="w-full p-3 text-sm bg-canvas border border-hairline-strong rounded-md text-ink leading-relaxed"
                  />
                  {draft.rules.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveRule(index)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove rule</span>
                    </button>
                  )}
                </div>
              ) : (
                <p className="text-base text-ink-secondary leading-relaxed max-w-3xl">
                  {rule.details}
                </p>
              )}
            </div>
          </section>
        ))}
      </div>

      {isEditing && (
        <div className="mt-6">
          <button
            type="button"
            onClick={handleAddRule}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-hairline-strong text-ink rounded-md hover:bg-surface transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add policy rule</span>
          </button>
        </div>
      )}
    </div>
  );
}
