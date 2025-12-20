"use client";

import { IPost } from "@/models/post";
import React, { useEffect } from "react";
import { CelebrityGrid, ImageGrid, ImageHero } from "./ImageGrid";
import { IAuthor } from "@/models/author";
import { useAuth } from "@/providers/auth";
import { IoIosArrowForward } from "react-icons/io";
import ListFigureAll from "./ListFigureAll";
import { useAppDispatch } from "@/store/store";
import { fetchAllFigureAsync } from "@/action/figureSlice";

export default function ClientCommopment({ posts, celebrities }: { posts: IPost[]; celebrities: IAuthor[] }) {
    const limit = Math.min(8, (posts.length || 0) > 0 ? posts.length - 1 : 0);
    const postFirst = posts.slice(1, limit + 1);
    const postEnd = posts.slice(limit + 1, posts.length || 0);
    const { t } = useAuth();
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchAllFigureAsync());
    }, [dispatch]);

    const [openDialogAll, setOpenDialogAll] = React.useState(false);

    return (
        <div className="w-full section-full">
            <div className="w-full flex-center">
                <div className="w-full flex flex-col justify-between gap-6 session-width">
                    <ImageHero post={posts[0]} />

                    <ImageGrid posts={postFirst} />

                    <div className="flex flex-col px-20 pt-6 pb-6 w-full text-center bg-indigo-50 max-md:px-5 max-md:max-w-full">
                        <div className="flex justify-between items-center">
                            <div className="self-center text-4xl font-bold tracking-wide text-blue-950">{t("thaonk.notable_figure")}</div>
                            <div className="flex gap-2 items-center cursor-pointer" onClick={() => setOpenDialogAll(true)}>
                                <p className="text-blue-500 m-0">{t("share.seen_more")}</p>
                                <IoIosArrowForward size={20} className="text-blue-500" />
                            </div>
                        </div>
                        <CelebrityGrid celebrities={celebrities} />
                    </div>
                    <ImageGrid posts={postEnd} />
                </div>
            </div>
            {openDialogAll ? <ListFigureAll onClose={() => setOpenDialogAll(false)} open={openDialogAll} /> : null}
        </div>
    );
}
