"use client";

import { fetchCommentByMeAsync } from "@/action/commentSlice";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import LoadingData from "@/components/LoadingData";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { formatDate, getFullDate } from "@/utils/dayutils";
import { getLinkPost } from "@/utils/url-utils";
import { ChevronRightIcon } from "@heroicons/react/16/solid";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/outline";
import { Tooltip, Typography } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const CommentActivity = () => {
    const dispatch = useAppDispatch();
    const comments = useSelector((state: RootState) => state.comment.comments) || [];
    const status = useSelector((state: RootState) => state.comment.status);

    const { profile, useOpen, getLink, statusUser, t } = useAuth();
    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchCommentByMeAsync({}));
    }, [statusUser, dispatch]);

    if (statusUser == "init" || statusUser == "loading" || status == "init" || status == "loading") {
        return <LoadingData className="h-[400px]" />;
    }

    return (
        <div className="flex flex-col gap-4 ml-6 mr-6">
            <Typography.Text className="text-primary text-lg font-bold">Hoạt động bình luận</Typography.Text>
            <div>
                {comments
                    // .sort((a, b) => b?.tsUpdated - a?.tsUpdated)
                    .map((comment, index) => (
                        <div
                            key={index}
                            className="flex flex-col gap-1 mb-6 pb-6 max-w-[1000px] w-full"
                            style={{
                                borderBlockEnd: "1px solid rgba(5, 5, 5, 0.06)",
                            }}
                        >
                            <Tooltip title={getFullDate(comment.tsCreated)}>
                                <Typography.Text className={comment.status == "REJECT" ? "text-red-400" : "text-[#666666]"} suppressHydrationWarning>
                                    {formatDate(comment.tsCreated)}{" "}
                                    {comment.status == "WAITING"
                                        ? "(" + t("new.wating_approve") + ")"
                                        : comment.status == "REJECT"
                                        ? "(" + t("share.no") + ")"
                                        : ""}
                                </Typography.Text>
                            </Tooltip>

                            {comment?.parent && (
                                <div className="flex row ">
                                    <ArrowTurnDownRightIcon className="w-5 h-5 text-[#666666]" />
                                    <Typography.Text className="text-[#666666]">
                                        {" "}
                                        {t("share.relay")}{" "}
                                        {comment?.parent?.author?.userId == profile.userId ? t("new.is_you") : comment?.parent?.author?.displayName}{" "}
                                        {comment.status == "WAITING"
                                            ? "(" + t("new.wating_approve") + ")"
                                            : comment.status == "REJECT"
                                            ? "(" + t("share.no") + ")"
                                            : ""}
                                    </Typography.Text>
                                </div>
                            )}
                            <div>
                                <Typography.Text>{comment.textComment}</Typography.Text>
                            </div>
                            {comment.type == "POST" && (
                                <h3
                                    className="flex-items-center flex-row text-blue-600 gap-2 cursor-pointer"
                                    onClick={() => {
                                        useOpen(MAP_WEB_DOMAIN.POST, comment?.post?.slug, "_blank");
                                    }}
                                >
                                    <a
                                        href={getLink(MAP_WEB_DOMAIN.POST, comment?.post?.slug, "_blank")}
                                        onClick={e => {
                                            e.preventDefault();
                                        }}
                                        className="finter-body-2"
                                    >
                                        {t("new.send_post")}
                                    </a>
                                    <ChevronRightIcon className="w-5 h-5" />
                                </h3>
                            )}
                            {comment.type == "EVENT" && (
                                <h3
                                    className="flex-items-center flex-row text-blue-600 gap-2 cursor-pointer"
                                    onClick={() => {
                                        useOpen(MAP_WEB_DOMAIN.EVENTS, comment?.event?.slug, "_blank");
                                    }}
                                >
                                    <a
                                        href={getLink(MAP_WEB_DOMAIN.EVENTS, comment?.event?.slug, "_blank")}
                                        onClick={e => {
                                            e.preventDefault();
                                        }}
                                        className="finter-body-2"
                                    >
                                        {t("new.send_post")}
                                    </a>
                                    <ChevronRightIcon className="w-5 h-5" />
                                </h3>
                            )}
                            {comment.type == "SUBMISSION" && (
                                <h3
                                    className="flex-items-center flex-row text-blue-600 gap-2 cursor-pointer"
                                    onClick={() => {
                                        useOpen(MAP_WEB_DOMAIN.SUBMISSION, comment?.submission?.submissionId, "_blank");
                                    }}
                                >
                                    <a
                                        href={getLink(MAP_WEB_DOMAIN.SUBMISSION, comment?.submission?.submissionId, "_blank")}
                                        onClick={e => {
                                            e.preventDefault();
                                        }}
                                        className="finter-body-2"
                                    >
                                        {t("new.send_post")}
                                    </a>
                                    <ChevronRightIcon className="w-5 h-5" />
                                </h3>
                            )}
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default CommentActivity;
