import { ListCommentResponse, PostCommentResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";

export const getCommentByPostId = async (postId: string) => {
    const data = await getApiRequest<ListCommentResponse>(`/comment/list?postId=${postId}`);

    if (!data || !data.success || !data.data || !data.data.comments) {
        return [];
    }
    return data.data.comments;
};

export const addCommentByPostId = async (postId: string, textComment: string, parentId: string) => {
    const data = await postApiRequest<PostCommentResponse>(`/comment/add`, {
        body: {
            postId,
            textComment,
            parentId,
        },
    });

    if (!data || !data.success || !data.data || !data.data.comment) {
        return null;
    }
    return data.data.comment;
};

export const postLikeComments = (submissionId: string) => {
    return postApiRequest<RelationResponse>(`/comment/like/${submissionId}`);
};

export const postUnlikeComments = (submissionId: string) => {
    return postApiRequest<RelationResponse>(`/comment/unlike/${submissionId}`);
};
