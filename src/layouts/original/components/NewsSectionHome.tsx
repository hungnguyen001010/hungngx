"use client";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { ICategory } from "@/models/category";
import { IPost } from "@/models/post";
import { ITag } from "@/models/tag";
import { useAuth } from "@/providers/auth";
import React from "react";

const NewsSectionHome = ({
    categoryInfo,
    posts,
    type,
    customName = "",
}: {
    categoryInfo?: ICategory | ITag;
    posts: IPost[];
    type: string;
    customName?: string;
}) => {
    const { t } = useAuth();

    if (!categoryInfo && !customName) {
        return <React.Fragment></React.Fragment>;
    }
    return (
        <section className="container mx-auto p-4">
            <h2 className="font-merr-title mb-4">
                {customName ? (
                    <LinkHref href={""} className="text-primary">
                        {t(customName)}
                    </LinkHref>
                ) : (
                    <LinkHref
                        className="text-primary"
                        type={type == "category" ? MAP_WEB_DOMAIN.CATEGORY : type == "tag" ? MAP_WEB_DOMAIN.TAG : MAP_WEB_DOMAIN.VIETNAM}
                        href={categoryInfo?.slug}
                        target="_blank"
                    >
                        {categoryInfo?.label}
                    </LinkHref>
                )}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                {posts.map((post, index) => (
                    <PostAuthorSectionCard key={index} post={post} />
                ))}
            </div>
        </section>
    );
};

export default NewsSectionHome;
