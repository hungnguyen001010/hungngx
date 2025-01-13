"use client";

import React, { useEffect } from "react";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostByBookmarkAsync } from "@/action/bookmarkSlice";
import { useAuth } from "@/providers/auth";
import ListCard from "@/components/ListCard";

const BookMarkNews = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.bookmark.posts);
    const status = useSelector((state: RootState) => state.bookmark.postStatus);

    const { statusUser, profile } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchPostByBookmarkAsync({ type: "POST" }));
    }, [statusUser, dispatch]);

    const loading = status == "init" || status == "loading";

    return (
        <ListCard
            posts={posts}
            listTitle={"Bài đã lưu"}
            loading={loading}
            type="POST"
            newTab={true}
            // more={true}
            // onLoadMore={() => {
            //     console.log("asda");
            // }}
        />
    );
};

export default BookMarkNews;
