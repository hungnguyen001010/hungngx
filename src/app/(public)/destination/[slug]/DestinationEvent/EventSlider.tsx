"use client";
import Slider from "react-slick";
import { ISubmission } from "@/models/submission";
import { FC, useEffect, useState } from "react";
import { HiOutlineArrowCircleLeft, HiOutlineArrowCircleRight } from "react-icons/hi";

import React from "react";
import { useAuth } from "@/providers/auth";
import EventItem from "./EventItem";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import EventEmpty from "./EventEmpty";

const EventSlider: FC = () => {
    const events = useSelector((state: RootState) => state.events.events);
    const [slidesToShow, setSlidesToShow] = useState(3.5);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    useEffect(() => {
        const updateSlides = () => {
            const width = window.innerWidth;
            if (width < 768) {
                setSlidesToShow(1.3);
            } else {
                setSlidesToShow(3.3);
            }
        };
        updateSlides();
        window.addEventListener("resize", updateSlides);
        return () => window.removeEventListener("resize", updateSlides);
    }, []);

    return (
        <section className=" w-full sm:w-[calc(100%-345px)]">
            <div className="absolute  gap-3 top-[0px] right-[0px] hidden sm:flex">
                <button className="swiper-button-prev-custom disabled:opacity-30" disabled={isBeginning || events.length === 0}>
                    <HiOutlineArrowCircleLeft size={35} />
                </button>
                <button className="swiper-button-next-custom disabled:opacity-30" disabled={isEnd || events.length === 0}>
                    <HiOutlineArrowCircleRight size={35} />
                </button>
            </div>
            {events.length > 0 ? (
                <Swiper
                    slidesPerView={slidesToShow}
                    spaceBetween={20}
                    pagination={{ clickable: true }}
                    navigation={{
                        nextEl: ".swiper-button-next-custom",
                        prevEl: ".swiper-button-prev-custom",
                    }}
                    modules={[Pagination, Navigation]}
                    className="mySwiper"
                    onSwiper={swiper => {
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                    }}
                    onSlideChange={swiper => {
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                    }}
                >
                    {events.map(item => {
                        return (
                            <SwiperSlide key={item.eventId} className="pb-4">
                                <EventItem event={item} />
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            ) : (
                <EventEmpty text="Hiện không có sự kiện nào diễn ra vào ngày này" />
            )}
        </section>
    );
};

export default EventSlider;
