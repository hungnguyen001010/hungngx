"use client";
import Image from "next/image";
import vietnamnet from "@/assests/images/authors/vietnamnet.png";
import techity from "@/assests/images/authors/techity.png";
import toquoc from "@/assests/images/authors/toquoc.png";
import tuoitre from "@/assests/images/authors/tuoitre.png";
import vietbao from "@/assests/images/authors/vietbao.png";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

const FooterSlide = () => {
    const items = [
        {
            src: vietnamnet,
            alt: "VietNam Net",
        },
        {
            src: techity,
            alt: "Tecity",
        },
        {
            src: toquoc,
            alt: "Tổ Quốc",
        },
        {
            src: tuoitre,
            alt: "Tuổi trẻ",
        },
        {
            src: vietbao,
            alt: "Việt bảo",
        },
        {
            src: techity,
            alt: "Tecity",
        },
        {
            src: vietnamnet,
            alt: "VietNam Net",
        },
        {
            src: tuoitre,
            alt: "Tuổi trẻ",
        },
    ];

    return (
        <div className="container mx-auto" style={{ marginTop: 40, marginBottom: 60, width: "100%", overflowX: "auto", whiteSpace: "nowrap" }}>
            {/* Top Logos Section */}
            <Swiper
                slidesPerView={5}
                freeMode={true}
                loop={true}
                speed={1}
                autoplay={{
                    delay: 1,
                    disableOnInteraction: false,
                }}
                spaceBetween={20}
            >
                {items.map((item, idx) => {
                    return (
                        <SwiperSlide key={idx} className="h-16 w-32">
                            <Image className="h-16 min-w-32 w-auto" src={item.src} alt={item.alt} />
                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </div>
    );
};

export default FooterSlide;
