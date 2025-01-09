"use client";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
// import { fetchCategoryBySlugAsync } from "../../../Category/categorySlice";
// import { fetchPostsByCategoryIdAsync, reSetPosts } from "../../../Post/postSlice";
import PostInfo, { IPostInfoProps } from "@/components/PostInfo";
import OriginalLayout from "@/layouts/original";
import { IPost } from "@/models/post";
import LoadingData from "@/components/LoadingData";
import EmptyData from "@/components/EmptyData";
import { fetchPostsByCategoryIdAsync, fetchPostsByCategoryIdExtraAsync } from "@/action/postSlice";
import { Button, Typography } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";

const LocalDestination: React.FC = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const more = useSelector((state: RootState) => state.posts.more);
    const status = useSelector((state: RootState) => state.posts.status);
    const { t } = useAuth();

    const handleFetchMoreItem = () => {
        dispatch(fetchPostsByCategoryIdExtraAsync({ categoryId: "8f5303a8073b467786b98979a699e512", type: 1, page: page, pageSize, more: true }));
    };

    useEffect(() => {
        dispatch(fetchPostsByCategoryIdExtraAsync({ categoryId: "8f5303a8073b467786b98979a699e512", type: 1, page: 0, pageSize: 6, more: false }));
    }, [dispatch]);

    const postInfo = {
        title: "Local",
        postItems: posts,
        titleStyle: "text-2xl text-primary font-semibold mb-5 mt-5 flex justify-start",
        isDisplayDestination: true,
    } as IPostInfoProps;

    if (status === "loading" || status === "init") {
        return <LoadingData className={"min-h-[400px]"} />;
    }

    if (status === "failed") {
        return <EmptyData text={"Error loading"} />;
    }

    if (!posts) {
        return <EmptyData text={"Không có bài viết nào"} />;
    }

    return (
        <div className="w-full">
            <Typography.Title level={3} style={{ color: "#142A6C" }} className="mb-4">
                {"Local"}
            </Typography.Title>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {posts.map((item, index) => {
                    return <PostAuthorSectionCard key={index} post={item} destination={item?.categories?.find(e=> e.referenceType =='DESTINATION')}/>;
                })}
            </div>
            {more && (
                <Button color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6" onClick={handleFetchMoreItem}>
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default LocalDestination;
