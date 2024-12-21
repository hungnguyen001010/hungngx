"use client";

import React, { useState } from "react";
import { Layout, Card, Row, Col, Avatar, Typography, Button, notification, message } from "antd";
import { LikeOutlined, CommentOutlined, ShareAltOutlined, LinkOutlined } from "@ant-design/icons";
import { ISubmission } from "@/models/submission";
import { formatDate } from "@/utils/dayutils";
import { getLinkSubmissionDetail, getS3URL } from "@/utils/url-utils";
import { LOCATION_OPTIONS } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { postCommentSubmissionAsync, postLikeCommentSubmissionAsync, postShareLinkSubmissionAsync, postVoteSubmissionAsync, setOpenLinkSubmission } from "@/action/happySlice";
import { useAppDispatch } from "@/store/store";
import PostComment from "@/components/PostComment/PostComment";
import { IComment } from "@/models/comment";

const { Header, Content } = Layout;
const { Title, Paragraph, Text, Link } = Typography;
const { Meta } = Card;
interface IPostPage {
    contentClassName?: string;
    commentCount?: number;
    submission?: ISubmission;
    comments?: IComment[];
}

const post = {
    author: "Duong Giang",
    date: "14/10/2024",
    image: "https://tinyurl.com/thutuongvanhoa", // Replace with actual image URL
    postContent: {
        postCode: "593336",
        contestEntry: "THỦ TƯỚNG LUXEMBOURG VỚI VĂN HÓA VÀ CON NGƯỜI HÀ NỘI",
        location: "Hà Nội",
        executer: "Cá nhân",
        brief: "Trong chuyến thăm chính thức Việt Nam, Thủ tướng Đại công quốc Luxembourg Xavier Bettel đã đến thăm, tìm hiểu văn hóa, kiến trúc, mỹ thuật, điêu khắc và hội họa và thưởng thức ẩm thực của Hà Nội. Thủ tướng Đại công quốc Luxembourg Xavier Bettel rất hào hứng với một tác phẩm điêu khắc tại một phòng trưng bày trên phố Hàng Bông-Hà Nội.",
        thumnailUrl: "https://tinyurl.com/happyvn-contest", // Replace with actual image URL
        hasTag: "#HappyVietnam2024",
    },
    votes: 30,
    comments: 12,
    shares: 5,
};

const PostPage = (props: IPostPage) => {
    const dispatch = useAppDispatch();
    const submission = props.submission;
    const comments = props.comments;
    const [liked, setLiked] = useState(false);
    const commentCount = props.commentCount ?? 0;
    const { profile } = useAuth();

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
        dispatch(setOpenLinkSubmission({ open: true, link: linkDetail }));
    };
    const linkDetail = getLinkSubmissionDetail(submission?.submissionId);

    const copyLink = (url: string) => {
        message.success("Copy thành công");
        navigator.clipboard.writeText(url);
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

    if (!submission) {
        return <Content className={props.contentClassName ?? "p-4 w-[70%] m-auto"}></Content>;
    }

    return (
        <Content className={props.contentClassName ?? "p-4 w-[70%] m-auto"}>
            <Card
                hoverable
                style={{
                    borderRadius: 0,
                }}
                className="min-h-screen"
            >
                <div className="pb-4">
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
                <div className="py-4">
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
                            <LinkOutlined onClick={() => copyLink(linkDetail)} style={{ color: "#1677ff" }} className="mr-2" />
                            <Link href={linkDetail} target="_blank">
                                {linkDetail}
                            </Link>
                        </p>
                        <Button className="bg-[#EFF6FF]">{"#HappyVietnam2024"}</Button>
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
                                {submission.voteCounter || 0} Vote
                            </Button>
                        </Col>
                        <Col>
                            <Button icon={<CommentOutlined />} type="text">
                                {submission.commentCounter} Bình luận
                            </Button>
                        </Col>
                        <Col>
                            <Button icon={<ShareAltOutlined />} type="text" onClick={() => handleShareLinkClick(linkDetail)}>
                                {submission.sharedCounter || 0} Chia sẻ
                            </Button>
                        </Col>
                    </Row>
                    <PostComment
                        updateCommentCount={() => {}}
                        commentCount={submission?.commentCounter}
                        comments={comments || []}
                        addComment={addComment}
                        likeComment={likeComment}
                    ></PostComment>
                </div>
            </Card>
        </Content>
    );
};

export default PostPage;
