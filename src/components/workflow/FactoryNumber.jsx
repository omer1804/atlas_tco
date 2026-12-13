import React, { useState } from "react";

export default function FactoryNumber({ label, value, onChange, min, max, step = 1 }) {
  const [draft, setDraft] = useState(null);
  return (
    <label className="flex min-w-0 flex-col gap-1.5 text-xs font-medium text-factory-muted">
      {label}
      <input
        type="number" className="factory-input w-full font-mono tabular-nums" value={draft ?? value}
        min={min} max={max} step={step}
        onChange={(event) => {
          const number = event.target.valueAsNumber;
          setDraft(event.target.value);
          if (Number.isFinite(number) && number >= min && number <= max) onChange(number);
        }}
        onBlur={(event) => {
          const number = event.target.valueAsNumber;
          if (Number.isFinite(number)) onChange(Math.min(max, Math.max(min, number)));
          setDraft(null);
        }}
        onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }}
      />
    </label>
  );
}