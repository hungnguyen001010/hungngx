"use client";

import React from "react";
import { List, Card, Typography, Avatar, Button } from "antd";
import { BookmarkIcon as OutlineBookmarkIcon, ShareIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as SolidBookmarkIcon } from "@heroicons/react/16/solid";
import { IPost, IPostDetail } from "@/models/post";
import { getLinkPost, getS3URL } from "@/utils/url-utils";
import { formatDate } from "@/utils/dayutils";
import { useAuth } from "@/providers/auth";

const { Meta } = Card;
const { Text } = Typography;

interface IListCardNewsProps {
    posts: IPost[]; // TODO: Replace 'any' with actual type
    listTitle: string;
    isBookmark?: boolean;
    loading?: boolean;
    more?: boolean;
    onLoadMore?: () => void;
}

const ListCard: React.FC<IListCardNewsProps> = ({ posts, listTitle, isBookmark, loading, onLoadMore, more }) => {
    const { usePopupShareLink } = useAuth();

    return (
        <div className="flex flex-col w-[80%] ml-6">
            <h1 className="text-primary text-lg font-bold ml-6">{listTitle}</h1>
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
                                Xem thêm
                            </Button>
                        </div>
                    ) : (
                        <React.Fragment></React.Fragment>
                    )
                }
                renderItem={post => (
                    <List.Item>
                        <Card style={{ width: "100%", border: "none" }}>
                            <Meta
                                className="listcard"
                                avatar={
                                    <Avatar
                                        src={getS3URL(post.thumbUrl)}
                                        shape="square"
                                        className="w-[192px] h-[108px] object-cover cp-hover"
                                        onClick={() => window.open("/" + post.slug, "_self")}
                                    />
                                }
                                title={
                                    <div className="mb-4 cp-hover" onClick={() => window.open("/" + post.slug, "_self")}>
                                        {post.title}
                                    </div>
                                }
                                description={
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-row gap-2">
                                            <img src={getS3URL(post.author?.avatarUrl)} className="w-6 h-6" />
                                            <Text>
                                                {post.author?.displayName} • {formatDate(post.tsUpdated)}
                                            </Text>
                                        </div>
                                        <div className="flex flex-row gap-2">
                                            {isBookmark ? <SolidBookmarkIcon className="w-5 h-5 text-primary" /> : <OutlineBookmarkIcon className="w-5 h-5" />}
                                            <ShareIcon className="w-5 h-5 cp-hover" onClick={() => usePopupShareLink(getLinkPost(post.slug))} />
                                        </div>
                                    </div>
                                }
                            />
                        </Card>
                    </List.Item>
                )}
            />
        </div>
    );
};

export default ListCard;
