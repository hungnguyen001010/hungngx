"use client";

import { useEffect, useState } from "react";
import { isMobile } from "react-device-detect";

const useDevice = (): { isMobile: boolean; isWebPC: boolean } => {
    const [mobile, setMobile] = useState<boolean>(isMobile || (typeof window !== "undefined" && window && window.innerWidth <= 768));

    function handleWindowSizeChange() {
        setMobile(window.innerWidth <= 768);
    }
    useEffect(() => {
        window.addEventListener("resize", handleWindowSizeChange);
        return () => {
            if (typeof window === "undefined") {
                return;
            }
            window.removeEventListener("resize", handleWindowSizeChange);
        };
    }, []);

    return {
        isMobile: mobile,
        isWebPC: !mobile,
    };
};

export default useDevice;
