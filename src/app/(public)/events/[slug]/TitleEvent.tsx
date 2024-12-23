"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/providers/auth";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { IEventDetail } from "@/models/event";
import { Button, notification } from "antd";
import { StarOutlined } from "@ant-design/icons";
import ButtonShare from "../../_components/client/ButtonShare";
import { postFollowEventAsync, postUnfollowEventAsync, setEventDetails } from "@/action/eventDetailSlice";

const StatisticItem = ({ count, label }) => (
    <div className="self-stretch my-auto" role="status" aria-live="polite">
        <span className="font-inter-body-2-trong text-gray-900">{count}</span> <span className="font-inter-body-2-trong text-gray-500">{label}</span>
    </div>
);

export default function BodyEvent({ detailEvent }: { detailEvent: IEventDetail }) {
    const { profile, statusUser, useActionPermisson } = useAuth();
    const dispatch = useAppDispatch();
    const eventDetailState = useSelector((state: RootState) => state.eventDetail);

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(setEventDetails(detailEvent));
    }, [statusUser, profile, dispatch]);

    useEffect(() => {
        if (!eventDetailState.errorMore) {
            return;
        }
        notification.error({
            message: "Error",
            description: eventDetailState.errorMore,
            duration: 3000,
        });
    }, [eventDetailState.errorMore]);

    const is_follow = eventDetailState.eventDetail?.followed;

    return (
        <div className="flex flex-wrap gap-4 items-center self-stretch p-4 bg-gray-50 rounded-lg max-w-[760px]">
            <div className="flex flex-1 shrink gap-3 items-center self-stretch my-auto text-sm font-semibold leading-none text-gray-500 basis-0 min-w-[240px]">
                <StatisticItem count={eventDetailState.eventDetail.followerCount} label={"người quan tâm"} />
                <span className="text-gray-500">•</span>
                <StatisticItem count={0} label={"người tham gia"} />
            </div>
            <div className="flex gap-2 items-start self-stretch my-auto min-w-[240px]">
                <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[122px]`}>
                    <Button
                        disabled={eventDetailState.status == "init" || eventDetailState.statusMore == "loading"}
                        shape="round"
                        className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                        icon={<div className={`flex shrink-0 self-stretch my-auto bg-white rounded-3xl border border-gray-300 w-5 h-5`} />}
                        onClick={() => {
                            notification.error({
                                message: "Error",
                                description: `Tính năng đang phát triển`,
                                duration: 3000,
                            });
                        }}
                    >
                        {"Tham gia"}
                    </Button>
                </div>
                <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[125px]`}>
                    {profile && profile.displayName && is_follow ? (
                        <Button
                            disabled={eventDetailState.status == "init" || eventDetailState.statusMore == "loading"}
                            shape="round"
                            color="primary"
                            variant="outlined"
                            className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                            icon={
                                <StarOutlined
                                    style={{ width: "1.25rem", height: "1.25rem" }}
                                    className={`object-contain shrink-0 self-stretch my-auto aspect-square`}
                                />
                            }
                            onClick={() => {
                                useActionPermisson("", () => postUnfollowEventAsync({ id: detailEvent.eventId }));
                            }}
                        >
                            {"Bỏ Quan tâm"}
                        </Button>
                    ) : (
                        <Button
                            disabled={eventDetailState.status == "init" || eventDetailState.statusMore == "loading"}
                            shape="round"
                            className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                            icon={
                                <StarOutlined
                                    style={{ width: "1.25rem", height: "1.25rem" }}
                                    className={`object-contain shrink-0 self-stretch my-auto aspect-square`}
                                />
                            }
                            onClick={() => {
                                useActionPermisson("", () => postFollowEventAsync({ id: detailEvent.eventId }));
                            }}
                        >
                            {"Quan tâm"}
                        </Button>
                    )}
                </div>
                <ButtonShare shareLink={`https://vrviet.vn/events/${detailEvent.slug}`} />
            </div>
        </div>
    );
}
