import React from "react";

export default function FloorBackdrop({ id }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-tiles`} width="48" height="28" patternUnits="userSpaceOnUse">
          <path fill="#26383e" d="M0 0h48v28H0z" /><path fill="#2a3d43" d="M0 14 24 0l24 14-24 14z" />
          <path d="m0 14 24-14 24 14-24 14z" fill="none" stroke="#213238" /><path d="M23 13h2v2h-2z" fill="#31464b" />
        </pattern>
        <pattern id={`${id}-rollers`} width="9" height="18" patternUnits="userSpaceOnUse">
          <path fill="#26343b" d="M0 0h9v18H0z" /><path fill="#4a5b62" d="M2 0h4v18H2z" /><path fill="#394950" d="M6 0h1v18H6z" />
        </pattern>
        <pattern id={`${id}-hazard`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path fill="#5b512e" d="M0 0h6v12H0z" /><path fill="#252e30" d="M6 0h6v12H6z" />
        </pattern>
      </defs>
      <path fill="#121f25" d="M0 0h560v166H0z" />
      <path fill={`url(#${id}-tiles)`} d="M6 30h548v125H6z" />
      <path fill="#354950" d="M6 8h548v22H6z" /><path fill="#526770" d="M6 8h548v3H6z" />
      <path fill="#1c2b31" d="M6 27h548v7H6zM6 153h548v6H6z" />
      <path fill="#647277" d="M20 18h520v3H20z" /><path fill="#202f35" d="M20 21h520v3H20z" />
      <path fill="#869196" d="M45 15h6v12h-6zM127 15h6v12h-6zM216 15h6v12h-6zM337 15h6v12h-6zM425 15h6v12h-6zM511 15h6v12h-6z" />
      <path fill={`url(#${id}-hazard)`} d="M10 39h34v5H10zM516 39h34v5h-34zM10 143h58v6H10zM492 143h58v6h-58z" />
      <path d="M56 49h448M75 142h410" stroke="#6a837e" strokeWidth="1" strokeDasharray="5 5" opacity=".45" />
      <path fill="#202d32" d="M39 90h482v24H39zM46 112h7v10h-7zM150 112h7v10h-7zM403 112h7v10h-7zM507 112h7v10h-7z" />
      <path fill={`url(#${id}-rollers)`} d="M41 91h478v18H41z" />
      <path fill="#71838a" d="M39 87h482v3H39zM39 109h482v3H39z" /><path fill="#394b53" d="M39 90h482v2H39zM39 112h482v2H39z" />
      <path fill="#496157" d="M12 90h33v22H12z" /><path fill="#77a995" d="M12 85h33v6H12zM15 95h4v14h-4zM39 95h4v14h-4z" />
      <path fill="#695132" d="M515 91h33v21h-33z" /><path fill="#af8550" d="M515 85h33v6h-33zM519 94h4v15h-4zM541 94h4v15h-4z" />
      <path fill="#4b3730" d="M23 64h23v17H23zM516 117h23v15h-23z" /><path fill="#a47b53" d="M23 60h23v7H23zM516 114h23v7h-23z" />
      <path fill="#697b79" d="M93 146h3v3h-3zM188 146h3v3h-3zM278 146h3v3h-3zM369 146h3v3h-3zM464 146h3v3h-3z" />
    </>
  );
}