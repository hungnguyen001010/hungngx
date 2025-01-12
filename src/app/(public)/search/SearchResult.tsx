"use client";
import React, { useEffect } from "react";
import ListCard from "@/components/ListCard";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostBySearchText } from "@/action/postSlice";

const SearchResult = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const status = useSelector((state: RootState) => state.posts.status);
    const page = useSelector((state: RootState) => state.posts.page);
    const more = useSelector((state: RootState) => state.posts.more);
    const search = useSelector((state: RootState) => state.posts.search);

    const loading = status == "init" || status == "loading";

    return (
        <ListCard
            posts={posts}
            listTitle=""
            isBookmark={false}
            loading={loading}
            type="POST"
            more={more}
            onLoadMore={() => {
                dispatch(fetchPostBySearchText({ search: search, page: page, pageSize: 10, more: true }));
            }}
        />
    );
};

export default SearchResult;
