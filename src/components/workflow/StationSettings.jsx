import React from "react";
import { Cog, Users, Zap } from "lucide-react";
import FactoryNumber from "@/components/workflow/FactoryNumber";
import FactoryStepper from "@/components/workflow/FactoryStepper";
import { MAX_OPERATORS, MAX_STATIONS } from "@/components/workflow/productionModel";

export default function StationSettings({ stage, isBottleneck, disabled, onEdit }) {
  return (
    <fieldset disabled={disabled} aria-label={`${stage.label} settings`} className="mt-3 min-w-0 space-y-2.5 rounded-sm border border-factory-border bg-factory-deck p-3 md:max-xl:mt-2 md:max-xl:space-y-1.5 md:max-xl:p-2">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <p className="text-xs font-semibold text-factory-tech">{stage.label} settings</p>
        {isBottleneck && <span className="border border-factory-amber/30 bg-factory-amber/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-factory-amber">Bottleneck</span>}
      </div>
      <div className="grid grid-cols-2 items-end gap-2 sm:grid-cols-3">
        <FactoryStepper label="Stations" icon={Cog} value={stage.stations} min={1} max={MAX_STATIONS} onChange={(value) => onEdit("stations", value)} />
        {stage.staffed ? (
          <FactoryStepper label="Operators" icon={Users} value={stage.operators} min={0} max={MAX_OPERATORS} onChange={(value) => onEdit("operators", value)} />
        ) : (
          <div className="space-y-1.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold"><Users className="h-3.5 w-3.5 text-factory-tech" aria-hidden="true" />Operators</p>
            <p className="factory-input flex items-center gap-1.5" title="No operator needed"><Zap className="h-3.5 w-3.5 shrink-0 text-factory-tech" aria-hidden="true" />Automatic</p>
          </div>
        )}
        <FactoryNumber label="Shirts/hr per station" value={stage.rate} min={1} max={1000} onChange={(value) => onEdit("rate", value)} />
      </div>
    </fieldset>
  );
}