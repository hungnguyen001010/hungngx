"use client";

import React, { useEffect } from "react";
import { Layout, Typography, Row, Col, Card, Button } from "antd";
import { IHpvnEvent } from "@/models/hpvn";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import PostPage from "./PostPageNews";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getS3URL } from "@/utils/url-utils";

const { Header, Content } = Layout;
const { Title, Paragraph, Text } = Typography;
const { Meta } = Card;

const PhotoNewHappy = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const dispatch = useAppDispatch();

    const { statusUser, t, useOpen, isMobile, useRedirectPermisson, getLink } = useAuth();
    const submissions = useSelector((state: RootState) => state.happy.home["NEW"])?.submissions;
    const status = useSelector((state: RootState) => state.happy.home["NEW"])?.status;
    const is2025 = happyEvent.name == "2025";

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(
            fetchSubmissionsHomeAsync({
                type: "NEW",
                pageSize: 4,
                eventId: happyEvent?.eventId || "b947611fcc2f41d28c6770428aae4c67",
                home: 0,
            }),
        );
    }, [statusUser, dispatch, happyEvent]);

    const handleJoin = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.NGHEAN, "contest-entry/photo-contest");
    };

    if (status == "loading" || status == "init") {
        return <React.Fragment></React.Fragment>;
    }
    if (is2025) {
        return (
            <Content>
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
                                {happyEvent.running && (
                                    <Button color="primary" variant="filled" onClick={() => useOpen(MAP_WEB_DOMAIN.NGHEAN, "vote")}>
                                        {t("tund.explore")}
                                    </Button>
                                )}
                                <Button type="primary" className="bg-primary" onClick={() => handleJoin()}>
                                    {t("tund.join")} {t("tund.photo")}
                                </Button>
                            </div>
                        </div>
                    </Col>
                    <Col span={isMobile ? 24 : 16}>
                        <img
                            loading="lazy"
                            className="h-[600px] object-cover w-full cursor-pointer"
                            src={getS3URL(submissions?.[0]?.data?.resources?.[0]?.resourceId)}
                            alt={submissions?.[0]?.title}
                            onClick={() => useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[0]?.submissionId, "_blank")}
                        />
                    </Col>
                </Row>
                {submissions?.slice(1)?.map(submission => {
                    return <PostPage key={submission.submissionId} contentClassName="p-4 happy-vote-content m-auto" submission={submission}></PostPage>;
                })}
            </Content>
        );
    }
    return (
        <Content className="mt-10">
            {submissions?.slice(2)?.map(submission => {
                return <PostPage key={submission.submissionId} contentClassName="p-4 happy-vote-content m-auto" submission={submission}></PostPage>;
            })}
        </Content>
    );
};

export default PhotoNewHappy;
