import React from "react";

export default function OperatorSprite({ x, active }) {
  return (
    <g transform={`translate(${x} 129) scale(1.3)`} opacity={active ? 1 : .9}>
      <path fill="#162528" d="M-7 6H7l4 4H-4z" />
      <g className={active ? "factory-worker-active" : undefined}>
        <path fill="#cba365" d="M-4-9h8v7h-8z" />
        <path fill="#f0c360" d="M-4-12h8v2h2v3H-6v-3h2z" /><path fill="#ffe396" d="M-3-12h4v2h-4z" />
        <path fill="#31515d" d="M-5-3h10v8H-5z" /><path fill="currentColor" d="M-4-3h2v5h4v-5h2v7h-8z" />
        <path fill="#cba365" d="M-7-2h2v6h-2zM5-2h2v6H5z" /><path fill="#18272f" d="M-5 4h4v4h-4zM1 4h4v4H1z" />
      </g>
    </g>
  );
}