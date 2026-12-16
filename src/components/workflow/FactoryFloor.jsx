import React from "react";
import FloorBackdrop from "@/components/workflow/FloorBackdrop";
import FactoryStage from "@/components/workflow/FactoryStage";
import BeltCargo from "@/components/workflow/BeltCargo";
import { FLOOR_HEIGHT, layoutFactoryFloor } from "@/components/workflow/factoryFloorLayout";

export default function FactoryFloor({ line, counts, running, selected }) {
  const { width, bays } = layoutFactoryFloor(line.stages);
  const isFilm = line.id.startsWith("dtf-");

  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} ${FLOOR_HEIGHT}`} shapeRendering="crispEdges" data-running={running}
      className="factory-floor block h-auto w-full text-factory-tech">
      <FloorBackdrop id={line.id} width={width} />
      <BeltCargo id={line.id} bays={bays} counts={counts} film={isFilm} running={running} />
      {line.stages.map((stage, index) => (
        <FactoryStage key={stage.kind} stage={stage} bay={bays[index]} xs={bays[index].slots[index]}
          selected={index === selected} supplied={index === 0 || counts[index - 1] > 0} isFilm={isFilm} />
      ))}
    </svg>
  );
}