import React from "react";

const FRONT_AISLE = 133;
const REAR_AISLE = 50;

function patrolMotion(width, index, crewSize) {
  const left = -width / 2;
  const right = width / 2;
  const corners = [[left, FRONT_AISLE], [right, FRONT_AISLE], [right, REAR_AISLE], [left, REAR_AISLE]];
  const phase = (.125 + index / crewSize) % 1;
  const segment = phase * corners.length;
  const corner = Math.floor(segment);
  const [fromX, fromY] = corners[corner];
  const [toX, toY] = corners[(corner + 1) % corners.length];
  const x = fromX + (toX - fromX) * (segment - corner);
  const y = fromY + (toY - fromY) * (segment - corner);
  const seconds = 2 * (width + FRONT_AISLE - REAR_AISLE) / 38;
  return {
    "--patrol-left": `${left}px`, "--patrol-right": `${right}px`,
    "--patrol-front": `${FRONT_AISLE}px`, "--patrol-rear": `${REAR_AISLE}px`,
    "--patrol-duration": `${seconds}s`, "--patrol-delay": `${-phase * seconds}s`,
    "--worker-entry": y > (FRONT_AISLE + REAR_AISLE) / 2 ? "14px" : "-14px",
    transform: `translate(${x}px, ${y}px)`,
  };
}

export default function OperatorSprite({ patrolWidth, index, crewSize }) {
  return (
    <g className="factory-worker-patrol" style={patrolMotion(patrolWidth, index, crewSize)}>
      <g className="factory-worker-arrival">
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
    </g>
  );
}