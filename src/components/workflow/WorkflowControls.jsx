import React from "react";
import { Check, Pause, Play, RotateCcw } from "lucide-react";
import FactoryNumber from "@/components/workflow/FactoryNumber";
import { formatShiftTime } from "@/components/workflow/productionModel";

const PHASES = {
  ready: ["Ready", "Start shift", Play], running: ["Running", "Pause", Pause],
  paused: ["Paused", "Resume", Play], complete: ["Complete", "Shift complete", Check],
};

export default function WorkflowControls({ hours, onHours, wage, onWage, simulation }) {
  const { run, duration, speed, setSpeed, toggleRun, resetRun } = simulation;
  const [status, action, Icon] = PHASES[run.phase];
  return (
    <section aria-label="Shift controls" className="grid items-center gap-x-6 gap-y-4 rounded-sm border border-factory-border bg-factory-surface px-4 py-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_auto] sm:px-5">
      <fieldset aria-label="Shift assumptions" disabled={run.phase !== "ready"} className="grid grid-cols-2 gap-3">
        <FactoryNumber label="Shift hours" value={hours} onChange={onHours} min={0.25} max={24} step={0.25} />
        <FactoryNumber label="Labor per hour (USD)" value={wage} onChange={onWage} min={0} max={1000} step={0.5} />
      </fieldset>
      <div className="min-w-0 space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-factory-muted">Shift progress</span>
          <span className="flex items-center gap-1.5 font-mono uppercase tracking-wide text-factory-mint"><i className="h-1.5 w-1.5 bg-current" aria-hidden="true" />{status}</span>
        </div>
        <progress aria-label="Shift progress" value={run.elapsed} max={duration} className="factory-progress" />
        <p className="font-mono text-[11px] tabular-nums text-factory-muted"><span className="text-factory-ink">{formatShiftTime(run.elapsed)}</span> / {formatShiftTime(duration)}</p>
      </div>
      <div className="flex flex-wrap items-end gap-2 sm:col-span-2 lg:col-span-1">
        <label className="flex flex-col gap-1.5 text-xs font-medium text-factory-muted">
          Speed
          <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="factory-input font-mono">
            <option value={60}>60×</option><option value={300}>300×</option><option value={1200}>1200×</option>
          </select>
        </label>
        <button type="button" onClick={toggleRun} disabled={run.phase === "complete"} className="factory-button border-factory-mint bg-factory-mint font-semibold text-factory-base hover:bg-factory-mint/90">
          <Icon className="h-4 w-4" />{action}
        </button>
        <button type="button" onClick={resetRun} disabled={run.phase === "ready"} className="factory-button border-factory-border bg-factory-deck hover:border-factory-muted" title="Reset the shift and keep your production lines">
          <RotateCcw className="h-4 w-4" />Reset
        </button>
      </div>
    </section>
  );
}