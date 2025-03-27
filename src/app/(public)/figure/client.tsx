"use client";

import { IPost } from "@/models/post";
import React from "react";
import { CelebrityGrid, ImageGrid, ImageHero } from "./ImageGrid";
import { IAuthor } from "@/models/author";
import { useAuth } from "@/providers/auth";

export default function ClientCommopment({ posts, celebrities }: { posts: IPost[]; celebrities: IAuthor[] }) {
    const limit = Math.min(8, (posts.length || 0) > 0 ? posts.length - 1 : 0);
    const postFirst = posts.slice(1, limit + 1);
    const postEnd = posts.slice(limit + 1, posts.length || 0);
    const { t } = useAuth();

    return (
        <div className="w-full section-full">
            <div className="w-full flex-center">
                <div className="w-full flex flex-col justify-between gap-6 session-width">
                    <div className="text-center pt-6 md:pt-8 lg:pt-10 px-4 md:px-20 lg:px-60 pb-4 md:pb-10">
                        <div className="font-merr-h2-strong color-title">Nhân vật</div>
                        <div className="font-merr-body-1 cinfo mt-2">
                            Nơi quy tụ và tôn vinh những nhân vật tiêu biểu, có thành tích vượt trội trên mọi lĩnh vực, được Đảng, Nhà nước và các tổ chức trong
                            nước và quốc tế vinh danh vì những cống hiến cho nhân loại, đất nước và cộng đồng.
                        </div>
                    </div>
                    <ImageHero post={posts[0]} />

                    <ImageGrid posts={postFirst} />

                    <div className="flex flex-col px-20 pt-6 pb-6 w-full text-center bg-indigo-50 max-md:px-5 max-md:max-w-full">
                        <div className="self-center text-4xl font-bold tracking-wide text-blue-950">{t("thaonk.notable_figure")}</div>
                        <CelebrityGrid celebrities={celebrities} />
                    </div>
                    <ImageGrid posts={postEnd} />
                </div>
            </div>
        </div>
    );
}
