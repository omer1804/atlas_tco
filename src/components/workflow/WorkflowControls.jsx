import React from "react";
import { Check, Pause, Play, RotateCcw } from "lucide-react";
import FactoryNumber from "@/components/workflow/FactoryNumber";
import { formatShiftTime } from "@/components/workflow/productionModel";

const PHASES = {
  ready: ["Ready", "Start shift", Play], running: ["Running", "Pause", Pause],
  paused: ["Paused", "Resume", Play], complete: ["Complete", "Run complete", Check],
};
const SHIFT_COUNTS = [1, 2, 3, 4, 5, 6];

export default function WorkflowControls({ hours, onHours, shifts, onShifts, wage, onWage, simulation, results }) {
  const { run, duration, shiftDuration, speed, setSpeed, toggleRun, resetRun } = simulation;
  const [status, action, Icon] = PHASES[run.phase];
  const currentShift = Math.min(shifts, 1 + Math.floor(run.elapsed / shiftDuration));
  return (
    <section aria-label="Shift controls" className="grid items-center gap-x-6 gap-y-4 rounded-sm border border-factory-border bg-factory-surface px-4 py-4 sm:grid-cols-2 sm:px-5 md:max-xl:gap-3 md:max-xl:px-3 md:max-xl:py-2 min-[880px]:max-xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_auto] xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)_auto]">
      <fieldset aria-label="Shift assumptions" disabled={run.phase !== "ready"} className="grid min-w-0 grid-cols-3 items-end gap-3 md:max-xl:grid-cols-[0.65fr_1fr_1.15fr] md:max-xl:gap-2">
        <label className="flex min-w-0 flex-col gap-1.5 text-xs font-medium text-factory-muted">
          Shifts
          <select value={shifts} onChange={(event) => onShifts(Number(event.target.value))} className="factory-input w-full tabular-nums">
            {SHIFT_COUNTS.map((count) => <option key={count} value={count}>{count}</option>)}
          </select>
        </label>
        <FactoryNumber label="Hours per shift" value={hours} onChange={onHours} min={0.25} max={24} step={0.25} />
        <FactoryNumber label="Labor (USD/hr)" value={wage} onChange={onWage} min={0} max={1000} step={0.5} />
      </fieldset>
      <div className="min-w-0 space-y-2 md:max-xl:space-y-1">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-factory-muted">Shift progress</span>
          <span className="flex items-center gap-1.5 font-mono uppercase tracking-wide text-factory-mint"><i className="h-1.5 w-1.5 bg-current" aria-hidden="true" />{status}</span>
        </div>
        <progress aria-label="Shift progress" value={run.elapsed} max={duration} className="factory-progress" />
        <p className="flex flex-wrap justify-between gap-x-2 text-xs tabular-nums text-factory-muted">
          <span><span className="text-factory-ink">{formatShiftTime(run.elapsed)}</span> / {formatShiftTime(duration)}</span>
          {shifts > 1 && <span>Shift {currentShift} of {shifts}</span>}
        </p>
      </div>
      <div className="flex flex-wrap items-end gap-2 sm:col-span-2 md:max-xl:gap-1.5 min-[880px]:col-span-1">
        <label className="flex flex-col gap-1.5 text-xs font-medium text-factory-muted">
          Speed
          <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="factory-input font-mono">
            <option value={60}>60×</option><option value={300}>300×</option><option value={1200}>1200×</option>
          </select>
        </label>
        <button type="button" onClick={toggleRun} disabled={run.phase === "complete"} className="factory-button border-factory-mint bg-factory-mint font-semibold text-factory-base hover:bg-factory-mint/90">
          <Icon className="h-4 w-4" />{run.phase === "ready" && shifts > 1 ? "Start run" : action}
        </button>
        <button type="button" onClick={resetRun} disabled={run.phase === "ready"} className="factory-button border-factory-border bg-factory-deck hover:border-factory-muted" title="Reset the run and keep your setup">
          <RotateCcw className="h-4 w-4" />Reset
        </button>
        {results}
      </div>
    </section>
  );
}