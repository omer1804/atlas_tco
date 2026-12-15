import React from "react";

export default function ModelSelector({ models, value, disabled, onChange }) {
  if (models.length < 2) return null;
  return (
    <div role="group" aria-label="Printer model" className="flex flex-wrap items-center gap-1">
      {models.map((model) => (
        <button key={model.id} type="button" aria-pressed={value === model.id} disabled={disabled}
          onClick={() => onChange(model.id)}
          className="factory-station rounded-sm border border-factory-border px-1.5 py-0.5 text-[11px] font-semibold leading-tight focus-visible:outline focus-visible:outline-1 focus-visible:outline-factory-mint disabled:cursor-not-allowed disabled:opacity-50">
          {model.name}
        </button>
      ))}
    </div>
  );
}