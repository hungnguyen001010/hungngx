"use client";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { formatDate } from "@/lib/dayutils";
import { ICategory } from "@/models/category";
import { IPost } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { getLinkPost, getS3URL } from "@/utils/url-utils";
import PlayIcon from "../Icons/PlayIcon";
import React from "react";
import { popupVideoLink } from "@/action/popupModalSlice";
import { useAppDispatch } from "@/store/store";

export const PostAuthorSectionCard = ({
    post,
    type = 0,
    isDisplayDestination = false,
    destination = null,
}: {
    post: IPost;
    type?: number;
    isDisplayDestination?: boolean;
    destination?: ICategory;
}) => {
    const { isMobile, useOpen, t } = useAuth();
    const dispatch = useAppDispatch();

    if (!post) {
        return <></>;
    }
    return (
        <div className="rounded overflow-hidden mb-4">
            <div className="relative w-full">
                <img
                    src={getS3URL(post.thumbUrl)}
                    alt={post.title}
                    loading="lazy"
                    className={` w-full object-cover cursor-pointer rounded-md ${type == 0 ? "h-[198px] sm:h-[222px]" : "h-[135px] sm:h-[135px]"} `}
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
                                onClick={() => dispatch(popupVideoLink({ open: true, link: getS3URL(post.thumbVideo) }))}
                            />
                        </div>
                    </React.Fragment>
                )}
            </div>
            <div className="mt-4">
                {destination && destination.label && (
                    <button
                        type="button"
                        onClick={() => useOpen(MAP_WEB_DOMAIN.DESTINATION, destination.slug, "_self")}
                        className="bg-blue-50 font-inter-body-2-trong px-4 mb-2 py-2 rounded-lg text-[#1D4ED8]"
                    >
                        {destination.label}
                    </button>
                )}
                <h3
                    className="font-inter-body cursor-pointer cp-hover overflow-hidden"
                    style={{ maxHeight: "60px" }}
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.POST, post.slug, "_self");
                    }}
                >
                    {post.title}
                </h3>
                <div className="text-sm text-gray-500 flex-items-center gap-2 mt-2">
                    <img
                        src={getS3URL(post.author?.avatarUrl)}
                        style={{ width: "24px", height: "24px", borderRadius: "200px", border: "0.96px solid #D1D5DB" }}
                        alt={post.author?.displayName}
                        loading="lazy"
                        className="h-[24px] w-[24px] object-cover cp-hover"
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.AUTHOR, post.author?.userName, "_self");
                        }}
                    />
                    <div
                        className="font-inter-body-caption cursor-pointer cp-hover max-w-[150px]"
                        style={{ color: "#0B0C0D" }}
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.AUTHOR, post.author?.userName, "_self");
                        }}
                    >
                        {post.author?.displayName}
                    </div>
                    <span className="cicon sm-hidden">•</span>
                    <div className="font-inter-time min-w-[80px]">{formatDate(post.tsPublished)}</div>
                </div>
            </div>
        </div>
    );
};
