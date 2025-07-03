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

const HeroPost = ({ postDetail }: { postDetail: IPostDetail }) => {
    const dispatch = useAppDispatch();
    const { statusUser, profile, useActionPermisson, getLink } = useAuth();

    return (
        <div className="w-full">
            <img
                src="https://static-images.vnncdn.net/vps_images_publish/000001/000003/2025/7/1/emag-cover-desk-38809.png?width=0&amp;s=UjfWnpTFelChioMqzerESA"
                className="w-full"
            />
        </div>
    );
};

export default HeroPost;
