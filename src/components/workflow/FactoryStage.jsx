import React from "react";
import MachineSprite from "@/components/workflow/MachineSprite";
import OperatorSprite from "@/components/workflow/OperatorSprite";
import { MACHINE_GAP } from "@/components/workflow/factoryFloorLayout";

export default function FactoryStage({ stage, bay, selected, supplied, isFilm }) {
  return (
    <g transform={`translate(${bay.center} 0)`}>
      {selected && <rect x={2 - bay.width / 2} y="36" width={bay.width - 4} height="116" fill="none" strokeWidth="2"
        className={isFilm ? "stroke-factory-amber/60" : "stroke-factory-mint/60"} />}
      {Array.from({ length: stage.stations }, (_, i) => (
        <MachineSprite key={i} kind={stage.kind} x={(i - (stage.stations - 1) / 2) * MACHINE_GAP} working={supplied} />
      ))}
      {Array.from({ length: stage.operators }, (_, i) => (
        <OperatorSprite key={i} patrolWidth={bay.patrolWidth} index={i} crewSize={stage.operators} />
      ))}
    </g>
  );
}