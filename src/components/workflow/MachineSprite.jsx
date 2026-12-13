import React from "react";
import MachineBody from "@/components/workflow/MachineBody";
import { activeStations } from "@/components/workflow/productionModel";

export default function MachineSprite({ stage, x }) {
  const copies = Math.min(stage.stations - 1, 2);
  return (
    <g transform={`translate(${x} 100)`}>
      <path fill="#101b20" opacity=".75" d="M-27 0h51l10 9h-48z" />
      {Array.from({ length: copies }, (_, index) => copies - index).map((offset) => (
        <g key={offset} transform={`translate(${offset * 7} ${offset * -9})`} opacity=".8">
          <MachineBody kind={stage.kind} />
        </g>
      ))}
      <MachineBody kind={stage.kind} />
      <path fill="#25343a" d="M-8 2H8v5H-8z" />
      <path fill={activeStations(stage) ? "currentColor" : "#946753"} d="M-5 3H5v2H-5z" />
    </g>
  );
}