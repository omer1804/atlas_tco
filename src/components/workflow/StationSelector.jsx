import React from "react";
import { Cog, Users, Zap } from "lucide-react";
import { formatShirts, stageCapacity } from "@/components/workflow/productionModel";

const countLabel = (count, unit) => `${count} ${unit}${count === 1 ? "" : "s"}`;

export default function StationSelector({ stages, selected, onSelect }) {
  return (
    <div role="group" aria-label="Select a station" className="grid gap-0.5 border-t border-factory-border bg-factory-deck px-1 py-1 sm:px-[5%]"
      style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
      {stages.map((stage, index) => {
        const stations = countLabel(stage.stations, "station");
        const operators = stage.operators ? countLabel(stage.operators, "operator") : "Automatic";
        const rate = formatShirts(stageCapacity(stage));
        return (
          <button key={stage.kind} type="button" aria-pressed={selected === index} onClick={() => onSelect(index)}
            aria-label={`${stage.label}: ${stations}, ${operators}, ${rate} shirts per hour`}
            className="factory-station min-w-0 rounded-sm px-0.5 py-1 text-center focus-visible:outline-factory-mint">
            <span className="block text-[11px] font-semibold leading-tight text-factory-ink sm:text-xs">{stage.label}</span>
            <span className="mt-0.5 hidden text-[11px] leading-[14px] tabular-nums min-[880px]:block">
              <span className="block">{stations}</span><span className="block">{operators}</span>
            </span>
            <span className="mt-0.5 flex flex-wrap items-center justify-center gap-x-1 text-[11px] leading-[14px] tabular-nums min-[880px]:hidden" aria-hidden="true">
              <span className="inline-flex items-center gap-0.5"><Cog className="h-3 w-3" />{stage.stations}</span>
              {stage.operators
                ? <span className="inline-flex items-center gap-0.5"><Users className="h-3 w-3" />{stage.operators}</span>
                : <span className="inline-flex items-center gap-0.5"><Zap className="h-3 w-3" />Auto</span>}
            </span>
            <span className="block text-[11px] leading-[14px] tabular-nums">{rate}/hr</span>
          </button>
        );
      })}
    </div>
  );
}