// import { IVideoCardProps } from '../../../components/VideoGallery/VideoCard';
// import VideoGallery, {
//   IVideoGalleryProps,
// } from '../../../components/VideoGallery/VideoGallery';
"use client";

import { fetchPostsByCategoryIdAsync } from "@/action/postSlice";
import { IVideo, IVideoCardProps } from "@/components/VideoGallery/VideoCard";
import VideoGallery, { IVideoGalleryProps } from "@/components/VideoGallery/VideoGallery";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const videos = [
    {
        url: "https://tinyurl.com/veqnvideo",
        thumbnail: "https://tinyurl.com/hanoiimg", // Add a thumbnail for the video
        title: "Hà nội mùa vắng  những cơn mưa",
        description: "Description for video 1",
    },
    {
        url: "https://tinyurl.com/duongsatvn",
        thumbnail: "https://tinyurl.com/honsonkg", // Add a thumbnail for the video
        title: "Đường sắt Việt Nam",
        description: "Description for video 2",
    },
    {
        url: " https://tinyurl.com/phuquocvideo ",
        thumbnail: "https://tinyurl.com/pquocimg", // Add a thumbnail for the video
        title: "Phúc Quốc hòn đảo ngọc",
        description: "Description for video 3",
    },
    {
        url: "https://tinyurl.com/giangsinhvn",
        thumbnail: "https://tinyurl.com/thiennhienvn", // Add a thumbnail for the video
        title: "Việt Nam tươi đẹp",
        description: "Description for video 4",
    },
    // Add more video objects as needed
];

const HomeVideoGallery = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const more = useSelector((state: RootState) => state.posts.more);
    const { t } = useAuth();

    const categoryId = "7d11554a79a34e10a4fa77bb2bdc7204";

    useEffect(() => {
        dispatch(fetchPostsByCategoryIdAsync({ categoryId: categoryId, page: 0, pageSize: 4, more: false }));
    }, [categoryId, dispatch]);

    const featuredVideoCard = {
        videos: [
            {
                thumbUrl: posts[0]?.thumbUrl,
                thumbVideo: getS3URL(posts[0]?.thumbVideo),
                title: posts[0]?.title,
                description: posts[0]?.description,
            },
        ] as IVideo[],
        colSpan: 24,
        galleryStyle: "",
        cardStyle: "",
        isFeatured: true,
    } as IVideoCardProps;

    const bottomGalleryVideoCard = {
        videos: posts.slice(1).map(post => ({
            thumbUrl: post.thumbUrl,
            thumbVideo: getS3URL(post.thumbVideo),
            title: post.title,
            description: post.description,
        })) as IVideo[],
        colSpan: 8,
        galleryStyle: "mt-5",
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
