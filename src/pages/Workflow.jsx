import React, { useState } from "react";
import { Info, Lock } from "lucide-react";
import WorkflowHeader from "@/components/workflow/WorkflowHeader";
import WorkflowControls from "@/components/workflow/WorkflowControls";
import WorkflowSide from "@/components/workflow/WorkflowSide";
import useFactoryLines from "@/components/workflow/useFactoryLines";
import useProductionRun from "@/components/workflow/useProductionRun";

const WORKFLOWS = ["dtg", "dtf"];

export default function Workflow() {
  const [hours, setHours] = useState(8);
  const [wage, setWage] = useState(18);
  const { lines, addLine, removeLine, editStage } = useFactoryLines();
  const simulation = useProductionRun(lines, hours);
  return (
    <main className="factory-lab min-h-screen bg-factory-base text-factory-ink">
      <div className="mx-auto max-w-[92rem] space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <WorkflowHeader />
        <WorkflowControls hours={hours} onHours={setHours} wage={wage} onWage={setWage} simulation={simulation} />
        <p className="flex items-start gap-2 text-xs leading-relaxed text-factory-muted">
          {simulation.run.phase === "ready"
            ? <><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />Select a station to set its throughput and add machines or operators. Both workflows run on the same clock.</>
            : <><Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />Setup is locked for this run. Reset to edit your lines.</>}
        </p>
        <div className="grid gap-4 xl:grid-cols-2 xl:gap-5">
          {WORKFLOWS.map((tech) => (
            <WorkflowSide key={tech} tech={tech} lines={lines[tech]} run={simulation.run} wage={wage}
              addLine={() => addLine(tech)} removeLine={(id) => removeLine(tech, id)}
              editStage={(id, stage, field, value) => editStage(tech, id, stage, field, value)} />
          ))}
        </div>
        <p className="border-t border-factory-border py-3 text-xs leading-relaxed text-factory-muted">
          Throughput rates are editable estimates. Staffed stations use one operator each; dryers and shakers run automatically. Labor includes every assigned operator for the elapsed shift, even when idle.
        </p>
      </div>
    </main>
  );
}