"use client";

import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "@/store/store";
import { fetchSubmissionsAsync } from "@/action/happySlice";
import { RootState } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import { formatDate } from "@/utils/dayutils";
import { cn } from "@/lib/utils";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";
import { useState } from "react";
import { Button } from "antd";

const RelatedSubmissions = ({ submission }) => {
    const dispatch = useAppDispatch();
    const { useOpen, t } = useAuth();
    const pageSize = 18;
    const relatedSubmissions = useSelector((state: RootState) => state.happy.submissions) || [];
    const [visiblePosts, setVisiblePosts] = useState(9);
    const handleLoadMore = () => {
        setVisiblePosts(visiblePosts => visiblePosts + 3);
    };

    useEffect(() => {
        if (submission) {
            dispatch(
                fetchSubmissionsAsync({
                    search: {
                        location: submission.location,
                        type: submission.type,
                        sort: "random",
                        order: "desc",
                        eventId: submission.eventId,
                        text: "",
                        random: Math.floor(Math.random() * 9),
                    },
                    page: 0,
                    pageSize: pageSize,
                    more: false,
                }),
            );
        }
    }, [dispatch, submission]);

    if (!relatedSubmissions || relatedSubmissions.length <= 1) {
        return null;
    }

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4 text-[#142A6C]">Tác phẩm liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                {relatedSubmissions
                    .filter(submissionItem => submissionItem.submissionId !== submission.submissionId)
                    .slice(0, visiblePosts)
                    .map((submissionItem, index) => (
                        <div
                            key={index}
                            className="relative w-full overflow-hidden rounded-lg shadow-lg bg-white hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="w-full overflow-hidden rounded-t-lg">
                                <img
                                    src={getS3URL(submissionItem?.data?.resources?.[0]?.thumpId || "")}
                                    alt={submissionItem.title}
                                    className="w-full h-full object-cover cursor-pointer"
                                    onClick={() => {
                                        useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissionItem.submissionId, "_self");
                                    }}
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-inter-body-1-strong text-gray-900 v-link-title" title={submissionItem.title}>
                                    {submissionItem.title}
                                </h3>
                                <p className="font-normal mt-1">{formatDate(submissionItem.tsPublished)}</p>

                                <p
                                    className="font-normal mt-2 overflow-hidden"
                                    style={{
                                        display: "-webkit-box",
                                        WebkitBoxOrient: "vertical",
                                        WebkitLineClamp: 3,
                                        overflow: "hidden",
                                    }}
                                >
                                    {submissionItem.content}
                                </p>
                            </div>
                        </div>
                    ))}
            </div>
            {visiblePosts < relatedSubmissions.length && (
                <Button color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center mt-5" onClick={handleLoadMore}>
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default RelatedSubmissions;
