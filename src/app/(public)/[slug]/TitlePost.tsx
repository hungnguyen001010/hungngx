"use client";

import React from "react";
import AuthorPost from "./AuthorPost";
import { IPostDetail } from "@/models/post";

const TitlePost = ({ postDetail }: { postDetail: IPostDetail }) => {
    return (
        <div className="w-full">
            <h1 className="text-gray-900 mb-4 font-merr-h1 post-detail-title">{postDetail.title}</h1>
            {postDetail.description ? <h3 className="text-gray-800 mb-4 font-merr-h3 post-detail-sapo">{postDetail.description}</h3> : <></>}
            <AuthorPost postDetail={postDetail} />
        </div>
    );
};

export default TitlePost;
