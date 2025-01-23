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

const { Text } = Typography;

// Section: Ảnh bộ Happy VietNam 2024
const PhotoHappyVietNamContest = ({ name }: { name: string }) => {
    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["PHOTO"])?.status;
    const submissions = useSelector((state: RootState) => state.happy.home["PHOTO"])?.submissions;
    const { statusUser, useRedirectPermisson, useOpen } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchSubmissionsHomeAsync({ type: "PHOTO", pageSize: 6 }));
    }, [statusUser, dispatch]);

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
            <Row gutter={[16, 16]} className=" bg-[#EFF6FF] h-full  mx-0">
                <Col span={8} className="m-auto h-full flex flex-col items-center space-y-3">
                    <Text className="text-xl">Bình chọn cuộc thi</Text>
                    <Text className="text-3xl text-primary">Ảnh Happy VietNam {name}</Text>
                    <Button type="primary" className="bg-primary" onClick={() => handleJoin()}>
                        Tham gia thi bộ ảnh
                        <RightOutlined className="w-5 h-5" />
                    </Button>
                </Col>
                <Col span={16} className="h-full w-full">
                    <Row className="w-full h-full" gutter={[16, 16]}>
                        <Col span={8} className="max-h-[600px]">
                            <img
                                loading="lazy"
                                src={getS3URL(submissions?.[0]?.data?.resources?.[0]?.thumpId)}
                                alt=""
                                className="h-full w-full object-cover"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[0]?.submissionId, '_blank');
                                }}
                            ></img>
                        </Col>
                        <Col span={8}>
                            <img
                                loading="lazy"
                                src={getS3URL(submissions?.[1]?.data?.resources?.[0]?.thumpId)}
                                alt=""
                                className="h-full w-full object-cover"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[1]?.submissionId, '_blank');
                                }}
                            ></img>
                        </Col>
                        <Col span={8}>
                            <img
                                loading="lazy"
                                src={getS3URL(submissions?.[2]?.data?.resources?.[0]?.thumpId)}
                                alt=""
                                className="max-h-2/5 h-[200px] w-full object-cover"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[2]?.submissionId, '_blank');
                                }}
                            ></img>
                            <img
                                loading="lazy"
                                src={getS3URL(submissions?.[3]?.data?.resources?.[0]?.thumpId)}
                                alt=""
                                className="max-h-3/5 h-[400px] w-full object-cover pt-1"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[3]?.submissionId, '_blank');
                                }}
                            ></img>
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
