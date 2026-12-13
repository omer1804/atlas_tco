import React from "react";
import { Minus, Plus } from "lucide-react";

export default function FactoryStepper({ label, value, min, max, onChange }) {
  return (
    <div className="min-w-0 space-y-1.5">
      <p className="text-xs font-medium text-factory-muted">{label}</p>
      <div className="factory-input flex items-center justify-between gap-1 px-1">
        <button type="button" aria-label={`Decrease ${label.toLowerCase()}`} disabled={value <= min}
          onClick={() => onChange(value - 1)} className="factory-step-button">
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono tabular-nums">{value}</span>
        <button type="button" aria-label={`Increase ${label.toLowerCase()}`} disabled={value >= max}
          onClick={() => onChange(value + 1)} className="factory-step-button">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}