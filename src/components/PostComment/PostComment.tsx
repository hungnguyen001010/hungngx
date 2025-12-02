"use client";

import React, { useEffect, useState } from "react";
import { List, Avatar, Tooltip, Tabs, Button, Typography, Modal, Space } from "antd";
import { CheckCircleFilled, LikeOutlined, SendOutlined } from "@ant-design/icons";
import moment from "moment";
import { Comment } from "@ant-design/compatible";
import TextArea from "antd/es/input/TextArea";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { IComment } from "@/models/comment";
import { formatDate, getFullDate } from "@/utils/dayutils";
import { getS3URL } from "@/utils/url-utils";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { useAuth } from "@/providers/auth";
import { fetchCommentSubmissionAsync, postCommentSubmissionAsync, postLikeCommentSubmissionAsync } from "@/action/commentSlice";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const { TabPane } = Tabs;

interface IPostCommentProps {
    postId?: string;
    commentName?: string;
    type?: string;
    showTop?: boolean;
    commentCounter?: number;
    totalCommentCounter?: number;
}

const PostComment: React.FC<IPostCommentProps> = ({
    postId = "",
    type = "POST",
    commentName = "",
    commentCounter = 0,
    totalCommentCounter = null,
    showTop,
}) => {
    const [replyContent, setReplyContent] = useState("");
    const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
    const [newCommentContent, setNewCommentContent] = useState("");
    // const [sortedByLikes, setSortedByLikes] = useState<IComment[]>([]);
    // const [sortedByDate, setSortedByDate] = useState<IComment[]>([]);
    const [commenting, setCommenting] = useState<boolean>(false);
    const [openModal, setOpenModal] = useState<boolean>(false);

    const dispatch = useAppDispatch();

    const records = useSelector((state: RootState) => state.comment.records);
    const { statusUser, useActionPermisson, t, useOpen, isMobile } = useAuth();

    const comments = records[postId]?.comments || [];
    const commentCount = records[postId]?.commentCounter || commentCounter || 0;

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        if (totalCommentCounter == null || totalCommentCounter > 0) {
            dispatch(fetchCommentSubmissionAsync({ id: postId, type: type }));
        }
    }, [postId, statusUser, dispatch, type]);

    const addComment = (comment: string, parentId: string): Promise<boolean> => {
        return new Promise(resolve => {
            dispatch(postCommentSubmissionAsync({ id: postId, type: type, textComment: comment, parentId: parentId })).then(action => {
                if (postCommentSubmissionAsync.fulfilled.match(action)) {
                    resolve(true);
                    setOpenModal(true);
                } else {
                    resolve(false);
                }
            });
        });
    };

    const handleLike = (comId: string, parentId: string, liked: boolean) => {
        useActionPermisson("", () => {
            dispatch(postLikeCommentSubmissionAsync({ id: postId, type: type, commentId: comId, parentId: parentId, like: liked }));
        });
    };

    const renderReplies = (replies: IComment[], parentComId: string) =>
        replies?.map(reply => (
            <Comment
                key={reply.commentId}
                author={<a>{reply.author?.displayName}</a>}
                avatar={<Avatar src={getS3URL(reply.author?.avatar || reply.author?.avatarUrl, "128x128")} alt={reply.author?.displayName} />}
                content={reply.textComment}
                datetime={<Tooltip title={getFullDate(reply.tsCreated)}>{formatDate(reply.tsCreated)}</Tooltip>}
                actions={[
                    <span
                        key={"1"}
                        style={{ color: reply.liked ? "#142A6C" : "inherit", cursor: "pointer" }}
                        onClick={() => handleLike(reply.commentId, parentComId, reply.liked ? false : true)}
                    >
                        Thích{" "}
                    </span>,
                    <span key={"2"} className="dot">
                        {" "}
                        •{" "}
                    </span>,
                    <span key="like">
                        <LikeOutlined style={{ color: reply.liked ? "#142A6C" : "inherit", cursor: "pointer" }} /> {reply.likeCount}
                    </span>,
                    // <span key="reply" onClick={() => handleReply(parentComId)}>
                    //     Trả lời
                    // </span>,
                ]}
            />
        ));

    const handleReply = (comId: string) => {
        if (activeCommentId == comId) {
            setReplyContent("");
            setActiveCommentId(null);
        } else {
            setActiveCommentId(comId);
        }
    };

    const handleReplySubmit = (parentComId: string) => {
        if (commenting) {
            return;
        }
        if (replyContent.trim()) {
            useActionPermisson("", () => {
                setCommenting(true);
                addComment(replyContent, parentComId)
                    .then(data => {
                        setReplyContent("");
                        setActiveCommentId(null);
                    })
                    .finally(() => {
                        setCommenting(false);
                    });
            });
        }
    };

    const handleAddNewComment = () => {
        if (commenting) {
            return;
        }
        if (newCommentContent.trim()) {
            useActionPermisson("", () => {
                setCommenting(true);
                addComment(newCommentContent, "")
                    .then(data => {
                        setNewCommentContent("");
                    })
                    .finally(() => setCommenting(false));
            });
        }
    };

    const handleTabChange = (key: string) => {
        // if (key === "1") {
        //     setSortedByLikes([...comments].sort((a, b) => b.likeCount - a.likeCount));
        // } else if (key === "2") {
        //     setSortedByDate([...comments].sort((a, b) => new Date(b.tsCreated).getTime() - new Date(a.tsCreated).getTime()));
        // }
    };

    return (
        <div id={commentName}>
            {showTop && (
                <React.Fragment>
                    <Typography.Title className="font-inter-23px " level={4}>
                        {t("thaonk.comment")} ({commentCount || 0})
                    </Typography.Title>
                    <div className="relative flex flex-col mt-4">
                        <TextArea rows={4} value={newCommentContent} onChange={e => setNewCommentContent(e.target.value)} placeholder="Write your comment..." />
                        <PaperAirplaneIcon
                            onClick={handleAddNewComment}
                            className={`absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 ${
                                newCommentContent ? "text-blue-500" : "text-[#666666]"
                            } cursor-pointer`}
                        />
                    </div>
                </React.Fragment>
            )}

            <Tabs defaultActiveKey="1" onChange={handleTabChange}>
                <TabPane tab={t("thaonk.top_interests")} key="1">
                    <List
                        className="comment-list finter"
                        itemLayout="horizontal"
                        dataSource={[...comments].sort((a, b) => b.likeCount - a.likeCount)}
                        locale={{
                            emptyText: <div className="flex flex-col items-center py-5 text-gray-500">{t("new.please_comment")}</div>,
                        }}
                        renderItem={comment => (
                            <Comment
                                key={comment.commentId}
                                author={<a>{comment.author?.displayName}</a>}
                                avatar={
                                    <Avatar src={getS3URL(comment.author?.avatar || comment.author?.avatarUrl, "128x128")} alt={comment.author?.displayName} />
                                }
                                content={comment.textComment}
                                datetime={
                                    <Tooltip title={getFullDate(comment.tsCreated)}>
                                        <span>{formatDate(comment.tsCreated)}</span>
                                    </Tooltip>
                                }
                                actions={[
                                    <span
                                        key={"1"}
                                        style={{ color: comment.liked ? "#142A6C" : "inherit", cursor: "pointer" }}
                                        onClick={() => handleLike(comment.commentId, "", comment.liked ? false : true)}
                                    >
                                        {t("share.like")}
                                    </span>,
                                    <span key={"2"} className="dot">
                                        {" "}
                                        •{" "}
                                    </span>,
                                    <span key="like">
                                        <LikeOutlined style={{ color: comment.liked ? "#142A6C" : "inherit", cursor: "pointer" }} /> {comment.likeCount}
                                    </span>,
                                    <span key="reply" onClick={() => handleReply(comment.commentId)}>
                                        {t("new.relay")}
                                    </span>,
                                ]}
                            >
                                {renderReplies(comment.comments as IComment[], comment.commentId)}
                                {activeCommentId === comment.commentId && (
                                    <div style={{ marginTop: 16 }}>
                                        <TextArea
                                            rows={2}
                                            value={replyContent}
                                            onChange={e => setReplyContent(e.target.value)}
                                            placeholder="Write your comment..."
                                        />
                                        <Button type="primary" onClick={() => handleReplySubmit(comment.commentId)} style={{ marginTop: 8 }}>
                                            {t("new.relay")}
                                        </Button>
                                    </div>
                                )}
                            </Comment>
                        )}
                    />
                    {/* <div className='relative flex items-center mt-4'>
						<TextArea
							rows={1}
							value={newCommentContent}
							onChange={(e) => setNewCommentContent(e.target.value)}
							placeholder="Write your comment..."

						/>
						<PaperAirplaneIcon
							onClick={handleAddNewComment}
							className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 ${newCommentContent ? 'text-blue-500' : 'text-[#666666]'} cursor-pointer`} />
					</div> */}
                </TabPane>
                <TabPane tab={t("thaonk.newest")} key="2">
                    <List
                        className="comment-list"
                        itemLayout="horizontal"
                        dataSource={[...comments].sort((a, b) => moment(b.tsCreated).toDate().getTime() - moment(a.tsCreated).toDate().getTime())}
                        renderItem={comment => (
                            <Comment
                                key={comment.commentId}
                                author={<a>{comment.author?.displayName}</a>}
                                avatar={
                                    <Avatar src={getS3URL(comment.author?.avatar || comment.author?.avatarUrl, "128x128")} alt={comment.author?.displayName} />
                                }
                                content={comment.textComment}
                                datetime={
                                    <Tooltip title={getFullDate(comment.tsCreated)}>
                                        <span>{formatDate(comment.tsCreated)}</span>
                                    </Tooltip>
                                }
                                actions={[
                                    <span
                                        key={"1"}
                                        style={{ color: comment.liked ? "#142A6C" : "inherit", cursor: "pointer" }}
                                        onClick={() => handleLike(comment.commentId, "", comment.liked ? false : true)}
                                    >
                                        {t("share.like")}
                                    </span>,
                                    <span key={"2"} className="dot">
                                        {" "}
                                        •{" "}
                                    </span>,
                                    <span key="like">
                                        <LikeOutlined style={{ color: comment.liked ? "#142A6C" : "inherit", cursor: "pointer" }} /> {comment.likeCount}
                                    </span>,
                                    <span key="reply" onClick={() => handleReply(comment.commentId)}>
                                        {t("new.relay")}
                                    </span>,
                                ]}
                            >
                                {renderReplies(comment.comments, comment.commentId)}
                                {activeCommentId === comment.commentId && (
                                    <div style={{ marginTop: 16 }}>
                                        <TextArea
                                            rows={2}
                                            value={replyContent}
                                            onChange={e => setReplyContent(e.target.value)}
                                            placeholder="Write your reply..."
                                        />
                                        <Button type="primary" onClick={() => handleReplySubmit(comment.commentId)} style={{ marginTop: 8 }}>
                                            {t("new.relay")}
                                        </Button>
                                    </div>
                                )}
                            </Comment>
                        )}
                    />
                    {/* <div className='relative flex items-center mt-4'>
						<TextArea
							rows={1}
							value={newCommentContent}
							onChange={(e) => setNewCommentContent(e.target.value)}
							placeholder="Write your comment..."

						/>
						<PaperAirplaneIcon
							onClick={handleAddNewComment}
							className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 ${newCommentContent ? 'text-blue-500' : 'text-[#666666]'} cursor-pointer`} />
					</div> */}
                </TabPane>
            </Tabs>
            {!showTop && (
                <React.Fragment>
                    <div className="relative flex items-center mt-4">
                        <TextArea rows={1} value={newCommentContent} onChange={e => setNewCommentContent(e.target.value)} placeholder="Write your comment..." />
                        <PaperAirplaneIcon
                            onClick={handleAddNewComment}
                            className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 ${
                                newCommentContent ? "text-blue-500" : "text-[#666666]"
                            } cursor-pointer`}
                        />
                    </div>
                </React.Fragment>
            )}

            <Modal
                title={null}
                open={openModal}
                onClose={() => setOpenModal(false)}
                onCancel={() => setOpenModal(false)}
                closeIcon={null}
                footer={
                    <div className={`w-full flex justify-between gap-3 ${isMobile ? "flex-col" : "flex-row"}`}>
                        <Button
                            type="default"
                            className="w-full h-[38px]"
                            onClick={() => {
                                setOpenModal(false);
                            }}
                        >
                            {t("new.confirm")}
                        </Button>
                        <Button
                            type="primary"
                            className="w-full h-[38px]"
                            onClick={() => {
                                useOpen(MAP_WEB_DOMAIN.VIETNAM, "profile/comment-activity", "_blank");
                            }}
                        >
                            {t("new.view_comment")}
                        </Button>
                    </div>
                }
            >
                <Space
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        marginBottom: 16,
                        flexDirection: "column",
                        gap: "20px",
                    }}
                    wrap
                >
                    <CheckCircleFilled
                        width={48}
                        height={48}
                        style={{
                            fontSize: "48px",
                            color: "#D1FAE5",
                        }}
                    />
                    <div className="flex-center flex-col gap-2">
                        <span className="finter-6-mediun text-gray-900">{t("new.send_comment")}</span>
                        <span className="finter-tech text-gray-500">{t("new.send_waiting_comment")}</span>
                    </div>
                </Space>
            </Modal>
        </div>
    );
};

export default PostComment;
