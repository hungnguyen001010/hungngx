import {
    GetBookmarkResponse,
    ListCommentResponse,
    PostBookmarkResponse,
    PostCommentResponse,
    RelationResponse,
} from "@/app/interfaces/api-response/api-response";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";

// export const getCommentByPostId = async (postId: string, type: string) => {
//     const data = await getApiRequest<ListCommentResponse>(`/comment/list?postId=${postId}&type=${type}`);

//     if (!data || !data.success || !data.data) {
//         return null;
//     }
//     return data.data;
// };

export const getBookmarkByPostId = async (postId: string, type: string) => {
    const data = await getApiRequest<GetBookmarkResponse>(`/bookmark/detail/${postId}?type=${type}`);
    if (!data || !data.success || !data.data) {
        return false;
    }
    return data.data.bookmarked;
};

export const addBookmarkByPostId = async (eventId: string, type: string) => {
    const data = await postApiRequest<PostBookmarkResponse>(`/action/bookmark/add/${eventId}?type=${type}`, { action: true, cache: "no-cache" });

    if (!data || !data.success || !data.data || !data.data.bookmarkEvent) {
        return null;
    }
    return data.data.bookmarkEvent;
};

export const deleteBookmarkByPostId = async (eventId: string, type: string) => {
    const data = await postApiRequest<PostBookmarkResponse>(`/action/bookmark/delete/${eventId}?type=${type}`, { action: true, cache: "no-cache" });

    if (!data || !data.success || !data.data || !data.data.bookmarkEvent) {
        return null;
    }
    return data.data.bookmarkEvent;
};
