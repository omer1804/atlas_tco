import React from "react";
import MachineSprite from "@/components/workflow/MachineSprite";
import OperatorSprite from "@/components/workflow/OperatorSprite";

export default function FactoryStage({ stage, bay, xs, selected, supplied, isFilm }) {
  return (
    <g transform={`translate(${bay.center} 0)`}>
      {selected && <rect x={2 - bay.width / 2} y="24" width={bay.width - 4} height="100" fill="none" strokeWidth="2"
        className={isFilm ? "stroke-factory-amber/60" : "stroke-factory-mint/60"} />}
      {bay.patrol && stage.operators > 0 && <path d={bay.patrol.path} transform="translate(0 9)" fill="none" stroke="#6a837e" strokeDasharray="5 5" opacity=".45" />}
      {xs.map((x, i) => <MachineSprite key={i} kind={stage.sprite} x={x} working={supplied} />)}
      {Array.from({ length: stage.operators }, (_, i) => (
        <OperatorSprite key={i} patrol={bay.patrol} index={i} crewSize={stage.operators} />
      ))}
    </g>
  );
}