"use client";

import { Button, Col, Modal, Row } from "antd";
import PostPage from "../../LatestNews/PostPage";
// import PostComment from '@/components/PostComment/PostComment';
import { useEffect, useRef, useState } from "react";
import { CloseOutlined, FullscreenOutlined, LeftOutlined, RightOutlined, ZoomInOutlined, ZoomOutOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchRelatedSubmissionsAsync, fetchSubmissionBySlugAsync, fetchSubmissionByTrackingAsync, setPopupSubmission } from "@/action/happySlice";
import { getS3URL } from "@/utils/url-utils";
import { fetchCommentSubmissionAsync } from "@/action/commentSlice";

const ContestEntryDetailPost = () => {
    const [zoom, setZoom] = useState(1);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const imageRef = useRef<HTMLDivElement>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const { submission, open, comments, enablePhotoNavigation } = useSelector((state: RootState) => state.happy.submissionModel);
    const dispatch = useAppDispatch();
    const { isMobile } = useAuth();
    const videoRef = useRef<HTMLVideoElement>(null);
    const search = useSelector((state: RootState) => state.happy.search);
    const authorSubmissions = useSelector((state: RootState) => state.happy.related.other.submissions);
    // Thêm state để lưu thông tin về tỷ lệ ảnh
    const [imageRatio, setImageRatio] = useState<number>(0);

    useEffect(() => {
        if (!open || !submission?.submissionId) {
            return;
        }
        dispatch(
            fetchRelatedSubmissionsAsync({
                search: {
                    ...search,
                    sort: "day",
                    order: "desc",
                },
                type: "other",
                page: 0,
                pageSize: 30,
            }),
        );
    }, [open, submission?.submissionId, search, dispatch]);

    useEffect(() => {
        if (!open || !submission?.submissionId) {
            return;
        }
        setCurrentImageIndex(0);
        setIsFullScreen(false);
        setZoom(1);
        dispatch(fetchSubmissionByTrackingAsync({ slug: submission.submissionId }));
        dispatch(fetchCommentSubmissionAsync({ id: submission.submissionId, type: "SUBMISSION" }));
    }, [dispatch, open, submission?.submissionId, setIsFullScreen, setCurrentImageIndex, setZoom]);

    const postPagaProps = {
        contentClassName: "w-[100%] m-auto",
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
        if (submission?.type === "PHOTO_ALBUM") {
            setCurrentImageIndex(prevIndex => (prevIndex > 0 ? prevIndex - 1 : submission?.data?.resources?.length - 1));
        } else if (submission?.type === "PHOTO") {
            const currentIndex = authorSubmissions.findIndex(item => item.submissionId === submission.submissionId);
            const newIndex = currentIndex > 0 ? currentIndex - 1 : authorSubmissions.length - 1;

            dispatch(
                setPopupSubmission({
                    open: true,
                    submission: authorSubmissions[newIndex],
                }),
            );
        }
    };

    const handleNextImage = () => {
        if (submission?.type === "PHOTO_ALBUM") {
            setCurrentImageIndex(prevIndex => (prevIndex < submission?.data?.resources?.length - 1 ? prevIndex + 1 : 0));
        } else if (submission?.type === "PHOTO") {
            const currentIndex = authorSubmissions.findIndex(item => item.submissionId === submission.submissionId);
            const newIndex = currentIndex < authorSubmissions.length - 1 ? currentIndex + 1 : 0;

            dispatch(
                setPopupSubmission({
                    open: true,
                    submission: authorSubmissions[newIndex],
                }),
            );
        }
    };

    const handleClose = () => {
        dispatch(setPopupSubmission({ open: false, submission: null }));
        if (videoRef.current) {
            videoRef.current.pause(); // Pause video when closing the modal
        }
    };

    // Thêm hàm xử lý khi ảnh load xong
    const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
        const img = event.target as HTMLImageElement;
        setImageRatio(img.naturalWidth / img.naturalHeight);
    };

    return (
        <Modal
            title=""
            open={open}
            onCancel={handleClose}
            footer={null}
            closeIcon={false}
            className="w-screen h-screen top-0 p-0 m-0 modal-fullscreen"
            styles={{
                content: {
                    backgroundColor: "black",
                    width: "100vw",
                    height: "100vh",
                    padding: "0",
                    margin: "0",
                    borderRadius: "0",
                },
            }}
        >
            <div className="modal-content w-screen h-screen">
                <Row gutter={24} className="w-full h-full">
                    <Col span={isMobile ? 24 : 15} className="px-0 overflow-hidden">
                        <div
                            className={`max-h-screen relative ${zoom > 1 ? "-z-0" : ""} bg-black flex items-center justify-center`}
                            ref={imageRef}
                            style={{ height: isFullScreen ? "100vh" : "100%" }}
                        >
                            {submission?.type == "VIDEO" ? (
                                <video
                                    ref={videoRef}
                                    src={getS3URL(submission?.data?.resources?.[currentImageIndex]?.resourceId)}
                                    poster={getS3URL(submission?.data?.resources?.[currentImageIndex]?.thumpId)}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                        transform: `scale(${zoom})`,
                                    }}
                                    controls
                                />
                            ) : (
                                <img
                                    alt={currentImageIndex === 0 ? submission?.title : `${submission?.title}-${currentImageIndex}`}
                                    src={getS3URL(submission?.data?.resources?.[currentImageIndex]?.thumpId)}
                                    onLoad={handleImageLoad}
                                    style={{
                                        maxWidth: "100%",
                                        maxHeight: "100%",
                                        width: imageRatio > 1 ? "100%" : "auto",
                                        height: imageRatio > 1 ? "auto" : "100%",
                                        objectFit: "contain",
                                        transform: `scale(${zoom})`,
                                        margin: "auto",
                                        display: "block",
                                    }}
                                />
                            )}
                            {submission?.type === "PHOTO_ALBUM" && submission?.data?.resources?.[currentImageIndex]?.desc && (
                                <div className="absolute bottom-0 w-full text-center text-lg md:text-2xl font-semibold text-white bg-gradient-to-t from-black to-transparent py-3 drop-shadow-md ">
                                    {submission?.data?.resources?.[currentImageIndex]?.desc}
                                </div>
                            )}

                            {/* Add close, zoom in, zoom out, and fullscreen buttons for contest entry detail post*/}
                            <Button onClick={handleClose} icon={<CloseOutlined />} className="absolute top-2 left-2 bg-white text-black" shape="circle" />
                            <div className="absolute top-2 right-2 flex space-x-2">
                                <Button icon={<ZoomInOutlined />} className="bg-white text-black" shape="circle" onClick={handleZoomIn} />
                                <Button
                                    icon={<ZoomOutOutlined />}
                                    className="bg-white text-black"
                                    shape="circle"
                                    onClick={handleZoomOut}
                                    disabled={zoom <= 1}
                                />
                                <Button icon={<FullscreenOutlined />} className="bg-white text-black" shape="circle" onClick={handleFullscreen} />
                            </div>
                            {submission?.type === "PHOTO_ALBUM" || (submission?.type === "PHOTO" && enablePhotoNavigation && authorSubmissions?.length > 1) ? (
                                <>
                                    <Button
                                        icon={<LeftOutlined />}
                                        className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white text-black"
                                        shape="circle"
                                        onClick={handlePrevImage}
                                    />
                                    <Button
                                        icon={<RightOutlined />}
                                        className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white text-black"
                                        shape="circle"
                                        onClick={handleNextImage}
                                    />
                                </>
                            ) : null}
                        </div>
                    </Col>
                    <Col span={isMobile ? 24 : 9} style={{ height: "100%", overflowY: "auto" }} className="px-0 bg-white min-h-screen">
                        <PostPage {...postPagaProps} submission={submission} comments={comments}></PostPage>
                    </Col>
                </Row>
            </div>
        </Modal>
    );
};

export default ContestEntryDetailPost;
