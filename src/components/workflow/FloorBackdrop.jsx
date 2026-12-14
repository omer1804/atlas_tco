import React from "react";

export default function FloorBackdrop({ id, width, centers }) {
  const span = width - 12;
  const belt = width - 78;
  const posts = Array.from({ length: 6 }, (_, i) => `M${Math.round(45 + (width - 94) * i / 5)} 15h6v12h-6z`).join("");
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
      <rect fill={`url(#${id}-tiles)`} x="6" y="30" width={span} height="125" />
      <path fill="#c5ceca" d={`M6 8h${span}v22H6z`} /><path fill="#dde3df" d={`M6 8h${span}v3H6z`} />
      <path fill="#b5c0ba" d={`M6 27h${span}v7H6zM6 153h${span}v6H6z`} />
      <path fill="#edf0eb" d={`M20 18h${width - 40}v3H20z`} /><path fill="#9faeaa" d={`M20 21h${width - 40}v3H20z`} />
      <path fill="#a0b0ac" d={posts} />
      <path fill={`url(#${id}-hazard)`} d={`M10 39h34v5H10zM${width - 44} 39h34v5h-34zM10 143h58v6H10zM${width - 68} 143h58v6h-58z`} />
      <path d={`M56 49H${width - 56}M75 142H${width - 75}`} stroke="#6a837e" strokeWidth="1" strokeDasharray="5 5" opacity=".45" />
      <path fill="#202d32" d={`M39 90h${belt}v24H39zM46 112h7v10h-7zM${Math.round(width * .27)} 112h7v10h-7zM${Math.round(width * .72)} 112h7v10h-7zM${width - 53} 112h7v10h-7z`} />
      <rect fill={`url(#${id}-rollers)`} x="41" y="91" width={belt - 4} height="18" />
      <path fill="#71838a" d={`M39 87h${belt}v3H39zM39 109h${belt}v3H39z`} /><path fill="#394b53" d={`M39 90h${belt}v2H39zM39 112h${belt}v2H39z`} />
      <path fill="#496157" d="M12 90h33v22H12z" /><path fill="#77a995" d="M12 85h33v6H12zM15 95h4v14h-4zM39 95h4v14h-4z" />
      <path fill="#4b3730" d="M23 64h23v17H23z" /><path fill="#a47b53" d="M23 60h23v7H23z" />
      <g transform={`translate(${width - 45} 0)`}>
        <path fill="#695132" d="M0 91h33v21H0z" /><path fill="#af8550" d="M0 85h33v6H0zM4 94h4v15H4zM26 94h4v15h-4z" />
        <path fill="#4b3730" d="M1 117h23v15H1z" /><path fill="#a47b53" d="M1 114h23v7H1z" />
      </g>
      <path fill="#697b79" d={centers.map((x) => `M${Math.round(x) - 1} 146h3v3h-3z`).join("")} />
    </>
  );
}