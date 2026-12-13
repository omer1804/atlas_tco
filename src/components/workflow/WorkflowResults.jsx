import React, { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { buildSchedules, formatLabor, formatShirts, shiftResults } from "@/components/workflow/productionModel";

const WORKFLOWS = ["dtg", "dtf"];

export default function WorkflowResults({ lines, run, shiftDuration, shifts, wage }) {
  const [open, setOpen] = useState(false);
  const { schedules, phase } = run;
  const rows = useMemo(() => open
    ? shiftResults(lines, schedules ?? buildSchedules(lines, shiftDuration * shifts), shiftDuration, shifts, wage)
    : [], [open, lines, schedules, shiftDuration, shifts, wage]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className="factory-button border-factory-border bg-factory-deck hover:border-factory-muted">
          <BarChart3 className="h-4 w-4" aria-hidden="true" />View results
        </button>
      </DialogTrigger>
      <DialogContent className="factory-lab max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-md border-factory-border bg-factory-base p-4 text-factory-ink sm:p-6">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>{phase === "complete" ? "Shift results" : "Projected results"}</DialogTitle>
          <DialogDescription className="text-factory-muted">
            {shifts} {shifts === 1 ? "shift" : "consecutive shifts"} · {shiftDuration / 3600} hours per shift · Labor in USD
          </DialogDescription>
        </DialogHeader>
        <div className="min-w-0 overflow-hidden rounded-sm border border-factory-border">
          <table className="w-full table-fixed text-left text-sm tabular-nums">
            <caption className="sr-only">Finished shirts and labor costs by shift and workflow</caption>
            <thead className="bg-factory-deck"><tr>
              <th scope="col" className="w-[24%] px-2.5 py-2 sm:px-4">Shift</th>
              <th scope="col" className="px-2.5 py-2 text-factory-mint sm:px-4">DTG</th>
              <th scope="col" className="px-2.5 py-2 text-factory-amber sm:px-4">DTF</th>
            </tr></thead>
            <tbody>{rows.map(({ label, values, total }) => (
              <tr key={label} className={`border-t border-factory-border ${total ? "bg-factory-deck" : ""}`}>
                <th scope="row" className="px-2.5 py-2.5 align-top text-xs font-semibold sm:px-4 sm:text-sm">{label}</th>
                {WORKFLOWS.map((tech) => {
                  const { shirts, labor } = values[tech];
                  return <td key={tech} className="break-words px-2.5 py-2.5 align-top sm:px-4">
                    <p className="font-semibold">{formatShirts(shirts)} shirts</p>
                    <p className="text-xs leading-relaxed text-factory-muted">{formatLabor(labor)} labor<br />{shirts ? formatLabor(labor / shirts) : "—"} / shirt</p>
                  </td>;
                })}
              </tr>
            ))}</tbody>
          </table>
        </div>
        {shifts > 1 && <p className="text-xs text-factory-muted">Unfinished work carries over to the next shift.</p>}
      </DialogContent>
    </Dialog>
  );
}