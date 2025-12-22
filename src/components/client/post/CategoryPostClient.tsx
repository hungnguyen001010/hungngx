"use client";

import { useEffect, useState } from "react";
import { IPost } from "@/models/post";
import { ICategory } from "@/models/category";
import { Button } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";
import { getListPostsByCategory } from "@/modules/pages/get-post-client";
import LoadingData from "@/components/LoadingData";

type Props = {
    category: ICategory;
    child?: number;
    pageSize?: number;
    initialPosts: IPost[];
};

const CategoryPostClient = ({ category, child, pageSize = 6, initialPosts }: Props) => {
    const { t } = useAuth();
    const [posts, setPosts] = useState<IPost[]>(initialPosts);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const fetchMorePosts = async () => {
        try {
            setLoading(true);
            const nextPage = page + 1;

            const res = await getListPostsByCategory(category?.categoryId, nextPage, pageSize, child);

            if (!res || res.length === 0) {
                setHasMore(false);
                return;
            }

            setPosts(prev => [...prev, ...res]);
            setPage(nextPage);
        } catch (error) {
            console.error("Error getListPostsByCategory:", error);
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setPosts(initialPosts);
        setPage(0);
        setHasMore(true);
    }, [category?.categoryId, initialPosts]);

    if (!posts || posts.length === 0) return <LoadingData />;

    return (
        <div className="w-full max-w-[1192px]">
            <section className="w-full p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts.map((item, index) => (
                        <PostAuthorSectionCard key={item.id ?? index} post={item} />
                    ))}
                </div>
            </section>

            {hasMore && (
                <Button
                    color="primary"
                    variant="filled"
                    className="px-4 py-2 rounded-md flex mx-auto justify-center mt-3"
                    onClick={fetchMorePosts}
                    loading={loading}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default CategoryPostClient;
