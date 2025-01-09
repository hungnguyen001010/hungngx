import * as React from "react";

function DonViHanhChinhIcon(props) {
    return (
        <svg width={48} height={48} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <mask
                id="a"
                style={{
                    maskType: "luminance",
                }}
                maskUnits="userSpaceOnUse"
                x={3}
                y={3}
                width={42}
                height={42}
            >
                <path d="M3.006 3.006h41.988v41.988H3.006V3.006z" fill="#fff" />
            </mask>
            <g mask="url(#a)" stroke="#6B7280" strokeWidth={2.46021} strokeMiterlimit={10}>
                <path d="M43.764 43.764H4.236v-4.92h39.528v4.92zM12.6 19.919H4.237v-4.92h13.86M6.122 20.392v18.78M30.15 14.998h13.614v4.92h-8.857M41.877 20.392v18.78" />
            </g>
            <path
                d="M35.645 19.918L24 9.813 12.355 19.918h23.29zM12.355 19.918v18.77M35.645 19.919v18.924"
                stroke="#6B7280"
                strokeWidth={2.46021}
                strokeMiterlimit={10}
            />
            <mask
                id="b"
                style={{
                    maskType: "luminance",
                }}
                maskUnits="userSpaceOnUse"
                x={3}
                y={3}
                width={42}
                height={42}
            >
                <path d="M3.006 3.006h41.988v41.988H3.006V3.006z" fill="#fff" />
            </mask>
            <g mask="url(#b)">
                <path d="M30.56 9.157H24v-4.92h6.56v4.92z" stroke="#6B7280" strokeWidth={2.46021} strokeMiterlimit={10} />
            </g>
            <path d="M19.038 39.007V26.788h9.923v12.22M24 27.116v11.481" stroke="#6B7280" strokeWidth={2.46021} strokeMiterlimit={10} />
        </svg>
    );
}

export default DonViHanhChinhIcon;
