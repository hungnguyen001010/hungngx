"use client";

import React, { useEffect } from "react";
import { Button, Tooltip } from "antd";
import { IPostDetail } from "@/models/post";
import { getLinkPost } from "@/utils/url-utils";
import ActionBar from "../_components/ActionBar";
import TagSection from "./TagSection";
import PostComment from "@/components/PostComment/PostComment";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { getPostAsync } from "@/action/postDetailSlice";
import { useServerInsertedHTML } from "next/navigation";
import { MAP_WEB_DOMAIN, META_DATA } from "@/common/constant";

const ContentPost = ({ postDetail }: { postDetail: IPostDetail }) => {
    const records = useSelector((state: RootState) => state.comment.records);
    const commentCount = records[postDetail?.id]?.commentCounter || postDetail.commentCounter || 0;

    const hashtag = postDetail.tags?.map(e => e.label);

    // const postDetail = await getPostBySlug(slug);
    const dispatch = useAppDispatch();

    const { statusUser, profile, useActionPermisson, getLink } = useAuth();

    const link = getLink(MAP_WEB_DOMAIN.POST, postDetail?.slug, "_blank");

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(getPostAsync({ slug: postDetail.id }));
    }, [statusUser, dispatch, postDetail]);

    return (
        <div className="flex flex-col gap-4 font-merr-body-3">
            <hr className="" />
            <ActionBar fetchData={true} postId={postDetail?.id} type="POST" link={link} comment={commentCount} hashtag={hashtag} ></ActionBar>
            <div className="container post-detail-body">
                <div
                    className={`ql-editor text-content content-auth-${postDetail?.author?.slug}`}
                    dangerouslySetInnerHTML={{
                        __html: postDetail?.layout?.content
                            ?.replaceAll("https://www.vietnam.vn/wp-content/", "https://cdn.vietnam.vn/wp-content/")
                            .replace(/\[ad_\d+\]/g, "")
                            .replace(/\[videopack id=".*?"](.+?)\[\/videopack]/g, (match, videoUrl) => {
                                return `<video src="${videoUrl.trim()}" controls></video>`;
                            }),
                    }}
                ></div>
            </div>
            <ActionBar postId={postDetail?.id} type="POST" link={link} comment={commentCount} hashtag={hashtag}></ActionBar>
            <hr className="" />
            <TagSection detailPost={postDetail} />
            <PostComment
                showTop={true}
                postId={postDetail?.id}
                type={"POST"}
                commentName={"comment-post"}
                commentCounter={postDetail.commentCounter}
                totalCommentCounter={postDetail.totalCommentCounter}
            ></PostComment>
        </div>
    );
};

export default ContentPost;
