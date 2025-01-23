"use client";

import { IPost } from "@/models/post";
import { formatDate } from "@/utils/dayutils";
import { useEffect, useState } from "react";
import { ICategory } from "@/models/category";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostsByCategoryIdAsync, fetchPostsByTagIdAsync } from "@/action/postSlice";
import { Button } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";
import { ITag } from "@/models/tag";

const NewsInfo = ({ category }: { category: ITag }) => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const more = useSelector((state: RootState) => state.posts.more);
    const { t } = useAuth();

    const handleFetchMoreItem = () => {
        dispatch(fetchPostsByTagIdAsync({ tagId: category.tagId, page: page, pageSize, more: true }));
    };

    useEffect(() => {
        dispatch(fetchPostsByTagIdAsync({ tagId: category.tagId, page: 0, pageSize: 15, more: false }));
    }, [category, dispatch]);

    return (
        <div className="w-full max-w-[1192px]">
            <section className="container mx-auto p-8">
                <h1
                    style={{
                        marginTop: "20px",
                        textAlign: "center",
                        color: "#142A6C",
                        fontFamily: "Merriweather !important",
                        fontSize: "33px !important",
                        lineHeight: "49.5px !important",
                        fontWeight: "700 !important",
                    }}
                >
                    {category?.label}
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {posts.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                </div>
            </section>
            {more && (
                <Button color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6" onClick={handleFetchMoreItem}>
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default NewsInfo;
