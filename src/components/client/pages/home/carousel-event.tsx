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

const EventCalendarItem = ({ event }: { event: IEvent }) => {
    const { useOpen } = useAuth();

    return (
        <a className="flex-shrink-0 bg-white overflow-hidden cursor-pointer group-event group-event-width">
            <img
                loading="lazy"
                src={event.thumbUrl}
                alt={event.title}
                className="object-cover img-event rounded-xl cp-hover group-event-width"
                onClick={() => {
                    useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                }}
            />
            <div>
                <h3
                    className="font-inter-body text-multi-line group-event-width text-event text-[#0B0C0D] cp-hover"
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                    }}
                >
                    {event.title}
                </h3>
                <div className="text-sm text-gray-500 flex items-center gap-2 cp-hover mt-2">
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
                        <span className="font-inter-body-caption font sm-basis-full">{formatDate(event.tsStart)}</span>
                    </div>
                </div>
            </div>
        </a>
    );
};

export default function CarouselEvent({ events }) {
    const { isMobile } = useAuth();
    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        autoplay: false,
        autoplaySpeed: 10000,
    };

    return (
        <div className="container mx-auto p-4">
            <h2 className="font-merr-title color-title mb-4">
                <LinkHref className="text-primary" type={MAP_WEB_DOMAIN.EVENTS} href={"/"} target="_blank">
                    Event Calendar
                </LinkHref>
            </h2>
            {/* <div className="w-full">
                <Swiper modules={[Navigation]} navigation={isMobile ? false : true} loop={false} spaceBetween={isMobile ? 18 : 16} slidesPerView={4}>
                    {events.map((event, idx) => (
                        <SwiperSlide key={idx} className="group-event-wight">
                            <EventCalendarItem event={event} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div> */}
            <section className="relative w-full max-h-[51rem] event-calendar slider-container">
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
                <div className={`absolute ${isMobile ? "top-[33%]" : "top-1/2"} transform -translate-y-1/2 left-4 z-10`}>
                    <ChevronLeftIcon
                        className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                        onClick={() => (document.querySelector(".event-calendar .slick-prev") as HTMLElement)?.click()}
                    />
                </div>
                <div className={`absolute  ${isMobile ? "top-[33%]" : "top-1/2"} transform -translate-y-1/2 right-4 z-101`}>
                    <ChevronRightIcon
                        className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                        onClick={() => (document.querySelector(".event-calendar .slick-next") as HTMLElement)?.click()}
                    />
                </div>
            </section>
        </div>
    );
}
