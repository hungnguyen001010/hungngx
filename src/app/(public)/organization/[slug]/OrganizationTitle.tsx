"use client";

import { fetchRelationAuthorEventAsync, postRelationFollowByAuthorIdAsync, postRelationUnfollowByAuthorIdAsync } from "@/action/relationAuthorSlice";
import { addFollowByAuthor, deleteFollowByAuthor } from "@/modules/interactions/get-follow-client";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { Button, notification, Tabs, TabsProps } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import OrganizationEvent from "./OrganizationEvent";
import { fetchEventsByAuthorAsync } from "@/action/eventAuthorSlice";
import { fetchPostsByAuthorAsync } from "@/action/postAuthorSlice";
import { IAuthor } from "@/models/author";
import { getS3URL } from "@/utils/url-utils";

export default function OrganizationTitle({ author }: { author: IAuthor }) {
    const dispatch = useAppDispatch();
    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    const { events, status: statusEventAuthor } = useSelector((state: RootState) => state.eventAuthor);
    const { total: totalPost } = useSelector((state: RootState) => state.postAuthor);

    const { statusUser, isLogin, t, useActionPermisson } = useAuth();
    const userId = author?.userId;

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading" || !author?.userId) {
            return;
        }
        dispatch(fetchRelationAuthorEventAsync({ id: author?.userId }));
        dispatch(fetchEventsByAuthorAsync({ authorId: author?.userId, page: 0, pageSize: 18 }));
        dispatch(fetchPostsByAuthorAsync({ authorName: author?.userName, page: 0, pageSize: 18 }));
    }, [statusUser, author, dispatch]);

    if (!userId) {
        return <div className="flex flex-col justify-between items-center container mx-auto gap-3 w-[400px]"></div>;
    }

    const relation = relations[userId] || { followerCount: 0, followingCount: 0, followed: false };
    const is_theodoi = relation?.followed;

    return (
        <div className="flex flex-col justify-between gap-10 w-full session-width">
            <div
                className="flex flex-col justify-between items-center container mx-auto gap-3 w-[400px]"
                style={{
                    padding: "24px 16px 24px 16px",
                }}
            >
                <img
                    src={getS3URL(author.avatarUrl)}
                    alt={author.displayName}
                    className="rounded-full w-[120px] h-[120px]"
                    style={{ border: "1px solid #EBEBEB" }}
                />
                <h1 className="font-inter-h1-strong text-[#0B0C0D]">{author.displayName}</h1>
                <div className="w-full flex justify-between">
                    {isLogin && is_theodoi ? (
                        <Button
                            type="default"
                            disabled={statusRelationAuthor == "init"}
                            loading={statusRelationAuthor == "loading"}
                            style={{ width: "40%" }}
                            size="large"
                            onClick={() => {
                                useActionPermisson("", () => {
                                    dispatch(postRelationUnfollowByAuthorIdAsync({ id: userId })).then(action => {
                                        if (!postRelationUnfollowByAuthorIdAsync.fulfilled.match(action)) {
                                            notification.error({
                                                message: "Error",
                                                description: `Theo dõi thất bại. Vui lòng thử lại`,
                                            });
                                        }
                                    });
                                });
                            }}
                        >
                            {t("share.unfollow")}
                        </Button>
                    ) : (
                        <Button
                            type="primary"
                            style={{ width: "40%" }}
                            disabled={statusRelationAuthor == "init"}
                            loading={statusRelationAuthor == "loading"}
                            size="large"
                            onClick={() => {
                                useActionPermisson("", () => {
                                    dispatch(postRelationFollowByAuthorIdAsync({ id: userId })).then(action => {
                                        if (!postRelationFollowByAuthorIdAsync.fulfilled.match(action)) {
                                            notification.error({
                                                message: "Error",
                                                description: `Theo dõi thất bại. Vui lòng thử lại`,
                                            });
                                        }
                                    });
                                });
                            }}
                        >
                            {t("share.follow")}
                        </Button>
                    )}
                    <Button type="default" style={{ width: "40%" }} size="large">
                        {t("share.contact")}
                    </Button>
                </div>
                <div className="w-full grid grid-cols-3 gap-0.5">
                    <div className="text-center border-r border-[#ebebeb]">
                        <h2 className="font-inter-h1-strong">{relation?.followerCount || 0}</h2>
                        <p className="font-inter-body-2 text-gray-500 lowercase">{t("layout.event.follower")}</p>
                    </div>
                    <div className="text-center">
                        <h2 className="font-inter-h1-strong">{events.length}</h2>
                        <p className="font-inter-body-2 text-gray-500 lowercase">{t("share.events")}</p>
                    </div>
                    <div className="text-center border-l border-[#ebebeb]">
                        <h2 className="font-inter-h1-strong">{totalPost}</h2>
                        <p className="font-inter-body-2 text-gray-500 lowercase">{t("share.postnews")}</p>
                    </div>
                </div>
            </div>
            <div className="w-full flex justify-between items-center">
                <OrganizationEvent events={events} />
            </div>
        </div>
    );
}
