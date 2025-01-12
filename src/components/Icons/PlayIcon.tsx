import * as React from "react";

function PlayIcon(props) {
    return (
        <svg width={64} height={64} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <rect x={1} y={1} width={62} height={62} rx={31} stroke="#fff" strokeWidth={2} />
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M22 23.537c0-1.902 2.039-3.106 3.705-2.19l15.387 8.462c1.727.95 1.727 3.431 0 4.382l-15.385 8.462C24.04 43.57 22 42.364 22 40.463L22 23.537z"
                fill="#fff"
            />
        </svg>
    );
}

export default PlayIcon;
