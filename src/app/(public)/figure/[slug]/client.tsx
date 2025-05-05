"use client";

import { fetchRelationAuthorEventAsync, postRelationFollowByAuthorIdAsync, postRelationUnfollowByAuthorIdAsync } from "@/action/relationAuthorSlice";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { fetchMorePostsByFigureAsync, fetchPostsByFigureAsync, updatePosts } from "@/action/postAuthorSlice";
import { IAuthor, IRelation } from "@/models/author";
import { Author } from "../ImageGrid";
import EmptyData from "@/components/EmptyData";
import { Button, notification, Tabs, Timeline } from "antd";
import { getS3URL } from "@/utils/url-utils";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { getLabelJob } from "@/common/options";
import { IPost } from "@/models/post";
import { fetchPostsByAuthorIdAsync } from "@/action/postSlice";

export const AuthorTitle = ({ author, relation }: { author: IAuthor; relation: IRelation }) => {
    const { t } = useAuth();
    return (
        <div className="flex gap-1.5 items-start w-full text-xs leading-none text-[#0B0C0D]">
            <img
                loading="lazy"
                src={getS3URL(author.avatarUrl, "128x128")}
                alt={`Profile picture of ${author.displayName}`}
                className="object-cover shrink-0 self-end -mt-6 w-12 aspect-square rounded-[50px] w-[96px] h-[96px] p-[8px]"
                style={{
                    background: "white",
                }}
            />
            <div className="flex flex-col justify-end gap-1 h-full w-full max-w-[400px] mt-1">
                <p className="finter-author text-[#0B0C0D] m-0 p-0">{author.displayName}</p>
                <p className="finter-body-2 text-gray-500 m-0 p-0">({getLabelJob(author?.job)})</p>
                <p className="finter-body-2 text-gray-500 m-0 p-0">
                    {relation?.followerCount} {t("thaonk.followers")}
                </p>
            </div>
        </div>
    );
};

const ShowTitleFigurePC = ({ author }: { author: IAuthor }) => {
    const dispatch = useAppDispatch();
    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    const { events, status: statusEventAuthor } = useSelector((state: RootState) => state.eventAuthor);

    const { statusUser, profile, useActionPermisson, t } = useAuth();
    const userId = author?.userId;

    const relation = relations[userId] || { followerCount: 0, followingCount: 0, followed: false };
    const is_theodoi = relation?.followed;

    return (
        <div className="w-full flex items-center">
            <div className="flex flex-col w-full h-[100px]">
                <AuthorTitle author={author} relation={relation} />
            </div>
            {is_theodoi && profile && profile.displayName ? (
                <Button
                    disabled={statusRelationAuthor == "init"}
                    loading={statusRelationAuthor == "loading"}
                    className="w-[176px]"
                    size="middle"
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                        useActionPermisson("", () => postRelationUnfollowByAuthorIdAsync({ id: userId }));
                    }}
                >
                    {t("thaonk.following")}
                </Button>
            ) : (
                <Button
                    size="middle"
                    className="w-[176px]"
                    color="primary"
                    variant="solid"
                    disabled={statusRelationAuthor == "init"}
                    loading={statusRelationAuthor == "loading"}
                    onClick={() => {
                        useActionPermisson("", () => postRelationFollowByAuthorIdAsync({ id: userId }));
                    }}
                >
                    {t("share.follow")}
                </Button>
            )}
        </div>
    );
};

const ShowTitleFigureMobile = ({ author }: { author: IAuthor }) => {
    const dispatch = useAppDispatch();
    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    const { events, status: statusEventAuthor } = useSelector((state: RootState) => state.eventAuthor);

    const { statusUser, profile, useActionPermisson, t } = useAuth();
    const userId = author?.userId;

    const relation = relations[userId] || { followerCount: 0, followingCount: 0, followed: false };
    const is_theodoi = relation?.followed;

    return (
        <div className="w-full flex items-center flex-col gap-4" style={{ marginTop: "-38px" }}>
            <div className="flex flex-col w-full h-full">
                <div className="flex gap-1.5 flex-col items-center w-full text-xs leading-none text-[#0B0C0D]">
                    <img
                        loading="lazy"
                        src={getS3URL(author.avatarUrl, "128x128")}
                        alt={`Profile picture of ${author.displayName}`}
                        className="object-cover shrink-0  w-12 aspect-square rounded-[50px] w-[96px] h-[96px] p-[8px]"
                        style={{
                            background: "white",
                        }}
                    />
                    <div className="flex flex-col items-center text-center justify-end gap-1 h-full w-full max-w-[400px] mt-1">
                        <p className="finter-author text-[#0B0C0D] m-0 p-0">{author.displayName}</p>
                        <p className="finter-body-2 text-gray-500 m-0 p-0">({getLabelJob(author?.job)})</p>
                        <p className="finter-body-2 text-gray-500 m-0 p-0">
                            {relation?.followerCount} {t("thaonk.followers")}
                        </p>
                    </div>
                </div>
            </div>
            {is_theodoi && profile && profile.displayName ? (
                <Button
                    disabled={statusRelationAuthor == "init"}
                    loading={statusRelationAuthor == "loading"}
                    className="w-[176px]"
                    size="middle"
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                        useActionPermisson("", () => postRelationUnfollowByAuthorIdAsync({ id: userId }));
                    }}
                >
                    {t("thaonk.following")}
                </Button>
            ) : (
                <Button
                    size="middle"
                    className="w-[176px]"
                    color="primary"
                    variant="solid"
                    disabled={statusRelationAuthor == "init"}
                    loading={statusRelationAuthor == "loading"}
                    onClick={() => {
                        useActionPermisson("", () => postRelationFollowByAuthorIdAsync({ id: userId }));
                    }}
                >
                    {t("share.follow")}
                </Button>
            )}
        </div>
    );
};
const ShowDetailPost = ({ author, posts }: { author: IAuthor; posts: IPost[] }) => {
    const postNews = useSelector((state: RootState) => state.postAuthor.posts);
    const moreNew = useSelector((state: RootState) => state.postAuthor.more);
    const page = useSelector((state: RootState) => state.postAuthor.page);
    const pageSize = useSelector((state: RootState) => state.postAuthor.pageSize);
    const status = useSelector((state: RootState) => state.postAuthor.status);
    const more = posts?.length >= 18;
    const { statusUser, isMobile, t } = useAuth();

    const dispatch = useAppDispatch();

    const handleFetchMoreItem = () => {
        dispatch(fetchMorePostsByFigureAsync({ userId: author.userId, page: page, pageSize: pageSize }));
    };

    return (
        <div className="w-full">
            <div className={"grid grid-cols-1 md:grid-cols-3 gap-4"}>
                {posts.map((post, idx) => {
                    return <PostAuthorSectionCard key={idx} post={post} figure={true} />;
                })}
                {postNews.map((item, index) => {
                    return <PostAuthorSectionCard key={index} post={item} figure={true} />;
                })}
            </div>
            {posts?.length == 0 && <EmptyData text="Không tìm thấy bài viết nào" />}
            {more && moreNew && (
                <Button
                    color="primary"
                    variant="filled"
                    className="px-4 py-2 rounded-md flex mx-auto justify-center mt-1 mb-6"
                    loading={status == "init" || status == "loading" || status == "moreloading"}
                    onClick={handleFetchMoreItem}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

const ShowDetaiIintroduce = ({ gioithieu }: { gioithieu?: string }) => {
    if (!gioithieu || gioithieu.length == 0) {
        return <EmptyData text="Hiện tại không có lời giới thiệu nào để hiển thị" />;
    }
    return (
        <div className="container post-detail-body">
            <div
                className={`ql-editor text-content`}
                dangerouslySetInnerHTML={{
                    __html: gioithieu?.replace(/\[ad_\d+\]/g, "")?.replace(/\[videopack id=".*?"](.+?)\[\/videopack]/g, (match, videoUrl) => {
                        return `<video src="${videoUrl.trim()}" controls></video>`;
                    }),
                }}
            ></div>
        </div>
    );
};

const ShowDetaiIHDTD = ({ hoatdongnoibat }: { hoatdongnoibat?: { name: string; value: string }[] }) => {
    if (!hoatdongnoibat || hoatdongnoibat.length == 0) {
        return <EmptyData text="Hiện tại không có hoạt động nổi bật nào để hiển thị" />;
    }
    return (
        <div className="w-full mt-3">
            <Timeline
                mode={"left"}
                items={hoatdongnoibat?.map(e => ({
                    label: <p className="mb-0 font-merr-firue text-gray-800">{e.name}</p>,
                    children: <p className="mb-0 finter-body-2 text-gray-500">{e.value}</p>,
                }))}
            />
        </div>
    );
};

export default function ClientCommopment({ author, posts }: { author: IAuthor; posts: IPost[] }) {
    const dispatch = useAppDispatch();
    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);

    const { statusUser, isMobile, t } = useAuth();
    const userId = author?.userId;

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading" || !userId) {
            return;
        }
        dispatch(fetchRelationAuthorEventAsync({ id: userId }));
    }, [userId, statusUser, dispatch]);

    useEffect(() => {
        dispatch(updatePosts({ more: posts?.length < 18, page: 1, pageSize: 18 }));
    }, [dispatch, posts]);

    if (!userId) {
        return <div className="flex flex-col justify-between items-center container mx-auto gap-3 w-[400px]"></div>;
    }

    const relation = relations[userId] || { followerCount: 0, followingCount: 0, followed: false };
    const is_theodoi = relation?.followed;

    return (
        <div className="w-full">
            <div className="w-full">
                <div style={{ height: 515, width: "auto" }}>
                    <img
                        loading="lazy"
                        src={getS3URL(author?.banner || author?.avatar || author?.avatarUrl, isMobile ? "458x610" : "800x450")}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        alt={author.displayName}
                    />
                </div>
            </div>
            <div className="w-full flex-center">
                <div className="w-full mx-4 max-w-[760px]">
                    {isMobile ? <ShowTitleFigureMobile author={author} /> : <ShowTitleFigurePC author={author} />}
                    <div className="flex flex-col w-full">
                        <Tabs defaultActiveKey="1">
                            <Tabs.TabPane key={"1"} tabKey="1" tab={t("new2.all_post")}>
                                <ShowDetailPost author={author} posts={posts} />
                            </Tabs.TabPane>
                            <Tabs.TabPane key={"2"} tabKey="2" tab={t("new2.introduce")}>
                                <div className="w-full">
                                    <ShowDetaiIintroduce gioithieu={author?.info?.gioithieu} />
                                </div>
                            </Tabs.TabPane>
                            <Tabs.TabPane key={"3"} tabKey="3" tab={t("new2.hdnb")}>
                                <div className="w-full">
                                    <ShowDetaiIHDTD hoatdongnoibat={author?.info?.hoatdongnoibat} />
                                </div>
                            </Tabs.TabPane>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    );
}
