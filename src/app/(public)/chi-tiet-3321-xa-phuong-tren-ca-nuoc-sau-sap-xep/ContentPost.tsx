"use client";

import React, { useEffect } from "react";
import { Button, Tooltip } from "antd";
import { IPostDetail } from "@/models/post";
import { getLinkPost } from "@/utils/url-utils";
import ActionBar from "../_components/ActionBar";
import PostComment from "@/components/PostComment/PostComment";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { getPostAsync } from "@/action/postDetailSlice";
import { useServerInsertedHTML } from "next/navigation";
import { MAP_WEB_DOMAIN, META_DATA } from "@/common/constant";
import TagSection from "./TagSection";

const ContentPost = ({ postDetail }: { postDetail: IPostDetail }) => {
    const { statusUser, profile, useActionPermisson, getLink } = useAuth();

    return (
        <div className="w-full">
            <div className="w-full flex-center">
                <div className="w-full max-w-[1000px]">
                    <iframe
                        src="https://flo.uri.sh/visualisation/23947398/embed"
                        style={{
                            width: "100%",
                            height: "calc(100vw / 1000 * 1140) !important",
                            maxHeight: "1140px !important",
                            maxWidth: "100vw",
                        }}
                    />
                    <iframe
                        src="https://flo.uri.sh/visualisation/23966045/embed"
                        style={{
                            width: "100%",
                            height: "calc(100vw / 1000 * 1140) !important",
                            maxHeight: "1140px !important",
                            maxWidth: "100vw",
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ContentPost;
