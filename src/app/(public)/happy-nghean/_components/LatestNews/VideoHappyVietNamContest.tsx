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
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IHpvnEvent } from "@/models/hpvn";

const { Text } = Typography;

// Section: Ảnh bộ Happy VietNam 2024
const VideoHappyVietNamContest = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["VIDEO"])?.status;
    const submissions = useSelector((state: RootState) => state.happy.home["VIDEO"])?.submissions;
    const { statusUser, useRedirectPermisson, useOpen, isMobile, t, getLink } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(
            fetchSubmissionsHomeAsync({
                type: "VIDEO",
                pageSize: 6,
                eventId: happyEvent?.eventId || "b947611fcc2f41d28c6770428aae4c67",
                home: 0,
            }),
        );
    }, [statusUser, happyEvent, dispatch]);

    const loading = !status || status == "init" || status == "loading";

    if (!loading && !submissions) {
        return <div className="w-full h-[200px]"></div>;
    }
    const handleJoin = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.NGHEAN, "contest-entry/video-contest");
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
            <Row gutter={[16, 16]} className=" bg-[#EFF6FF] h-full mx-0 py-10">
                <Col span={isMobile ? 24 : 8} className="m-auto h-full w-full flex flex-col items-center space-y-3">
                    <div className="flex flex-col gap-4 md:gap-6">
                        <Text className="font-merr-title text-gray-700">{t("tund.explore_contest")}</Text>
                        <div className="flex flex-col">
                            <Text className="font-merr-h1 text-[#142A6C]">{t("tund.video")}</Text>
                            <Text className="font-merr-h1 text-[#142A6C]">Happy VietNam</Text>
                            <Text className="font-merr-h1 text-[#142A6C]">{happyEvent.name}</Text>
                        </div>

                        <div className="flex gap-2 md:gap-4">
                            <Button color="primary" variant="filled" onClick={() => useOpen(MAP_WEB_DOMAIN.NGHEAN, "vote/video/#" + happyEvent.slug)}>
                                {t("tund.explore")}
                            </Button>
                            {happyEvent.running && (
                                <Button type="primary" className="bg-primary" onClick={() => handleJoin()}>
                                    {t("tund.join")} {t("tund.video")}
                                </Button>
                            )}
                        </div>
                    </div>
                </Col>
                <Col span={isMobile ? 24 : 16} className="h-full w-full">
                    <Row className="w-full h-full" gutter={[16, 16]}>
                        <Col span={isMobile ? 24 : 8}>
                            <VideoCard
                                videos={[
                                    {
                                        thumbVideo: getS3URL(submissions?.[0]?.data?.resources?.[0]?.resourceId),
                                        thumbUrl: getS3URL(submissions?.[0]?.data?.resources?.[0]?.thumpId),
                                        title: submissions?.[0]?.title,
                                        description: submissions?.[0]?.content,
                                        slug: submissions?.[0]?.submissionId,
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
                                        thumbVideo: getS3URL(submissions?.[1]?.data?.resources?.[0]?.resourceId),
                                        thumbUrl: getS3URL(submissions?.[1]?.data?.resources?.[0]?.thumpId),
                                        title: submissions?.[1]?.title,
                                        description: submissions?.[1]?.content,
                                        slug: submissions?.[1]?.submissionId,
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
                                        thumbVideo: getS3URL(submissions?.[2]?.data?.resources?.[0]?.resourceId),
                                        thumbUrl: getS3URL(submissions?.[2]?.data?.resources?.[0]?.thumpId),
                                        title: submissions?.[2]?.title,
                                        description: submissions?.[2]?.content,
                                        slug: submissions?.[2]?.submissionId,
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
