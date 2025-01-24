import * as React from "react"

function JapaneseFlagIcon(props) {
  return (
    <svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_1238_18265)">
        <path
          d="M12.713 24c6.627 0 12-5.373 12-12s-5.373-12-12-12c-6.628 0-12 5.373-12 12s5.372 12 12 12z"
          fill="#F0F0F0"
        />
        <path
          d="M12.713 17.217a5.217 5.217 0 100-10.434 5.217 5.217 0 000 10.434z"
          fill="#D80027"
        />
      </g>
      <defs>
        <clipPath id="clip0_1238_18265">
          <path fill="#fff" transform="translate(.713)" d="M0 0H24V24H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default JapaneseFlagIcon
