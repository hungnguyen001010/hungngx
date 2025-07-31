"use client";

import { IPost } from "@/models/post";
import { useEffect } from "react";
import { ITag } from "@/models/tag";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostsByTagIdAsync, reSetPosts, setTagPost, updatePosts } from "@/action/postSlice";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { Button } from "antd";
import { useAuth } from "@/providers/auth";
import EmptyData from "@/components/EmptyData";

const TagInfo = ({ tag, posts }: { tag: ITag; posts: IPost[] }) => {
    const dispatch = useAppDispatch();
    const postNews = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const moreNew = useSelector((state: RootState) => state.posts.more);
    const status = useSelector((state: RootState) => state.posts.status);
    const { t } = useAuth();
    const more = posts?.length >= 24;

    const handleFetchMoreItem = () => {
        dispatch(fetchPostsByTagIdAsync({ tagId: tag.tagId, page: page, pageSize: pageSize, more: true }));
    };

    useEffect(() => {
        dispatch(updatePosts({ more: posts?.length < 24, page: 1, pageSize: 24 }));
    }, [dispatch, posts?.length]);

    return (
        <div className="w-full max-w-[1192px]">
            <section className="w-full p-4">
                <h1 className="font-merr-h1 text-primary text-center mt-5">{tag?.label}</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                    {postNews.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                </div>
                {posts?.length == 0 && <EmptyData text="Không tìm thấy bài viết nào" />}
            </section>
            {more && moreNew && (
                <Button
                    color="primary"
                    variant="filled"
                    className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6"
                    loading={status == "init" || status == "loading" || status == "moreloading"}
                    onClick={handleFetchMoreItem}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default TagInfo;
