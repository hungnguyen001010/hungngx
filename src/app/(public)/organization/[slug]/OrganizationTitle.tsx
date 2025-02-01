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
import { MAP_WEB_DOMAIN } from "@/common/constant";

export default function OrganizationTitle({ author }: { author: IAuthor }) {
    const dispatch = useAppDispatch();
    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    const { events, status: statusEventAuthor } = useSelector((state: RootState) => state.eventAuthor);
    const { total: totalPost } = useSelector((state: RootState) => state.postAuthor);

    const { statusUser, isLogin, t, isMobile, useOpen, useActionPermisson } = useAuth();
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
        <div className="w-full flex-col-center">
            <div className="flex-items-center flex-col justify-between gap-3 w-full md:max-w-[368px] py-6">
                <picture>
                    <source srcSet={getS3URL(author.avatarUrl)} />
                    <img
                        src={getS3URL(author.avatarUrl)}
                        alt={author.displayName}
                        className="cp-hover bg-white border-[#EBEBEB] rounded-[120px] w-[120px] h-[120px] border-[1px]"
                    />
                </picture>
                <h1 className={`text-[#0B0C0D] mb-0 ${isMobile ? "font-inter-body-1-strong" : "font-inter-h1-strong"}`}>{author.displayName}</h1>
                <div className="w-full flex justify-between gap-4">
                    {isLogin && is_theodoi ? (
                        <Button
                            color="primary"
                            variant="outlined"
                            disabled={statusRelationAuthor == "init"}
                            loading={statusRelationAuthor == "loading"}
                            size="large"
                            className="font-inter-button v-btn"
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
                            color="primary"
                            variant="solid"
                            disabled={statusRelationAuthor == "init"}
                            loading={statusRelationAuthor == "loading"}
                            className="font-inter-button v-btn"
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
                    <Button color="primary" variant="filled" size="large" className="font-inter-button v-btn">
                        {t("share.contact")}
                    </Button>
                </div>
                <div className="w-full grid grid-cols-3 gap-0.5">
                    <div className="text-center border-r border-[#ebebeb]">
                        <p className="font-inter-h1-strong mb-0">{relation?.followerCount || 0}</p>
                        <p className="font-inter-body-2 text-gray-500 lowercase mb-0">{t("layout.event.follower")}</p>
                    </div>
                    <div className="text-center">
                        <p className="font-inter-h1-strong mb-0">{events.length}</p>
                        <p className="font-inter-body-2 text-gray-500 lowercase mb-0">{t("share.events")}</p>
                    </div>
                    <div className="text-center border-l border-[#ebebeb]">
                        <p className="font-inter-h1-strong mb-0">{totalPost}</p>
                        <p className="font-inter-body-2 text-gray-500 lowercase mb-0">{t("share.postnews")}</p>
                    </div>
                </div>
            </div>
            <div className="w-full flex justify-between items-center">
                <OrganizationEvent events={events} author={author} />
            </div>
        </div>
    );
}
