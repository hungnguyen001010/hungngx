"use client";

import { Button, Col, Modal, Row } from "antd";
import PostPage from "../../LatestNews/PostPage";
// import PostComment from '@/components/PostComment/PostComment';
import { useEffect, useRef, useState } from "react";
import { CloseOutlined, FullscreenOutlined, LeftOutlined, RightOutlined, ZoomInOutlined, ZoomOutOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { setPopupSubmission } from "@/action/happySlice";

const ContestEntryDetailPost = () => {
    const [commentCount, setCommentCount] = useState(0);
    const [zoom, setZoom] = useState(1);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const imageRef = useRef<HTMLDivElement>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const { submission, open } = useSelector((state: RootState) => state.happy.submissionModel);

    const images = ["https://tinyurl.com/photocontestdetail", "https://tinyurl.com/hpvnimage", "https://tinyurl.com/photocontestdetail"];

    const updateCommentCount = (count: number) => {
        setCommentCount(count);
    };

    const postPagaProps = {
        contentClassName: "p-4 w-[100%] m-auto",
        commentCount: commentCount,
    };

    const handleZoomIn = () => {
        setZoom(prevZoom => Math.min(prevZoom + 0.1, 3)); // Max zoom level 3
    };

    const handleZoomOut = () => {
        setZoom(prevZoom => Math.max(prevZoom - 0.1, 1)); // Min zoom level 1
    };

    const handleFullscreen = () => {
        if (imageRef.current) {
            if (!isFullScreen) {
                if (imageRef.current.requestFullscreen) {
                    imageRef.current.requestFullscreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
            setIsFullScreen(!isFullScreen);
        }
    };

    const handlePrevImage = () => {
        setCurrentImageIndex(prevIndex => (prevIndex > 0 ? prevIndex - 1 : images.length - 1));
    };

    const handleNextImage = () => {
        setCurrentImageIndex(prevIndex => (prevIndex < images.length - 1 ? prevIndex + 1 : 0));
    };

    const handleClose = () => {
        setPopupSubmission({ open: true, submission: null });
    };
    return (
        <Modal title="" open={open} onClose={handleClose} width={"100wh"} footer={null}>
            <Row gutter={24} style={{ height: "100vh" }}>
                <Col span={15}>
                    <div className={`relative ${zoom > 1 ? "-z-0" : ""}`} ref={imageRef} style={{ height: isFullScreen ? "100vh" : "100%" }}>
                        <img
                            src={images[currentImageIndex]}
                            alt="Contest Entry"
                            style={{ width: "100%", objectFit: "cover", transform: `scale(${zoom})`, height: isFullScreen ? "100vh" : "100%" }}
                        />
                        {/* Add close, zoom in, zoom out, and fullscreen buttons for contest entry detail post*/}
                        <Button icon={<CloseOutlined />} className="absolute top-2 left-2 bg-white text-black" shape="circle" />
                        <div className="absolute top-2 right-2 flex space-x-2">
                            <Button icon={<ZoomInOutlined />} className="bg-white text-black" shape="circle" onClick={handleZoomIn} />
                            <Button icon={<ZoomOutOutlined />} className="bg-white text-black" shape="circle" onClick={handleZoomOut} disabled={zoom <= 1} />
                            <Button icon={<FullscreenOutlined />} className="bg-white text-black" shape="circle" onClick={handleFullscreen} />
                        </div>
                        <Button icon={<LeftOutlined />} className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white text-black" shape="circle" onClick={handlePrevImage} />
                        <Button icon={<RightOutlined />} className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white text-black" shape="circle" onClick={handleNextImage} />
                    </div>
                </Col>
                <Col span={9} style={{ height: "100%", overflowY: "auto" }}>
                    <PostPage {...postPagaProps}></PostPage>
                    {/* <PostComment updateCommentCount={updateCommentCount}></PostComment> */}
                </Col>
            </Row>
        </Modal>
    );
};

export default ContestEntryDetailPost;
