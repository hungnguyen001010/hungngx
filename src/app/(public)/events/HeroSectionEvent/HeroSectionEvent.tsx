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
import OrganizationInfo from "../OrganizationInfo";
import { IEvent } from "@/models/event";

const HeroSectionEvent = ({ type, events }: { type: number; events: IEvent[] }) => {
    const settings = {
        dots: false,
        infinite: events.length > 1,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 10000,
    };

    const dispatch = useAppDispatch();
    const eventNews = useSelector((state: RootState) => state.eventHeros.events);
    const eventHeroFulls = eventNews?.length > 0 ? eventNews : events;

    const { isMobile, statusUser, usePopupShareLink, t, getLink } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading" || type == 1) {
            return;
        }
        dispatch(fetchHeroEventsByDateAsync({}));
    }, [type, statusUser, events, dispatch]);

    const size = eventHeroFulls.length;
    const limit = Math.min(size, 6);

    const eventHeros = type == 0 ? eventHeroFulls.slice(0, limit) : eventHeroFulls.slice(size - limit, size);

    return (
        <section className={`relative h-screen w-full max-h-hero hero-event-${type}`}>
            <Slider {...settings}>
                {eventHeros.map((eventHero, index) => (
                    <div key={index} className="w-full h-full">
                        <div
                            className="relative h-hero"
                            style={{
                                backgroundImage: eventHero?.thumbUrl
                                    ? `linear-gradient(180deg, rgba(17, 24, 39, 0) 40%, rgba(17, 24, 39, 0.9) 100%), url(${getS3URL(
                                          eventHero?.thumbUrl,
                                          isMobile ? "382x610" : "1200x675",
                                      )})`
                                    : "linear-gradient(180deg, rgba(17, 24, 39, 0) 40%, rgba(17, 24, 39, 0.9) 100%)",
                            }}
                        >
                            <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
                                <div className="flex flex-justify-center gap-4">
                                    <StarIcon style={{ width: "24px" }} />
                                    <BackItemIcon
                                        style={{ width: "24px" }}
                                        type="default"
                                        onClick={() => usePopupShareLink(getLink(MAP_WEB_DOMAIN.EVENTS, eventHero.slug, "_blank"))}
                                    />
                                </div>
                                <div className="flex flex-col flex-items-center my-4 gap-1">
                                    <h2
                                        className={`font-merr-slice text-white max-w-[1000px] max-h-[110px] text-multi-line text-center px-10 mb-0`}
                                        style={{
                                            WebkitLineClamp: 3,
                                        }}
                                    >
                                        <a className="v-link" href={getLink(MAP_WEB_DOMAIN.EVENTS, eventHero.slug)}>
                                            {eventHero.title}
                                        </a>
                                    </h2>
                                    <TimeEvent tsStart={eventHero.tsStart} tsEnd={eventHero.tsEnd} />
                                    <p className="font-inter-body-2 text-[#D1D5DB] mb-0">{getLabelLocation(eventHero.location)}</p>
                                </div>
                                <div className="flex-center my-4 w-full px-6">
                                    <OrganizationInfo author={eventHero?.author} followerCount={eventHero.followerCount} />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
            <div
                className="absolute top-1/2 transform -translate-y-1/2 left-4 z-1"
                onClick={() => (document.querySelector(`.hero-event-${type} .slick-prev`) as HTMLElement)?.click()}
            >
                <ChevronLeftIcon className={`text-white rounded-full cursor-pointer ${isMobile ? "w-6 h-6" : "w-10 h-10"}`} />
            </div>
            <div
                className="absolute top-1/2 transform -translate-y-1/2 right-4 z-1"
                onClick={() => (document.querySelector(`.hero-event-${type} .slick-next`) as HTMLElement)?.click()}
            >
                <ChevronRightIcon className={`text-white rounded-full cursor-pointer ${isMobile ? "w-6 h-6" : "w-10 h-10"}`} />
            </div>
        </section>
    );
};

export default HeroSectionEvent;
