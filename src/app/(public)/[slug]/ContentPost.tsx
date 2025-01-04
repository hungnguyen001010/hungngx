"use client";

import React, { useEffect } from "react";
import { Button, Tooltip } from "antd";
import { IPostDetail } from "@/models/post";
import { getLinkPost } from "@/utils/url-utils";
import ActionBar from "../_components/ActionBar";
import TagSection from "./TagSection";
import PostComment from "@/components/PostComment/PostComment";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

const ContentPost = ({ postDetail }: { postDetail: IPostDetail }) => {
    const records = useSelector((state: RootState) => state.comment.records);
    const commentCount = records[postDetail?.id]?.commentCounter || 0;

    const hashtag = postDetail.tags?.map(e => e.label);
    const link = getLinkPost(postDetail?.slug);

    return (
        <div className="flex flex-col gap-4">
            <hr className="" />
            <ActionBar fetchData={true} postId={postDetail?.id} type="POST" link={link} comment={commentCount} hashtag={hashtag}></ActionBar>
            <div className="container">
                <div className="text-content" dangerouslySetInnerHTML={{ __html: postDetail.layout.content.replace(/\[ad_\d+\]/g, "") }}></div>
            </div>
            <hr className="" />
            <ActionBar postId={postDetail?.id} type="POST" link={link} comment={commentCount} hashtag={hashtag}></ActionBar>
            <TagSection detailPost={postDetail} />
            <PostComment showTop={false} postId={postDetail?.id} type={"POST"} commentName={"comment-post"}></PostComment>
        </div>
    );
};

export default ContentPost;
