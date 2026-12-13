import React from "react";
import { Plus } from "lucide-react";
import ProductionLine from "@/components/workflow/ProductionLine";
import { formatLabor, formatShirts, MAX_LINES, summarizeLine, TECHNOLOGIES } from "@/components/workflow/productionModel";

export default function WorkflowSide({ tech, lines, run, wage, addLine, removeLine, editStage }) {
  const { name, description } = TECHNOLOGIES[tech];
  const locked = run.phase !== "ready";
  const summaries = lines.map((line) => summarizeLine(line, run.schedules[line.id], run.elapsed));
  const shirts = summaries.reduce((sum, line) => sum + line.shirts, 0);
  const crew = summaries.reduce((sum, line) => sum + line.operators, 0);
  const labor = crew * wage * (run.elapsed / 3600);
  const metrics = [["Shirts finished", formatShirts(shirts)], ["Labor cost", formatLabor(labor)], ["Labor / shirt", shirts ? formatLabor(labor / shirts) : "—"]];
  return (
    <section data-tech={tech} className="factory-side min-w-0 self-start rounded-sm border border-factory-border bg-factory-surface" aria-labelledby={`${tech}-heading`}>
      <header className="flex items-center justify-between gap-3 border-b border-factory-border px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <h2 id={`${tech}-heading`} className="font-display text-4xl font-semibold leading-none text-factory-tech">{name}</h2>
          <p className="text-xs text-factory-muted">{description}</p>
        </div>
        <button type="button" onClick={addLine} disabled={locked || lines.length >= MAX_LINES} aria-label={`Add ${name} line`}
          title={lines.length >= MAX_LINES ? `Up to ${MAX_LINES} lines per workflow` : undefined}
          className="factory-button shrink-0 border-factory-tech/40 bg-factory-tech/10 text-factory-tech hover:bg-factory-tech/20">
          <Plus className="h-4 w-4" />Add line
        </button>
      </header>
      <dl className="grid grid-cols-3 divide-x divide-factory-border border-b border-factory-border bg-factory-base/50">
        {metrics.map(([label, value], index) => (
          <div key={label} className="min-w-0 px-2.5 py-3 sm:px-4">
            <dt className="font-mono text-[10px] uppercase tracking-wide text-factory-muted sm:text-[11px]">{label}</dt>
            <dd className={`mt-1 break-words font-display text-2xl font-semibold leading-none tabular-nums sm:text-3xl ${index === 0 ? "text-factory-tech" : "text-factory-ink"}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="space-y-3 p-3 sm:p-4">
        {lines.map((line, index) => (
          <ProductionLine key={line.id} line={line} summary={summaries[index]} locked={locked} running={run.phase === "running"}
            onEdit={(stage, field, value) => editStage(line.id, stage, field, value)} onRemove={lines.length > 1 ? () => removeLine(line.id) : null} />
        ))}
      </div>
    </section>
  );
}