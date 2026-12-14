import React from "react";
import { BELT_Y } from "@/components/workflow/factoryFloorLayout";

export default function FloorBackdrop({ id, width, centers }) {
  const span = width - 12;
  const belt = width - 78;
  const posts = Array.from({ length: 6 }, (_, i) => `M${Math.round(45 + (width - 94) * i / 5)} 7h6v9h-6z`).join("");
  return (
    <>
      <defs>
        <pattern id={`${id}-tiles`} width="48" height="28" patternUnits="userSpaceOnUse">
          <path fill="#e8e8e0" d="M0 0h48v28H0z" /><path fill="#eeeee8" d="M0 14 24 0l24 14-24 14z" />
          <path d="m0 14 24-14 24 14-24 14z" fill="none" stroke="#d1d5cd" /><path d="M23 13h2v2h-2z" fill="#d8dbd1" />
        </pattern>
        <pattern id={`${id}-rollers`} width="9" height="18" patternUnits="userSpaceOnUse">
          <path fill="#26343b" d="M0 0h9v18H0z" /><path fill="#4a5b62" d="M2 0h4v18H2z" /><path fill="#394950" d="M6 0h1v18H6z" />
        </pattern>
        <pattern id={`${id}-hazard`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path fill="#dfb965" d="M0 0h6v12H0z" /><path fill="#89938e" d="M6 0h6v12H6z" />
        </pattern>
      </defs>
      <rect fill="#f5f6f2" width={width} height="166" />
      <rect fill={`url(#${id}-tiles)`} x="6" y="18" width={span} height="141" />
      <path fill="#c5ceca" d={`M6 6h${span}v12H6z`} /><path fill="#dde3df" d={`M6 6h${span}v2H6z`} />
      <path fill="#b5c0ba" d={`M6 15h${span}v3H6zM6 156h${span}v4H6z`} />
      <path fill="#edf0eb" d={`M20 9h${width - 40}v2H20z`} /><path fill="#9faeaa" d={`M20 11h${width - 40}v2H20z`} />
      <path fill="#a0b0ac" d={posts} />
      <path fill={`url(#${id}-hazard)`} d={`M9 23h20v5H9zM${width - 29} 23h20v5h-20zM9 122h20v6H9zM${width - 29} 122h20v6h-20z`} />
      <path fill="#4b3730" d={`M8 67h23v17H8zM${width - 31} 67h23v17h-23z`} />
      <path fill="#a47b53" d={`M8 63h23v7H8zM${width - 31} 63h23v7h-23z`} />
      <g transform={`translate(0 ${BELT_Y})`}>
        <rect fill="#202d32" x="39" y="-13" width={belt} height="27" />
        <rect fill={`url(#${id}-rollers)`} x="41" y="-10" width={belt - 4} height="20" />
        <path fill="#71838a" d={`M39 -13h${belt}v3H39zM39 10h${belt}v3H39z`} />
        <path fill="#394b53" d={`M39 -11h${belt}v1H39zM39 10h${belt}v1H39z`} />
        <path fill="#dde3df" d={centers.map((x) => `M${Math.round(x) - 3} -13h6v3h-6z`).join("")} />
        <path fill="#496157" d="M12 -9h33v21H12z" /><path fill="#77a995" d="M12 -13h33v6H12zM15 -4h4v14h-4zM39 -4h4v14h-4z" />
        <g transform={`translate(${width - 45} 0)`}>
          <path fill="#695132" d="M0 -9h33v21H0z" /><path fill="#af8550" d="M0 -13h33v6H0zM4 -4h4v14H4zM26 -4h4v14h-4z" />
        </g>
      </g>
    </>
  );
}