import React from "react";
import MachineBody from "@/components/workflow/MachineBody";

export default function MachineSprite({ kind, x, y, scale, powered, working }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="factory-machine-arrival">
        <g transform={`scale(${scale})`}>
          <path fill="#101b20" opacity=".75" d="M-27 0h51l10 9h-48z" />
          <MachineBody kind={kind} />
          <path fill="#25343a" d="M-8 2H8v5H-8z" />
          <path className={working ? "factory-machine-indicator" : undefined}
            fill={powered ? "currentColor" : "#946753"} d="M-5 3H5v2H-5z" />
        </g>
      </g>
    </g>
  );
}