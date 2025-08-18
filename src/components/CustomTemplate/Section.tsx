"use client";
import { IPost } from "@/models/post";
import { useState } from "react";
import TitleCustom from "./Title";
import { ICategory } from "@/models/category";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { Button } from "antd";
import { useAuth } from "@/providers/auth";

interface Props {
    category: ICategory;
    posts: IPost[];
    titleBg: string;
}

const SectionCustom = ({ category, posts, titleBg }: Props) => {
    const { t } = useAuth();
    const [visiblePosts, setVisiblePosts] = useState(6);
    const handleLoadMore = () => {
        setVisiblePosts(visiblePosts => visiblePosts + 6);
    };
    return (
        <section className="container mx-auto p-4">
            <TitleCustom category={category} titleBg={titleBg} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                {posts.slice(0, visiblePosts).map((post, index) => (
                    <PostAuthorSectionCard key={index} post={post} />
                ))}
            </div>

            {visiblePosts < posts.length && (
                <Button color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center mt-3" onClick={handleLoadMore}>
                    {t("share.seen_more")}
                </Button>
            )}
        </section>
    );
};

export default SectionCustom;
