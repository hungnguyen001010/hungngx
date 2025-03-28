"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/providers/auth";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { IEventDetail } from "@/models/event";
import { Tabs, TabsProps } from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import { LocationEvent } from "./LocationEvent";
import { setEventDetails } from "@/action/eventDetailSlice";
import { formatDate } from "@/utils/dayutils";
import _ from "lodash";
import PostComment from "@/components/PostComment/PostComment";

function DetailEventInfo({ event }: { event: IEventDetail }) {
    const { useActionPermisson, usePopupShareLink, t } = useAuth();
    return (
        <div>
            <div>
                <div
                    style={{
                        fontFamily: "Merriweather",
                        fontSize: 15,
                        fontWeight: 700,
                        lineHeight: "23px",
                        letterSpacing: "0.5px",
                    }}
                >
                    {t("thaonk.time")}
                </div>
                <div
                    className="flex mt-2"
                    style={{
                        color: "#4B4C4E",
                        fontFamily: "Inter",
                        fontSize: 16,
                        fontWeight: 400,
                        lineHeight: "21px",
                        textAlign: "left",
                    }}
                >
                    <CalendarOutlined />
                    <div className="ml-2" suppressHydrationWarning>
                        <div className="ml-2" suppressHydrationWarning>
                            {formatDate(event.tsStart, "dddd, [ngày] DD [tháng] MM, YYYY") === formatDate(event.tsEnd, "dddd, [ngày] DD [tháng] MM, YYYY")
                                ? _.capitalize(formatDate(event.tsStart, "dddd, [ngày] DD [tháng] MM, YYYY", true))
                                : _.capitalize(formatDate(event.tsStart, "dddd, [ngày] DD [tháng] MM, YYYY", true)) +
                                  " - " +
                                  _.capitalize(formatDate(event.tsEnd, "dddd, [ngày] DD [tháng] MM, YYYY", true))}
                        </div>
                    </div>
                </div>
            </div>
            <LocationEvent event={event} />
            <div>
                <div
                    className="mt-6"
                    style={{
                        fontFamily: "Merriweather",
                        fontSize: 15,
                        fontWeight: 700,
                        lineHeight: "23px",
                        letterSpacing: "0.5px",
                    }}
                >
                    {t("thaonk.detail")}
                </div>
                <div
                    className="mt-2"
                    style={{
                        fontFamily: "Merriweather",
                        fontSize: 15,
                        fontWeight: 300,
                        lineHeight: "23px",
                        letterSpacing: "0.5px",
                        textAlign: "left",
                    }}
                >
                    <div className="ql-editor" dangerouslySetInnerHTML={{ __html: event?.content }} />
                </div>
            </div>
        </div>
    );
}

export default function BodyEvent({ detailEvent }: { detailEvent: IEventDetail }) {
    const { profile, statusUser, t } = useAuth();
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
    }, [statusUser, profile, dispatch]);
    const itemTabs: TabsProps["items"] = [
        {
            key: "1",
            label: t("thaonk.intro"),
            children: <DetailEventInfo event={detailEvent} />,
        },
        {
            key: "2",
            label: t("thaonk.discussion"),
            children: <PostComment postId={detailEvent?.eventId} type="EVENT" commentName="comment-post" showTop={true} />,
        },
    ];
    return (
        <div className="flex flex-col gap-4">
            <div className="container">
                <Tabs defaultActiveKey="1" items={itemTabs} size="large" />
            </div>
        </div>
    );
}
