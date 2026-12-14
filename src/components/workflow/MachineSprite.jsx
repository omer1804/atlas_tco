import React from "react";
import MachineBody from "@/components/workflow/MachineBody";
import { MACHINE_Y } from "@/components/workflow/factoryFloorLayout";

export default function MachineSprite({ kind, x, working }) {
  return (
    <g transform={`translate(${x} ${MACHINE_Y})`}>
      <g className="factory-machine-arrival">
        <path fill="#101b20" opacity=".75" d="M-27 0h51l10 9h-48z" />
        <MachineBody kind={kind} />
        <path fill="#25343a" d="M-8 2H8v5H-8z" />
        <path className={working ? "factory-machine-indicator" : undefined} fill="currentColor" d="M-5 3H5v2H-5z" />
      </g>
    </g>
  );
}