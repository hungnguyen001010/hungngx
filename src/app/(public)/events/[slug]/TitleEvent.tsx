"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/providers/auth";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { IEventDetail } from "@/models/event";
import { Button, notification } from "antd";
import { StarOutlined } from "@ant-design/icons";
import ButtonShare from "../../_components/client/ButtonShare";
import { getFollowEventAsync, postFollowEventAsync, postUnfollowEventAsync, setEventDetails } from "@/action/eventDetailSlice";

const StatisticItem = ({ count, label }) => (
    <div className="self-stretch my-auto" role="status" aria-live="polite">
        <span className="font-inter-body-2-trong text-gray-900">{count}</span> <span className="font-inter-body-2-trong text-gray-500 lowercase">{label}</span>
    </div>
);

function IconBack(props) {
    return (
        <svg
            width={20}
            height={20}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M12.088 2.661a.833.833 0 00-1.422.59v2.916a9.094 9.094 0 00-9 9.083v1.5a.834.834 0 001.527.462c3.183-4.775 6.235-5.116 7.473-5.016v3.054a.833.833 0 001.422.589l6-6a.833.833 0 000-1.179l-6-5.999z"
                stroke="#6B7280"
                strokeWidth={1.5}
            />
        </svg>
    )
}

export default function BodyEvent({ detailEvent }: { detailEvent: IEventDetail }) {
    const { profile, statusUser, useActionPermisson, usePopupShareLink, t } = useAuth();
    const dispatch = useAppDispatch();
    const eventDetail = useSelector((state: RootState) => state.eventDetail.eventDetail) || detailEvent;
    const status = useSelector((state: RootState) => state.eventDetail.status);
    const statusMore = useSelector((state: RootState) => state.eventDetail.statusMore);

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(getFollowEventAsync({ slug: detailEvent.slug }));
    }, [statusUser, detailEvent?.slug, profile, dispatch]);

    const is_follow = eventDetail?.followed;

    return (
        <div className="flex flex-wrap gap-4 items-center self-stretch p-4 bg-gray-50 rounded-lg max-w-[760px]">
            <div className="flex flex-1 shrink gap-3 items-center self-stretch my-auto text-sm font-semibold leading-none text-gray-500 basis-0 min-w-[240px]">
                <StatisticItem count={eventDetail.followerCount} label={t("layout.event.follower")} />
                <span className="text-gray-500">•</span>
                <StatisticItem count={0} label={t("thaonk.participant")} />
            </div>
            <div className="flex gap-2 items-start self-stretch my-auto min-w-[240px]">
                <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[122px]`}>
                    <Button
                        disabled={status == "init" || statusMore == "loading"}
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
                        {t("thaonk.join")}
                    </Button>
                </div>
                <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[125px]`}>
                    {profile && profile.displayName && is_follow ? (
                        <Button
                            disabled={status == "init" || statusMore == "loading"}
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
                            {t("share.unfollow")}
                        </Button>
                    ) : (
                        <Button
                            disabled={status == "init" || statusMore == "loading"}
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
                            {t("share.follow")}
                        </Button>
                    )}
                </div>
                <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[44px]`}>
                    <Button
                        shape="round"
                        className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                        icon={<IconBack />}
                        onClick={()=> usePopupShareLink(`https://vrviet.vn/events/${detailEvent.slug}`)}
                    >
                    </Button>
                </div>
            </div>
        </div>
    );
}
