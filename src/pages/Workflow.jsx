import React, { useState } from "react";
import { Info, Lock } from "lucide-react";
import WorkflowHeader from "@/components/workflow/WorkflowHeader";
import WorkflowControls from "@/components/workflow/WorkflowControls";
import WorkflowResults from "@/components/workflow/WorkflowResults";
import WorkflowSide from "@/components/workflow/WorkflowSide";
import useFactoryLines from "@/components/workflow/useFactoryLines";
import useProductionRun from "@/components/workflow/useProductionRun";

const WORKFLOWS = ["dtg", "dtf"];

export default function Workflow() {
  const [hours, setHours] = useState(8);
  const [shifts, setShifts] = useState(1);
  const [wage, setWage] = useState(18);
  const { lines, editStage, selectModel } = useFactoryLines();
  const simulation = useProductionRun(lines, hours, shifts);
  return (
    <main className="factory-lab min-h-screen bg-factory-base text-factory-ink">
      <div className="mx-auto max-w-[92rem] space-y-5 px-4 py-6 sm:px-6 lg:px-8 md:max-xl:space-y-2.5 md:max-xl:px-4 md:max-xl:py-3">
        <WorkflowHeader />
        <WorkflowControls hours={hours} onHours={setHours} shifts={shifts} onShifts={setShifts} wage={wage} onWage={setWage} simulation={simulation}
          results={<WorkflowResults lines={lines} run={simulation.run} shiftDuration={simulation.shiftDuration} shifts={shifts} wage={wage} />} />
        <p className="flex items-center gap-2 text-xs leading-snug text-factory-muted">
          {simulation.run.phase === "ready"
            ? <><Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />Select a station below to change its machine count, operators, or rate.</>
            : <><Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />Setup is locked for this run. Reset to edit stations, operators, or shifts.</>}
        </p>
        <div className="grid gap-4 md:grid-cols-2 md:max-xl:gap-3 xl:gap-5">
          {WORKFLOWS.map((tech) => (
            <WorkflowSide key={tech} tech={tech} line={lines[tech]} run={simulation.run} wage={wage}
              editStage={(stage, field, value) => editStage(tech, stage, field, value)}
              onModel={(modelId) => selectModel(tech, modelId)} />
          ))}
        </div>
        <p className="border-t border-factory-border py-3 text-xs leading-relaxed text-factory-muted md:max-xl:py-1.5 md:max-xl:leading-snug">
          Capacity estimates use station count × rate per station. Operators affect labor cost only, including idle time.
        </p>
      </div>
    </main>
  );
}