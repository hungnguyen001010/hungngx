'use client';

import React, { useEffect, useState } from "react";
import { List, Avatar, Tooltip, Tabs, Button, Typography } from "antd";
import { LikeOutlined, SendOutlined } from "@ant-design/icons";
import moment from "moment";
import { Comment } from "@ant-design/compatible";
import TextArea from "antd/es/input/TextArea";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { IComment } from "@/models/comment";
import { formatDate } from "@/utils/dayutils";
import { getS3URL } from "@/utils/url-utils";

const { TabPane } = Tabs;

interface ICommentNew {
    comId: string;
    author: string;
    avatar: string;
    content: string;
    datetime: any;
    likes: number;
    liked: boolean;
    replies?: ICommentNew[];
}

interface IPostCommentProps {
    addComment?: (text: string, parentId: string) => Promise<boolean>;
    likeComment?: (commentId: string, parentId: string, like: boolean) => Promise<boolean>;
    commentId?: string;
    showTop?: boolean;
    commentCount?: number;
    comments: IComment[];
}

const PostComment: React.FC<IPostCommentProps> = ({ commentId="", showTop, commentCount, addComment, likeComment, comments = [] }) => {
    const [replyContent, setReplyContent] = useState("");
    const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
    const [newCommentContent, setNewCommentContent] = useState("");
    const [sortedByLikes, setSortedByLikes] = useState<IComment[]>([]);
    const [sortedByDate, setSortedByDate] = useState<IComment[]>([]);
    const [commenting, setCommenting] = useState<boolean>(false);

    useEffect(() => {
        setSortedByLikes([...comments].sort((a, b) => b.likeCount - a.likeCount));
        setSortedByDate([...comments].sort((a, b) => moment(b.tsUpdated).toDate().getTime() - moment(a.tsUpdated).toDate().getTime()));
    }, [comments]);

    const handleLike = (comId: string, parentId: string, liked: boolean) => {
        likeComment(comId, parentId, liked);
    };
    const renderReplies = (replies: IComment[], parentComId: string) =>
        replies?.map(reply => (
            <Comment
                key={reply.commentId}
                author={<a>{reply.author?.displayName}</a>}
                avatar={<Avatar src={getS3URL(reply.author?.avatar || reply.author?.avatarUrl)} alt={reply.author?.displayName} />}
                content={reply.textComment}
                datetime={<Tooltip title={moment(reply.tsUpdated).format("YYYY-MM-DD HH:mm:ss")}>{formatDate(reply.tsUpdated)}</Tooltip>}
                actions={[
                    <span key={"1"}>Thích </span>,
                    <span key={"2"} className="dot"> • </span>,
                    <span key="like" onClick={() => handleLike(reply.commentId, parentComId, reply.liked ? false : true)}>
                        <LikeOutlined style={{ color: reply.liked ? "#142A6C" : "inherit", cursor: "pointer" }} /> {reply.likeCount}
                    </span>,
                    // <span key="reply" onClick={() => handleReply(parentComId)}>
                    //     Trả lời
                    // </span>,
                ]}
            />
        ));

    const handleReply = (comId: string) => {
        setActiveCommentId(comId);
    };

    const handleReplySubmit = (parentComId: string) => {
        if (commenting) {
            return;
        }
        if (replyContent.trim()) {
            setCommenting(true);
            addComment(replyContent, parentComId)
                .then(data => {
                    setReplyContent("");
                    setActiveCommentId(null);
                })
                .finally(() => {
                    setCommenting(false);
                });
        }
        // if (replyContent.trim()) {
        //     setComments(prevComments =>
        //         prevComments.map(comment =>
        //             comment.commentId === parentComId
        //                 ? {
        //                       ...comment,
        //                       replies: [
        //                           ...comment.replies!,
        //                           {
        //                               comId: `${parentComId}-${comment.replies!.length + 1}`,
        //                               author: "Current User",
        //                               avatar: "https://ui-avatars.com/api/name=CurrentUser&background=random",
        //                               content: replyContent,
        //                               datetime: moment().fromNow(),
        //                               likes: 0,
        //                               liked: false,
        //                           },
        //                       ],
        //                   }
        //                 : comment,
        //         ),
        //     );
        //     setReplyContent("");
        //     setActiveCommentId(null);
        // }
    };

    const handleAddNewComment = () => {
        if (commenting) {
            return;
        }
        if (newCommentContent.trim()) {
            setCommenting(true);
            addComment(newCommentContent, "")
                .then(data => {
                    console.log("newCommentContent data", data);
                    setNewCommentContent("");
                })
                .finally(() => setCommenting(false));
        }
    };

    const handleTabChange = (key: string) => {
        if (key === "1") {
            setSortedByLikes([...comments].sort((a, b) => b.likeCount - a.likeCount));
        } else if (key === "2") {
            setSortedByDate([...comments].sort((a, b) => new Date(b.tsUpdated).getTime() - new Date(a.tsUpdated).getTime()));
        }
    };

    //const sortedByLikes = [...comments].sort((a, b) => b.likes - a.likes);
    //const sortedByDate = [...comments].sort((a, b) => moment(b.datetime).toDate().getTime() - moment(a.datetime).toDate().getTime());

    return (
        <div id={commentId}>
            {showTop && (
                <>
                    <Typography.Title level={4}>Bình luận ({commentCount || 0})</Typography.Title>
                    <div className="relative flex flex-col mt-4">
                        <TextArea rows={1} value={newCommentContent} onChange={e => setNewCommentContent(e.target.value)} placeholder="Write your comment..." />
                        <PaperAirplaneIcon
                            onClick={handleAddNewComment}
                            className={`absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 ${
                                newCommentContent ? "text-blue-500" : "text-gray-400"
                            } cursor-pointer`}
                        />
                    </div>
                </>
            )}

            <Tabs defaultActiveKey="1" onChange={handleTabChange}>
                <TabPane tab="Quan tâm nhất" key="1">
                    <List
                        className="comment-list"
                        itemLayout="horizontal"
                        dataSource={sortedByLikes}
                        renderItem={comment => (
                            <Comment
                                key={comment.commentId}
                                author={<a>{comment.author?.displayName}</a>}
                                avatar={<Avatar src={getS3URL(comment.author?.avatar || comment.author?.avatarUrl)} alt={comment.author?.displayName} />}
                                content={comment.textComment}
                                datetime={
                                    <Tooltip title={moment(comment.tsUpdated).format("YYYY-MM-DD HH:mm:ss")}>
                                        <span>{formatDate(comment.tsUpdated)}</span>
                                    </Tooltip>
                                }
                                actions={[
                                    <span key={"1"}>Thích </span>,
                                    <span key={"2"} className="dot"> • </span>,
                                    <span key="like" onClick={() => handleLike(comment.commentId, "", comment.liked ? false : true)}>
                                        <LikeOutlined style={{ color: comment.liked ? "#142A6C" : "inherit", cursor: "pointer" }} /> {comment.likeCount}
                                    </span>,
                                    <span key="reply" onClick={() => handleReply(comment.commentId)}>
                                        Trả lời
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
                                            placeholder="Chia sẻ ý kiến của bạn..."
                                        />
                                        <Button type="primary" onClick={() => handleReplySubmit(comment.commentId)} style={{ marginTop: 8 }}>
                                            Reply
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
							className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 ${newCommentContent ? 'text-blue-500' : 'text-gray-400'} cursor-pointer`} />
					</div> */}
                </TabPane>
                <TabPane tab="Mới nhất" key="2">
                    <List
                        className="comment-list"
                        itemLayout="horizontal"
                        dataSource={sortedByDate}
                        renderItem={comment => (
                            <Comment
                                key={comment.commentId}
                                author={<a>{comment.author?.displayName}</a>}
                                avatar={<Avatar src={getS3URL(comment.author?.avatar || comment.author?.avatarUrl)} alt={comment.author?.displayName} />}
                                content={comment.textComment}
                                datetime={
                                    <Tooltip title={moment(comment.tsUpdated).format("YYYY-MM-DD HH:mm:ss")}>
                                        <span>{formatDate(comment.tsUpdated)}</span>
                                    </Tooltip>
                                }
                                actions={[
                                    <span key={"1"}>Thích </span>,
                                    <span key={"2"} className="dot"> • </span>,
                                    <span key="like" onClick={() => handleLike(comment.commentId, "", comment.liked ? false : true)}>
                                        <LikeOutlined style={{ color: comment.liked ? "#142A6C" : "inherit", cursor: "pointer" }} /> {comment.likeCount}
                                    </span>,
                                    <span key="reply" onClick={() => handleReply(comment.commentId)}>
                                        Trả lời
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
                                            Reply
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
							className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 ${newCommentContent ? 'text-blue-500' : 'text-gray-400'} cursor-pointer`} />
					</div> */}
                </TabPane>
            </Tabs>
            {!showTop && (
                <>
                    <div className="relative flex items-center mt-4">
                        <TextArea rows={1} value={newCommentContent} onChange={e => setNewCommentContent(e.target.value)} placeholder="Write your comment..." />
                        <PaperAirplaneIcon
                            onClick={handleAddNewComment}
                            className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 ${
                                newCommentContent ? "text-blue-500" : "text-gray-400"
                            } cursor-pointer`}
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default PostComment;
