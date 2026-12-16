import React from "react";

export default function MachineBody({ kind }) {
  switch (kind) {
    // Kornit Atlas MATRIX: dark cabinet, arched blue hood, light platen rail and a side screen.
    case "printer-atlas": return <>
      <path fill="#2b333a" d="M-26-18h52v21h-52z" />
      <path fill="#39434b" d="M-25-17h23v17h-23zM2-17h23v17H2z" />
      <path fill="#1c2329" d="M-1-16h2v16h-2z" />
      <path fill="#57636b" d="M-14-11h2v7h-2zM12-11h2v7h-2z" />
      <path fill="#48535b" d="M-26-18h52v3h-52z" />
      <path fill="#1c2329" d="M-22 3h6v3h-6zM16 3h6v3h-6z" />
      <path fill="#1a2126" d="M-18-28h26v4h-26z" />
      <path fill="#e9ece9" d="M-27-24h54v6h-54z" />
      <path fill="#c3cbc8" d="M-27-19h54v2h-54z" />
      <path fill="#9fa9a7" d="M-21-22h16v2h-16z" />
      <path fill="#15191d" d="M-23-43h46v19h-46z" />
      <path fill="#2b4bff" d="M-23-43h46v4h-46z" />
      <path fill="#1f3fd8" d="M-23-39h4v15h-4z" />
      <path fill="#0e1216" d="M-18-38h26v10h-26z" />
      <path fill="#3d4a52" d="M-17-31h24v2h-24z" />
      <path fill="#0d1216" d="M13-40h14v13H13z" />
      <path fill="#4fd6c0" d="M15-38h10v4H15z" />
      <path fill="#2c3a40" d="M15-33h10v2H15zM15-30h6v1h-6z" />
    </>;
    // Kornit Apollo: one long inline unit, dark panels framed in orange, with a raised bridge.
    case "printer-apollo": return <>
      <path fill="#23282e" d="M-27-24h54v26h-54z" />
      <path fill="#313840" d="M-27-24h54v4h-54z" />
      <path fill="#161a1f" d="M-24-21h20v18h-20z" />
      <path fill="#f0a23c" d="M-27-24h5v22h-5z" />
      <path fill="#3a4149" d="M-23-20h2v16h-2z" />
      <path fill="#4a545c" d="M-7-33h15v11H-7z" />
      <path fill="#f0a23c" d="M-7-33h15v2H-7z" />
      <path fill="#7a868f" d="M-4-28h9v3h-9z" />
      <path fill="#161a1f" d="M7-21h17v18H7z" />
      <path fill="#f0a23c" d="M5-24h22v2H5zM5-6h22v2H5zM25-22h2v18h-2z" />
      <path fill="#2a3138" d="M10-18h5v12h-5zM17-18h5v12h-5z" />
      <path fill="#1a1f24" d="M-23 2h7v3h-7zM17 2h7v3h-7z" />
    </>;
    // Roll-to-roll DTF printer: film feed roll, print bridge and take-up roll.
    case "printer-r2r": return <>
      <path fill="#3b4a56" d="M-24-21h46v21h-46z" />
      <path fill="#8fa6a8" d="M-24-21h46v3h-46z" />
      <path fill="#d9d3c4" d="M-16-34a9 9 0 1 0 0 18 9 9 0 1 0 0-18z" />
      <path fill="#6b7a83" d="M-19-28h6v6h-6z" />
      <path fill="#d9d3c4" d="M17-13a6 6 0 1 0 0 12 6 6 0 1 0 0-12z" />
      <path fill="#6b7a83" d="M15-9h4v4h-4z" />
      <path fill="#55666f" d="M-7-29h15v6h-15z" />
      <path fill="currentColor" d="M-3-27h7v2h-7z" />
      <path fill="#25343a" d="M-22-17h11v7h-11z" />
      <path fill="#7fe3d0" d="M-21-16h9v4h-9z" />
      <path fill="#f0a23c" d="M-24-25h5v4h-5z" />
      <path d="M-16-24H-7M8-24L17-11" stroke="#e8e2d2" strokeWidth="1.5" fill="none" />
    </>;
    case "dryer": return <>
      <path fill="#463d34" d="M-24-22h48V3h-48z" /><path fill="#e3a95f" d="M-24-22l7-8h36l5 8z" />
      <path fill="#a76b42" d="M-23-22h46v8h-46z" /><path fill="#242c32" d="M-20-14h40v15h-40z" />
      <path fill="#65747a" d="M-19-4h38v3h-38zM-14-25h13v2h-13zM3-25h13v2H3z" />
      <path fill="#fdd27e" d="M-14-12h28v2h-28z" /><path fill="#d88852" d="M-22-14h3V1h-3zM19-14h3V1h-3z" />
    </>;
    case "shaker": return <>
      <path fill="#466175" d="M-20-24h40V4h-40z" /><path fill="#8ba8b5" d="M-20-24l8-8h27l5 8zM-17-22h34v4h-34z" />
      <path fill="#a5c1c7" d="M-8-37H9v6l-5 5h-7l-5-5z" /><path fill="#d7dfc9" d="M-7-37H8v3H-7z" />
      <path fill="#283c49" d="M-14-15H7v11h-21zM11-14h5v9h-5z" /><path fill="currentColor" d="M-11-12H4v2h-15z" />
      <path fill="#829ba4" d="M-17 1h34v3h-34z" />
    </>;
    case "cutting": return <>
      <path fill="#2d5558" d="M-23-17h46V3h-46z" /><path fill="#78a39b" d="M-23-17l7-8h40l-1 8z" />
      <path fill="#578983" d="M-22-16h44v5h-44z" /><path fill="#becbb1" d="M-11-22h24l-3 5h-24z" />
      <path fill="#3c5062" d="M-19-28h37v3h-37zM-19-25h3v10h-3zM15-25h3v10h-3z" />
      <path fill="#e3d088" d="M-1-28h7v5h-7z" /><path fill="#9ebbb3" d="M-18-6h36v2h-36z" />
    </>;
    case "sorting": return <>
      <path fill="#68513e" d="M-24-18h48V2h-48z" /><path fill="#c09b65" d="M-24-18l7-9h35l6 9zM-24-18h48v5h-48z" />
      <path fill="#2f7564" d="M-17-26h12v10h-12z" /><path fill="#79ba96" d="M-17-27h12v4h-12z" />
      <path fill="#a98048" d="M6-26h12v10H6z" /><path fill="#f2c673" d="M6-27h12v4H6z" />
      <path fill="#f2e3bd" d="M-2-23h6v5h-6z" /><path fill="#453c37" d="M-16-10h32v8h-32z" />
    </>;
    case "pressing": return <>
      <path fill="#593d36" d="M-19-15h38V4h-38z" /><path fill="#db9d62" d="M-24-17h48v6h-48z" />
      <path fill="#93877a" d="M-17-21h33l3 4h-39z" /><path fill="#f2dfb8" d="M-8-21H6v4H-8z" />
      <path fill="#86563a" d="M12-33h6v15h-6z" /><path fill="#e6854e" d="M-16-32h30v6h-30z" />
      <path fill="#f4bb77" d="M-13-35h29v3h-29z" /><path fill="#485359" d="M-20-31h6v3h-6z" /><path fill="currentColor" d="M12-8h4v3h-4z" />
    </>;
    default: return null;
  }
}