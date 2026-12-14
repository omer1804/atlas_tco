import React from "react";
import { FLOOR_HEIGHT } from "@/components/workflow/factoryFloorLayout";

export default function FloorBackdrop({ id, width }) {
  const span = width - 12;
  const posts = Array.from({ length: 6 }, (_, i) => `M${Math.round(45 + (width - 94) * i / 5)} 7h6v9h-6z`).join("");
  return (
    <>
      <defs>
        <pattern id={`${id}-tiles`} width="48" height="28" patternUnits="userSpaceOnUse">
          <rect fill="#e8e8e0" width="48" height="28" /><path fill="#eeeee8" d="M0 14 24 0l24 14-24 14z" />
          <path d="m0 14 24-14 24 14-24 14z" fill="none" stroke="#d1d5cd" />
          <rect fill="#d8dbd1" x="23" y="13" width="2" height="2" />
        </pattern>
        <pattern id={`${id}-hazard`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect fill="#dfb965" width="6" height="12" /><rect fill="#89938e" x="6" width="6" height="12" />
        </pattern>
      </defs>
      <rect fill="#f5f6f2" width={width} height={FLOOR_HEIGHT} />
      <rect fill={`url(#${id}-tiles)`} x="6" y="18" width={span} height={FLOOR_HEIGHT - 24} />
      <path fill="#c5ceca" d={`M6 6h${span}v12H6z`} /><path fill="#dde3df" d={`M6 6h${span}v2H6z`} />
      <path fill="#b5c0ba" d={`M6 15h${span}v3H6zM6 ${FLOOR_HEIGHT - 8}h${span}v4H6z`} />
      <path fill="#edf0eb" d={`M20 9h${width - 40}v2H20z`} /><path fill="#9faeaa" d={`M20 11h${width - 40}v2H20z`} />
      <path fill="#a0b0ac" d={posts} />
      <path fill={`url(#${id}-hazard)`} d={`M9 24h20v5H9zM${width - 29} 24h20v5h-20zM9 ${FLOOR_HEIGHT - 19}h20v5H9zM${width - 29} ${FLOOR_HEIGHT - 19}h20v5h-20z`} />
      <path d={`M24 32H${width - 24}`} stroke="#6a837e" strokeWidth="1" strokeDasharray="5 5" opacity=".4" />
      <path fill="#4b3730" d={`M8 60h23v17H8zM${width - 31} 60h23v17h-23z`} />
      <path fill="#a47b53" d={`M8 56h23v7H8zM${width - 31} 56h23v7h-23z`} />
    </>
  );
}