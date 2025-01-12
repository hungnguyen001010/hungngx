"use client";
import React, { useEffect } from "react";
import ListCard from "@/components/ListCard";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { fetchPostByWatchedkAsync } from "@/action/bookmarkSlice";
import { fetchPostBySearchText } from "@/action/postSlice";

const SearchResult = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const status = useSelector((state: RootState) => state.posts.status);

    const { statusUser, profile } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchPostBySearchText({ searchText: "Nằm giữa Biển Đông", page: 1, pageSize: 10, more: false }));
    }, [statusUser, dispatch]);

    const loading = status == "init" || status == "loading";

    return <ListCard posts={posts} listTitle="" isBookmark={false} loading={loading} type="POST" />;
};

export default SearchResult;
