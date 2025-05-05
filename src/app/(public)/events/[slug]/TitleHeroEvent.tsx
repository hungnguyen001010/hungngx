"use client";

import React, { useEffect, useState } from "react";
import { Button, Calendar, Drawer, notification } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import dayjs from "@/utils/dayutils";
import { useAuth } from "@/providers/auth";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { IEventDetail } from "@/models/event";
import { IRelation } from "@/models/author";
import { fetchRelationAuthorEventAsync, postRelationFollowByAuthorIdAsync, postRelationUnfollowByAuthorIdAsync } from "@/action/relationAuthorSlice";
import { getS3URL } from "@/utils/url-utils";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export default function TitleHeroEvent({ detailEvent }: { detailEvent: IEventDetail }) {
    const { profile, statusUser, useActionPermisson, t, useOpen } = useAuth();
    const dispatch = useAppDispatch();

    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        if (profile) {
            dispatch(fetchRelationAuthorEventAsync({ id: detailEvent.author.userId }));
        }
    }, [statusUser, profile, dispatch, detailEvent]);

    const relation: IRelation = relations[detailEvent?.author?.userId] || { followerCount: 0, followingCount: 0, followed: false };

    return (
        <div className="mb-6 flex justify-between items-center">
            <div className="flex items-center">
                <img
                    src={getS3URL(detailEvent.author.avatarUrl, "24x24")}
                    style={{ width: "32px", height: "32px", marginRight: "4px", borderRadius: "200px" }}
                    alt={detailEvent.author.displayName}
                    className={`h-[32px] w-[32px] object-cover cp-hover`}
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.ORGANIZATION, detailEvent.author.slug, "_self");
                    }}
                />
                <div className={`flex items-center gap-event`}>
                    <span className="font-inter-body-2-trong sm-basis-full text-gray-500">{t("thaonk.organized")}</span>
                    <span
                        className="font-inter-body-2-trong sm-basis-full text-gray-900 cp-hover"
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.ORGANIZATION, detailEvent.author.slug, "_self");
                        }}
                    >
                        {detailEvent.author.displayName}
                    </span>
                    <span className="cicon sm-hidden">•</span>
                    <span className="font-inter-body-caption font sm-basis-full lowercase">
                        {relation.followerCount} {t("layout.event.follower")}
                    </span>
                </div>
            </div>
            {profile && profile.displayName && relation.followed ? (
                <Button
                    color="primary"
                    variant="outlined"
                    disabled={statusRelationAuthor == "init"}
                    loading={statusRelationAuthor == "loading"}
                    style={{ width: "120px" }}
                    onClick={() => {
                        useActionPermisson("", () =>
                            dispatch(postRelationUnfollowByAuthorIdAsync({ id: detailEvent.author.userId })).then(action => {
                                if (!postRelationUnfollowByAuthorIdAsync.fulfilled.match(action)) {
                                    notification.error({
                                        message: "Error",
                                        description: `Theo dõi thất bại. Vui lòng thử lại`,
                                    });
                                }
                            }),
                        );
                    }}
                >
                    {t("share.unfollow")}
                </Button>
            ) : (
                <Button
                    type="primary"
                    style={{ width: "100px" }}
                    disabled={statusRelationAuthor == "init"}
                    loading={statusRelationAuthor == "loading"}
                    className="custom-button-active"
                    onClick={() => {
                        useActionPermisson("", () =>
                            dispatch(postRelationFollowByAuthorIdAsync({ id: detailEvent.author.userId })).then(action => {
                                if (!postRelationFollowByAuthorIdAsync.fulfilled.match(action)) {
                                    notification.error({
                                        message: "Error",
                                        description: `Theo dõi thất bại. Vui lòng thử lại`,
                                    });
                                }
                            }),
                        );
                    }}
                >
                    {t("share.follow")}
                </Button>
            )}
        </div>
    );
}
