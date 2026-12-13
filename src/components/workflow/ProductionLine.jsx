import React, { useState } from "react";
import { Users, X } from "lucide-react";
import FactoryFloor from "@/components/workflow/FactoryFloor";
import StationSettings from "@/components/workflow/StationSettings";
import { formatShirts, stageCapacity } from "@/components/workflow/productionModel";

export default function ProductionLine({ line, summary, locked, running, onEdit, onRemove }) {
  const [selected, setSelected] = useState(0);
  const stage = line.stages[selected];
  return (
    <article className="min-w-0 rounded-sm border border-factory-border bg-factory-base/40 p-2.5 sm:p-3">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">Line {String(line.number).padStart(2, "0")}</h3>
        <div className="flex items-center gap-2 text-[11px] text-factory-muted sm:gap-3">
          <span>{formatShirts(summary.shirts)} made</span><span>{formatShirts(summary.capacity)} / hr capacity</span>
          <span className="inline-flex items-center gap-1" aria-label={`${summary.operators} assigned operators`}><Users className="h-3.5 w-3.5" aria-hidden="true" />{summary.operators}</span>
          {onRemove && <button type="button" onClick={onRemove} disabled={locked} aria-label={`Remove line ${line.number}`} title="Remove line" className="factory-step-button"><X className="h-3.5 w-3.5" /></button>}
        </div>
      </div>
      <div className="overflow-hidden rounded-sm border border-factory-border bg-factory-base">
        <FactoryFloor line={line} counts={summary.counts} running={running} />
        <div className="grid gap-0.5 border-t border-factory-border bg-factory-deck px-1 py-1.5 sm:px-[5%]"
          style={{ gridTemplateColumns: `repeat(${line.stages.length}, minmax(0, 1fr))` }}>
          {line.stages.map((item, index) => (
            <button type="button" key={item.kind} aria-pressed={selected === index} onClick={() => setSelected(index)}
              className="factory-station min-w-0 rounded-sm px-0.5 py-1.5 text-center focus-visible:outline-factory-mint">
              <span className="block text-[11px] font-semibold sm:text-xs">{item.label}</span>
              <span className="block whitespace-nowrap font-mono text-[9px] opacity-75 sm:text-[10px]">{item.stations}× · {formatShirts(stageCapacity(item))}/h</span>
            </button>
          ))}
        </div>
      </div>
      <StationSettings key={stage.kind} stage={stage} disabled={locked} isBottleneck={stageCapacity(stage) === summary.capacity}
        onEdit={(field, value) => onEdit(selected, field, value)} />
    </article>
  );
}