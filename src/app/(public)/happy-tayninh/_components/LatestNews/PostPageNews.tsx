"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Layout, Card, Row, Col, Avatar, Typography, Button, notification, message, Tooltip } from "antd";
import { LikeOutlined, CommentOutlined, ShareAltOutlined, LinkOutlined } from "@ant-design/icons";
import { ISubmission } from "@/models/submission";
import { getLabelLocation, getLabelOriType, LOCATION_OPTIONS } from "@/common/options";
import { formatDate, getCountryList, getFullDate } from "@/utils/dayutils";
import { getS3URL, getLinkSubmissionDetail, getLinkHpvnVote } from "@/utils/url-utils";
import { RootState, useAppDispatch } from "@/store/store";
import { postShareLinkSubmissionAsync, postVoteSubmissionAsync, setPopupSubmission } from "@/action/happySlice";
import { useAuth } from "@/providers/auth";
import { useRouter } from "next/navigation";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { PROVINCE_OPTIONS } from "@/common/location";
import { useSelector } from "react-redux";

const { Header, Content } = Layout;
const { Title, Paragraph, Text, Link } = Typography;
const { Meta } = Card;

interface Props {
    submission: ISubmission;
    contentClassName: string;
    mySub?: boolean;
}
const PostPage = ({ submission, contentClassName, mySub = false }: Props) => {
    const dispatch = useAppDispatch();
    // const pageSize = useSelector((state: RootState) => state.happy.pageSize);
    // const search = useSelector((state: RootState) => state.happy.search);
    const { useActionPermisson, usePopupShareLink, getLink, t, lang } = useAuth();
    const open = useSelector((state: RootState) => state.happy.submissionModel);
    const router = useRouter();
    const videoRef = React.useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (open) {
            videoRef.current?.pause();
        }
    }, [open]);

    const handlePlay = () => {
        const videos = document.querySelectorAll("video");
        videos.forEach(video => {
            if (video !== videoRef.current) {
                video.pause();
            }
        });
    };

    const handleVoteClick = (vote: boolean) => {
        useActionPermisson("", () => postVoteSubmissionAsync({ id: submission.submissionId, vote: vote }));
    };
    const handleShareLinkClick = (linkDetail: string) => {
        dispatch(postShareLinkSubmissionAsync({ id: submission.submissionId }));
        usePopupShareLink(linkDetail, submission?.event?.name ? ["Happy Tây Ninh" + submission?.event?.name] : []);
    };

    const copyLink = (url: string) => {
        navigator.clipboard.writeText(url);
    };

    const linkDetail = getLink(MAP_WEB_DOMAIN.SUBMISSION_TAYNINH, submission?.submissionId, "_blank");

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
        <Content className={contentClassName ?? "py-4 w-[70%] m-auto"}>
            <Card hoverable>
                <div className="relative">
                    {mySub && submission?.status && (
                        <div
                            className={`absolute top-2 right-2 z-1 px-2 py-1 font-semibold rounded-md shadow text-white ${
                                submission.status === "PUBLISHED"
                                    ? "bg-green-600"
                                    : submission.status === "WAITING"
                                    ? "bg-yellow-500"
                                    : submission.status === "REJECT"
                                    ? "bg-red-600"
                                    : "bg-gray-500"
                            }`}
                        >
                            {t(`hpvn.${submission.status}`)}
                        </div>
                    )}
                    <Meta
                        avatar={<Avatar src={authorUrl} alt={authorUrl} className="h-14 w-14 rounded-full" />}
                        title={
                            <div>
                                <Text className="font-bold">{submission?.author?.displayName}</Text>
                                <Tooltip title={getFullDate(submission?.tsPublished)}>
                                    <p
                                        className="font-normal text-[#808080]"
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
                <div
                    className="relative mt-4"
                    onClick={() => {
                        dispatch(setPopupSubmission({ open: true, submission: submission }));
                    }}
                >
                    {submission.type == "VIDEO" ? (
                        <video
                            ref={videoRef}
                            src={getS3URL(submission.data.resources?.[0]?.resourceId)}
                            poster={getS3URL(submission.data.resources?.[0]?.thumpId)}
                            className="w-full"
                            controls
                            onPlay={handlePlay}
                            onClick={e => {
                                e.preventDefault();
                            }}
                        />
                    ) : (
                        <img loading="lazy" alt={submission.title} src={getS3URL(submission.data.resources?.[0]?.thumpId)} className="w-full" />
                    )}
                </div>
                <div className="">
                    <div className="mt-4">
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
                            {"#HappyTayNinh" +
                                (submission?.eventId == "9de21a8a328d41dda9db54415ebee696"
                                    ? "2024"
                                    : submission?.eventId == "b20e8c96368b4e5c87130444e558b731"
                                    ? "2023"
                                    : "2025")}
                        </Button>
                        <Button className="bg-[#EFF6FF] mx-1">
                            {"#HappyVietNam" +
                                (submission?.eventId == "9de21a8a328d41dda9db54415ebee696"
                                    ? "2024"
                                    : submission?.eventId == "b20e8c96368b4e5c87130444e558b731"
                                    ? "2023"
                                    : "2025")}
                        </Button>
                    </div>
                    <hr className="mt-4 mb-4"></hr>
                    <Row className="grid grid-cols-3" gutter={16}>
                        <Col className="flex-center">
                            <Button
                                style={{ color: submission?.voted ? "#1D4ED8" : "inherit" }}
                                icon={<LikeOutlined style={{ color: submission?.voted ? "#1D4ED8" : "inherit" }} />}
                                type="text"
                                onClick={() => handleVoteClick(!submission?.voted)}
                            >
                                {submission.voteCounter || 0} {t("thaonk.vote")}
                            </Button>
                        </Col>
                        <Col className="flex-center">
                            <Button
                                onClick={() => {
                                    dispatch(setPopupSubmission({ open: true, submission: submission }));
                                }}
                                icon={<CommentOutlined />}
                                type="text"
                            >
                                {submission.commentCounter || 0} {t("thaonk.comment")}
                            </Button>
                        </Col>
                        <Col className="flex-center">
                            <Button icon={<ShareAltOutlined />} type="text" onClick={() => handleShareLinkClick(linkDetail)}>
                                {submission.sharedCounter || 0} {t("thaonk.share")}
                            </Button>
                        </Col>
                    </Row>
                </div>
            </Card>
        </Content>
    );
};

export default PostPage;
