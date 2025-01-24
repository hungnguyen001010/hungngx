import * as React from "react"

function FrenchFlagIcon(props) {
  return (
    <svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_1238_18257)">
        <path
          d="M12.713 24c6.627 0 12-5.373 12-12s-5.373-12-12-12c-6.628 0-12 5.373-12 12s5.372 12 12 12z"
          fill="#F0F0F0"
        />
        <path
          d="M24.713 12c0-5.16-3.257-9.558-7.826-11.254v22.508c4.57-1.696 7.826-6.095 7.826-11.254z"
          fill="#D80027"
        />
        <path
          d="M.713 12c0 5.16 3.256 9.558 7.826 11.254V.746C3.969 2.442.713 6.84.713 12z"
          fill="#0052B4"
        />
      </g>
      <defs>
        <clipPath id="clip0_1238_18257">
          <path fill="#fff" transform="translate(.713)" d="M0 0H24V24H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default FrenchFlagIcon
