import * as React from "react"

function RussianFlagIcon(props) {
  return (
    <svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_1238_18273)">
        <path
          d="M12.713 24c6.627 0 12-5.373 12-12s-5.373-12-12-12c-6.628 0-12 5.373-12 12s5.372 12 12 12z"
          fill="#F0F0F0"
        />
        <path
          d="M23.966 16.174c.483-1.3.747-2.706.747-4.174 0-1.468-.264-2.874-.747-4.174H1.46A11.974 11.974 0 00.713 12c0 1.468.264 2.874.746 4.174l11.254 1.043 11.254-1.043z"
          fill="#0052B4"
        />
        <path
          d="M12.713 24c5.16 0 9.558-3.256 11.254-7.826H1.459C3.155 20.744 7.554 24 12.713 24z"
          fill="#D80027"
        />
      </g>
      <defs>
        <clipPath id="clip0_1238_18273">
          <path fill="#fff" transform="translate(.713)" d="M0 0H24V24H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default RussianFlagIcon
