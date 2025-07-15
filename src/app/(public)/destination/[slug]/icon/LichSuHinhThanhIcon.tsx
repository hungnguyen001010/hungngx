import * as React from "react";

function LichSuHinhThanhIcon(props) {
    return (
        <svg width={32} height={32} viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <mask
                id="a"
                style={{
                    maskType: "luminance",
                }}
                maskUnits="userSpaceOnUse"
                x={2}
                y={1}
                width={45}
                height={46}
            >
                <path d="M46.715 1.951H2.618V46.05h44.097V1.95z" fill="#fff" />
            </mask>
            <g mask="url(#a)">
                <mask
                    id="b"
                    style={{
                        maskType: "luminance",
                    }}
                    maskUnits="userSpaceOnUse"
                    x={2}
                    y={1}
                    width={45}
                    height={46}
                >
                    <path d="M2.618 1.951h44.098V46.05H2.618V1.95z" fill="#fff" />
                </mask>
                <g mask="url(#b)" stroke="#6B7280" strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round">
                    <path
                        d="M18.963 34.58H39.67a4.422 4.422 0 010 8.844H18.5M39.828 34.58V16.71l-2.895-2.106 2.526-1.58-1.737-1.315v-1.685h2.106v-1.58a3.869 3.869 0 00-3.87-3.868H9.034"
                        strokeWidth={2.52674}
                    />
                    <path
                        d="M18.49 39.16c-1.147 0-2.078-.804-2.078-2.302 0-1.356 1.022-2.278 2.206-2.278 1.69 0 3.06 1.79 3.06 3.996 0 2.677-1.662 4.848-3.713 4.848-2.488 0-4.505-2.027-4.505-5.883M8.43 8.839c1.147 0 2.078.804 2.078 2.302 0 1.356-1.022 2.278-2.206 2.278-1.69 0-3.06-1.79-3.06-3.996 0-2.677 1.663-4.848 3.713-4.848 2.488 0 4.505 1.5 4.505 5.883v16.265l2.416 1.567-2.416 2.158v6.843M34.17 10.735H22.772M34.17 15.156H19.404M34.17 19.578H19.404M34.17 24H19.404M34.17 28.421H19.404M21.68 38.055h13.094"
                        strokeWidth={2.52674}
                    />
                    <path d="M8.303 13.42h4.835" strokeWidth={1.57921} />
                </g>
            </g>
        </svg>
    );
}

export default LichSuHinhThanhIcon;
