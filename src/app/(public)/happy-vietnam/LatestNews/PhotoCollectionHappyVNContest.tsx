"use client";

import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import EmptyData from "@/components/EmptyData";
import LoadingData from "@/components/LoadingData";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getLinkHpvnEnry, getS3URL } from "@/utils/url-utils";
import { RightOutlined } from "@ant-design/icons";
import { Button, Col, Row, Typography } from "antd";
import { Content } from "antd/es/layout/layout";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import PostPage from "./PostPageNews";

const { Text } = Typography;

// Section: Ảnh bộ Happy VietNam 2024
const PhotoCollectionHappyVNContest = ({ name }: { name: string }) => {
    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["PHOTO_ALBUM"])?.status;
    const submissions = useSelector((state: RootState) => state.happy.home["PHOTO_ALBUM"])?.submissions;
    const { statusUser, useRedirectPermisson } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchSubmissionsHomeAsync({ type: "PHOTO_ALBUM", pageSize: 3 }));
    }, [statusUser, dispatch]);

    const loading = !status || status == "init" || status == "loading";

    if (!loading && !submissions) {
        return <div className="w-full h-[200px]"></div>;
    }
    const handleJoin = () => {
        const linkHappyVote = getLinkHpvnEnry("photo-album-contest");
        useRedirectPermisson(linkHappyVote, "/happy-vietnam/contest-entry/photo-album-contest");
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
            <Row gutter={[16, 16]} className=" bg-[#EFF6FF] mx-0">
                <Col span={8} className="m-auto h-full w-full flex flex-col items-center space-y-3">
                    <Text className="text-xl">Bình chọn cuộc thi</Text>
                    <Text className="text-3xl text-primary">Ảnh bộ</Text>
                    <Text className="text-3xl text-primary">Happy VietNam {name}</Text>
                    <Button type="primary" className="bg-primary" onClick={() => handleJoin()}>
                        Tham gia thi bộ ảnh
                        <RightOutlined className="w-5 h-5" />
                    </Button>
                </Col>
                <Col span={16}>
                    <img className="h-[600px] object-cover w-full" src={getS3URL(submissions?.[0].data?.resourceIds?.[0])}></img>
                </Col>
            </Row>
            {submissions?.slice(1)?.map(submission => {
                return <PostPage key={submission.submissionId} contentClassName="p-4 happy-vote-content m-auto" submission={submission}></PostPage>;
            })}
        </Content>
    );
};

export default PhotoCollectionHappyVNContest;
