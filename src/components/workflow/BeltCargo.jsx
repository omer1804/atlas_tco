import React from "react";

export default function BeltCargo({ from, to, film, index }) {
  const start = from + 11;
  return (
    <g transform={`translate(${start} 100)`}>
      <g className="factory-cargo-motion" style={{ "--belt-distance": `${Math.max(0, to - start - 12)}px`, animationDelay: `${-index * .37 - .4}s` }}>
        {film ? (
          <><path fill="#16252c" d="M-7-4h13v10H-7z" /><path fill="#e6cca0" d="M-6-5H5v8H-6z" /><path fill="currentColor" d="M-3-3h5v4h-5z" /></>
        ) : (
          <><path fill="#16252c" d="M-9-3l5-4h8l5 4-4 4-1-1v6h-8V0l-1 1z" /><path fill="currentColor" d="M-8-3l4-3h2l2 2 2-2h2l4 3-3 3-1-1v6h-8v-6l-1 1z" /></>
        )}
      </g>
    </g>
  );
}