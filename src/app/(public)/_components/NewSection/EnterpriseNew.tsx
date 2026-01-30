"use client";

import { fetchPostsByCategoryIdAsync, updatePosts } from "@/action/postSlice";
import EmptyData from "@/components/EmptyData";

import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { ICategory } from "@/models/category";
import { IPost } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { Button } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const EnterpriseNew = ({ category, posts }: { category: ICategory; posts: IPost[] }) => {
    const dispatch = useAppDispatch();
    const postNews = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const moreNew = useSelector((state: RootState) => state.posts.more);
    const status = useSelector((state: RootState) => state.posts.status);
    const more = posts?.length >= 24;
    const { t } = useAuth();

    const handleFetchMoreItem = () => {
        dispatch(
            fetchPostsByCategoryIdAsync({
                categoryId: category.categoryId,
                page: page,
                pageSize: pageSize,
                more: true,
            }),
        );
    };

    useEffect(() => {
        dispatch(updatePosts({ more: posts?.length < 24, page: 1, pageSize: 24 }));
    }, [dispatch, posts]);

    return (
        <div className="w-full max-w-[1192px]">
            <section className="w-full p-2">
                <h1 className="mt-5 text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">News</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} classTitle="text-black hover:text-[#AF0B35]" />;
                    })}
                    {postNews.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} classTitle="text-black hover:text-[#AF0B35]" />;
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

export default EnterpriseNew;
