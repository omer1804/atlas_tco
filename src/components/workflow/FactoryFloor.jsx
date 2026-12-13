import React from "react";
import FloorBackdrop from "@/components/workflow/FloorBackdrop";
import MachineSprite from "@/components/workflow/MachineSprite";
import OperatorSprite from "@/components/workflow/OperatorSprite";
import BeltCargo from "@/components/workflow/BeltCargo";
import { activeStations } from "@/components/workflow/productionModel";

export default function FactoryFloor({ line, counts, running, selected }) {
  const centers = line.stages.map((_, index) => 44 + 472 * (index + .5) / line.stages.length);
  const belt = [37, ...centers, 524];
  const isFilm = line.id.startsWith("dtf-");
  return (
    <svg aria-hidden="true" viewBox="0 0 560 166" shapeRendering="crispEdges" data-running={running}
      className="factory-floor block w-full text-factory-tech">
      <FloorBackdrop id={line.id} />
      {belt.slice(0, -1).map((from, index) => {
        const flowing = index === 0 ? running || counts.length > 0 : counts[index - 1] > 0;
        return flowing && (index > 0 || activeStations(line.stages[0]) > 0)
          ? <BeltCargo key={from} from={from} to={belt[index + 1]} film={isFilm && index > 0 && index < line.stages.length} index={index} />
          : null;
      })}
      {line.stages.map((stage, index) => {
        const crew = Math.min(stage.operators, 3);
        const supplied = index === 0 || counts[index - 1] > 0;
        return (
          <g key={stage.kind}>
            {index === selected && <rect x={centers[index] - 43} y="37" width="86" height="106" fill="none" strokeWidth="2"
              className={isFilm ? "stroke-factory-amber/60" : "stroke-factory-mint/60"} />}
            <MachineSprite stage={stage} x={centers[index]} />
            {Array.from({ length: crew }, (_, operator) => (
              <OperatorSprite key={operator} x={centers[index] + (operator - (crew - 1) / 2) * 20}
                active={supplied && operator < activeStations(stage)} />
            ))}
          </g>
        );
      })}
      {counts.at(-1) > 0 && <path fill="currentColor" d="M522 94h19v3h-19zM524 100h15v3h-15z" />}
    </svg>
  );
}