"use client";

import Layout, { Content } from "antd/es/layout/layout";
import { Header as AntdHeader } from "antd/lib/layout/layout";
import { ISubmission, ISubmissionData, ISubmissionResource } from "@/models/submission";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { formatDate, getCountryList, getFullDate } from "@/utils/dayutils";
import { getLabelLocation, getLabelOriType, LOCATION_OPTIONS } from "@/common/options";
import ActionBar from "@/app/(public)/_components/ActionBar";
import { fetchSubmissionBySlugAsync, postShareLinkSubmissionAsync, postVoteSubmissionAsync, setPopupSubmission } from "@/action/happySlice";
import { popupShareLink } from "@/action/popupModalSlice";
import { getLinkSubmissionDetail, getS3URL } from "@/utils/url-utils";
import { Button, Col, Row, Tooltip, Typography } from "antd";
import PostComment from "@/components/PostComment/PostComment";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { CommentOutlined, LikeOutlined, ShareAltOutlined } from "@ant-design/icons";
import { PROVINCE_OPTIONS } from "@/common/location";
import LoadingData from "@/components/LoadingData";
const { Title, Paragraph, Text, Link } = Typography;

const AuthorPost = ({ submission }: { submission: ISubmission }) => {
    return (
        <div className="text-lg my-4">
            <div className="text-sm text-gray-900 flex items-center">
                <img
                    src={getS3URL(submission?.author?.avatar || submission?.author?.avatarUrl)}
                    alt={submission?.author?.displayName}
                    className="w-6 h-6 rounded-full mr-2"
                    // onClick={() => window.open(`/authors/${submission?.author.userId}`, '_self')}
                />
                <span className="flex items-center gap-2">
                    <span className="finter-caption text-gray-900">{submission?.author?.displayName}</span>
                    <span className="finter-caption text-gray-500">•</span>
                    <Tooltip title={getFullDate(submission?.tsPublished)}>
                        <span className="finter-caption text-gray-500" suppressHydrationWarning>
                            {formatDate(submission?.tsPublished)}
                        </span>
                    </Tooltip>
                    <span className="finter-caption text-gray-500">•</span>
                    <span className="finter-caption text-gray-500">{getLabelLocation(submission?.location)}</span>
                </span>
            </div>
        </div>
    );
};

const TagSection = ({ tagNA, tagVN }: { tagNA: string; tagVN: string }) => {
    const { t } = useAuth();
    return (
        <div className="flex flex-wrap flex-items-center gap-2">
            <span
                className="finter-l4-normal"
                style={{
                    color: "#0B0C0D",
                }}
            >
                {t("page.manager_tag.key")}:{" "}
            </span>
            <Button
                style={{
                    borderRadius: "16px !important",
                }}
            >
                {tagNA}
            </Button>
            <Button
                style={{
                    borderRadius: "16px !important",
                }}
            >
                {tagVN}
            </Button>
        </div>
    );
};

function SubmissionResource({ alt, type, resources }: { alt: string; type: string; resources: ISubmissionResource[] }) {
    const link = getS3URL(resources?.[0]?.resourceId);

    if (type == "VIDEO") {
        return <video src={getS3URL(resources?.[0]?.resourceId)} poster={getS3URL(resources?.[0]?.thumpId)} className="w-full" controls />;
    }
    if (type == "PHOTO") {
        return <img loading="lazy" alt={alt} src={getS3URL(resources?.[0]?.thumpId)} className="w-full" />;
    }
    if (type == "PHOTO_ALBUM") {
        return resources?.map((id, idx) => {
            const altText = idx === 0 ? alt : `${alt}-${idx}`;
            return (
                <div key={idx} className="mb-8">
                    <img
                        loading="lazy"
                        alt={altText}
                        src={getS3URL(id.thumpId)}
                        className="w-full shadow-lg mb-2 object-cover hover:scale-105 transition-transform duration-300"
                    />
                    {id.desc && <p className="font-normal text-center pt-2">{id.desc}</p>}
                </div>
            );
        });
    }
    return <React.Fragment></React.Fragment>;
}

const ContestEntryDetailPost = ({ submissionServer }: { submissionServer: ISubmission }) => {
    const dispatch = useAppDispatch();
    const records = useSelector((state: RootState) => state.comment.records);
    const submissionClient = useSelector((state: RootState) => state.happy.submissionModel.submission);
    const submission = submissionClient || submissionServer;
    const submissionStatus = useSelector((state: RootState) => state.happy.submissionModel.status);
    const commentCount = records[submissionServer?.submissionId]?.commentCounter || 0;
    const { useActionPermisson, usePopupShareLink, getLink, t, lang, profile, statusUser } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchSubmissionBySlugAsync({ slug: submissionServer.submissionId }));
    }, [statusUser, submissionServer, dispatch]);

    const isLoading = submissionStatus == "init" || submissionStatus == "loading";

    const isView = submissionServer.status == "PUBLISHED" || (!isLoading && (submissionServer.author.authorId == profile.userId || submissionClient != null));
    const isReject = submissionServer.status === "REJECT" || (!isLoading && submission?.status === "REJECT");

    const handleShareLinkClick = (linkDetail: string) => {
        dispatch(postShareLinkSubmissionAsync({ id: submission.submissionId }));
        usePopupShareLink(linkDetail, submission?.event?.name ? ["HappyTayNinh" + submission?.event?.name] : []);
    };
    const handleVoteClick = (vote: boolean) => {
        useActionPermisson("", () => postVoteSubmissionAsync({ id: submission.submissionId, vote: vote }));
    };

    const linkDetail = getLink(MAP_WEB_DOMAIN.SUBMISSION, submission?.submissionId, "_blank");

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
        <div className="w-full">
            <div style={{ maxWidth: "760px", margin: "0px auto" }}>
                <Layout
                    className="mt-6"
                    style={{
                        background: "white",
                    }}
                >
                    {" "}
                    {isView && (
                        <div className="w-full flex-center">
                            <div className="mt-5 ml-5 mr-5 container mx-auto w-[760px] max-w-[760px]">
                                <AntdHeader className="bg-white mt-4 pl-0 h-full">
                                    <div className="container mx-auto">
                                        <h1 className="text-3xl text-gray-900 font-bold mb-4 font-merr-h1">{submission.title}</h1>
                                        <AuthorPost submission={submission} />
                                    </div>
                                </AntdHeader>
                                <Content>
                                    <div className="flex flex-col gap-4">
                                        <hr className="" />
                                        <ActionBar
                                            fetchData={true}
                                            postId={submission?.submissionId}
                                            type="SUBMISSION"
                                            comment={commentCount}
                                            link={linkDetail}
                                            active={false}
                                            hashtag={[
                                                "#HappyTayNinh" +
                                                    (submission?.eventId == "9de21a8a328d41dda9db54415ebee696"
                                                        ? "2024"
                                                        : submission?.eventId == "b20e8c96368b4e5c87130444e558b731"
                                                        ? "2023"
                                                        : "2025"),
                                            ]}
                                            onShared={() => {
                                                handleShareLinkClick(linkDetail);
                                            }}
                                        ></ActionBar>
                                        <div className="container">
                                            <div className="mt-4">
                                                <Title level={5}>
                                                    <Text className="font-normal">
                                                        {t("share.submissionId")}: {submission.submissionId}
                                                    </Text>
                                                </Title>
                                                <Title level={5}>
                                                    <Text className="font-normal">
                                                        {t("share.unit")}: {getLabelOriType(submission.orgType)}
                                                    </Text>
                                                </Title>
                                                <Title level={5}>
                                                    <Text className="font-normal">
                                                        {t("share.capture_at")}: {getAddress()}
                                                    </Text>
                                                </Title>
                                                <Title level={5}>
                                                    <Text className="font-normal">{submission.content}</Text>
                                                </Title>
                                                <div className="relative">
                                                    <SubmissionResource alt={submission.title} type={submission.type} resources={submission.data.resources} />
                                                </div>
                                            </div>
                                        </div>
                                        <hr className="" />
                                        <ActionBar
                                            postId={submission?.submissionId}
                                            type="SUBMISSION"
                                            comment={commentCount}
                                            link={linkDetail}
                                            active={false}
                                            hashtag={[
                                                "#HappyTayNinh" +
                                                    (submission?.eventId == "9de21a8a328d41dda9db54415ebee696"
                                                        ? "2024"
                                                        : submission?.eventId == "b20e8c96368b4e5c87130444e558b731"
                                                        ? "2023"
                                                        : "2025"),
                                            ]}
                                            onShared={() => {
                                                handleShareLinkClick(linkDetail);
                                            }}
                                        ></ActionBar>

                                        <TagSection
                                            tagNA={
                                                "#HappyTayNinh" +
                                                (submission?.eventId == "9de21a8a328d41dda9db54415ebee696"
                                                    ? "2024"
                                                    : submission?.eventId == "b20e8c96368b4e5c87130444e558b731"
                                                    ? "2023"
                                                    : "2025")
                                            }
                                            tagVN={
                                                "#HappyVietnam" +
                                                (submission?.eventId == "9de21a8a328d41dda9db54415ebee696"
                                                    ? "2024"
                                                    : submission?.eventId == "b20e8c96368b4e5c87130444e558b731"
                                                    ? "2023"
                                                    : "2025")
                                            }
                                        />
                                        <Row justify="space-between" align="middle" gutter={[8, 8]} className="mt-2">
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
                                                <Button icon={<ShareAltOutlined />} type="text" onClick={() => handleShareLinkClick(linkDetail)}>
                                                    {submission.sharedCounter || 0} {t("thaonk.share")}
                                                </Button>
                                            </Col>
                                        </Row>
                                        <PostComment
                                            postId={submission?.submissionId}
                                            type={"SUBMISSION"}
                                            commentName={"comment-post"}
                                            showTop={true}
                                        ></PostComment>
                                    </div>
                                </Content>
                            </div>
                        </div>
                    )}
                    {!isView && isLoading && (
                        <div className="w-full flex-center">
                            <div className="container h-[450px]">
                                <LoadingData />
                            </div>
                        </div>
                    )}
                    {!isView && !isLoading && isReject && (
                        <div className="w-full flex-center">
                            <div className="container h-[450px]">
                                <div className="w-full h-full flex-center">
                                    <div
                                        style={{
                                            fontSize: "24px",
                                            fontWeight: "600",
                                            lineHeight: "49px",
                                            borderRight: "1px solid rgba(0, 0, 0, .3)",
                                            margin: "0 20px 0 0",
                                            padding: "0 23px 0 0",
                                            color: "#b91c1c",
                                        }}
                                    >
                                        {t("hpvn.REJECT")}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "14px",
                                            fontWeight: "400",
                                            lineHeight: "22px",
                                            margin: 0,
                                        }}
                                    >
                                        {t("hpvn.rejected_message")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {!isView && !isLoading && !isReject && (
                        <div className="w-full flex-center">
                            <div className="container h-[450px]">
                                <div className="w-full h-full flex-center">
                                    <div
                                        style={{
                                            fontSize: "24px",
                                            fontWeight: "500",
                                            lineHeight: "49px",
                                            borderRight: "1px solid rgba(0, 0, 0, .3)",
                                            margin: "0px 20px 0px 0px",
                                            padding: "0px 23px 0px 0px",
                                            color: "#1cb941ff",
                                        }}
                                    >
                                        {t("hpvn.WAITING")}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "14px",
                                            fontWeight: "400",
                                            lineHeight: "49px",
                                            margin: "0px",
                                        }}
                                    >
                                        {t("hpvn.please_wait")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </Layout>
            </div>
        </div>
    );
};

export default ContestEntryDetailPost;
