import { IAuthor, IRelation } from "@/models/author";
import { IEventDetail } from "@/models/event";
import { IPostDetail } from "@/models/post";

export interface ApiResponse<T> {
    error: number;
    success: boolean;
    data?: T;
    message: string;
};

export interface GetLoginInfoResponse {
    user: IAuthor;
    token: string;
}


export interface GetUserInfoResponse {
    user: IAuthor;
}

export interface GetPostDetailResponse {
    newspage: IPostDetail;
}

export interface GetListEventResponse {
    listEvent: IEventDetail[];
}
export interface GetEventResponse {
    event: IEventDetail;
}

export interface RelationResponse {
    relation: IRelation;
}
