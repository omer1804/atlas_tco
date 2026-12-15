import React from "react";
import ProductionLine from "@/components/workflow/ProductionLine";
import { formatLabor, formatShirts, laborCost, summarizeLine, TECHNOLOGIES } from "@/components/workflow/productionModel";

export default function WorkflowSide({ tech, line, run, wage, editStage, onModel }) {
  const { name, description } = TECHNOLOGIES[tech];
  const locked = run.phase !== "ready";
  const summary = summarizeLine(line, run.schedules?.[tech], run.elapsed);
  const { shirts, operators } = summary;
  const labor = laborCost(operators, wage, run.elapsed);
  const metrics = [["Shirts finished", formatShirts(shirts)], ["Labor cost", formatLabor(labor)], ["Labor / shirt", shirts ? formatLabor(labor / shirts) : "—"]];
  return (
    <section data-tech={tech} className="factory-side min-w-0 self-start rounded-sm border border-factory-border bg-factory-surface" aria-labelledby={`${tech}-heading`}>
      <header className="flex items-center justify-between gap-3 border-b border-factory-border px-4 py-3.5 sm:px-5 md:max-xl:px-3 md:max-xl:py-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <h2 id={`${tech}-heading`} className="font-display text-4xl font-semibold leading-none text-factory-tech md:max-xl:text-3xl md:max-xl:leading-none">{name}</h2>
          <p className="text-xs text-factory-muted">{description}</p>
        </div>
      </header>
      <dl className="grid grid-cols-3 divide-x divide-factory-border border-b border-factory-border bg-factory-base/50">
        {metrics.map(([label, value], index) => (
          <div key={label} className="min-w-0 px-2.5 py-3 sm:px-4 md:max-xl:px-3 md:max-xl:py-1.5">
            <dt className="font-mono text-[10px] uppercase tracking-wide text-factory-muted sm:text-[11px]">{label}</dt>
            <dd className={`mt-1 break-words font-sans text-lg font-semibold leading-tight tabular-nums sm:text-2xl md:max-xl:mt-0 md:max-xl:text-lg md:max-xl:leading-tight ${index === 0 ? "text-factory-tech" : "text-factory-ink"}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="p-3 sm:p-4 md:max-xl:p-2">
        <ProductionLine key={line.model} line={line} summary={summary} locked={locked} running={run.phase === "running"}
          onEdit={editStage} onModel={onModel} />
      </div>
    </section>
  );
}