"use client";

import Slider from "react-slick";
import { ChevronLeftIcon, ChevronRightIcon, PlayIcon } from "@heroicons/react/24/outline";
import "./herosection.css";
import { IPost } from "@/models/post";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";
import React from "react";
import { getS3URL } from "@/utils/url-utils";
import Image from "next/image";

const HeroSection = ({ posts, lazy = false }: { posts: IPost[]; lazy?: boolean }) => {
    const { isMobile, useOpen, getLink } = useAuth();

    const settings = {
        dots: false,
        infinite: posts.length > 1,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 10000,
    };

    return (
        <section className="relative h-hero hero-section w-full max-h-hero">
            <Slider {...settings}>
                {posts.map((post, index) => (
                    <div key={index} className="relative">
                        <a href={getLink(MAP_WEB_DOMAIN.POST, post.slug)} title={post.title}>
                            <Image
                                src={getS3URL(post.thumbUrl, isMobile ? "382x610" : "1200x675")}
                                alt={post.title}
                                width={isMobile ? 382 : 1200}
                                height={isMobile ? 610 : 675}
                                className="w-full h-hero object-cover"
                                priority={index === 0 && !lazy}
                            />
                        </a>
                        <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
                            <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-black via-black/70 to-transparent opacity-95"></div>
                            <h2 className="relative text-lg md:text-2xl mx-1 font-semibold text-white v-link">
                                <a className="v-link" href={getLink(MAP_WEB_DOMAIN.POST, post.slug)} title={post.title}>
                                    {post.title}
                                </a>
                            </h2>
                        </div>
                    </div>
                ))}
            </Slider>
            <div
                className="absolute left-0 top-0 w-[56px] h-full flex-items-center z-1 cp-hover"
                onClick={() => {
                    document.querySelectorAll(".hero-section .slick-prev").forEach(prev => {
                        (prev as HTMLElement).click();
                    });
                }}
            >
                <ChevronLeftIcon className="w-14 h-14 text-white rounded-full p-2 cursor-pointer" />
            </div>
            <div
                className="absolute right-0 top-0 w-[56px] h-full flex-items-center z-1 cp-hover"
                onClick={() => {
                    document.querySelectorAll(".hero-section .slick-next").forEach(next => {
                        (next as HTMLElement).click();
                    });
                }}
            >
                <ChevronRightIcon className="w-14 h-14 text-white rounded-full p-2 cursor-pointer" />
            </div>
        </section>
    );
};

export default HeroSection;
