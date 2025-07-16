import { ListCommentResponse, PostCommentResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";

export const getCommentByMe = async (page: number, pageSize: number) => {
    const data = await getApiRequest<ListCommentResponse>(`/comment/me?page=${page}&limit=${pageSize}`);

    if (!data || !data.success || !data.data) {
        return null;
    }
    return data.data;
};

export const getCommentByPostId = async (postId: string, type: string) => {
    const data = await getApiRequest<ListCommentResponse>(`/comment/list?postId=${postId}&type=${type}&status=APPROVE`);

    if (!data || !data.success || !data.data) {
        return null;
    }
    return data.data;
};

export const addCommentByPostId = async (postId: string, type: string, textComment: string, parentId: string) => {
    const data = await postApiRequest<PostCommentResponse>(`/action/comment/add`, {
        body: {
            postId,
            type,
            textComment,
            parentId,
        },
        action: true,
        cache: "no-cache",
    });

    if (!data || !data.success || !data.data || !data.data.comment) {
        return null;
    }
    return data.data.comment;
};

export const postLikeComments = (submissionId: string) => {
    return postApiRequest<RelationResponse>(`/action/comment/like/${submissionId}`, { action: true, cache: "no-cache" });
};

export const postUnlikeComments = (submissionId: string) => {
    return postApiRequest<RelationResponse>(`/action/comment/unlike/${submissionId}`, { action: true, cache: "no-cache" });
};
