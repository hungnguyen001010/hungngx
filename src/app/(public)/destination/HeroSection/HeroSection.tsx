"use client";

import Slider from "react-slick";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import "./herosection.css";
import { ISubmission } from "@/models/submission";
import { getLinkSubmissionDetail, getS3URL } from "@/utils/url-utils";
import { getLabelLocation } from "@/common/options";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";
import React from "react";

function FlagIcon(props) {
    return (
        <svg width={40} height={41} viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path
                d="M4.768 23.719a.7.7 0 00-.342.916l1.572 3.376a.7.7 0 00.63.406c.101 0 .201-.021.293-.063l11.884-5.55-1.076 11.254a.7.7 0 00.23.587 3.05 3.05 0 001.846.7c.186-.001.371-.024.552-.07.965-.252 1.713-1.112 2.223-2.58l4.677-13.848 9.262-4.32c2.726-1.273 4.131-3.852 3.188-5.865a3.54 3.54 0 00-2.734-1.909 6.48 6.48 0 00-3.816.588l-10.689 5.012-11.492-4.495c-1.447-.545-2.594-.531-3.397.049a2.85 2.85 0 00-1.042 2.258.7.7 0 00.3.552l7.739 5.32-4.432 2.097-7.431-1.888a.7.7 0 00-.776.336L.085 19.916a.697.697 0 00.363.986l5.502 2.272-1.182.545zM7.97 9.815c.04-.295.19-.564.42-.755.398-.287 1.125-.245 2.096.119l10.235 3.992-4.67 2.18L7.97 9.816zM1.678 19.91l1.217-2.16 7.15 1.776a.7.7 0 00.463-.042L33.75 8.627a5.11 5.11 0 012.985-.476 2.19 2.19 0 011.706 1.105c.586 1.258-.567 3.097-2.517 4.005l-8.053 3.776.49-1.448a.71.71 0 10-1.35-.447l-5.753 17.12c-.343.971-.77 1.552-1.245 1.677-.294.057-.599-.001-.852-.16l1.398-14.68a.702.702 0 00-1.398-.134l-.217 2.244-11.996 5.593-.985-2.097 1.97-.923a.7.7 0 000-1.28L1.679 19.91z"
                fill="#fff"
            />
        </svg>
    );
}

const HeroSection = ({ submissions }: { submissions: ISubmission[] }) => {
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

    if (submissions == null) {
        return <React.Fragment></React.Fragment>;
    }

    return (
        <section className="relative h-screen w-full max-h-hero">
            <Slider {...settings}>
                {submissions?.map((submission, index) => (
                    <div key={index} className="relative cp-hover" onClick={() => useOpen(MAP_WEB_DOMAIN.SUBMISSION, submission?.submissionId)}>
                        <img
                            src={getS3URL(submission?.data?.resources?.[0]?.resourceId, isMobile ? "382x610" : "1200x675")}
                            alt={submission?.title}
                            className="w-full h-hero object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
                            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                            <div className="relative flex-center flex-col">
                                <FlagIcon />
                                <h2 className="font-merr-h1">{getLabelLocation(submission?.location)}</h2>
                                <h2 className="font-merr-body-1">
                                    Tác phẩm <span className="font-merr-body-2">{submission?.title}</span>
                                </h2>
                            </div>
                            <div className="absolute flex-center w-full">
                                <div
                                    style={{
                                        marginTop: "-170px",
                                        border: "0.5px solid #FFFFFF",
                                        borderRadius: "600px",
                                        width: "600px",
                                        height: "600px",
                                    }}
                                ></div>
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

export default HeroSection;
