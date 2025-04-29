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

const Multimedia = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const categoryId = "0599256757e84a2b9506a0d7367f24a2";
    const { t, useOpen, isMobile } = useAuth();

    useEffect(() => {
        dispatch(fetchPostsByCategoryIdAsync({ categoryId: categoryId, page: 1, pageSize: 6, more: false }));
    }, [dispatch]);

    const featuredVideos = posts.map(post => ({
        thumbUrl: getS3URL(post.thumbUrl, isMobile ? "382x610" : "1200x675"),
        thumbVideo: getS3URL(post.thumbVideo),
        title: post.title,
        slug: post.slug,
        description: post.description,
    })) as IVideo[];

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
                <h2 className="font-merr-title w-full session-width">
                    <LinkHref className="text-primary" type={MAP_WEB_DOMAIN.CATEGORY} href={"multimedia"} target="_blank">
                        {t("tund.multimedia")}
                    </LinkHref>
                </h2>
            </div>
            <section className="relative w-full min-h-hero max-h-hero multimedia">
                <Slider {...settings}>
                    {featuredVideos?.length > 0 ? (
                        featuredVideos?.map((video, index) => (
                            <div key={index}>
                                <VideoCard
                                    videos={[video]}
                                    isFeatured={true}
                                    colSpan={24}
                                    isHero={true}
                                    onClick={() => useOpen(MAP_WEB_DOMAIN.POST, video.slug)}
                                />
                            </div>
                        ))
                    ) : (
                        <p>No videos available</p>
                    )}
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

export default Multimedia;
