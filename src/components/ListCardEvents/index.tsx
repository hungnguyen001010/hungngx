"use client";

import React from "react";
import { List, Card, Typography, Avatar, Button } from "antd";
import { BookmarkIcon as OutlineBookmarkIcon, ShareIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as SolidBookmarkIcon } from "@heroicons/react/16/solid";
import { IPost, IPostDetail } from "@/models/post";
import { getLinkAuthor, getLinkEvents, getLinkOrganization, getLinkPost, getS3URL } from "@/utils/url-utils";
import { formatDate } from "@/utils/dayutils";
import { useAuth } from "@/providers/auth";
import { postAddBookmarkAsync, postDeleteBookmarkAsync } from "@/action/bookmarkSlice";
import { useAppDispatch } from "@/store/store";
import { IEvent } from "@/models/event";
import { StarIcon } from "@heroicons/react/24/outline";
import { StarIcon as SolidStarIcon } from "@heroicons/react/24/solid";
import { getLabelLocation } from "@/common/options";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "../LinkHref";

const { Meta } = Card;
const { Text } = Typography;

const ListItem = ({ event, type }: { event: IEvent; type: string }) => {
    const { isMobile, useOpen } = useAuth();
    const dispatch = useAppDispatch();

    const { usePopupShareLink, getLink } = useAuth();
    const handleBookmark = () => {
        // if (event.followed) {
        //     dispatch(postDeleteBookmarkAsync({ id: event.eventId, type }));
        // } else {
        //     dispatch(postAddBookmarkAsync({ id: event.eventId, type }));
        // }
    };
    return (
        <List.Item>
            <Card style={{ width: "100%", border: "none" }}>
                <Meta
                    className={`listcard ${isMobile ? "flex-col" : "flex-row"}`}
                    avatar={
                        <Avatar
                            src={getS3URL(event.thumbUrl, "384x216")}
                            shape="square"
                            className={`object-cover cp-hover ${isMobile ? "w-full h-auto" : "w-[192px] h-[108px]"}`}
                            onClick={() => useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_blank")}
                        />
                    }
                    title={
                        <div className="w-full">
                            <div
                                className={`mb-2 cp-hover max-h-[80px] whitespace-normal`}
                                onClick={() => useOpen(MAP_WEB_DOMAIN.EVENTS, event.slug, "_blank")}
                            >
                                {event.title}
                            </div>
                            <div className={`finter-body-2 mb-4 text-[#6B7280]`}>{getLabelLocation(event.location)}</div>
                        </div>
                    }
                    description={
                        <div className="flex items-center justify-between">
                            <LinkHref className="flex flex-row gap-2" type={MAP_WEB_DOMAIN.ORGANIZATION} href={event?.author?.slug} target="_blank">
                                <img
                                    loading="lazy"
                                    src={getS3URL(event.author?.avatarUrl, "24x24")}
                                    className="w-6 h-6 rounded-[200px]"
                                    alt={getS3URL(event.author?.avatarUrl)}
                                />
                                <Text suppressHydrationWarning>
                                    {event.author?.displayName} • {formatDate(event.tsStart)}
                                </Text>
                            </LinkHref>
                            <div className="flex flex-row gap-2">
                                {event.followed ? (
                                    <SolidStarIcon className="w-5 h-5 text-blue-900 cursor-pointer" color="" onClick={handleBookmark} />
                                ) : (
                                    <StarIcon className="w-5 h-5 cursor-pointer" onClick={handleBookmark} />
                                )}
                                <ShareIcon
                                    className="w-5 h-5 cp-hover"
                                    onClick={() => usePopupShareLink(getLink(MAP_WEB_DOMAIN.EVENTS, event.slug, "_blank"))}
                                />
                            </div>
                        </div>
                    }
                />
            </Card>
        </List.Item>
    );
};

interface IListCardNewsProps {
    events: IEvent[];
    listTitle: string;
    isBookmark?: boolean;
    loading?: boolean;
    more?: boolean;
    type: string;
    onLoadMore?: () => void;
}
const ListCardEvents: React.FC<IListCardNewsProps> = ({ events, listTitle, isBookmark, type, loading, onLoadMore, more }) => {
    const { t } = useAuth();

    return (
        <div className={`flex max-w-[1000px] w-full flex-col`}>
            <h1 className="text-primary text-lg font-bold ml-6">{listTitle}</h1>
            <List
                itemLayout="horizontal"
                dataSource={events}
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
                renderItem={event => <ListItem event={event} type={type} />}
            />
        </div>
    );
};

export default ListCardEvents;
