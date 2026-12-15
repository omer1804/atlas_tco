import React from "react";

export default function MachineBody({ kind }) {
  switch (kind) {
    // Kornit Atlas MAX: cabinet with a sloped hood, front platen and a side control screen.
    case "printer-atlas": return <>
      <path fill="#364854" d="M-26-31h52v31h-52z" />
      <path fill="#c4d3d5" d="M-26-31l9-8h36l4 8zM-26-31h52v3h-52z" />
      <path fill="#f0a23c" d="M-25-28h50v2h-50z" />
      <path fill="#788f95" d="M-24-25h48v12h-48z" />
      <path fill="#25343a" d="M-22-23h25v10h-25z" />
      <path fill="#8fa6a8" d="M-19-21h19v2h-19zM-19-17h13v2h-13z" />
      <path fill="#25343a" d="M14-23h9v8h-9z" />
      <path fill="#7fe3d0" d="M15-22h7v5h-7z" />
      <path fill="currentColor" d="M16-14h5v2h-5z" />
      <path fill="#e2ebd8" d="M-21-10h26v8h-26z" />
      <path fill="#c6d2c4" d="M-21-4h26v2h-26z" />
      <path fill="#25343a" d="M-23 0h7v4h-7zm33 0h7v4h-7z" />
    </>;
    // Kornit Apollo: one long inline press with the curing tunnel built in at its end.
    case "printer-apollo": return <>
      <path fill="#3b4a56" d="M-26-20h52v20h-52z" />
      <path fill="#8fa6a8" d="M-26-20h52v3h-52z" />
      <path fill="#c4d3d5" d="M-26-27h30v7h-30z" />
      <path fill="#f0a23c" d="M-25-26h28v2h-28z" />
      <path fill="#25343a" d="M-23-16h12v7h-12z" />
      <path fill="#7fe3d0" d="M-22-15h10v4h-10z" />
      <path fill="#5a6b72" d="M6-40h20v40h-20z" />
      <path fill="#c4d3d5" d="M4-40h24v3h-24z" />
      <path fill="#25343a" d="M10-18h12v16h-12z" />
      <path fill="#ffb457" d="M11-11h10v3h-10z" />
      <path fill="#f4bb77" d="M12-6h8v2h-8z" />
      <path fill="#25343a" d="M-23 0h7v4h-7zm36 0h7v4h-7z" />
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