"use client";

import React, { useRef, useState } from "react";
import { Row, Col, Card, Modal, Typography } from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";
import PlayIcon from "../Icons/PlayIcon";
import { useAuth } from "@/providers/auth";
import { popupVideoLink } from "@/action/popupModalSlice";
import { getS3URL } from "@/utils/url-utils";
import { useAppDispatch } from "@/store/store";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export interface IVideo {
    thumbVideo: string;
    thumbUrl: string;
    title: string;
    slug?: string;
    description: string;
}

export interface IVideoCardProps {
    videos: IVideo[];
    galleryStyle?: string;
    colSpan: number;
    cardStyle?: string;
    isFeatured?: boolean;
    onClick?: () => void;
}

const VideoCard = (props: IVideoCardProps) => {
    const { videos, galleryStyle, colSpan, cardStyle, isFeatured = false, onClick = null } = props;
    const { isMobile } = useAuth();
    const dispatch = useAppDispatch();
    const { t, useOpen } = useAuth();

    const titleFontSize = isFeatured ? (isMobile ? "font-merr-body-1" : "font-merr-hp") : isMobile ? "font-merr-slice-10px" : "font-merr-body-2";

    // const handleClick = e => {
    //     e.preventDefault();
    //     if (onClick) {
    //         onClick();
    //     }
    // };

    return (
        <React.Fragment>
            <Row gutter={[16, 16]} className={galleryStyle}>
                {videos.map((video, index) => (
                    <Col span={colSpan} key={index}>
                        <Card
                            hoverable
                            cover={
                                <div className={`relative ${cardStyle}`}>
                                    <img
                                        loading="lazy"
                                        alt={video.title}
                                        src={video.thumbUrl}
                                        className={`w-full ${isFeatured ? "h-[610px]" : "h-48"} object-cover`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <PlayIcon
                                            className="text-white text-6xl opacity-75 cursor-pointer "
                                            onClick={() => dispatch(popupVideoLink({ open: true, link: getS3URL(video.thumbVideo) }))}
                                        />
                                    </div>
                                    <div
                                        className={`absolute bottom-0 w-full v-link text-white text-center ${titleFontSize} bg-opacity-50 p-2`}
                                        onClick={() => useOpen(MAP_WEB_DOMAIN.VIETNAM, video.slug)}
                                    >
                                        {video.title}
                                    </div>
                                </div>
                            }
                            className="shadow-lg bg-transparent"
                            styles={{
                                body: {
                                    padding: 0,
                                },
                            }}
                        ></Card>
                    </Col>
                ))}
            </Row>
        </React.Fragment>
    );
};

export default VideoCard;
