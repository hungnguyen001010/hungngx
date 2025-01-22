"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Modal } from "antd";
import { formatDate } from "@/lib/dayutils";
import { useAuth } from "@/providers/auth";
import { IEvent } from "@/models/event";
import { getS3URL } from "@/utils/url-utils";
import LinkHref from "@/components/LinkHref";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const EventCalendarItem = ({ event }: { event: IEvent }) => {
    const { useOpen } = useAuth();

    return (
        <a className="flex-shrink-0 bg-white overflow-hidden cursor-pointer group-event group-event-wight">
            <img
                loading="lazy"
                src={event.thumbUrl}
                alt={event.title}
                className="object-cover img-event group-event-wight rounded-xl cp-hover"
                onClick={() => {
                    useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                }}
            />
            <div className="">
                <h3
                    className="font-inter-body text-multi-line group-event-wight text-event text-[#0B0C0D] cp-hover"
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                    }}
                >
                    {event.title}
                </h3>
                <div className="text-sm text-gray-500 flex items-center gap-2 cp-hover">
                    <img
                        loading="lazy"
                        src={getS3URL(event.author?.avatarUrl)}
                        alt={event.author?.displayName}
                        className="w-6 h-6 rounded-full"
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.userName, "_self");
                        }}
                    />
                    <div className={`flex items-center gap-event flex-col sm:flex-row`}>
                        <span
                            className="font-inter-body-caption cinfo sm-basis-full cp-hover"
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.userName, "_self");
                            }}
                        >
                            {event.author?.displayName}
                        </span>
                        <span className="cicon sm-hidden">•</span>
                        <span className="font-inter-body-caption font sm-basis-full">{formatDate(event.tsUpdated)}</span>
                    </div>
                </div>
            </div>
        </a>
    );
};

export default function CarouselEvent({ events }) {
    const { isMobile } = useAuth();

    return (
        <section className="container mx-auto p-4">
            <h2 className="font-merr-title color-title text-2xl font-bold mb-4">
                <LinkHref className="text-primary" type={MAP_WEB_DOMAIN.EVENTS} href={"/"} target="_blank">
                    Event Calendar
                </LinkHref>
            </h2>
            <div className="w-full">
                <Swiper modules={[Navigation]} navigation={isMobile ? false : true} loop={false} spaceBetween={isMobile ? 18 : 16} slidesPerView={4}>
                    {events.map((event, idx) => (
                        <SwiperSlide key={idx} className="group-event-wight">
                            <EventCalendarItem event={event} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
