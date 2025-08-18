"use client";

import { fetchPostsByCategoryIdAsync } from "@/action/postSlice";
import VideoCard, { IVideo, IVideoCardProps } from "@/components/VideoGallery/VideoCard";
import { RootState, useAppDispatch } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import Slider from "react-slick";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import LinkHref from "@/components/LinkHref";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";
import TitleCustom from "./Title";
import { ICategory } from "@/models/category";

interface Props {
    category: ICategory;
    titleBg: string;
}

const MultimediaCustom = ({ category, titleBg }: Props) => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const categoryId = category?.categoryId ?? "0599256757e84a2b9506a0d7367f24a2";
    const { isMobile, useOpen, getLink } = useAuth();

    useEffect(() => {
        dispatch(fetchPostsByCategoryIdAsync({ categoryId: categoryId, page: 1, pageSize: 6, more: false }));
    }, [dispatch, categoryId]);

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
        <div className="pt-5 w-full flex flex-col">
            <div className="w-full flex-center">
                <div className="w-full session-width">
                    <TitleCustom category={category} titleBg={titleBg} />
                </div>
            </div>
            <section className="relative w-full min-h-hero max-h-hero multimedia">
                <Slider {...settings}>
                    {posts.map((post, index) => (
                        <div key={index} className="relative">
                            <a href={getLink(MAP_WEB_DOMAIN.POST, post.slug)} title={post.title}>
                                <img
                                    loading={"lazy"}
                                    src={getS3URL(post.thumbUrl, isMobile ? "382x610" : "1200x675")}
                                    alt={post.title}
                                    className="w-full h-hero object-cover"
                                />
                            </a>
                            <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                                <h2 className="relative text-lg md:text-2xl mx-1 font-semibold text-white v-link">
                                    <a className="v-link" href={getLink(MAP_WEB_DOMAIN.POST, post.slug)} title={post.title}>
                                        {post.title}
                                    </a>
                                </h2>
                            </div>
                        </div>
                    ))}
                </Slider>
                <div className="absolute top-1/2 transform -translate-y-1/2 left-4 z-1">
                    <ChevronLeftIcon
                        className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                        onClick={() => (document.querySelector(".multimedia .slick-prev") as HTMLElement)?.click()}
                    />
                </div>
                <div className="absolute top-1/2 transform -translate-y-1/2 right-4 z-1">
                    <ChevronRightIcon
                        className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                        onClick={() => (document.querySelector(".multimedia .slick-next") as HTMLElement)?.click()}
                    />
                </div>
            </section>
        </div>
    );
};

export default MultimediaCustom;
