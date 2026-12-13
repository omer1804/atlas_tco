import React from "react";

export default function MachineBody({ kind }) {
  switch (kind) {
    case "printer": return <>
      <path fill="#364854" d="M-26-23h52v25h-52zM-22 2h7v5h-7zm34 0h7v5h-7z" />
      <path fill="#c4d3d5" d="M-26-23l7-8h43l2 8zM-26-23h52v5h-52z" />
      <path fill="#788f95" d="M-25-18h50v16h-50z" /><path fill="#25343a" d="M-18-17h31v13h-31z" />
      <path fill="#5d7981" d="M-15-14h25v2h-25z" /><path fill="#e2ebd8" d="M-11-11H5v6h-16z" /><path fill="currentColor" d="M-7-10h4v3h-4zM18-14h4v4h-4z" /><path fill="#283943" d="M17-8h6v4h-6z" />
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