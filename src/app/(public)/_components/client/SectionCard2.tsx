"use client";
import { IEvent } from "@/models/event";
import { IPost } from "@/models/post";
import { getS3URL } from "@/utils/url-utils";
import TimeEvent from "../../events/TimeEvent";
import { getLabelLocation } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import React from "react";

export const SectionCard2 = ({ event, height = 96 }: { event: IEvent; height?: number }) => {
    const { isMobile, useOpen, t } = useAuth();

    if (!event) {
        return <React.Fragment></React.Fragment>;
    }
    return (
        <div className="bg-white shadow rounded overflow-hidden mb-4">
            <img
                loading="lazy"
                src={getS3URL(event.thumbUrl, isMobile ? "395x232" : "315x177")}
                alt={event.title}
                className={`h-${height} w-full object-cover cursor-pointer`}
                onClick={() => {
                    useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                }}
            />
            <div className="p-6">
                <div className="text-sm text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                    <img
                        loading="lazy"
                        src={getS3URL(event?.author?.avatarUrl || event?.author?.avatar, "24x24")}
                        style={{ width: "24px", height: "24px", marginRight: "20px", borderRadius: "200px" }}
                        alt={event?.author?.displayName}
                        className={`h-[24px] w-[24px] object-cover cp-hover`}
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.slug, "_self");
                        }}
                    />
                    <div
                        className="mr-3 cursor-pointer cp-hover"
                        style={{ color: "#0B0C0D" }}
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.slug, "_self");
                        }}
                    >
                        {event?.author?.displayName}
                    </div>
                </div>
                <h3
                    className="text-lg font-semibold cursor-pointer cp-hover overflow-hidden"
                    style={{ maxHeight: "82px" }}
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                    }}
                >
                    {event.title}
                </h3>
                <div className="text-sm mt-2" style={{ display: "flex", alignItems: "center" }}>
                    <TimeEvent tsStart={event?.tsStart} tsEnd={event?.tsEnd} />
                </div>
                <div className="text-sm text-gray-500 mt-4" style={{ display: "flex", alignItems: "center" }}>
                    <div>{getLabelLocation(event?.location)}</div>
                </div>
                <div className="text-sm text-gray-500 mt-4" style={{ display: "flex", alignItems: "center" }}>
                    <svg width={17} height={17} viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M8.4999 7.27131C9.82539 7.27131 10.8999 6.1968 10.8999 4.87131C10.8999 3.54583 9.82539 2.47131 8.4999 2.47131C7.17442 2.47131 6.0999 3.54583 6.0999 4.87131C6.0999 6.1968 7.17442 7.27131 8.4999 7.27131Z"
                            fill="#6B7280"
                        />
                        <path
                            d="M2.8999 14.4713C2.8999 11.3785 5.40711 8.87131 8.4999 8.87131C11.5927 8.87131 14.0999 11.3785 14.0999 14.4713H2.8999Z"
                            fill="#6B7280"
                        />
                    </svg>
                    <div>
                        {event.followerCount} {t("layout.event.follower")}
                    </div>
                </div>
            </div>
        </div>
    );
};
