"use client";

import { IPost } from "@/models/post";
import { useEffect } from "react";
import { ICategory } from "@/models/category";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostsByMutilCategoryIdAsync, updatePosts } from "@/action/postSlice";
import { Button } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";
import EmptyData from "@/components/EmptyData";

const CategoryInfoClient = ({ category, categoryIds }: { category: ICategory; categoryIds: string[] }) => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const more = useSelector((state: RootState) => state.posts.more);
    const status = useSelector((state: RootState) => state.posts.status);
    const { t } = useAuth();

    // CSR fetch like NewsInfo
    useEffect(() => {
        dispatch(
            fetchPostsByMutilCategoryIdAsync({
                categoryIds,
                page: 0,
                pageSize: 24,
                more: false,
            }),
        );
    }, [categoryIds, dispatch]);

    const handleFetchMoreItem = () => {
        dispatch(
            fetchPostsByMutilCategoryIdAsync({
                categoryIds,
                page,
                pageSize,
                more: true,
            }),
        );
    };

    return (
        <div className="w-full max-w-[1192px]">
            <section className="w-full p-4">
                <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                <h2 className="text-center font-merr-body-1 cinfo px-4 md:px-20 lg:px-60 pb-10 md:pb-14">{category?.description}</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts.map((item, index) => (
                        <PostAuthorSectionCard key={index} post={item} />
                    ))}
                </div>

                {posts.length === 0 && status !== "loading" && <EmptyData text="Không tìm thấy bài viết nào" />}
            </section>

            {more && (
                <Button
                    color="primary"
                    variant="filled"
                    className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6"
                    loading={status === "loading" || status === "moreloading"}
                    onClick={handleFetchMoreItem}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default CategoryInfoClient;
