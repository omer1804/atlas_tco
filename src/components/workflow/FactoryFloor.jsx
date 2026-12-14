import React, { useLayoutEffect, useRef } from "react";
import FloorBackdrop from "@/components/workflow/FloorBackdrop";
import FactoryStage from "@/components/workflow/FactoryStage";
import BeltCargo from "@/components/workflow/BeltCargo";
import { FLOOR_BASE_WIDTH, FLOOR_HEIGHT, layoutFactoryFloor } from "@/components/workflow/factoryFloorLayout";

export default function FactoryFloor({ line, counts, running, selected }) {
  const viewport = useRef(null);
  const { width, bays } = layoutFactoryFloor(line.stages);
  const { left: selectedLeft, width: selectedWidth } = bays[selected];
  const isFilm = line.id.startsWith("dtf-");
  const expanded = width > FLOOR_BASE_WIDTH;

  useLayoutEffect(() => {
    const floor = viewport.current;
    const visible = floor.clientWidth;
    const unit = visible / FLOOR_BASE_WIDTH;
    const left = selectedLeft * unit;
    const right = (selectedLeft + selectedWidth) * unit;
    if (left < floor.scrollLeft || right > floor.scrollLeft + visible) {
      floor.scrollLeft = (left + right - visible) / 2;
    }
  }, [selectedLeft, selectedWidth]);

  return (
    <div ref={viewport} className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-factory-mint"
      role={expanded ? "region" : undefined} aria-label={expanded ? `${isFilm ? "DTF" : "DTG"} factory floor` : undefined} tabIndex={expanded ? 0 : undefined}>
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${FLOOR_HEIGHT}`} shapeRendering="crispEdges" data-running={running}
        className="factory-floor block h-auto max-w-none text-factory-tech" style={{ width: `${100 * width / FLOOR_BASE_WIDTH}%` }}>
        <FloorBackdrop id={line.id} width={width} />
        <BeltCargo id={line.id} bays={bays} counts={counts} film={isFilm} running={running} />
        {line.stages.map((stage, index) => (
          <FactoryStage key={stage.kind} stage={stage} bay={bays[index]} selected={index === selected}
            supplied={index === 0 || counts[index - 1] > 0} isFilm={isFilm} />
        ))}
      </svg>
    </div>
  );
}