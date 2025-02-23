"use client";

import React from "react";
import { Row, Col } from "antd";
import VideoCard, { IVideoCardProps } from "./VideoCard"; // Adjust the import path as necessary
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export interface IVideoGalleryProps {
    featuredVideoCard: IVideoCardProps;
    bottomGalleryVideoCard: IVideoCardProps;
    galleryStyle?: string;
}
const VideoGallery = (props: IVideoGalleryProps) => {
    const { featuredVideoCard, bottomGalleryVideoCard, galleryStyle } = props;
    const { useOpen } = useAuth();

    return (
        <div className={galleryStyle}>
            <VideoCard {...featuredVideoCard} onClick={video => useOpen(MAP_WEB_DOMAIN.POST, video.slug)} />
            <VideoCard {...bottomGalleryVideoCard} onClick={video => useOpen(MAP_WEB_DOMAIN.POST, video.slug)} />
        </div>
    );
};

export default VideoGallery;
