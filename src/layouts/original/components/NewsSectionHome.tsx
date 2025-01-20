"use client";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { ICategory } from "@/models/category";
import { IPost } from "@/models/post";

const NewsSectionHome = ({ categoryInfo, posts, customName = "" }: { categoryInfo?: ICategory; posts: IPost[]; customName?: string }) => {
    if (!categoryInfo && !customName) {
        return <></>;
    }
    return (
        <section className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">
                {customName ? (
                    <LinkHref href={""} className="text-primary">
                        {customName}
                    </LinkHref>
                ) : (
                    <LinkHref className="text-primary" type={MAP_WEB_DOMAIN.CATEGORY} href={categoryInfo?.slug} target="_blank">
                        {categoryInfo?.label}
                    </LinkHref>
                )}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {posts.map((post, index) => (
                    <PostAuthorSectionCard key={index} post={post} />
                ))}
            </div>
        </section>
    );
};

export default NewsSectionHome;
