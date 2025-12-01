"use client";

import { IPost } from "@/models/post";
import { useEffect, useState } from "react";
import { ICategory } from "@/models/category";
import { useAppDispatch } from "@/store/store";
import { fetchPostsByCategoryIdAsync } from "@/action/postSlice";
import { Button, Spin } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const DestinationNew = ({ category, destination = null }: { category: ICategory; destination?: ICategory }) => {
    const dispatch = useAppDispatch();
    const { t, useOpen } = useAuth();

    const [posts, setPosts] = useState<IPost[]>([]);
    const [page, setPage] = useState(0);
    const [pageSize] = useState(6);
    const [more, setMore] = useState(true);
    const [loading, setLoading] = useState(false);

    const fetchPosts = async (isLoadMore: boolean) => {
        const targetPage = isLoadMore ? page : 0;
        setLoading(true);

        try {
            const result = await dispatch(
                fetchPostsByCategoryIdAsync({
                    categoryId: category.categoryId,
                    page: targetPage,
                    pageSize,
                    more: isLoadMore,
                    destinationId: destination?.categoryId,
                }),
            ).unwrap();

            setPosts(prev => (isLoadMore ? [...prev, ...result] : result));
            setPage(isLoadMore ? targetPage + 1 : 1);
            setMore(result.length === pageSize);
        } catch (err) {
            console.error("Failed to fetch posts:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts(false);
    }, [category.categoryId, destination?.categoryId]);

    return (
        <div className="w-full max-w-[1192px]">
            <section className="w-full p-4">
                <div
                    className="my-2 font-merr-title text-blue-900 cursor-pointer"
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.DESTINATION, `${destination.slug}${MAP_WEB_DOMAIN.CATEGORY.path}/${category.slug}`, "_self");
                    }}
                >
                    {category?.label} {destination?.label}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts.map((item, index) => {
                        const offTime = category?.slug === "du-lich-dia-phuong" || category?.slug === "san-pham-dia-phuong";

                        return <PostAuthorSectionCard key={index} post={item} offTime={offTime} />;
                    })}
                </div>
            </section>
            {more && page < 3 && (
                <Button
                    color="primary"
                    variant="filled"
                    className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6"
                    loading={loading}
                    onClick={() => fetchPosts(true)}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default DestinationNew;
