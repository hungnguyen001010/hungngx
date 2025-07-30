import * as React from "react";

function KhiHauIcon(props) {
    return (
        <svg width={32} height={32} viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <mask
                id="a"
                style={{
                    maskType: "luminance",
                }}
                maskUnits="userSpaceOnUse"
                x={4}
                y={4}
                width={41}
                height={40}
            >
                <path d="M4.934 4.267h39.465v39.466H4.934V4.267z" fill="#fff" />
            </mask>
            <g mask="url(#a)" stroke="#6B7280" strokeWidth={3.08327} strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round">
                <path d="M30.73 17.936A6.064 6.064 0 1136.794 24H12.642M13.515 11.872a6.064 6.064 0 116.064 6.064H6.475M24.666 36.127a6.064 6.064 0 106.064-6.064H6.475" />
            </g>
        </svg>
    );
}

export default KhiHauIcon;
