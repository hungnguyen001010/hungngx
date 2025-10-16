"use client";

import React, { useEffect } from "react";
import { Button, message, Tooltip } from "antd";
import { ShareAltOutlined, LinkOutlined, MessageOutlined, BookOutlined } from "@ant-design/icons";
import GoogleTextLogo from "@/components/Icons/GoogleTextLogo";
import BookOutlinedIcon from "../[slug]/BookOutlinedIcon";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchBookmarkAsync, postAddBookmarkAsync, postDeleteBookmarkAsync } from "@/action/bookmarkSlice";
import { BookmarkIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkIconSolid } from "@heroicons/react/24/solid";

const ActionBar = ({
    comment = 0,
    link = "",
    onShared = undefined,
    postId = "",
    type = "POST",
    hashtag = [],
    fetchData = false,
    active = true,
}: {
    postId?: string;
    fetchData?: boolean;
    comment?: number;
    type?: string;
    link?: string;
    hashtag?: string[];
    onShared?: () => void;
    active?: boolean;
}) => {
    const { usePopupShareLink, t } = useAuth();

    const dispatch = useAppDispatch();

    const records = useSelector((state: RootState) => state.bookmark.records);
    const { statusUser, useActionPermisson, profile } = useAuth();

    const bookmark = records[postId]?.bookmark;

    useEffect(() => {
        if (!fetchData || statusUser == "init" || statusUser == "loading") {
            return;
        }
        if (profile && profile.userId) {
            dispatch(fetchBookmarkAsync({ id: postId, type: type }));
        }
    }, [postId, fetchData, type, statusUser, dispatch]);

    const handleShareLink = () => {
        usePopupShareLink(link, hashtag);
        if (onShared) {
            onShared();
        }
    };

    const handleCopyLink = () => {
        message.success("Copy thành công");
        navigator.clipboard.writeText(link);
    };

    const handleGotoComment = () => {
        if (typeof window === "undefined") {
            return;
        }
        const element = window?.document?.getElementById("comment-post");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    const handleBookmark = () => {
        useActionPermisson("", () => {
            if (bookmark) {
                dispatch(postDeleteBookmarkAsync({ id: postId, type }));
            } else {
                dispatch(postAddBookmarkAsync({ id: postId, type }));
            }
        });
    };

    return (
        <div className="font-inter-body-caption grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-y-0 items-center text-center md:text-left">
            {/* Follow Button */}
            <div className="w-full">
                <Button
                    type="default"
                    className="rounded-full h-10"
                    style={{ maxWidth: "300px" }}
                    onClick={() => {
                        window.open("https://news.google.com/publications/CAAqBwgKMMaVowww6Y2yBA?hl=vi&gl=VN&ceid=VN%3Avi", "_blank");
                    }}
                >
                    {t("layout.text.follow_vn")}
                    <div className="flex row-span-3 items-center gap-1">
                        <GoogleTextLogo></GoogleTextLogo> News
                    </div>
                </Button>
            </div>

            {/* Action Icons */}
            <div className="flex justify-center md:justify-end space-x-4">
                <Tooltip title="Share">
                    <Button
                        shape="circle"
                        size="large"
                        styles={{ icon: { width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" } }}
                        icon={<ShareAltOutlined style={{ fontSize: "19px", height: "40px" }} />}
                        className="text-[#4B4C4E] border-[#d9d9d9] hover:text-[#4096ff] hover:border-[#4096ff]"
                        onClick={handleShareLink}
                    />
                </Tooltip>

                <Tooltip title="Copy Link">
                    <Button
                        shape="circle"
                        size="large"
                        onClick={handleCopyLink}
                        styles={{ icon: { width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" } }}
                        icon={<LinkOutlined style={{ fontSize: "21px", height: "40px" }} />}
                        className="text-[#4B4C4E] border-[#d9d9d9] hover:text-[#4096ff] hover:border-[#4096ff]"
                    />
                </Tooltip>

                {active && (
                    <Tooltip title="Bookmark">
                        <Button
                            shape="circle"
                            size="large"
                            styles={{ icon: { width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" } }}
                            icon={bookmark ? <BookmarkIconSolid style={{ width: "24px" }} /> : <BookmarkIcon style={{ width: "24px" }} />}
                            className={`border-[#d9d9d9] hover:text-[#4096ff] hover:border-[#4096ff] ${bookmark ? "#4096ff" : "#4B4C4E"}`}
                            onClick={handleBookmark}
                        />
                    </Tooltip>
                )}

                <Tooltip title="Comments">
                    <Button
                        size="large"
                        styles={{ icon: { width: "24px", height: "24px" } }}
                        icon={<MessageOutlined style={{ fontSize: "18px", height: "24px" }} />}
                        style={{ borderRadius: "20px" }}
                        className="px-[7px] text-[#4B4C4E] border-[#d9d9d9] hover:text-[#4096ff] hover:border-[#4096ff]"
                        onClick={handleGotoComment}
                    >
                        {comment}
                    </Button>
                </Tooltip>
            </div>
        </div>
    );
};

export default ActionBar;
