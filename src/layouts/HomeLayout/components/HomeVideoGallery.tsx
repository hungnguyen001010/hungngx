// import { IVideoCardProps } from '../../../components/VideoGallery/VideoCard';
// import VideoGallery, {
//   IVideoGalleryProps,
// } from '../../../components/VideoGallery/VideoGallery';
"use client";

import { fetchPostsByCategoryIdAsync } from "@/action/postSlice";
import { IVideo, IVideoCardProps } from "@/components/VideoGallery/VideoCard";
import VideoGallery, { IVideoGalleryProps } from "@/components/VideoGallery/VideoGallery";
import { IPost } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import React, { useEffect } from "react";

const HomeVideoGallery = ({ postsVideo }: { postsVideo: IPost[] }) => {
    const dispatch = useAppDispatch();
    const posts = postsVideo;

    const featuredVideoCard = {
        videos: [
            {
                thumbUrl: posts[0]?.thumbUrl,
                thumbVideo: getS3URL(posts[0]?.thumbVideo),
                title: posts[0]?.title,
                slug: posts[0]?.slug,
                description: posts[0]?.description,
            },
        ] as IVideo[],
        colSpan: 24,
        galleryStyle: "mx-0",
        cardStyle: "",
        isFeatured: true,
    } as IVideoCardProps;

    const bottomGalleryVideoCard = {
        videos: posts.slice(1).map(post => ({
            thumbUrl: post.thumbUrl,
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

export default HomeVideoGallery;
