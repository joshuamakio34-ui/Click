import React, { useState } from 'react';
import { CheckSquare, Printer, Ruler, Square } from 'lucide-react';
import { Sport } from '../types';
import { FieldDiagramSVG } from '../components/FieldDiagrams';

interface FieldsPageProps {
  sports: Sport[];
  initialSportId?: string;
  onPrintFieldGuide: (sport: Sport) => void;
}

export const FieldsPage: React.FC<FieldsPageProps> = ({
  sports,
  initialSportId,
  onPrintFieldGuide,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    initialSportId && sports.some((s) => s.id === initialSportId)
      ? initialSportId
      : sports[0]?.id || 'football'
  );
  const [checkedMaterials, setCheckedMaterials] = useState<Record<string, boolean>>({});

  const activeSport = sports.find((s) => s.id === selectedId) || sports[0];

  const toggleMaterial = (key: string) => {
    setCheckedMaterials((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!activeSport) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        No sports available for field guides.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Fields & Court Marking Guides</h2>
          <p className="text-sm text-slate-600">
            Scaled SVG diagrams with measurements, materials checklist, and step-by-step marking instructions.
          </p>
        </div>

        <button
          onClick={() => onPrintFieldGuide(activeSport)}
          className="min-h-[44px] rounded-xl bg-amber-400 px-4 py-2 text-sm font-bold text-emerald-950 hover:bg-amber-300 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap self-start"
        >
          <Printer className="h-4 w-4" />
          Print Marking Guide
        </button>
      </div>

      {/* Sport Field Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {sports.map((sp) => (
          <button
            key={sp.id}
            onClick={() => setSelectedId(sp.id)}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSport.id === sp.id
                ? 'bg-emerald-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {sp.name}
          </button>
        ))}
      </div>

      {/* Main Diagram & Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{activeSport.name} Layout</h3>
            <p className="text-xs text-slate-600 font-mono mt-0.5 flex items-center gap-1.5">
              <Ruler className="h-3.5 w-3.5 text-emerald-800 shrink-0" />
              {activeSport.fieldDimensions}
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <FieldDiagramSVG type={activeSport.diagramType} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-slate-100">
          {/* Interactive Materials Checklist */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">Materials Needed</h4>
            <p className="text-xs text-slate-500">Tap items to check off before heading to the pitch.</p>
            <div className="space-y-2">
              {activeSport.markingMaterials.map((mat, idx) => {
                const key = `${activeSport.id}-${idx}`;
                const checked = !!checkedMaterials[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleMaterial(key)}
                    className={`w-full min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950 line-through'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-4 w-4 text-emerald-700 shrink-0" />
                    ) : (
                      <Square className="h-4 w-4 text-slate-400 shrink-0" />
                    )}
                    <span>{mat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Guide */}
          <div className="lg:col-span-8 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">Step-by-Step Marking Instructions</h4>
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950">
              <strong>3-4-5 Corner Squaring Tip:</strong> To get an exact 90-degree corner on grass, measure 3m (or 6m / 12m) along the touchline, 4m (or 8m / 16m) along the endline, and adjust until the diagonal is exactly 5m (or 10m / 20m).
            </div>
            <ol className="space-y-2.5">
              {activeSport.markingSteps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm text-slate-800"
                >
                  <span className="h-6 w-6 rounded-lg bg-emerald-900 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
