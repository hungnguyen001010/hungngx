import { IAuthor } from "@/models/author";
import { IPostDetail } from "@/models/post";

export interface ApiResponse<T> {
    error: number;
    success: boolean;
    data?: T;
    message: string;
};

export interface GetUserInfoResponse {
    user: IAuthor;
}

export interface GetPostDetailResponse {
    newspage: IPostDetail;
}

