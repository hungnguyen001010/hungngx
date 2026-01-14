import { CategoryType, EventType, IMenu, InteractionType, PageType, PostType, UserInfoType } from "../types";

export interface ApiSuccessResponse<T> {
    error: 0;
    success: true;
    data: T;
    message?: string;
}

export interface DeleteResponse {
    docs?: any[];
    errors?: string[];
    message?: string;
}

export interface MenuListResponse {
    error: number;
    menu: IMenu[];
}

export interface FooterListResponse {
    error: number;
    footer: IMenu[];
}

export interface GetUserInfoResponse {
    user: UserInfoType;
    token: string;
}

export type ListCategoryResponse = {
    docs: CategoryType[];
};
export type ListUserResponse = {
    docs: UserInfoType[];
};

export type ListPostResponse = {
    docs: PostType[];
};

export type ListPageResponse = {
    docs: PageType[];
};

export type ListEventResponse = {
    docs: EventType[];
};
export type InteractionTypeResponse = {
    docs: InteractionType[];
};
