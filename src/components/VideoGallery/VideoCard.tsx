"use client";

import React, { useState } from "react";
import { Row, Col, Card, Modal, Typography } from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";
import PlayIcon from "../Icons/PlayIcon";
import { useAuth } from "@/providers/auth";

export interface IVideo {
    thumbVideo: string;
    thumbUrl: string;
    title: string;
    description: string;
}

export interface IVideoCardProps {
    videos: IVideo[];
    galleryStyle?: string;
    colSpan: number;
    cardStyle?: string;
    isFeatured?: boolean;
}

const VideoCard = (props: IVideoCardProps) => {
    const { videos, galleryStyle, colSpan, cardStyle, isFeatured = false } = props;
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [currentVideo, setCurrentVideo] = useState<IVideo | null>(null);
    const { isMobile } = useAuth();

    const showModal = (video: IVideo) => {
        setCurrentVideo(video);
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
        setCurrentVideo(null);
    };

    const titleFontSize = isFeatured ? (isMobile ? "font-merr-body-1" : "font-merr-hp") : isMobile ? "font-merr-slice-10px" : "font-merr-body-2";

    return (
        <>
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
                                        onClick={() => showModal(video)}
                                        className={`w-full ${isFeatured ? "h-[610px]" : "h-48"} object-cover`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <PlayIcon className="text-white text-6xl opacity-75 cursor-pointer " onClick={() => showModal(video)} />
                                    </div>
                                    <div className={`absolute bottom-0 w-full text-white text-center ${titleFontSize} bg-opacity-50 p-2`}>{video.title}</div>
                                </div>
                            }
                            className="shadow-lg bg-transparent"
                            bodyStyle={{ padding: 0 }}
                        ></Card>
                    </Col>
                ))}
            </Row>
            <Modal visible={isModalVisible} onCancel={handleCancel} footer={null} width="80%">
                {currentVideo && (
                    <video controls className="w-full h-auto">
                        <source src={currentVideo.thumbVideo} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                )}
            </Modal>
        </>
    );
};

export default VideoCard;
