import React from "react";
import { Minus, Plus, Zap } from "lucide-react";

export default function FactoryStepper({ label, icon: Icon, value, min, max, zeroLabel, onChange }) {
  return (
    <div role="group" aria-label={label} className="min-w-0 space-y-1.5">
      <p className="flex items-center gap-1.5 text-xs font-semibold">
        <Icon className="h-3.5 w-3.5 shrink-0 text-factory-tech" aria-hidden="true" />{label}
      </p>
      <div className="factory-input flex items-center justify-between gap-0.5 px-1">
        <button type="button" aria-label={`Decrease ${label.toLowerCase()}`} disabled={value <= min}
          onClick={() => onChange(value - 1)} className="factory-step-button">
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="flex items-center gap-1 font-sans text-base font-semibold tabular-nums" aria-live="polite">
          {value === 0 && zeroLabel
            ? <><Zap className="h-3.5 w-3.5 shrink-0 text-factory-tech" aria-hidden="true" /><span className="text-sm">{zeroLabel}</span></>
            : value}
        </span>
        <button type="button" aria-label={`Increase ${label.toLowerCase()}`} disabled={value >= max}
          onClick={() => onChange(value + 1)} className="factory-step-button">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}