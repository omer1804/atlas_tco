import React, { useState } from "react";
import { Users } from "lucide-react";
import FactoryFloor from "@/components/workflow/FactoryFloor";
import ModelSelector from "@/components/workflow/ModelSelector";
import StationSelector from "@/components/workflow/StationSelector";
import StationSettings from "@/components/workflow/StationSettings";
import { formatShirts, stageCapacity, TECHNOLOGIES } from "@/components/workflow/productionModel";

export default function ProductionLine({ line, summary, locked, running, onEdit, onModel }) {
  const [selected, setSelected] = useState(0);
  const stage = line.stages[selected] ?? line.stages[0];
  return (
    <article className="min-w-0 rounded-sm border border-factory-border bg-factory-base/40 p-2.5 sm:p-3 md:max-xl:border-0 md:max-xl:p-0">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 md:max-xl:mb-1.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="text-xs font-semibold">Stations</h3>
          <ModelSelector models={TECHNOLOGIES[line.tech].models} value={line.model} disabled={locked} onChange={onModel} />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums text-factory-muted">
          <span>{formatShirts(summary.capacity)} shirts/hr capacity</span>
          <span className="inline-flex items-center gap-1 font-medium text-factory-ink">
            <Users className="h-3.5 w-3.5 text-factory-tech" aria-hidden="true" />{summary.operators} {summary.operators === 1 ? "operator" : "operators"} assigned
          </span>
        </div>
      </div>
      <div className="rounded-sm border border-factory-border bg-factory-base">
        <FactoryFloor line={line} counts={summary.counts} running={running} selected={selected} />
        <StationSelector stages={line.stages} selected={selected} onSelect={setSelected} />
      </div>
      <StationSettings key={stage.kind} stage={stage} disabled={locked} isBottleneck={stageCapacity(stage) === summary.capacity}
        onEdit={(field, value) => onEdit(selected, field, value)} />
    </article>
  );
}