"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import EmptyData from "@/components/EmptyData";
import { Button } from "antd";
import { getPostsByCategory } from "@/modules/pages/get-post-client";
import { useAuth } from "@/providers/auth";
import LoadingData from "@/components/LoadingData";

interface Props {
    title: string;
    categoryId: string;
}

export default function ChildInfoClient({ title, categoryId }: Props) {
    const [visibleCount, setVisibleCount] = useState(6);
    const { t } = useAuth();

    const { data, isLoading, isError } = useQuery({
        queryKey: ["child-info", categoryId],
        queryFn: () =>
            getPostsByCategory(
                categoryId,
                0, // type
                0, // page
                18, // pageSize = 18
                undefined,
                1,
            ),
    });

    const posts = data ?? [];

    const visiblePosts = posts.slice(0, visibleCount);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 6);
    };

    if (isLoading) {
        return <LoadingData />;
    }

    if (isError) return null;

    return (
        <section className="w-full p-4">
            {visiblePosts.length > 0 && (
                <>
                    <h2 className="mt-5 text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{title}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                        {visiblePosts.map((item, idx) => (
                            <PostAuthorSectionCard key={idx} post={item} />
                        ))}
                    </div>
                </>
            )}

            {visibleCount < posts.length && (
                <div className="flex justify-center mt-6">
                    <Button onClick={handleLoadMore} color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center">
                        {t("share.seen_more")}
                    </Button>
                </div>
            )}
        </section>
    );
}
