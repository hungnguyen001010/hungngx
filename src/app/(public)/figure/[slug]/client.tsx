"use client";

import { fetchRelationAuthorEventAsync, postRelationFollowByAuthorIdAsync, postRelationUnfollowByAuthorIdAsync } from "@/action/relationAuthorSlice";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { fetchPostsByFigureAsync } from "@/action/postAuthorSlice";
import { IAuthor, IRelation } from "@/models/author";
import { Author } from "../ImageGrid";
import EmptyData from "@/components/EmptyData";
import { Button, notification } from "antd";
import { getS3URL } from "@/utils/url-utils";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { getLabelJob } from "@/common/options";

export const AuthorTitle = ({ author, relation }: { author: IAuthor; relation: IRelation }) => {
    const { t } = useAuth();
    return (
        <div className="flex gap-1.5 items-start w-full text-xs leading-none text-[#0B0C0D]">
            <img
                loading="lazy"
                src={getS3URL(author.avatarUrl)}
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
                        src={getS3URL(author.avatarUrl)}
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
const ShowDetailPost = () => {
    const { posts } = useSelector((state: RootState) => state.postAuthor);

    if (!posts || posts.length == 0) {
        return <EmptyData text="Hiện tại không có tin tức nào để hiển thị" />;
    }
    return (
        <div className={"grid grid-cols-1 md:grid-cols-3 gap-4"}>
            {posts.map((post, idx) => {
                return <PostAuthorSectionCard key={idx} post={post} />;
            })}
        </div>
    );
};

export default function ClientCommopment({ author }: { author: IAuthor }) {
    const dispatch = useAppDispatch();
    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    const { events, status: statusEventAuthor } = useSelector((state: RootState) => state.eventAuthor);

    const { statusUser, profile, useActionPermisson, isMobile, t } = useAuth();
    const userId = author?.userId;

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading" || !userId) {
            return;
        }
        dispatch(fetchRelationAuthorEventAsync({ id: userId }));
        dispatch(fetchPostsByFigureAsync({ userId: userId, page: 0, pageSize: 18 }));
    }, [userId, statusUser, dispatch]);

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
                        src={getS3URL(author?.banner || author?.avatar || author?.avatarUrl)}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        alt={author.displayName}
                    />
                </div>
            </div>
            <div className="w-full flex-center">
                <div className="w-full mx-6 max-w-[760px]">
                    {isMobile ? <ShowTitleFigureMobile author={author} /> : <ShowTitleFigurePC author={author} />}
                    <div className="flex flex-col w-full">
                        <div className="w-full">
                            <p className="text-[#0B0C0D] font-inter-body-1-strong">{t("thaonk.all_rel_posts")}</p>
                            <hr className="background: #D6D6D6 mb-6" />
                            <section className="container mx-auto">
                                <ShowDetailPost />
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
