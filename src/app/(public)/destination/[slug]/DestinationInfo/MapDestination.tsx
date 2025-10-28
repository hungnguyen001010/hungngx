"use client";
import { useAuth } from "@/providers/auth";
import { FC } from "react";

interface Props {
    displayName: string;
}

const MapDestination: FC<Props> = ({ displayName }) => {
    const { isMobile } = useAuth();
    if (!displayName) return null;
    if (displayName !== "Cao Bằng") return null;

    const src = `https://vr360.yoolife.vn/map-34-province?project=34&city=${displayName}`;

    return (
        <div className={`relative w-full overflow-hidden rounded-xl ${isMobile ? "h-[600px]" : "aspect-video"}`}>
            <iframe
                src={src}
                title={`VR360 - ${displayName}`}
                loading="lazy"
                className="w-full h-full border-none"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
            />
        </div>
    );
};

export default MapDestination;
