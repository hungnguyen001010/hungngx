"use client";

import React, { useEffect } from "react";
import { List, Card, Typography, Avatar } from "antd";
import { BookmarkIcon, ShareIcon } from "@heroicons/react/24/outline";
import ListCardNews from "@/components/ListCardNews";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostByBookmarkAsync } from "@/action/bookmarkSlice";
import { useAuth } from "@/providers/auth";
import ListCard from "@/components/ListCard";
import LoadingData from "@/components/LoadingData";
import EmptyData from "@/components/EmptyData";

const { Meta } = Card;
const { Text } = Typography;

const newsData = [
    {
        title: "Tập huấn du lịch cộng đồng tại xã Tức Tranh, huyện Phú Lương",
        author: "Báo nhân dân",
        authorLogo: "https://tinyurl.com/baonhandanlogonew",
        timestamp: "2 giờ trước",
        thumbnail: "https://tinyurl.com/taphuandulich", // Replace with actual image URL
    },
    {
        title: "Điểm du lịch sinh thái xóm Đồng Khuân - Những trải nghiệm khác biệt",
        author: "Báo nhân dân",
        authorLogo: "https://tinyurl.com/baonhandanlogonew",
        timestamp: "2 giờ trước",
        thumbnail: "https://tinyurl.com/taphuandulich", // Replace with actual image URL
    },
    {
        title: 'Tọa đàm "Nghiên cứu xây dựng sản phẩm du lịch vùng đồng bào dân tộc thiểu số và miền Trung"',
        author: "Báo nhân dân",
        authorLogo: "https://tinyurl.com/baonhandanlogonew",
        timestamp: "2 giờ trước",
        thumbnail: "https://tinyurl.com/taphuandulich", // Replace with actual image URL
    },
    {
        title: "Khảo sát tiềm năng du lịch vùng đồng bào dân tộc thiểu số và miền núi trên địa bàn tỉnh Thái Nguyên",
        author: "Báo nhân dân",
        authorLogo: "https://tinyurl.com/baonhandanlogonew",
        timestamp: "2 giờ trước",
        thumbnail: "https://tinyurl.com/taphuandulich", // Replace with actual image URL
    },
    {
        title: "Nâng cao chất lượng dịch vụ, phát triển sản phẩm du lịch sinh thái, văn hóa cộng đồng trên địa bàn huyện ...",
        author: "Báo nhân dân",
        authorLogo: "https://tinyurl.com/baonhandanlogonew",
        timestamp: "2 giờ trước",
        thumbnail: "https://tinyurl.com/taphuandulich", // Replace with actual image URL
    },
    {
        title: "Huyện Định Hóa tổ chức công bố Quyết định công nhận Điểm du lịch cộng đồng xóm Khuôn Tát",
        author: "Báo nhân dân",
        timestamp: "2 giờ trước",
        thumbnail: "https://tinyurl.com/taphuandulich", // Replace with actual image URL
    },
];

const BookMarkNews = () => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.bookmark.posts);
    const status = useSelector((state: RootState) => state.bookmark.postStatus);

    const { statusUser, profile } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchPostByBookmarkAsync({ type: "POST" }));
    }, [statusUser, dispatch]);

    const loading = status == "init" || status == "loading";

    return (
        <ListCard
            posts={posts}
            listTitle={"Tin đã lưu"}
            loading={loading}
            // more={true}
            // onLoadMore={() => {
            //     console.log("asda");
            // }}
        />
    );
};

export default BookMarkNews;
