"use client";
import Slider from "react-slick";
import { ISubmission } from "@/models/submission";
import { FC, useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import React from "react";
import { useAuth } from "@/providers/auth";
import EventItem from "./EventItem";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import EventEmpty from "./EventEmpty";

interface Props {
    data: ISubmission[];
}
const EventSlider: FC<Props> = ({ data }) => {
    const { isMobile } = useAuth();
    const events = useSelector((state: RootState) => state.events.events);
    const [slidesToShow, setSlidesToShow] = useState(3.5);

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

    if (!data) return <></>;

    return (
        <section className="w-full sm:w-[calc(100%-345px)]">
            {events.length > 0 ? (
                <Swiper
                    slidesPerView={slidesToShow}
                    spaceBetween={20}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination]}
                    className="mySwiper"
                >
                    {[1, 2, 3, 4, 5].map(item => {
                        return (
                            <SwiperSlide key={item} className="pb-4">
                                <EventItem />
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            ) : (
                <EventEmpty text="Không có sự kiện nào diễn ra vào ngày này" />
            )}
        </section>
    );
};

export default EventSlider;
