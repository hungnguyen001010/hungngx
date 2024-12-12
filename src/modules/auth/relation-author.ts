import { GetLoginInfoResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";

export const fetchRelationInfoByAuthorId = (authorId: number) => {
    return getApiRequest<RelationResponse>(`/relation/info/${authorId}`);
};

export const postRelationFollowByAuthorId = (authorId: number) => {
    return postApiRequest<RelationResponse>(`/relation/follow/${authorId}`);
};


export const postRelationUnfollowByAuthorId = (authorId: number) => {
    return postApiRequest<RelationResponse>(`/relation/unfollow/${authorId}`);
};
