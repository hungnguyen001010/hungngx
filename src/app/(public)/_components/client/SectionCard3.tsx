"use client";
import { formatDate } from "@/lib/dayutils";
import { IEvent } from "@/models/event";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import TimeEvent from "../../events/TimeEvent";
import { getLabelLocation } from "@/common/options";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export const SectionCard3 = ({ event }: { event: IEvent }) => {
    const { isMobile, useOpen, t } = useAuth();

    if (!event) {
        return <></>;
    }

    return (
        <div className="bg-white overflow-hidden mb-4">
            <img
                loading="lazy"
                src={event.thumbUrl}
                alt={event.title}
                className={`h-[222px] w-full object-cover cursor-pointer rounded-lg`}
                onClick={() => {
                    useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                }}
            />
            <div className="p-3 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <div className="text-sm text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                        <img
                            loading="lazy"
                            src={getS3URL(event.author?.avatarUrl)}
                            style={{ width: "24px", height: "24px", marginRight: "4px", borderRadius: "200px" }}
                            alt={event.author?.displayName}
                            className={`h-[24px] w-[24px] object-cover cp-hover`}
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.userName, "_self");
                            }}
                        />
                        <div
                            className="mr-3 font-inter-body-2 cursor-pointer cp-hover text-[#6B7280]"
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.userName, "_self");
                            }}
                        >
                            {event.author?.displayName}
                        </div>
                    </div>

                    <h3
                        className="text-lg font-inter-body-1-strong text-gray-900 cursor-pointer cp-hover overflow-hidden"
                        style={{ maxHeight: "54px" }}
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                        }}
                    >
                        {event.title}
                    </h3>
                    <div className="text-sm  font-inter-body-2-trong text-gray-900" style={{ display: "flex", alignItems: "center" }}>
                        <TimeEvent tsStart={event.tsStart} tsEnd={event.tsEnd} />
                    </div>
                    <div className="text-sm text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                        <div>{getLabelLocation(event.location)}</div>
                    </div>
                </div>
                <div className="text-sm text-gray-500 gap-1" style={{ display: "flex", alignItems: "center" }}>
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
