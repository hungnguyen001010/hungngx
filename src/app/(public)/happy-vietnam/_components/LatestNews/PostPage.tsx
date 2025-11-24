"use client";

import React, { useMemo, useState } from "react";
import { Layout, Card, Row, Col, Avatar, Typography, Button, notification, message, Tooltip } from "antd";
import { LikeOutlined, CommentOutlined, ShareAltOutlined, LinkOutlined } from "@ant-design/icons";
import { ISubmission } from "@/models/submission";
import { formatDate, getCountryList, getFullDate } from "@/utils/dayutils";
import { getLinkSubmissionDetail, getS3URL } from "@/utils/url-utils";
import { getLabelLocation, getLabelOriType, LOCATION_OPTIONS } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { postShareLinkSubmissionAsync, postVoteSubmissionAsync } from "@/action/happySlice";
import { RootState, useAppDispatch } from "@/store/store";
import PostComment from "@/components/PostComment/PostComment";
import { IComment } from "@/models/comment";
import { useSelector } from "react-redux";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { PROVINCE_OPTIONS } from "@/common/location";

const { Header, Content } = Layout;
const { Title, Paragraph, Text, Link } = Typography;
const { Meta } = Card;
interface IPostPage {
    contentClassName?: string;
    submission?: ISubmission;
    comments?: IComment[];
}

const PostPage = (props: IPostPage) => {
    const dispatch = useAppDispatch();
    const submission = props.submission;
    const comments = props.comments;
    const { profile, usePopupShareLink, t, lang, getLink } = useAuth();
    const records = useSelector((state: RootState) => state.comment.records);
    const commentCount = records[submission?.submissionId]?.commentCounter || 0;

    const handleVoteClick = (vote: boolean) => {
        if (!profile || !profile.displayName) {
            notification.error({
                message: "Error",
                description: `Vui lòng đăng nhập`,
            });
            return;
        }
        dispatch(postVoteSubmissionAsync({ id: submission?.submissionId, vote: vote }));
    };
    const handleShareLinkClick = (linkDetail: string) => {
        dispatch(postShareLinkSubmissionAsync({ id: submission?.submissionId }));
        usePopupShareLink(linkDetail, submission?.event?.name ? ["HappyVietnam" + submission?.event?.name] : []);
    };

    const linkDetail = getLink(MAP_WEB_DOMAIN.SUBMISSION, submission?.submissionId, "_blank");

    const copyLink = (url: string) => {
        message.success("Copy thành công");
        navigator.clipboard.writeText(url);
    };

    if (!submission) {
        return <Content className={props.contentClassName ?? "p-4 w-[70%] m-auto"}></Content>;
    }
    const authorUrl = getS3URL(submission?.author?.avatarUrl);

    const countryMap = useMemo(() => {
        const list = getCountryList("en");
        return list.map(item => (item.value === "vn" ? { ...item, label: "Việt Nam" } : item));
    }, []);

    const getAddress = () => {
        if (!submission) {
            return "";
        }
        if (!submission.country) {
            return getLabelLocation(submission.location);
        }
        const address = [];

        if (submission.address) {
            address.push(submission.address);
        }
        if (submission.commune) {
            address.push(submission.commune);
        }
        if (submission.district) {
            const districtName = PROVINCE_OPTIONS.flatMap(p => p.districts).find(e => e.codename === submission.district)?.name;
            if (districtName) {
                address.push(districtName);
            }
        }
        if (submission.province) {
            address.push(LOCATION_OPTIONS.find(e => e.value == submission.province)?.label || submission.province);
        }
        if (submission.country) {
            address.push(countryMap.find(e => e.value == submission.country)?.label || submission.country);
        }
        return address.join(", ");
    };

    return (
        <Content className={props.contentClassName ?? "py-4 w-[70%] m-auto"}>
            <Card
                hoverable
                style={{
                    borderRadius: 0,
                }}
                className="min-h-screen"
            >
                <div className="">
                    <Meta
                        avatar={<Avatar src={authorUrl} alt={authorUrl} className="h-14 w-14 rounded-full" />}
                        title={
                            <div>
                                <Text className="font-bold">{submission?.author?.displayName}</Text>
                                <Tooltip title={getFullDate(submission?.tsPublished)}>
                                    <p
                                        className="font-normal"
                                        suppressHydrationWarning
                                        style={{
                                            width: "fit-content",
                                        }}
                                    >
                                        {formatDate(submission?.tsPublished)}
                                    </p>
                                </Tooltip>
                            </div>
                        }
                    ></Meta>
                </div>
                <div className="">
                    <div className="mt-2">
                        <Title level={5}>
                            {t("share.submissionId")}: <Text className="font-normal">{submission.submissionId}</Text>
                        </Title>
                        <Title level={5}>
                            {t("share.creation")}: <Text className="font-normal">{submission.title}</Text>
                        </Title>
                        <Title level={5}>
                            {t("share.capture_at")}: <Text className="font-normal">{getAddress()}</Text>
                        </Title>
                        <Title level={5}>
                            {t("share.unit")}: <Text className="font-normal">{getLabelOriType(submission.orgType)}</Text>
                        </Title>
                        <Title level={5}>
                            {t("share.introduction")}: <Text className="font-normal">{submission.content}</Text>
                        </Title>
                        <p>
                            <LinkOutlined onClick={() => copyLink(linkDetail)} style={{ color: "#1677ff" }} className="mr-2" />
                            <Link href={linkDetail} target="_blank">
                                {linkDetail}
                            </Link>
                        </p>
                        <Button className="bg-[#EFF6FF]">
                            {"#HappyVietnam" +
                                (submission?.eventId == "9de21a8a328d41dda9db54415ebee696"
                                    ? "2024"
                                    : submission?.eventId == "b20e8c96368b4e5c87130444e558b731"
                                    ? "2023"
                                    : "2025")}
                        </Button>
                    </div>
                    <hr className="mt-4 mb-4"></hr>
                    <Row justify="space-between" gutter={16}>
                        <Col>
                            <Button
                                style={{ color: submission?.voted ? "#1D4ED8" : "inherit" }}
                                icon={<LikeOutlined style={{ color: submission?.voted ? "#1D4ED8" : "inherit" }} />}
                                type="text"
                                onClick={() => handleVoteClick(!submission?.voted)}
                            >
                                {submission.voteCounter || 0} {t("share.like")}
                            </Button>
                        </Col>
                        <Col>
                            <Button icon={<CommentOutlined />} type="text">
                                {commentCount} {t("thaonk.comment")}
                            </Button>
                        </Col>
                        <Col>
                            <Button icon={<ShareAltOutlined />} type="text" onClick={() => handleShareLinkClick(linkDetail)}>
                                {submission.sharedCounter || 0} {t("share.share")}
                            </Button>
                        </Col>
                    </Row>
                    <PostComment showTop={false} postId={submission?.submissionId} type={"SUBMISSION"}></PostComment>
                </div>
            </Card>
        </Content>
    );
};

export default PostPage;
