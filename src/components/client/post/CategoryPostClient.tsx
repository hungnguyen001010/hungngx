"use client";

import { useEffect, useState } from "react";
import { IPost } from "@/models/post";
import { ICategory } from "@/models/category";
import { Button } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import EmptyData from "@/components/EmptyData";
import { useAuth } from "@/providers/auth";
import { getListPostsByCategory } from "@/modules/pages/get-post-client";
import LoadingData from "@/components/LoadingData";

type Props = {
    category: ICategory;
    child?: number;
    pageSize?: number;
};

const CategoryPostClient = ({ category, child, pageSize = 6 }: Props) => {
    const { t } = useAuth();
    const [posts, setPosts] = useState<IPost[]>([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const fetchPosts = async (nextPage: number, append: boolean) => {
        try {
            setLoading(true);

            const res = await getListPostsByCategory(category?.categoryId, nextPage, pageSize, child);

            if (!res || res.length === 0) {
                if (!append) setPosts([]);
                setHasMore(false);
                return;
            }

            setPosts(prev => (append ? [...prev, ...res] : res));
            setPage(nextPage);
        } catch (error) {
            console.error("Error getListPostsByCategory:", error);
            if (!append) setPosts([]);
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setPosts([]);
        setPage(0);
        setHasMore(true);
        fetchPosts(0, false);
    }, [category?.categoryId]);

    const handleFetchMore = () => {
        if (loading || !hasMore) return;
        fetchPosts(page + 1, true);
    };
    if (!loading && posts.length === 0) return <LoadingData />;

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
                    onClick={handleFetchMore}
                    loading={loading}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default CategoryPostClient;
