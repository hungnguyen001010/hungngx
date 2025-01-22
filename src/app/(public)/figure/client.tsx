'use client'

import { IPost } from "@/models/post";
import React from "react";
import { CelebrityGrid, ImageGrid, ImageHero } from "./ImageGrid";
import { IAuthor } from "@/models/author";
import { useAuth } from "@/providers/auth";

export default function ClientCommopment({ posts, celebrities }: { posts: IPost[], celebrities: IAuthor[] }) {

    const limit = Math.min(8, (posts.length || 0) > 0 ? posts.length - 1 : 0);
    const postFirst = posts.slice(1, limit + 1);
    const postEnd = posts.slice(limit + 1, posts.length || 0);
const {  t} = useAuth();
    return (
        <div className='w-full section-full'>
            <div className='w-full flex-center'>
                <div className="w-full flex flex-col justify-between mt-6 gap-6 session-width" >
                    <div className="w-full flex justify-between items-center">
                        <div className="font-merr-slice text-[#142A6C]" >
                            Figure
                        </div>
                    </div>
                    <ImageHero post={posts[0]} />

                    <ImageGrid posts={postFirst} />

                    <div className="flex flex-col px-20 pt-6 pb-6 w-full text-center bg-indigo-50 max-md:px-5 max-md:max-w-full">
                        <div className="self-center text-4xl font-bold tracking-wide text-blue-950">
                            {t('thaonk.notable_figure')}
                        </div>
                        <CelebrityGrid celebrities={celebrities} />
                    </div>
                    <ImageGrid posts={postEnd} />
                </div>

            </div>
        </div>
    );
}
