import React, { useLayoutEffect, useRef } from "react";
import FloorBackdrop from "@/components/workflow/FloorBackdrop";
import FactoryStage from "@/components/workflow/FactoryStage";
import BeltCargo from "@/components/workflow/BeltCargo";
import { FLOOR_BASE_WIDTH, layoutFactoryFloor } from "@/components/workflow/factoryFloorLayout";

export default function FactoryFloor({ line, counts, running, selected }) {
  const viewport = useRef(null);
  const { width, bays } = layoutFactoryFloor(line.stages);
  const { left: selectedLeft, width: selectedWidth } = bays[selected];
  const centers = bays.map((bay) => bay.center);
  const belt = [37, ...centers, width - 36];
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
      <svg aria-hidden="true" viewBox={`0 0 ${width} 166`} shapeRendering="crispEdges" data-running={running}
        className="factory-floor block h-auto max-w-none text-factory-tech" style={{ width: `${100 * width / FLOOR_BASE_WIDTH}%` }}>
        <FloorBackdrop id={line.id} width={width} centers={centers} />
        {belt.slice(0, -1).map((from, index) => {
          const flowing = index === 0 ? running || counts.length > 0 : counts[index - 1] > 0;
          return flowing && (index > 0 || line.stages[0].stations > 0)
            ? <BeltCargo key={from} from={from} to={belt[index + 1]} film={isFilm && index > 0 && index < line.stages.length} index={index} />
            : null;
        })}
        {line.stages.map((stage, index) => (
          <FactoryStage key={stage.kind} stage={stage} bay={bays[index]} selected={index === selected}
            supplied={index === 0 || counts[index - 1] > 0} isFilm={isFilm} />
        ))}
        {counts.at(-1) > 0 && <path fill="currentColor" d={`M${width - 38} 94h19v3h-19zM${width - 36} 100h15v3h-15z`} />}
      </svg>
    </div>
  );
}