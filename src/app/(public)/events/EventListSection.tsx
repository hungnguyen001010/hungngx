"use client";

import { Button, Card, Col, Row } from "antd";
import { Fragment } from "react/jsx-runtime";
import { RootState, useAppDispatch } from "@/store/store";
import { useEffect } from "react";
import { fetchEventsByDateAsync, fetchMoreEventsByDateAsync, reSetEvents } from "@/action/eventSlice";
import { useSelector } from "react-redux";
import TimeEvent from "./TimeEvent";
import { getS3URL } from "@/utils/url-utils";
import EmptyData from "@/components/EmptyData";
import LoadingData from "@/components/LoadingData";
import { useAuth } from "@/providers/auth";
import { getLabelLocation } from "@/common/options";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import UserIcon from "@/components/Icons/UserIcon";
import OrganizationAccount from "@/components/AvatarAccount/OrganizationAccount";

const EventListSection = () => {
    const dispatch = useAppDispatch();
    const events = useSelector((state: RootState) => state.events.events);
    const status = useSelector((state: RootState) => state.events.status);
    const page = useSelector((state: RootState) => state.events.page);
    const pageSize = useSelector((state: RootState) => state.events.pageSize);
    const statusMore = useSelector((state: RootState) => state.events.statusMore);
    const moreEvent = useSelector((state: RootState) => state.events.more);
    const more = events?.length >= 12;

    const { t, useOpen, getLink } = useAuth();

    const handleFetchMoreItem = () => {
        dispatch(
            fetchMoreEventsByDateAsync({
                date: 0,
                page: page,
                pageSize: pageSize,
                more: true,
            }),
        );
    };

    useEffect(() => {
        dispatch(reSetEvents());
        dispatch(fetchEventsByDateAsync({ date: 0, page: 0, pageSize: 12, location: "" }));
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
            <Row gutter={[18, 16]} style={{ margin: 0 }} className="w-full">
                {events.map((event, index) => (
                    <Col key={index} xs={24} sm={12} lg={8} className="v-card">
                        <Card
                            bordered={false}
                            cover={
                                <img
                                    alt={event.title}
                                    src={getS3URL(event.thumbUrl, "384x222")}
                                    className={`h-[222px] w-full object-cover cursor-pointer rounded-md`}
                                    onClick={() => {
                                        useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_self");
                                    }}
                                />
                            }
                            classNames={{
                                body: "p-4",
                                cover: "overflow-hidden",
                            }}
                            hoverable={true}
                        >
                            <Card.Meta
                                description={
                                    <div className="flex flex-col gap-3">
                                        <div className="flex flex-col gap-1">
                                            <OrganizationAccount author={event?.author} className="gap-1 text-gray-500" />
                                            <h3 className="text-left font-inter-body-1-strong v-link-title overflow-hidden mb-0" style={{ maxHeight: "44px" }}>
                                                <a className="v-link-title" href={getLink(MAP_WEB_DOMAIN.EVENTS, event.slug)} title={event.title}>
                                                    {event.title}
                                                </a>
                                            </h3>
                                            <div className="" style={{ display: "flex", alignItems: "center" }}>
                                                <TimeEvent tsStart={event.tsStart} tsEnd={event.tsEnd} />
                                            </div>
                                            <div className="font-inter-body-2 text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                                                <div>{getLabelLocation(event.location)}</div>
                                            </div>
                                        </div>
                                        <div
                                            className="font-inter-body-2 flex-items-center gap-1 text-gray-500"
                                            style={{ display: "flex", alignItems: "center" }}
                                        >
                                            <UserIcon className="w-4 h-4 min-w-4 min-h-4 text-gray-500" />
                                            <div className="lowercase">
                                                {event.followerCount} {t("layout.event.follower")}
                                            </div>
                                        </div>
                                    </div>
                                }
                            />
                        </Card>
                    </Col>
                ))}
            </Row>
            {more && moreEvent && (
                <Button
                    color="primary"
                    variant="filled"
                    className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6"
                    loading={statusMore == "loading" || statusMore == "succeeded" || statusMore == "failed"}
                    onClick={handleFetchMoreItem}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </Fragment>
    );
};

export default EventListSection;
