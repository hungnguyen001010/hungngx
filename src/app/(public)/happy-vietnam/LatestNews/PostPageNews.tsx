"use client";

import React, { useState } from "react";
import { Layout, Card, Row, Col, Avatar, Typography, Button } from "antd";
import { LikeOutlined, CommentOutlined, ShareAltOutlined } from "@ant-design/icons";
import { ISubmission } from "@/models/submission";
import { LOCATION_OPTIONS } from "@/common/options";
import { formatDate } from "@/utils/dayutils";
import { getS3URL, getLinkSubmissionDetail } from "@/utils/url-utils";

const { Header, Content } = Layout;
const { Title, Paragraph, Text, Link } = Typography;
const { Meta } = Card;

const PostPage = ({ submission, contentClassName }: { submission: ISubmission; contentClassName: string }) => {
    const handleVoteClick = () => {};

    const linkDetail = getLinkSubmissionDetail(submission?.submissionId);
    return (
        <Content className={contentClassName ?? "p-4 w-[70%] m-auto"}>
            <Card hoverable>
                <div className="p-4">
                    <Meta
                        avatar={<Avatar src={submission?.author?.avatarUrl} alt={submission?.author?.avatarUrl} className="h-[80%] w-12 rounded-full" />}
                        title={
                            <div>
                                <Text className="font-bold">{submission?.author?.displayName}</Text>
                                <p className="font-normal">{formatDate(submission?.tsPublished, "DD/MM/YYYY")}</p>
                            </div>
                        }
                    ></Meta>
                </div>
                <div className="relative">
                    <img alt={getS3URL(submission.data.resourceIds?.[0])} src={getS3URL(submission.data.resourceIds?.[0])} className="w-full" />
                </div>
                <div className="p-4">
                    <div className="mt-4">
                        <Title level={5}>
                            Mã bài dự thi: <Text className="font-normal">{submission.submissionId}</Text>
                        </Title>
                        <Title level={5}>
                            Tác phẩm: <Text className="font-normal">{submission.title}</Text>
                        </Title>
                        <Title level={5}>
                            Chụp tại: <Text className="font-normal">{LOCATION_OPTIONS.find(e => e.value == submission.location)?.label}</Text>
                        </Title>
                        <Title level={5}>
                            Đơn vị: <Text className="font-normal">{submission.orgType}</Text>
                        </Title>
                        <Title level={5}>
                            Lời giới thiệu: <Text className="font-normal">{submission.content}</Text>
                        </Title>
                        <p>
                            <Link href={linkDetail}>{linkDetail}</Link>
                        </p>
                        <Button className="bg-[#EFF6FF]">{"#HappyVietnam2024"}</Button>
                    </div>
                    <hr className="mt-4 mb-4"></hr>
                    <Row justify="space-between" gutter={16}>
                        <Col>
                            <Button icon={<LikeOutlined style={{ color: submission?.voted ? "#142A6C" : "inherit" }} />} type="text" onClick={handleVoteClick}>
                                {submission.voterCounter || 0} Vote
                            </Button>
                        </Col>
                        <Col>
                            <Button icon={<CommentOutlined />} type="text">
                                {submission.commentCounter || 0} Bình luận
                            </Button>
                        </Col>
                        <Col>
                            <Button icon={<ShareAltOutlined />} type="text">
                                {submission.shareCounter || 0} Chia sẻ
                            </Button>
                        </Col>
                    </Row>
                </div>
            </Card>
        </Content>
    );
};

export default PostPage;
