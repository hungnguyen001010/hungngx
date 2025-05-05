"use client";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { formatDate } from "@/utils/dayutils";
import { ICategory } from "@/models/category";
import { IPost } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { getLinkPost, getS3URL } from "@/utils/url-utils";
import PlayIcon from "../Icons/PlayIcon";
import React from "react";
import { popupVideoLink } from "@/action/popupModalSlice";
import { useAppDispatch } from "@/store/store";
import OrganizationAccount from "../AvatarAccount/OrganizationAccount";
import { cn } from "@/lib/utils";
import AuthorAccount from "../AvatarAccount/AuthorAccount";

export const PostAuthorSectionCard = ({
    post,
    className = null,
    isDisplayDestination = false,
    destination = null,
    figure = false,
}: {
    post: IPost;
    type?: number;
    className?: string | undefined;
    isDisplayDestination?: boolean;
    destination?: ICategory;
    figure?: boolean;
}) => {
    const { isMobile, useOpen, t, getLink } = useAuth();
    const dispatch = useAppDispatch();

    if (!post) {
        return <React.Fragment></React.Fragment>;
    }
    return (
        <div className="rounded-[8px] overflow-hidden flex-col flex gap-3">
            {destination && destination.label && (
                <h3 className="mb-0 text-blue-700">
                    <a className="finter-body-2 v-link" href={getLink(MAP_WEB_DOMAIN.DESTINATION, destination.slug, "_self")} title={destination.label}>
                        {destination.label}
                    </a>
                </h3>
            )}
            <div className="relative w-full overflow-hidden rounded-[8px]">
                <img
                    src={getS3URL(post.thumbUrl, isMobile ? "343x193" : "402x226")}
                    alt={post.title}
                    loading="lazy"
                    className={cn(
                        `w-full object-cover cursor-pointer v-img rounded-[8px]`,
                        className,
                        figure ? "h-[193px] md:h-[135px]" : "h-[202px] md:h-[226px]",
                    )}
                    style={{
                        height: "",
                    }}
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.POST, post.slug, "_self");
                    }}
                />
                {post?.thumbType == "VIDEO" && (
                    <React.Fragment>
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <PlayIcon
                                className="text-white text-6xl opacity-75 cursor-pointer "
                                onClick={() => dispatch(popupVideoLink({ open: true, link: getS3URL(post.thumbVideo, isMobile ? "343x193" : "402x226") }))}
                            />
                        </div>
                    </React.Fragment>
                )}
            </div>
            <div className="w-full flex-col flex gap-2">
                <h3 className="font-inter-body-2-trong cursor-pointer v-link-title overflow-hidden mb-0" style={{ maxHeight: "44px" }}>
                    <a className="v-link-title" title={post.title} href={getLink(MAP_WEB_DOMAIN.POST, post.slug)}>
                        {post.title}
                    </a>
                </h3>
                <div className="w-full flex-items-center gap-2">
                    <AuthorAccount author={post?.author} className="gap-2 text-gray-900" />
                    <div className="bg-gray-400 rounded-[4px] w-1 min-w-1 h-1 min-h-1"></div>
                    <span className="font-inter-time min-w-[80px] text-[#000000B2]" suppressHydrationWarning>
                        {formatDate(post.tsPublished)}
                    </span>
                </div>
            </div>
        </div>
    );
};
