"use client";
import * as React from "react";
import { IPost } from "@/models/post";
import { IAuthor } from "@/models/author";
import { getS3URL } from "@/utils/url-utils";
import { getLabelJob } from "@/common/options";
import TimeText from "@/components/TimeText";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";

interface AuthorProps {
    imageUrl: string;
    name: string;
    role: string;
    onClick?: () => void;
}

export const Author: React.FC<AuthorProps> = ({ imageUrl, name, role, onClick }) => {
    return (
        <div className="flex gap-1.5 items-start px-6 w-full text-xs leading-none text-gray-600" onClick={() => (onClick ? onClick() : null)}>
            <img
                loading="lazy"
                src={imageUrl}
                alt={`Profile picture of ${name}`}
                className="object-cover shrink-0 self-end -mt-6 w-12 aspect-square rounded-[50px] w-[64px] h-[64px] p-[8px]"
                style={{
                    background: "white",
                }}
            />
            <div className="flex flex-col mt-1 w-[171px]">
                <h3 className="mb-0 font-inter-figure-name text-gray-900">{name}</h3>
                <p className="mb-0 font-inter-figure-role text-gray-600">({role})</p>
            </div>
        </div>
    );
};

export const ImageGrid = ({ posts }: { posts: IPost[] }) => {
    const { useOpen, isMobile } = useAuth();

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 w-full">
            {posts.map((post, index) => (
                <article key={index} className="flex flex-col bg-white rounded-lg cursor-pointer">
                    <img
                        src={getS3URL(post.thumbUrl, isMobile ? "363x227" : "300x168")}
                        alt={post.title}
                        className="object-cover flex-1 w-full rounded aspect-[1.68]"
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.POST, post.slug, "_self");
                        }}
                    />
                    <div className="flex flex-col w-full h-[113px]">
                        <Author
                            imageUrl={getS3URL(post.figure?.avatarUrl, "128x128")}
                            name={post.figure?.displayName}
                            role={getLabelJob(post.figure?.job)}
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.FIGURE, post.figure?.slug, "_self");
                            }}
                        />
                        <div
                            className="flex flex-col w-full text-base font-semibold text-gray-900 h-[78px] cursor-pointer"
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.POST, post.slug, "_self");
                            }}
                        >
                            <h2 className="overflow-hidden flex-1 shrink gap-2.5 self-stretch w-full">{post?.title}</h2>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
};

export const ImageHero = ({ post }: { post: IPost }) => {
    const { useOpen, getLink, isMobile } = useAuth();
    if (!post) {
        return <div className="flex flex-wrap gap-5 w-full h-[670px] max-md:max-w-full"></div>;
    }
    return (
        <div className="flex flex-wrap gap-5 w-full h-[670px] max-md:max-w-full">
            <article className="relative flex flex-col bg-white rounded-lg max-w-full">
                <img
                    src={getS3URL(
                        post.thumbUrl || "https://cdn.vietnam.vn/wp-content/uploads/2024/12/307174817-192089496555314-3083091698311674979-n-55633.jpg",
                        isMobile ? "381x610" : "800x450",
                    )}
                    alt={post.title}
                    className={`object-contain w-full rounded aspect-[1.78] h-[670px] bg-gradient-to-t from-black to-transparent opacity-75 max-md:max-w-full object-cover cursor-pointer`}
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.POST, post.slug, "_self");
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                <div
                    className="flex-justify-end flex-col p-[24px] ga600p-2 h-[670px]"
                    style={{
                        position: "absolute",
                    }}
                >
                    <div className="flex flex-col text-base font-semibold text-gray-900">
                        <h2
                            className="overflow-hidden v-link flex-1 shrink gap-2.5 self-stretch font-inter-28px text-white max-w-[564px] cp-hover"
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.POST, post.slug, "_self");
                            }}
                        >
                            <a className="v-link font-inter-28px" href={getLink(MAP_WEB_DOMAIN.POST, post.slug)} target="_self">
                                {post?.title}
                            </a>
                        </h2>
                    </div>
                    <div className="flex text-sm text-gray-500" style={{ alignItems: "center" }}>
                        <img
                            src={getS3URL(post.author?.avatarUrl, "24x24")}
                            style={{ width: "24px", height: "24px", marginRight: "20px", borderRadius: "200px" }}
                            alt={post.author?.displayName}
                            className="h-[24px] w-[24px] object-cover cp-hover"
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.AUTHOR, post.author?.slug, "_self");
                            }}
                        />
                        <div
                            className="mr-3 cursor-pointer font-inter-body-caption cp-hover text-white"
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.AUTHOR, post.author?.slug, "_self");
                            }}
                        >
                            {post.author?.displayName}
                        </div>
                        <TimeText className="font-inter-time text-white" time={post.tsPublished} />
                    </div>
                </div>
            </article>
        </div>
    );
};

export const CelebrityCard = ({ celebrity }: { celebrity: IAuthor }) => {
    const { useOpen } = useAuth();

    return (
        <div
            className="flex flex-col flex-1 shrink basis-0 cp-hover"
            onClick={() => {
                useOpen(MAP_WEB_DOMAIN.FIGURE, celebrity?.slug, "_self");
            }}
        >
            <img
                src={getS3URL(celebrity?.avatarUrl, "128x128")}
                alt={`${celebrity?.displayName}`}
                className="object-cover self-center max-w-full aspect-square rounded-[68px] shadow-[0px_6px_23px_rgba(20,42,108,0.25)] w-[136px]"
            />
            <div className="mt-4 font-inter-body-1-strong text-gray-600">{`${celebrity?.displayName} (${getLabelJob(celebrity?.job)})`}</div>
        </div>
    );
};

export const CelebrityGrid = ({ celebrities }: { celebrities: IAuthor[] }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 w-full mt-6">
            {celebrities.map((celebrity, index) => (
                <CelebrityCard key={index} celebrity={celebrity} />
            ))}
        </div>
    );
};
