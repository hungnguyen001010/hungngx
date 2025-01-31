"use client";

import Slider from "react-slick";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import "./herosectionevent.css";
import UserIcon from "@/components/Icons/UserIcon";
import RateIcon from "@/components/Icons/RateIcon";
import BackItemIcon from "@/components/Icons/BackItemIcon";
import { RootState, useAppDispatch, useAppSelector } from "@/store/store";
import { useSelector } from "react-redux";
import TimeEvent from "../TimeEvent";
import { useEffect } from "react";
import { fetchHeroEventsByDateAsync, reSetHeroEvents } from "@/action/eventHeroSlice";
import { useAuth } from "@/providers/auth";
import { getLinkEvents, getS3URL } from "@/utils/url-utils";
import { StarIcon } from "@heroicons/react/24/outline";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getLabelLocation } from "@/common/options";

const HeroSectionEvent = ({ type }: { type: number }) => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 10000,
    };

    const dispatch = useAppDispatch();
    const eventHeroFulls = useSelector((state: RootState) => state.eventHeros.events);
    const { statusUser, useRedirectPermisson, t } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(reSetHeroEvents());
        dispatch(fetchHeroEventsByDateAsync({ date: 0, page: 0, pageSize: 12 }));
    }, [statusUser, dispatch]);

    const handleShareLink = (slug: string) => {
        useRedirectPermisson(MAP_WEB_DOMAIN.EVENTS, slug);
    };

    const size = eventHeroFulls.length;
    const limit = Math.min(size, 6);

    const eventHeros = type == 0 ? eventHeroFulls.slice(0, limit) : eventHeroFulls.slice(size - limit, size);

    return (
        <section className="relative h-screen w-full max-h-hero">
            <Slider {...settings}>
                {eventHeros.map((eventHero, index) => (
                    <div key={index} className="relative">
                        <img src={getS3URL(eventHero.thumbUrl)} alt={eventHero.thumbUrl} className="w-full h-hero object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div> {/* Gradient overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
                            <div className="flex flex-col flex-items-center gap-1">
                                <div className="flex flex-justify-center gap-4">
                                    <StarIcon style={{ width: "24px" }} />
                                    <BackItemIcon style={{ width: "24px" }} onClick={() => handleShareLink(eventHero.slug)} />
                                </div>
                                <h2
                                    className={`font-merr-slice text-white max-w-[300px] max-h-[140px] text-multi-line text-center max-w-[600px]}`}
                                    style={{
                                        WebkitLineClamp: 4,
                                    }}
                                >
                                    {eventHero.title}
                                </h2>
                                <TimeEvent tsStart={eventHero.tsStart} tsEnd={eventHero.tsEnd} />
                                <p className="font-inter-body-2 text-[#D1D5DB]">{getLabelLocation(eventHero.location)}</p>
                            </div>
                            <div className="text-sm text-gray-500 flex-center mb-4 gap-2">
                                <img src={getS3URL(eventHero.author?.avatarUrl)} alt={""} className="w-6 h-6 rounded-full" />
                                <div className={`flex-center gap-event`}>
                                    <span className="font-inter-body-2 text-[#D1D5DB] sm-basis-full">{eventHero.author.displayName}</span>
                                    <span className="sm-hidden text-[#D9D9D9]">•</span>
                                    <span className="font-inter-body-2 font sm-basis-full text-[#D1D5DB] flex gap-1">
                                        <UserIcon />
                                        <div className="lowercase">
                                            {eventHero.followerCount} {t("layout.event.follower")}
                                        </div>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
            <div className="absolute top-1/2 transform -translate-y-1/2 left-4 z-10">
                <ChevronLeftIcon
                    className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                    onClick={() => (document.querySelector(".slick-prev") as HTMLElement)?.click()}
                />
            </div>
            <div className="absolute top-1/2 transform -translate-y-1/2 right-4 z-10">
                <ChevronRightIcon
                    className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
                    onClick={() => (document.querySelector(".slick-next") as HTMLElement)?.click()}
                />
            </div>
        </section>
    );
};

export default HeroSectionEvent;
