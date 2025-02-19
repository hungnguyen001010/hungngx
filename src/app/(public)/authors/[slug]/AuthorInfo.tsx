"use client";

import { IPost } from "@/models/post";
import { useEffect, useState } from "react";
import { ICategory } from "@/models/category";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostsByAuthorIdAsync, updatePosts } from "@/action/postSlice";
import { Button } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";
import { IAuthor } from "@/models/author";
import EmptyData from "@/components/EmptyData";
import LoadingData from "@/components/LoadingData";

const CategoryInfo = ({ author, posts }: { author: IAuthor; posts: IPost[] }) => {
    const dispatch = useAppDispatch();
    const postNews = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const status = useSelector((state: RootState) => state.posts.status);
    const moreNew = useSelector((state: RootState) => state.posts.more);
    const more = posts?.length >= 24;
    const { t } = useAuth();

    const handleFetchMoreItem = () => {
        dispatch(fetchPostsByAuthorIdAsync({ authorId: author.userName, page: page, pageSize: pageSize, more: true }));
    };

    useEffect(() => {
        // dispatch(fetchPostsByAuthorIdAsync({ authorId: author.userName, page: 0, pageSize: 24, more: false }));
        dispatch(updatePosts({ more: posts?.length < 24, page: 1, pageSize: 24 }));
    }, [dispatch, posts]);

    return (
        <div className="w-full max-w-[1192px]">
            <section className="w-full p-4">
                <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{author?.displayName}</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3 md:gap-y-10 md:gap-x-3">
                    {posts.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                    {postNews.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                </div>
                {posts?.length == 0 && <EmptyData text="Không tìm thấy bài viết nào" />}
            </section>
            {more && moreNew && (
                <Button
                    color="primary"
                    variant="filled"
                    className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6"
                    loading={status == "init" || status == "loading" || status == "moreloading"}
                    onClick={handleFetchMoreItem}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default CategoryInfo;
