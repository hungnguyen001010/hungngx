"use client";
import Slider from "react-slick";
import { ISubmission } from "@/models/submission";
import { FC } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import React from "react";
import { getLabelLocation } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getS3URL } from "@/utils/url-utils";

interface Props {
    data: ISubmission[];
}
const BannerSlider: FC<Props> = ({ data }) => {
    const { isMobile, useOpen } = useAuth();
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 10000,
    };

    if (!data) {
        return <React.Fragment></React.Fragment>;
    }

    return (
        <section className="relative h-screen w-full max-h-hero">
            <Slider {...settings}>
                {data?.map((submission, index) => (
                    <div key={index} className="relative cp-hover" onClick={() => useOpen(MAP_WEB_DOMAIN.SUBMISSION, submission?.submissionId)}>
                        <img
                            src={getS3URL(submission?.data?.resources?.[0]?.resourceId, isMobile ? "382x610" : "1200x675")}
                            alt={submission?.title}
                            className="w-full h-hero object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
                            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                            <div className="relative flex-center flex-col">
                                <h2 className="font-merr-body-1">
                                    <span className="font-merr-body-2">{submission?.title}</span>
                                </h2>
                            </div>
                        </div>

                        <div className="absolute top-4 left-0 right-0   flex justify-center items-center">
                            <div className=" bg-[#00000080] p-4 px-8 h-[32px] sm:h-[48px] rounded-full  flex justify-center items-center">
                                <p className="text-white  m-0 font-bold text-[15px] sm:text-[22px]">{`Trang ${getLabelLocation(submission.location)}`}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
            <div className="absolute top-1/2 transform -translate-y-1/2 left-4 z-11">
                <ChevronLeftIcon
                    className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                    onClick={() => (document.querySelector(".slick-prev") as HTMLElement)?.click()}
                />
            </div>
            <div className="absolute top-1/2 transform -translate-y-1/2 right-4 z-1">
                <ChevronRightIcon
                    className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                    onClick={() => (document.querySelector(".slick-next") as HTMLElement)?.click()}
                />
            </div>
        </section>
    );
};
export default BannerSlider;
