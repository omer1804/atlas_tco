import React from "react";

export default function OperatorSprite({ patrol, index, crewSize }) {
  const seconds = patrol.distance / 38;
  const phase = (patrol.start / patrol.distance + index / crewSize) % 1;
  const motion = {
    offsetPath: `path("${patrol.path}")`,
    "--patrol-start": `${phase * 100}%`,
    "--patrol-duration": `${seconds}s`,
    "--patrol-delay": `${-phase * seconds}s`,
  };
  return (
    <g className="factory-worker-patrol" style={motion}>
      <g transform="scale(1.3)">
          <path fill="#162528" d="M-7 6H7l4 4H-4z" />
          <path className="factory-worker-step" fill="#18272f" d="M-5 3h4v5h-4z" />
          <path className="factory-worker-step factory-worker-step-return" fill="#18272f" d="M1 3h4v5H1z" />
          <path fill="#cba365" d="M-4-9h8v7h-8zM-7-2h2v6h-2z" />
          <path fill="#f0c360" d="M-4-12h8v2h2v3H-6v-3h2z" /><path fill="#ffe396" d="M-3-12h4v2h-4z" />
          <path fill="#31515d" d="M-5-3h10v8H-5z" /><path fill="currentColor" d="M-4-3h2v5h4v-5h2v7h-8z" />
          <path className="factory-worker-reach" fill="#cba365" d="M5-2h2v6H5z" />
      </g>
    </g>
  );
}