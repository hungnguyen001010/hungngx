"use client";

import { Card, Col, Row } from "antd";
import { Fragment } from "react/jsx-runtime";
import { RootState, useAppDispatch } from "@/store/store";
import { useEffect } from "react";
import { fetchEventsByDateAsync, reSetEvents } from "@/action/eventSlice";
import { useSelector } from "react-redux";
import { formatDate, getTimeStatus } from "@/utils/dayutils";
import TimeEvent from "./TimeEvent";
import { getS3URL } from "@/utils/url-utils";
import EmptyData from "@/components/EmptyData";
import LoadingData from "@/components/LoadingData";
import { useAuth } from "@/providers/auth";
import { getLabelLocation } from "@/common/options";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const EventListSection = () => {
    const dispatch = useAppDispatch();
    const events = useSelector((state: RootState) => state.events.events);
    const status = useSelector((state: RootState) => state.events.status);
    const { t, useOpen } = useAuth();

    useEffect(() => {
        dispatch(reSetEvents());
        dispatch(fetchEventsByDateAsync({ date: 0, page: 0, pageSize: 12 }));
    }, [dispatch]);

    if (status === "loading" || status === "init") {
        return <LoadingData className={"min-h-[400px]"} />;
    }

    if (status === "failed") {
        return <EmptyData text={"Error loading"} />;
    }

    if (!events) {
        return <EmptyData text={"Không có sự kiện nào"} />;
    }

    return (
        <Fragment>
            <Row gutter={[16, 16]} style={{ margin: 0 }} className="max-w-[1186px]">
                {events.map((event, index) => (
                    <Col key={index} xs={24} sm={12} lg={8}>
                        <Card
                            cover={
                                <img
                                    alt={event.title}
                                    src={event.thumbUrl}
                                    className={`h-[222px] w-full object-cover cursor-pointer rounded-lg`}
                                    onClick={() => {
                                        useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                                    }}
                                />
                            }
                            hoverable
                        >
                            <Card.Meta
                                description={
                                    <>
                                        <div className="flex flex-col gap-1">
                                            <div className="text-sm text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                                                <img
                                                    src={getS3URL(event.author.avatarUrl)}
                                                    style={{ width: "24px", height: "24px", marginRight: "4px", borderRadius: "200px" }}
                                                    alt={event.author.displayName}
                                                    className={`h-[24px] w-[24px] object-cover cp-hover`}
                                                    onClick={() => {
                                                        useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.userName, "_self");
                                                    }}
                                                />
                                                <div
                                                    className="mr-3 font-inter-body-2 cursor-pointer cp-hover text-[#6B7280]"
                                                    onClick={() => {
                                                        useOpen(MAP_WEB_DOMAIN.ORGANIZATION, event.author?.userName, "_self");
                                                    }}
                                                >
                                                    {event.author.displayName}
                                                </div>
                                            </div>
                                            <h3
                                                className="text-lg font-inter-body-1-strong text-gray-900 cursor-pointer cp-hover overflow-hidden"
                                                style={{ maxHeight: "48px" }}
                                                onClick={() => {
                                                    useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                                                }}
                                            >
                                                {event.title}
                                            </h3>
                                            <div className="text-sm  font-inter-body-2-trong text-gray-900" style={{ display: "flex", alignItems: "center" }}>
                                                <TimeEvent tsStart={event.tsStart} tsEnd={event.tsEnd} />
                                            </div>
                                            <div className="text-sm text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                                                <div>{getLabelLocation(event.location)}</div>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-500 mt-3" style={{ display: "flex", alignItems: "center" }}>
                                            <svg width={17} height={17} viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M8.4999 7.27131C9.82539 7.27131 10.8999 6.1968 10.8999 4.87131C10.8999 3.54583 9.82539 2.47131 8.4999 2.47131C7.17442 2.47131 6.0999 3.54583 6.0999 4.87131C6.0999 6.1968 7.17442 7.27131 8.4999 7.27131Z"
                                                    fill="#6B7280"
                                                />
                                                <path
                                                    d="M2.8999 14.4713C2.8999 11.3785 5.40711 8.87131 8.4999 8.87131C11.5927 8.87131 14.0999 11.3785 14.0999 14.4713H2.8999Z"
                                                    fill="#6B7280"
                                                />
                                            </svg>
                                            <div className="lowercase">
                                                {event.followerCount} {t("layout.event.follower")}
                                            </div>
                                        </div>
                                    </>
                                }
                            />
                        </Card>
                    </Col>
                ))}
            </Row>
        </Fragment>
    );
};

export default EventListSection;
