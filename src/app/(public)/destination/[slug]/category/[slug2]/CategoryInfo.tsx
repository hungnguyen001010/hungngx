"use client";

import { IPost } from "@/models/post";
import { useEffect, useState } from "react";
import { ICategory } from "@/models/category";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostsByCategoryIdAsync } from "@/action/postSlice";
import { Button } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";

const CategoryInfo = ({ category, destination = null }: { category: ICategory; destination?: ICategory }) => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const more = useSelector((state: RootState) => state.posts.more);
    const { t } = useAuth();

    const handleFetchMoreItem = () => {
        dispatch(fetchPostsByCategoryIdAsync({ categoryId: category.categoryId, page: page, pageSize, more: true, destinationId: destination?.categoryId }));
    };

    useEffect(() => {
        dispatch(fetchPostsByCategoryIdAsync({ categoryId: category.categoryId, page: 0, pageSize: 18, more: false, destinationId: destination?.categoryId }));
    }, [category, destination, dispatch]);

    return (
        <div className="w-full max-w-[1192px]">
            <section className="w-full p-4">
                <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">
                    {category?.label} {destination?.label}
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts.map((item, index) => {
                        const offTime = category?.slug === "du-lich-dia-phuong" || category?.slug === "san-pham-dia-phuong";

                        return <PostAuthorSectionCard key={index} post={item} offTime={offTime} />;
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

export default CategoryInfo;
