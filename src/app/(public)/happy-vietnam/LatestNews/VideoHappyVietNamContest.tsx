"use client";

import { RightOutlined } from "@ant-design/icons";
import { Button, Col, Row, Typography } from "antd";
import { Content } from "antd/es/layout/layout";
import VideoCard, { IVideoCardProps } from "@/components/VideoGallery/VideoCard";
import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import EmptyData from "@/components/EmptyData";
import LoadingData from "@/components/LoadingData";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getLinkHpvnEnry, getS3URL } from "@/utils/url-utils";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import PostPage from "./PostPageNews";

const { Text } = Typography;

const videos = [
    {
        url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg", // Add a thumbnail for the video
        title: "Hà nội mùa vắng  những cơn mưa",
        description: "Description for video 1",
    },
    // Add more video objects as needed
];

// Section: Ảnh bộ Happy VietNam 2024
const VideoHappyVietNamContest = ({ name }: { name: string }) => {
    const featuredVideoCard = {
        videos: [videos[0]],
        colSpan: 24,
        galleryStyle: "",
        cardStyle: "",
    } as IVideoCardProps;

    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["VIDEO"])?.status;
    const submissions = useSelector((state: RootState) => state.happy.home["VIDEO"])?.submissions;
    const { statusUser, useRedirectPermisson } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchSubmissionsHomeAsync({ type: "VIDEO", pageSize: 6 }));
    }, [statusUser, dispatch]);

    const loading = !status || status == "init" || status == "loading";

    if (!loading && !submissions) {
        return <div className="w-full h-[200px]"></div>;
    }
    const handleJoin = () => {
        const linkHappyVote = getLinkHpvnEnry("video-contest");
        useRedirectPermisson(linkHappyVote, "/happy-vietnam/contest-entry/video-contest");
    };

    if (loading) {
        return (
            <div className="w-full h-[200px]">
                <LoadingData />
            </div>
        );
    }

    return (
        <Content className="h-auto">
            <Row gutter={[16, 16]} className=" bg-[#EFF6FF] h-full mx-0">
                <Col span={8} className="m-auto h-full w-full flex flex-col items-center space-y-3">
                    <Text className="text-xl">Bình chọn cuộc thi</Text>
                    <Text className="text-3xl text-primary">Video {name}</Text>
                    <Button type="primary" className="bg-primary" onClick={() => handleJoin()}>
                        Tham gia video
                        <RightOutlined className="w-5 h-5" />
                    </Button>
                </Col>
                <Col span={16} className="h-full w-full">
                    <Row className="w-full h-full" gutter={[16, 16]}>
                        <Col span={8}>
                            <VideoCard
                                videos={[
                                    {
                                        url: getS3URL(submissions?.[0]?.data?.resourceIds[0]),
                                        thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg", // Add a thumbnail for the video
                                        title: submissions?.[0]?.title,
                                        description: submissions?.[0]?.content,
                                    },
                                ]}
                                colSpan={24}
                                galleryStyle={""}
                                cardStyle={""}
                            />
                        </Col>
                        <Col span={8}>
                            <VideoCard
                                videos={[
                                    {
                                        url: getS3URL(submissions?.[1]?.data?.resourceIds[0]),
                                        thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg", // Add a thumbnail for the video
                                        title: submissions?.[1]?.title,
                                        description: submissions?.[1]?.content,
                                    },
                                ]}
                                colSpan={24}
                                galleryStyle={""}
                                cardStyle={""}
                            />
                        </Col>
                        <Col span={8}>
                            <VideoCard
                                videos={[
                                    {
                                        url: getS3URL(submissions?.[2]?.data?.resourceIds[0]),
                                        thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg", // Add a thumbnail for the video
                                        title: submissions?.[2]?.title,
                                        description: submissions?.[2]?.content,
                                    },
                                ]}
                                colSpan={24}
                                galleryStyle={""}
                                cardStyle={""}
                            />
                        </Col>
                    </Row>
                </Col>
            </Row>
            {submissions?.slice(4)?.map(submission => {
                return <PostPage key={submission.submissionId} contentClassName="p-4 happy-vote-content m-auto" submission={submission}></PostPage>;
            })}
        </Content>
    );
};

export default VideoHappyVietNamContest;
