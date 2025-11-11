"use client";

import { RightOutlined } from "@ant-design/icons";
import { Button, Col, Row, Typography } from "antd";
import { Content } from "antd/es/layout/layout";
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
const PhotoHappyVietNamContest = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["PHOTO"])?.status;
    const submissions = useSelector((state: RootState) => state.happy.home["PHOTO"])?.submissions;
    const { statusUser, useRedirectPermisson, useOpen, isMobile, t } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(
            fetchSubmissionsHomeAsync({
                type: "PHOTO",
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
        useRedirectPermisson(MAP_WEB_DOMAIN.HAPPY, "contest-entry/photo-contest");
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
            <Row gutter={[16, 16]} className="bg-[#EFF6FF] mx-0 py-10">
                <Col span={isMobile ? 24 : 8} className="m-auto h-full w-full flex flex-col items-center space-y-3">
                    <div className="flex flex-col gap-4 md:gap-6">
                        <Text className="font-merr-title text-gray-700">{t("tund.explore_contest")}</Text>
                        <div className="flex flex-col">
                            <Text className="font-merr-h1 text-[#142A6C]">{t("tund.photo")}</Text>
                            <Text className="font-merr-h1 text-[#142A6C]">Happy VietNam</Text>
                            <Text className="font-merr-h1 text-[#142A6C]">{happyEvent.name}</Text>
                        </div>
                        <div className="flex gap-2 md:gap-4">
                            <Button color="primary" variant="filled" onClick={() => useOpen(MAP_WEB_DOMAIN.HAPPY, "vote/#" + happyEvent.slug)}>
                                {t("tund.explore")}
                            </Button>
                            {happyEvent.running && (
                                <Button type="primary" className="bg-primary" onClick={() => handleJoin()}>
                                    {t("tund.join")} {t("tund.photo")}
                                </Button>
                            )}
                        </div>
                    </div>
                </Col>
                <Col span={isMobile ? 24 : 16} className="h-full w-full">
                    <Row className="w-full h-full" gutter={[16, 16]}>
                        <Col span={isMobile ? 24 : 8} className="max-h-[600px]">
                            <img
                                loading="lazy"
                                src={getS3URL(submissions?.[0]?.data?.resources?.[0]?.thumpId)}
                                alt={submissions?.[0]?.title}
                                className="h-full w-full object-cover cursor-pointer"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[0]?.submissionId, "_blank");
                                }}
                            ></img>
                        </Col>
                        <Col span={isMobile ? 12 : 8}>
                            <img
                                loading="lazy"
                                src={getS3URL(submissions?.[1]?.data?.resources?.[0]?.thumpId)}
                                alt={submissions?.[1]?.title}
                                className="h-full w-full object-cover cursor-pointer"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[1]?.submissionId, "_blank");
                                }}
                            ></img>
                        </Col>
                        <Col span={isMobile ? 12 : 8}>
                            <img
                                loading="lazy"
                                src={getS3URL(submissions?.[2]?.data?.resources?.[0]?.thumpId)}
                                alt={submissions?.[2]?.title}
                                className="max-h-2/5 h-[200px] w-full object-cover cursor-pointer"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[2]?.submissionId, "_blank");
                                }}
                            ></img>
                            {!isMobile && (
                                <img
                                    loading="lazy"
                                    src={getS3URL(submissions?.[3]?.data?.resources?.[0]?.thumpId)}
                                    alt={submissions?.[3]?.title}
                                    className="max-h-3/5 h-[400px] w-full object-cover pt-1 cursor-pointer"
                                    onClick={() => {
                                        useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[3]?.submissionId, "_blank");
                                    }}
                                ></img>
                            )}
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

export default PhotoHappyVietNamContest;
