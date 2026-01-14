"use client";

import { IVideo, IVideoCardProps } from "@/components/VideoGallery/VideoCard";
import VideoGallery, { IVideoGalleryProps } from "@/components/VideoGallery/VideoGallery";
import { IPost } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import React from "react";

const EnterpriseVideoGallery = ({ postsVideo }: { postsVideo: IPost[] }) => {
    const posts = postsVideo;
    const { isMobile } = useAuth();

    const featuredVideoCard = {
        videos: [
            {
                thumbUrl: getS3URL(posts[0]?.thumbUrl, isMobile ? "381x610" : "800x450"),
                thumbVideo: getS3URL(posts[0]?.thumbVideo),
                title: posts[0]?.title,
                description: posts[0]?.description,
                slug: posts[0]?.slug,
            },
        ] as IVideo[],
        colSpan: 24,
        galleryStyle: "mx-0",
        cardStyle: "",
        isFeatured: true,
    } as IVideoCardProps;

    const bottomGalleryVideoCard = {
        videos: posts.slice(1).map(post => ({
            thumbUrl: getS3URL(post.thumbUrl, isMobile ? "120x192" : "340x192"),
            thumbVideo: getS3URL(post.thumbVideo),
            title: post.title,
            slug: post.slug,
            description: post.description,
        })) as IVideo[],
        colSpan: 8,
        galleryStyle: "mx-0 mt-5",
        cardStyle: "h-48",
    } as IVideoCardProps;

    const videoGalleryProps = {
        featuredVideoCard,
        bottomGalleryVideoCard,
        className: "p-5",
    } as IVideoGalleryProps;

    return <VideoGallery {...videoGalleryProps} />;
};

export default EnterpriseVideoGallery;
