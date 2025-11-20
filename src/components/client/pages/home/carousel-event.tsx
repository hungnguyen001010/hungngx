"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Col, Modal, Row } from "antd";
import { useAuth } from "@/providers/auth";
import { IEvent } from "@/models/event";
import { getS3URL } from "@/utils/url-utils";
import LinkHref from "@/components/LinkHref";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import Slider from "react-slick";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import "./carousel-event.css";
import { formatDate } from "@/utils/dayutils";
import OrganizationAccount from "@/components/AvatarAccount/OrganizationAccount";

const EventCalendarItem = ({ event }: { event: IEvent }) => {
    const { useOpen, getLink, isMobile } = useAuth();

    return (
        <div className="w-full min-w-[166px] md:min-w-[283px] max-w-[166px] md:max-w-[283px] mt-0 md:mt-[6px]">
            <div className="flex flex-col flex-items-center justify-between bg-white rounded-[7px] md:rounded-[12px] gap-2 md:gap-4">
                <picture>
                    <source srcSet={getS3URL(event.thumbUrl, isMobile ? "166x228" : "283x390")} />
                    <img
                        loading="lazy"
                        src={getS3URL(event.thumbUrl, isMobile ? "166x228" : "283x390")}
                        alt={event.title}
                        className="cp-hover w-full h-[228px] md:h-[390px] object-cover rounded-[7px] md:rounded-[12px] cp-hover"
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                        }}
                    />
                </picture>
                <div className="w-full flex flex-col gap-2">
                    <h3 className={`mb-0 text-multi-line text-event text-[#0B0C0D] ${isMobile ? "font-inter-body-2-trong " : "font-inter-body-1-strong"}`}>
                        <a className="v-link" href={getLink(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self")} title={event.title}>
                            {event.title}
                        </a>
                    </h3>
                    <div className="w-full flex-items-center gap-2">
                        <picture>
                            <source srcSet={getS3URL(event?.author?.avatarUrl, "24x24")} />
                            <img
                                loading="lazy"
                                src={getS3URL(event?.author?.avatarUrl, "24x24")}
                                alt={event?.author?.displayName}
                                className="min-w-6 min-h-6 w-6 h-6 bg-white rounded-[24px]"
                            />
                        </picture>
                        <div className={`w-full ${isMobile ? "gap-[2px] flex flex-col" : "flex-items-center gap-2"}`}>
                            <a
                                href={getLink(MAP_WEB_DOMAIN.ORGANIZATION, event?.author?.slug)}
                                title={event?.author?.displayName}
                                className={"flex-items-center v-link min-h-[44px]"}
                            >
                                <span className="finter-caption">{event?.author?.displayName}</span>
                            </a>
                            <div className="bg-gray-400 rounded-[4px] w-1 min-w-1 h-1 min-h-1 sm-hidden"></div>
                            <span className="font-inter-time min-w-[80px] text-[#666666]" suppressHydrationWarning>
                                {formatDate(event?.tsStart)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function CarouselEvent({ events }) {
    const { isMobile, t } = useAuth();
    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: isMobile ? 2 : 4,
        slidesToScroll: isMobile ? 2 : 4,
        autoplay: true,
        autoplaySpeed: 7000,
    };

    return (
        <div className="w-full flex flex-col gap-3 md:gap-4 px-4 pt-6 pb-12 md:pb-[64px]">
            <h2 className="font-merr-title text-[#142A6C] mb-0">
                <LinkHref className="v-link" type={MAP_WEB_DOMAIN.EVENTS} href={"/"} target="_blank">
                    {t("tund.ev_calendar")}
                </LinkHref>
            </h2>
            <section className="relative w-full max-h-hero event-calendar slider-container">
                <Slider {...settings} className="event-setting">
                    {events?.length > 0 ? (
                        events?.map((event, index) => (
                            <div key={index} className="flex gap-4">
                                <EventCalendarItem event={event} />
                            </div>
                        ))
                    ) : (
                        <p>No events available</p>
                    )}
                </Slider>
                {!isMobile && (
                    <div className={`absolute ${isMobile ? "top-[33%]" : "top-1/2"} transform -translate-y-1/2 left-4 z-1`}>
                        <ChevronLeftIcon
                            className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                            onClick={() => (document.querySelector(".event-calendar .slick-prev") as HTMLElement)?.click()}
                        />
                    </div>
                )}
                {!isMobile && (
                    <div className={`absolute  ${isMobile ? "top-[33%]" : "top-1/2"} transform -translate-y-1/2 right-4 z-1`}>
                        <ChevronRightIcon
                            className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                            onClick={() => (document.querySelector(".event-calendar .slick-next") as HTMLElement)?.click()}
                        />
                    </div>
                )}
            </section>
        </div>
    );
}
