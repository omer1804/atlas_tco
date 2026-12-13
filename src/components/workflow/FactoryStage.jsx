import React from "react";
import MachineSprite from "@/components/workflow/MachineSprite";
import OperatorSprite from "@/components/workflow/OperatorSprite";
import { activeStations } from "@/components/workflow/productionModel";

export default function FactoryStage({ stage, x, selected, supplied, isFilm }) {
  const poweredStations = activeStations(stage);
  const machineScale = stage.stations === 1 ? 1 : stage.stations === 2 ? 0.62 : 0.45;
  const machineSpacing = stage.stations === 2 ? 41 : 29;
  const crewColumns = Math.min(stage.operators, 6);
  const crewScale = crewColumns <= 3 ? 1.3 : crewColumns === 4 ? 0.98 : 0.76;
  const crewSpacing = crewColumns <= 3 ? 24 : crewColumns === 4 ? 19 : 14;

  return (
    <g>
      {selected && <rect x={x - 43} y="37" width="86" height="116" fill="none" strokeWidth="2"
        className={isFilm ? "stroke-factory-amber/60" : "stroke-factory-mint/60"} />}
      {Array.from({ length: stage.stations }, (_, i) => {
        const rowStart = i < 3 ? 0 : 3;
        const rowSize = Math.min(3, stage.stations - rowStart);
        const offset = i - rowStart - (rowSize - 1) / 2;
        const powered = i < poweredStations;
        return <MachineSprite key={i} kind={stage.kind} x={x + offset * machineSpacing}
          y={rowStart ? 76 : 100} scale={machineScale} powered={powered} working={powered && supplied} />;
      })}
      {Array.from({ length: stage.operators }, (_, i) => {
        const rowStart = i < 6 ? 0 : 6;
        const rowSize = Math.min(6, stage.operators - rowStart);
        const offset = i - rowStart - (rowSize - 1) / 2;
        const y = rowStart ? 143 : stage.operators > 6 ? 124 : 129;
        return <OperatorSprite key={i} x={x + offset * crewSpacing} y={y} scale={crewScale}
          direction={offset < 0 ? 1 : -1} active={supplied && i < poweredStations} />;
      })}
    </g>
  );
}