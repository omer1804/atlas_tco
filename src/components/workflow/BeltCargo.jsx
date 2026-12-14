import React from "react";
import { BELT_Y } from "@/components/workflow/factoryFloorLayout";

const SPACING = 96;
const INLET = 45;

export default function BeltCargo({ id, width, centers, counts, film }) {
  // Move a single row by one shirt spacing. Only reveal the belt through the next supplied station.
  const next = counts.findIndex((count) => count === 0);
  const end = next === -1 ? width - INLET : centers[next] + 11;
  const span = end - INLET;
  const positions = Array.from({ length: Math.ceil(span / SPACING) + 1 }, (_, i) => 12 + (i - 1) * SPACING);
  return (
    <g transform={`translate(0 ${BELT_Y})`}>
      <svg x={INLET} y="-10" width={span} height="20" overflow="hidden" style={{ "--belt-distance": `${SPACING}px` }}>
        <g className="factory-cargo-motion">
          {positions.map((x) => (
            <g key={x} transform={`translate(${x} 10)`}>
              <path fill="#16252c" d="M-11-5l6-4H5l6 4-4 7-1-1v8H-6V1l-1 1z" />
              <path fill="currentColor" d="M-9-4l5-4h2l2 2 2-2h2l5 4-2 4-3-2v9h-8v-9l-3 2z" />
              <path fill="#f5f6f2" d="M-2-3h4v3h-4z" />
            </g>
          ))}
        </g>
        {film && <>
          <clipPath id={`${id}-transfer`}><rect x={centers[0] - INLET} width={centers.at(-1) - centers[0]} height="20" /></clipPath>
          <g clipPath={`url(#${id}-transfer)`}>
            <path className="factory-cargo-motion" fill="#e6cca0" d={positions.map((x) => `M${x - 3} 6h6v7h-6z`).join("")} />
          </g>
        </>}
      </svg>
      {counts.at(-1) > 0 && <path fill="currentColor" d={`M${width - 38} -5h19v3h-19zM${width - 36} 1h15v3h-15z`} />}
    </g>
  );
}