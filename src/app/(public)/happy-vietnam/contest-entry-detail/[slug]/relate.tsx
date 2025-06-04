"use client";

import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "@/store/store";
import { fetchRelatedSubmissionsAsync, fetchSubmissionsAsync } from "@/action/happySlice";
import { RootState } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import { formatDate } from "@/utils/dayutils";
import { cn } from "@/lib/utils";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";
import { useState } from "react";
import { Button } from "antd";
import { ISubmission } from "@/models/submission";
import { max } from "moment";

const SubmissionCard = ({ submission }: { submission: ISubmission }) => {
    const { getLink } = useAuth();

    return (
        <div className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative h-auto aspect-video">
                <img
                    src={getS3URL(submission?.data?.resources?.[0]?.thumpId)}
                    alt={submission.title}
                    className="absolute cursor-pointer top-0 left-0 w-full h-full object-cover"
                    onClick={() => {
                        window.open(getLink(MAP_WEB_DOMAIN.SUBMISSION, submission.submissionId), "_self");
                    }}
                />
            </div>
            <div className="p-4">
                <h3 className=" font-inter-body-1-strong text-gray-900 v-link-title">
                    <a className=" v-link" href={getLink(MAP_WEB_DOMAIN.SUBMISSION, submission.submissionId, "_self")}>
                        {submission.title}
                    </a>
                </h3>
                <p className="font-normal mt-1">{formatDate(submission.tsPublished)}</p>
            </div>
        </div>
    );
};

const RelatedSubmissions = ({ submission, type }: { submission: ISubmission; type: "location" | "author" | "other" }) => {
    const dispatch = useAppDispatch();
    const search = useSelector((state: RootState) => state.happy.search);
    const { submissions: relatedSubmissions, status } = useSelector((state: RootState) => state.happy.related[type]);
    const { t } = useAuth();
    const loading = status == "init" || status == "loading";
    const [visiblePosts, setVisiblePosts] = useState(6);
    const maxPost = 30;

    useEffect(() => {
        if (submission) {
            const searchParams = {
                ...search,

                ...(type === "author" && { authorId: submission.author.userId, sort: "day", order: "desc" }),
                ...(type === "location" && { location: submission.location, sort: "day", order: "desc" }),
            };

            dispatch(
                fetchRelatedSubmissionsAsync({
                    search: searchParams,
                    type,
                    page: 0,
                    pageSize: 36,
                }),
            );
        }
    }, [submission, type]);

    const handleLoadMore = () => {
        setVisiblePosts(prevCount => Math.min(prevCount + 6, maxPost));
    };

    const getTitleByType = (type: string) => {
        switch (type) {
            case "location":
                return "Bài viết cùng địa điểm";
            case "author":
                return "Bài viết cùng tác giả";
            case "other":
            default:
                return "Bài viết liên quan khác";
        }
    };
    const authorSubmissions = useSelector((state: RootState) => state.happy.related.author.submissions.slice(0, 6).map(s => s.submissionId));

    const filteredSubmissions = relatedSubmissions.filter(item => {
        if (item.submissionId === submission.submissionId) return false;
        if (type === "author") return true;
        if (type === "location") {
            return !authorSubmissions.includes(item.submissionId);
        }

        return true;
    });

    if (!filteredSubmissions || filteredSubmissions.length === 0) {
        return null;
    }

    return (
        <div className="container mx-auto p-4">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-primary">
                    {type === "location" ? t("tund.same_location") : type === "author" ? t("tund.same_author") : t("tund.others_sub")}
                </h2>
            </div>

            {loading ? (
                <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                        {filteredSubmissions.slice(0, visiblePosts).map(item => (
                            <SubmissionCard key={item.submissionId} submission={item} />
                        ))}
                    </div>

                    {visiblePosts < filteredSubmissions.length && visiblePosts < maxPost && (
                        <Button type="primary" className="mt-6 mx-auto flex items-center justify-center" onClick={handleLoadMore}>
                            {t("share.seen_more")}
                        </Button>
                    )}
                </>
            )}
        </div>
    );
};

export default RelatedSubmissions;
