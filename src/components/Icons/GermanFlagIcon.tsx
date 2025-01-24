import * as React from "react"

function GermanFlagIcon(props) {
  return (
    <svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_1238_18261)">
        <path
          d="M1.46 16.174C3.154 20.744 7.553 24 12.712 24c5.16 0 9.558-3.256 11.254-7.826L12.713 15.13 1.46 16.174z"
          fill="#FFDA44"
        />
        <path
          d="M12.713 0C7.553 0 3.155 3.256 1.46 7.826L12.713 8.87l11.254-1.044C22.27 3.256 17.873 0 12.713 0z"
          fill="#000"
        />
        <path
          d="M1.46 7.826A11.974 11.974 0 00.712 12c0 1.468.264 2.874.746 4.174h22.508c.482-1.3.746-2.706.746-4.174 0-1.468-.264-2.874-.747-4.174H1.46z"
          fill="#D80027"
        />
      </g>
      <defs>
        <clipPath id="clip0_1238_18261">
          <path fill="#fff" transform="translate(.713)" d="M0 0H24V24H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default GermanFlagIcon
