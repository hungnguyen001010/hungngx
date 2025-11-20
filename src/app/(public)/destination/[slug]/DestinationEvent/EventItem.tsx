"use client";
import TimeEvent from "@/app/(public)/events/TimeEvent";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import OrganizationAccount from "@/components/AvatarAccount/OrganizationAccount";
import { IEvent } from "@/models/event";
import { useAuth } from "@/providers/auth";
import { getTimeStatus } from "@/utils/dayutils";
import { getS3URL } from "@/utils/url-utils";
import Image from "next/image";
import { FC } from "react";
import { FaUser } from "react-icons/fa6";
import { getLabelLocation } from "@/common/options";

interface Props {
    event: IEvent;
}
const EventItem: FC<Props> = ({ event }) => {
    const { t, useOpen, getLink } = useAuth();
    const { msg } = getTimeStatus(event.tsStart, event.tsEnd);
    return (
        <div className="flex flex-col shadow-lg h-[320px] sm:h-[300px] rounded-[20px] p-4 border border-gray-200">
            <img
                alt={event.title}
                src={getS3URL(event.thumbUrl, "384x222")}
                className={`h-[145px] w-full object-cover cursor-pointer rounded-lg`}
                onClick={() => {
                    useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                }}
            />
            <div>
                <div className="flex gap-2 py-2 items-center">
                    <picture>
                        <source srcSet={getS3URL(event.author.avatarUrl, "24x24")} />
                        <img
                            loading="lazy"
                            src={getS3URL(event.author.avatarUrl, "24x24")}
                            alt={event.author.slug}
                            className="w-[18px] h-[18px] rounded-full"
                            style={{
                                border: "0.96px solid #D1D5DB",
                            }}
                        />
                    </picture>
                    <p className="font-normal m-0 text-[#666666] text-[11px]">{event.author.displayName}</p>
                </div>
                <a className="v-link-title" href={getLink(MAP_WEB_DOMAIN.EVENTS, event.slug)} title={event.title}>
                    <p className="line-clamp-2 font-semibold text-[12px]">{event.title}</p>
                </a>
                <p className="text-[#3B82F6] m-0 font-semibold text-[11px]">{msg}</p>

                <p className="my-2 text-[#6B7280] text-[11px]">{getLabelLocation(event.location)}</p>
                <div className="flex gap-2 items-center mt-4 text-[#6B7280]">
                    <FaUser />
                    <p className="m-0 text-[11px]">
                        {event.followerCount} {t("layout.event.follower")}
                    </p>
                </div>
            </div>
        </div>
    );
};
export default EventItem;
