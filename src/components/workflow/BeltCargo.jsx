import React from "react";
import { BELT_Y } from "@/components/workflow/factoryFloorLayout";

const SPACING = 92;
const EDGE = -2; // Belt tucks just under the machine edge so the run touches the station.
const STUB = 16;

function Deck({ id, from, to }) {
  const length = to - from;
  if (length <= 0) return null;
  return (
    <g>
      <rect fill="#202d32" x={from} y="-13" width={length} height="27" />
      <rect fill={`url(#${id}-rollers)`} x={from + 3} y="-10" width={length - 6} height="20" />
      <rect fill="#71838a" x={from} y="-13" width={length} height="3" />
      <rect fill="#71838a" x={from} y="11" width={length} height="3" />
      <rect fill="#394b53" x={from} y="-13" width="3" height="27" />
      <rect fill="#394b53" x={to - 3} y="-13" width="3" height="27" />
    </g>
  );
}

function Load({ from, to, film }) {
  const length = to - from;
  const items = Array.from({ length: Math.ceil(length / SPACING) + 1 }, (_, index) => index * SPACING);
  return (
    <svg x={from} y="-12" width={length} height="24" overflow="hidden">
      <g className="factory-cargo-motion" style={{ "--belt-distance": `${SPACING}px` }}>
        {items.map((x) => (
          <g key={x} transform={`translate(${x} 1)`}>
            {film && <rect fill="#e6cca0" x="-7" y="3" width="14" height="7" />}
            <path fill="#16252c" d="M-11-5l6-4H5l6 4-4 7-1-1v8H-6V1l-1 1z" />
            <path fill="currentColor" d="M-9-4l5-4h2l2 2 2-2h2l5 4-2 4-3-2v9h-8v-9l-3 2z" />
            <path fill="#f5f6f2" d="M-2-3h4v3h-4z" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function BeltCargo({ id, bays, counts, film, running }) {
  // Each run of conveyor starts at a station's outlet and ends at the next station's inlet.
  const edges = bays.map((bay) => ({
    left: bay.center - bay.halfSpan - EDGE,
    right: bay.center + bay.halfSpan + EDGE,
  }));
  const segments = [
    { from: edges[0].left - STUB, to: edges[0].left, live: running || counts[0] > 0, film: false },
    ...edges.slice(0, -1).map((edge, index) => ({
      from: edge.right, to: edges[index + 1].left, live: counts[index] > 0, film,
    })),
    { from: edges.at(-1).right, to: edges.at(-1).right + STUB, live: counts.at(-1) > 0, film: false },
  ];
  const last = segments.at(-1);
  return (
    <g transform={`translate(0 ${BELT_Y})`}>
      <defs>
        <pattern id={`${id}-rollers`} width="9" height="18" patternUnits="userSpaceOnUse">
          <rect fill="#26343b" width="9" height="18" /><rect fill="#4a5b62" x="2" width="4" height="18" />
          <rect fill="#394950" x="6" width="1" height="18" />
        </pattern>
      </defs>
      {segments.map((segment) => <Deck key={segment.from} id={id} from={segment.from} to={segment.to} />)}
      {segments.map((segment) => segment.live && <Load key={segment.from} from={segment.from} to={segment.to} film={segment.film} />)}
      {last.live && <path fill="currentColor" d={`M${last.to + 3} -5h15v3h-15zM${last.to + 3} 1h11v3h-11z`} />}
    </g>
  );
}