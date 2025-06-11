import * as React from "react";

function SpanishFlagIcon(props) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 512 512">
            <defs>
                <clipPath id="circle">
                    <circle cx="256" cy="256" r="256" />
                </clipPath>
            </defs>
            <g clip-path="url(#circle)">
                <rect y="0" width="512" height="170.66" fill="#c60b1e" />
                <rect y="170.66" width="512" height="170.66" fill="#ffc400" />
                <rect y="341.33" width="512" height="170.67" fill="#c60b1e" />
            </g>
        </svg>
    );
}

export default SpanishFlagIcon;
