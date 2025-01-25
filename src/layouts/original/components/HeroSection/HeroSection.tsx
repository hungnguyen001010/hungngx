"use client";

import Slider from "react-slick";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import "./herosection.css";
import { IPost } from "@/models/post";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";

const HeroSection = ({ posts }: { posts: IPost[] }) => {
    const { isMobile, useOpen, getLink } = useAuth();

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 10000,
    };

    return (
        <section className="relative h-screen w-full max-h-[51rem] hero-section">
            <Slider {...settings}>
                {posts.map((post, index) => (
                    <div key={index} className="relative cp-hover" onClick={() => useOpen(MAP_WEB_DOMAIN.POST, post.slug)}>
                        <img
                            src={post.thumbUrl || "https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg"}
                            alt={post.title}
                            className="w-full h-[51rem] object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
                            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                            <h2 className="relative text-lg md:text-2xl font-semibold">{post.title}</h2>
                        </div>
                    </div>
                ))}
            </Slider>
            <div className="absolute top-1/2 transform -translate-y-1/2 left-4 z-10">
                <ChevronLeftIcon
                    className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                    onClick={() => (document.querySelector(".hero-section .slick-prev") as HTMLElement)?.click()}
                />
            </div>
            <div className="absolute top-1/2 transform -translate-y-1/2 right-4 z-10">
                <ChevronRightIcon
                    className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                    onClick={() => (document.querySelector(".hero-section .slick-next") as HTMLElement)?.click()}
                />
            </div>
        </section>
    );
};

export default HeroSection;
