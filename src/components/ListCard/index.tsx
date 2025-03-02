"use client";

import React from "react";
import { List, Card, Typography, Avatar, Button } from "antd";
import { BookmarkIcon as OutlineBookmarkIcon, ShareIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as SolidBookmarkIcon } from "@heroicons/react/16/solid";
import { IPost, IPostDetail } from "@/models/post";
import { getLinkAuthor, getLinkPost, getLinkSearch, getS3URL } from "@/utils/url-utils";
import { formatDate } from "@/utils/dayutils";
import { useAuth } from "@/providers/auth";
import { postAddBookmarkAsync, postDeleteBookmarkAsync } from "@/action/bookmarkSlice";
import { useAppDispatch } from "@/store/store";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const { Meta } = Card;
const { Text } = Typography;

const ListItem = ({ post, type, isShowBottomIcon = true, newTab = false }: { post: IPost; type: string; isShowBottomIcon?: boolean; newTab?: boolean }) => {
    const { isMobile, useOpen, usePopupShareLink, getLink } = useAuth();
    const dispatch = useAppDispatch();

    const handleBookmark = () => {
        if (post.bookmark) {
            dispatch(postDeleteBookmarkAsync({ id: post.id, type }));
        } else {
            dispatch(postAddBookmarkAsync({ id: post.id, type }));
        }
    };
    return (
        <List.Item>
            <Card
                style={{ width: "100%", border: "none" }}
                styles={{
                    body: {
                        paddingLeft: 0,
                        paddingRight: 0,
                    },
                }}
            >
                <Meta
                    className={`listcard ${isMobile ? "flex-col listcard-mobile" : "flex-row"}`}
                    avatar={
                        <Avatar
                            src={getS3URL(post.thumbUrl)}
                            shape="square"
                            className={`object-cover cp-hover ${isMobile ? "w-full h-auto" : "w-[192px] h-[108px]"}`}
                            onClick={() => useOpen(MAP_WEB_DOMAIN.POST, post.slug, newTab ? "_blank" : "_self")}
                        />
                    }
                    title={
                        <h3
                            className={`mb-4 v-link cp-hover max-h-[60px] whitespace-normal`}
                            onClick={() => useOpen(MAP_WEB_DOMAIN.POST, post.slug, newTab ? "_blank" : "_self")}
                        >
                            <a
                                className="v-link"
                                href={getLink(MAP_WEB_DOMAIN.POST, post.slug, newTab ? "_blank" : "_self")}
                                target={newTab ? "_blank" : "_self"}
                            >
                                {post.title}
                            </a>
                        </h3>
                    }
                    description={
                        <div className="flex items-center justify-between">
                            <div
                                className="flex flex-row flex-items-center gap-2 cp-hover"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.AUTHOR, post?.author?.userName, newTab ? "_blank" : "_self");
                                }}
                            >
                                <img loading="lazy" src={getS3URL(post.author?.avatarUrl)} className="w-6 h-6" alt="" />
                                <Text className="text-gray-400 font-inter-by" suppressHydrationWarning>
                                    {post.author?.displayName} • {formatDate(post.tsPublished)}
                                </Text>
                            </div>
                            {isShowBottomIcon && (
                                <div className="flex flex-row gap-2">
                                    {post.bookmark ? (
                                        <SolidBookmarkIcon className="w-5 h-5 text-primary cursor-pointer" onClick={handleBookmark} />
                                    ) : (
                                        <OutlineBookmarkIcon className="w-5 h-5 cursor-pointer" onClick={handleBookmark} />
                                    )}
                                    <ShareIcon
                                        className="w-5 h-5 cp-hover"
                                        onClick={() => usePopupShareLink(getLink(MAP_WEB_DOMAIN.POST, post.slug, "_blank"))}
                                    />
                                </div>
                            )}
                        </div>
                    }
                />
            </Card>
        </List.Item>
    );
};

interface IListCardNewsProps {
    posts: IPost[]; // TODO: Replace 'any' with actual type
    listTitle: string;
    isBookmark?: boolean;
    loading?: boolean;
    more?: boolean;
    type: string;
    newTab?: boolean;
    onLoadMore?: () => void;
}

const ListCard: React.FC<IListCardNewsProps> = ({ posts, listTitle, isBookmark, type, loading, onLoadMore, more, newTab = false }) => {
    const { t } = useAuth();

    return (
        <div className={`flex max-w-[760px] w-full flex-col`}>
            <h1 className="text-primary text-lg font-bold">{listTitle}</h1>
            <List
                itemLayout="horizontal"
                dataSource={posts}
                loading={loading}
                loadMore={
                    more && !loading && onLoadMore ? (
                        <div
                            style={{
                                textAlign: "center",
                                marginTop: 12,
                                height: 32,
                                lineHeight: "32px",
                            }}
                        >
                            <Button color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6" onClick={onLoadMore}>
                                {t("share.seen_more")}
                            </Button>
                        </div>
                    ) : (
                        <React.Fragment></React.Fragment>
                    )
                }
                renderItem={post => <ListItem post={post} type={type} isShowBottomIcon={isBookmark} newTab={newTab} />}
            />
        </div>
    );
};

export default ListCard;
