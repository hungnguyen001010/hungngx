"use client";

import React from "react";
import { Button, Tooltip } from "antd";
import { IPostDetail } from "@/models/post";
import { formatDate } from "@/utils/dayutils";
import { getS3URL } from "@/utils/url-utils";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const AuthorPost = ({ postDetail }: { postDetail: IPostDetail }) => {
    const { useOpen } = useAuth();

    return (
        <div className="text-lg my-4">
            <div className="text-sm text-gray-900 flex items-center cp-hover" onClick={() => useOpen(MAP_WEB_DOMAIN.AUTHOR, postDetail?.author.slug)}>
                <img
                    loading="lazy"
                    src={getS3URL(postDetail?.author?.avatarUrl, "24x24")}
                    alt={postDetail?.author?.displayName}
                    className="w-6 h-6 rounded-full mr-2 cp-hover"
                />
                <span className="flex items-center gap-2">
                    <span className="font-inter-body-caption text-gray-900">{postDetail?.author?.displayName}</span>
                    <span className="finter-caption text-gray-500">•</span>
                    <span className="font-inter-body-caption text-gray-500" suppressHydrationWarning>
                        {formatDate(postDetail?.tsPublished, "", true)}
                    </span>
                </span>
            </div>
        </div>
    );
};

export default AuthorPost;
