"use client";

import React from "react";
import { Button, Tooltip } from "antd";
import { IPostDetail } from "@/models/post";
import { formatDate } from "@/lib/dayutils";
import { getLinkPost } from "@/utils/url-utils";
import ActionBar from "../_components/ActionBar";
import TagSection from "./TagSection";
import { useAuth } from "@/providers/auth";
import PostComment from "@/components/PostComment/PostComment";
import { useAppDispatch } from "@/store/store";

const ContentPost = ({ postDetail }: { postDetail: IPostDetail }) => {
    const dispatch = useAppDispatch();
    const link = getLinkPost(postDetail.slug);
    const comments = [];
    const addComment = (comment: string, parentId: string): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            // dispatch(postCommentSubmissionAsync({ id: postDetail?.id, textComment: comment, parentId: parentId })).then(action => {
            //     if (postCommentSubmissionAsync.fulfilled.match(action)) {
            //         resolve(true);
            //     } else {
            //         resolve(false);
            //     }
            // });
            resolve(true);
        });
    };

    const likeComment = (commentId: string, parentId: string, like: boolean): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            // dispatch(postLikeCommentSubmissionAsync({ id: commentId, parentId: parentId, like: like })).then(action => {
            //     if (postLikeCommentSubmissionAsync.fulfilled.match(action)) {
            //         resolve(true);
            //     } else {
            //         resolve(false);
            //     }
            // });
            resolve(true);
        });
    };

    return (
        <div className="flex flex-col gap-4">
            <hr className="" />
            <ActionBar link={link}></ActionBar>
            <div className="container">
                <div className="text-content" dangerouslySetInnerHTML={{ __html: postDetail.layout.content.replace(/\[ad_\d+\]/g, "") }}></div>
            </div>
            <hr className="" />
            <ActionBar link={link}></ActionBar>
            <TagSection detailPost={postDetail} />
            <PostComment
                showTop={false}
                commentId={"comment-post"}
                commentCount={postDetail?.commentCounter || 0}
                comments={comments || []}
                addComment={addComment}
                likeComment={likeComment}
            ></PostComment>
        </div>
    );
};

export default ContentPost;
