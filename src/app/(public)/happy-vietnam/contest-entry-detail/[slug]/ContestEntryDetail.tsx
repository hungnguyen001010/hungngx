"use client";

import Layout, { Content } from "antd/es/layout/layout";
import { Header as AntdHeader } from "antd/lib/layout/layout";
import { ISubmission } from "@/models/submission";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { formatDate } from "@/utils/dayutils";
import { getLabelLocation, getLabelOriType } from "@/common/options";
import ActionBar from "@/app/(public)/_components/ActionBar";
import {
    fetchCommentSubmissionAsync,
    fetchSubmissionBySlugAsync,
    postCommentSubmissionAsync,
    postLikeCommentSubmissionAsync,
    postShareLinkSubmissionAsync,
    setPopupSubmission,
} from "@/action/happySlice";
import { popupShareLink } from "@/action/popupModalSlice";
import { getLinkSubmissionDetail, getS3URL } from "@/utils/url-utils";
import { Button, Typography } from "antd";
import PostComment from "@/components/PostComment/PostComment";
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
                    <span className="finter-caption text-gray-500">{formatDate(submission?.tsPublished)}</span>
                    <span className="finter-caption text-gray-500">•</span>
                    <span className="finter-caption text-gray-500">{getLabelLocation(submission?.location)}</span>
                </span>
            </div>
        </div>
    );
};

const TagSection = ({ tag }: { tag: string }) => {
    return (
        <div className="flex flex-wrap flex-items-center gap-2">
            <span
                style={{
                    color: "#0B0C0D",
                    fontFamily: "Inter",
                    lineHeight: "16px",
                    fontSize: "12px",
                }}
            >
                Chủ đề:{" "}
            </span>
            <Button
                style={{
                    borderRadius: "16px !important",
                }}
            >
                {tag}
            </Button>
        </div>
    );
};

function SubmissionResource({ type, resourceIds }: { type: string; resourceIds: string[] }) {
    const link = getS3URL(resourceIds?.[0]);

    if (type == "VIDEO") {
        return <video src={getS3URL(link)} className="w-full" controls />;
    }
    if (type == "PHOTO") {
        return <img alt={link} src={link} className="w-full" />;
    }
    if (type == "PHOTO_ALBUM") {
        return resourceIds?.map(id => {
            const linkChild = getS3URL(id);
            return <img key={id} alt={linkChild} src={linkChild} className="w-full" />;
        });
    }
    return <React.Fragment></React.Fragment>;
}

const ContestEntryDetailPost = ({ submissionServer }: { submissionServer: ISubmission }) => {
    const dispatch = useAppDispatch();
    const submission = useSelector((state: RootState) => state.happy.submissionModel.submission) || submissionServer;
    const comments = useSelector((state: RootState) => state.happy.submissionModel.comments);
    const { statusUser } = useAuth();
    // useEffect(() => {
    //     if (statusUser == "init" || statusUser == "loading") {
    //         return;
    //     }
    //     dispatch(fetchSubmissionsAsync({ search, page: 0, pageSize, more: false }));
    // }, [statusUser, search, dispatch]);

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchSubmissionBySlugAsync({ slug: submission.submissionId }));
        dispatch(fetchCommentSubmissionAsync({ id: submission.submissionId }));
    }, [statusUser, dispatch]);

    const handleShareLinkClick = (linkDetail: string) => {
        dispatch(postShareLinkSubmissionAsync({ id: submission.submissionId }));
    };

    const addComment = (comment: string, parentId: string): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            dispatch(postCommentSubmissionAsync({ id: submission?.submissionId, textComment: comment, parentId: parentId })).then(action => {
                if (postCommentSubmissionAsync.fulfilled.match(action)) {
                    resolve(true);
                } else {
                    resolve(false);
                }
            });
        });
    };

    const likeComment = (commentId: string, parentId: string, like: boolean): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            dispatch(postLikeCommentSubmissionAsync({ id: commentId, parentId: parentId, like: like })).then(action => {
                if (postLikeCommentSubmissionAsync.fulfilled.match(action)) {
                    resolve(true);
                } else {
                    resolve(false);
                }
            });
        });
    };

    const linkDetail = getLinkSubmissionDetail(submission?.submissionId);

    return (
        <div className="w-full">
            <div style={{ maxWidth: "760px", margin: "0px auto" }}>
                <Layout
                    className="mt-6"
                    style={{
                        background: "white",
                    }}
                >
                    <div className="w-full flex-center">
                        <div className="mt-5 ml-5 mr-5 container mx-auto w-[760px] max-w-[760px]">
                            <AntdHeader className="bg-white mt-4 pl-0 h-full">
                                <div className="container mx-auto">
                                    <h1 className="text-3xl text-gray-900 font-bold mb-4 font-merr-H1">{submission.title}</h1>
                                    <AuthorPost submission={submission} />
                                </div>
                            </AntdHeader>
                            <Content>
                                <div className="flex flex-col gap-4">
                                    <hr className="" />
                                    <ActionBar
                                        comment={submission.commentCounter}
                                        link={linkDetail}
                                        onShared={() => {
                                            handleShareLinkClick(linkDetail);
                                        }}
                                    ></ActionBar>
                                    <div className="container">
                                        <div className="mt-4">
                                            <Title level={5}>
                                                <Text className="font-normal"> Mã bài dự thi: {submission.submissionId}</Text>
                                            </Title>
                                            <Title level={5}>
                                                <Text className="font-normal"> Đơn vị: {getLabelOriType(submission.orgType)}</Text>
                                            </Title>
                                            <Title level={5}>
                                                <Text className="font-normal">{submission.content}</Text>
                                            </Title>
                                            <div className="relative">
                                                <SubmissionResource type={submission.type} resourceIds={submission.data.resourceIds} />
                                            </div>
                                        </div>
                                    </div>
                                    <hr className="" />
                                    <ActionBar
                                        comment={submission.commentCounter}
                                        link={linkDetail}
                                        onShared={() => {
                                            handleShareLinkClick(linkDetail);
                                        }}
                                    ></ActionBar>
                                    <TagSection tag={"#HappyVietnam2024"} />
                                    <PostComment
                                        commentId={"comment-post"}
                                        showTop={true}
                                        commentCount={submission?.commentCounter}
                                        comments={comments || []}
                                        addComment={addComment}
                                        likeComment={likeComment}
                                    ></PostComment>
                                </div>
                            </Content>
                        </div>
                    </div>
                </Layout>
            </div>
        </div>
    );
};

export default ContestEntryDetailPost;
