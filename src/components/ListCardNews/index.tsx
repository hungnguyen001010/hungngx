"use client";

import React from "react";
import { List, Card, Typography, Avatar } from "antd";
import { BookmarkIcon as OutlineBookmarkIcon, ShareIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as SolidBookmarkIcon } from "@heroicons/react/16/solid";
import { getS3URL } from "@/utils/url-utils";

const { Meta } = Card;
const { Text } = Typography;

interface IListCardNewsProps {
    newsData: any[]; // TODO: Replace 'any' with actual type
    listTitle: string;
    isBookmark?: boolean;
}

const ListCardNews: React.FC<IListCardNewsProps> = ({ newsData, listTitle, isBookmark }) => {
    return (
        <div className="flex flex-col w-[80%] ml-6">
            <h1 className="text-primary text-lg font-bold ml-6">{listTitle}</h1>
            <List
                itemLayout="horizontal"
                dataSource={newsData}
                renderItem={item => (
                    <List.Item>
                        <Card style={{ width: "100%", border: "none" }}>
                            <Meta
                                className="listcard"
                                avatar={<Avatar src={getS3URL(item.thumbnail, "384x216")} shape="square" className="w-[192px] h-[108px] object-cover" />}
                                title={<div className="mb-4">{item.title}</div>}
                                description={
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-row gap-2">
                                            <img loading="lazy" src={item.authorLogo} className="w-6 h-6" alt="" />
                                            <Text>
                                                {item.author} • {item.timestamp}
                                            </Text>
                                        </div>
                                        <div className="flex flex-row gap-2">
                                            {isBookmark ? <SolidBookmarkIcon className="w-5 h-5 text-primary" /> : <OutlineBookmarkIcon className="w-5 h-5" />}
                                            <ShareIcon className="w-5 h-5" />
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

export default ListCardNews;
