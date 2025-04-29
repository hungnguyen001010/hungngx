"use client";
import { IEvent } from "@/models/event";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import TimeEvent from "../../events/TimeEvent";
import { getLabelLocation } from "@/common/options";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import OrganizationAccount from "@/components/AvatarAccount/OrganizationAccount";
import { UserIcon } from "@heroicons/react/24/solid";
import React from "react";

export const SectionCard3 = ({ event }: { event: IEvent }) => {
    const { isMobile, useOpen, t, getLink } = useAuth();

    if (!event) {
        return <React.Fragment></React.Fragment>;
    }

    return (
        <div className="bg-white overflow-hidden v-card-new rounded-[8px]">
            <div className="h-[198px] md:h-[226px] w-full overflow-hidden rounded-[8px]">
                <img
                    loading="lazy"
                    src={getS3URL(event.thumbUrl, isMobile ? "353x193" : "402x226")}
                    alt={event.title}
                    className={`h-[198px] md:h-[226px] w-full object-cover cursor-pointer v-img`}
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                    }}
                />
            </div>
            <div className="p-3 flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                    <OrganizationAccount author={event?.author} className="gap-1 text-gray-500" />
                    <h3 className="text-left font-inter-body-1-strong v-link-title overflow-hidden mb-0" style={{ maxHeight: "44px" }}>
                        <a className="v-link-title" href={getLink(MAP_WEB_DOMAIN.EVENTS, event.slug)} title={event.title}>
                            {event.title}
                        </a>
                    </h3>
                    <div className="" style={{ display: "flex", alignItems: "center" }}>
                        <TimeEvent tsStart={event.tsStart} tsEnd={event.tsEnd} />
                    </div>
                    <div className="font-inter-body-2 text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                        <div>{getLabelLocation(event.location)}</div>
                    </div>
                </div>
                <div className="font-inter-body-2 flex-items-center gap-1 text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                    <UserIcon className="w-4 h-4 min-w-4 min-h-4 text-gray-500" />
                    <div className="lowercase">
                        {event.followerCount} {t("layout.event.follower")}
                    </div>
                </div>
            </div>
        </div>
    );
};
