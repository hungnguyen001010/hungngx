"use client";

import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import LoadingData from "@/components/LoadingData";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import { Button, Col, Row, Typography } from "antd";
import { Content } from "antd/es/layout/layout";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import PostPage from "./PostPageNews";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IHpvnEvent } from "@/models/hpvn";

const { Text } = Typography;

// Section: Ảnh bộ Happy VietNam 2024
const PhotoCollectionHappyVNContest = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["PHOTO_ALBUM"])?.status;
    const submissions = useSelector((state: RootState) => state.happy.home["PHOTO_ALBUM"])?.submissions;
    const { statusUser, useRedirectPermisson, useOpen, isMobile, t } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(
            fetchSubmissionsHomeAsync({
                type: "PHOTO_ALBUM",
                pageSize: 3,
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
        useRedirectPermisson(MAP_WEB_DOMAIN.NGHEAN, "contest-entry/photo-album-contest");
    };

    if (loading) {
        return (
            <div className="w-full h-[200px]">
                <LoadingData />
            </div>
        );
    }

    return (
        <Content>
            <Row gutter={[16, 16]} className="bg-[#EFF6FF] mx-0 py-10">
                <Col span={isMobile ? 24 : 8} className="m-auto h-full w-full flex flex-col items-center space-y-3">
                    <div className="flex flex-col gap-4 md:gap-6">
                        <Text className="font-merr-title text-gray-700">{t("tund.explore_contest")}</Text>
                        <div className="flex flex-col">
                            <Text className="font-merr-h1 text-[#142A6C]">{t("tund.album_photo")}</Text>
                            <Text className="font-merr-h1 text-[#142A6C]">Happy VietNam</Text>
                            <Text className="font-merr-h1 text-[#142A6C]">{happyEvent.name}</Text>
                        </div>

                        <div className="flex gap-2 md:gap-4">
                            <Button color="primary" variant="filled" onClick={() => useOpen(MAP_WEB_DOMAIN.NGHEAN, "vote/album/#" + happyEvent.slug)}>
                                {t("tund.explore")}
                            </Button>
                            {happyEvent.running && (
                                <Button type="primary" className="bg-primary" onClick={() => handleJoin()}>
                                    {t("tund.join")} {t("tund.album_photo")}
                                </Button>
                            )}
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
};

export default PhotoCollectionHappyVNContest;
