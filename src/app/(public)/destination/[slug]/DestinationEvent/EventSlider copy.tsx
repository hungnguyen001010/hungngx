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

interface Props {
    data: ISubmission[];
}
const EventSlider: FC<Props> = ({ data }) => {
    const { isMobile } = useAuth();
    const [slidesToShow, setSlidesToShow] = useState(3.5);

    useEffect(() => {
        const updateSlides = () => {
            const width = window.innerWidth;
            if (width < 768) {
                setSlidesToShow(1.2);
            } else {
                setSlidesToShow(3.2);
            }
        };
        updateSlides();
        window.addEventListener("resize", updateSlides);
        return () => window.removeEventListener("resize", updateSlides);
    }, []);

    const settings = {
        dots: true,
        //infinite: true,
        speed: 500,
        slidesToShow: setSlidesToShow,
        slidesToScroll: 1,
        //autoplay: true,
        autoplaySpeed: 1000,
    };

    if (!data) return <></>;

    return (
        <section className="w-full sm:w-[800px]">
            <Swiper
                slidesPerView={3}
                spaceBetween={30}
                pagination={{
                    clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper"
            >
                <SwiperSlide>Slide 1</SwiperSlide>
                <SwiperSlide>Slide 2</SwiperSlide>
                <SwiperSlide>Slide 3</SwiperSlide>
                <SwiperSlide>Slide 4</SwiperSlide>
                <SwiperSlide>Slide 5</SwiperSlide>
                <SwiperSlide>Slide 6</SwiperSlide>
                <SwiperSlide>Slide 7</SwiperSlide>
                <SwiperSlide>Slide 8</SwiperSlide>
                <SwiperSlide>Slide 9</SwiperSlide>
            </Swiper>
        </section>
    );
};

export default EventSlider;
