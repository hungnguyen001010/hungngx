"use client";

import React, { useEffect } from "react";
import { IPost } from "@/models/post";
import ListCard from "@/components/ListCard";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { fetchPostByBookmarkAsync, fetchPostByWatchedkAsync } from "@/action/bookmarkSlice";

const WatchedNews = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.bookmark.postWatchers);
    const status = useSelector((state: RootState) => state.bookmark.postWatcherStatus);

    const { statusUser, profile } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchPostByWatchedkAsync({ type: "POST" }));
    }, [statusUser, dispatch]);

    const loading = status == "init" || status == "loading";

    return (
        <div className="w-full flex max-w-[792px] px-4 w-full flex-col">
            <ListCard posts={posts} listTitle="Bài đã xem" loading={loading} type="POST" newTab={true} />
        </div>
    );
};

export default WatchedNews;
