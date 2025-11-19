import { IAuthor, IRelation } from "@/models/author";
import { IBookmark } from "@/models/bookmark";
import { ICategory } from "@/models/category";
import { IComment } from "@/models/comment";
import { IGroupCategory } from "@/models/destination";
import { IEvent, IEventDetail } from "@/models/event";
import { IHpvnEvent } from "@/models/hpvn";
import { IMetaSEO } from "@/models/metaseo";
import { IPageDetail } from "@/models/page";
import { IPost, IPostDetail, IPostSession } from "@/models/post";
import { IResource } from "@/models/resource";
import { ISeoSitemap } from "@/models/seo";
import { ISubmission } from "@/models/submission";
import { ITag } from "@/models/tag";
import { ITreeData } from "@/models/treeData";
import { IWebSetting } from "@/models/websetting";

export interface ApiResponse<T> {
    error: number;
    success: boolean;
    data?: T;
    message: string;
}

export interface GetLoginInfoResponse {
    user: IAuthor;
    token: string;
}

export interface GetUserInfoResponse {
    user: IAuthor;
}

export interface GetAuthorResponse {
    author: IAuthor;
}

export interface GetListAuthorResponse {
    listAccount: IAuthor[];
    total: number;
}

export interface GetListAuthorResponse {
    users: IAuthor[];
}

export interface GetListTopOrganizationResponse {
    topOrganization: IAuthor[];
}

export interface GetListTopDestinationResponse {
    topDestination: IAuthor[];
}

export interface GetListTopFigureResponse {
    topFigure: IAuthor[];
}

export type GetCategoryResponse = {
    category: ICategory;
};

export type GetListCategoryResponse = {
    listCategory: ICategory[];
};

export type GetTagResponse = {
    tag: ITag;
};

export type GetListTagResponse = {
    listTag: ITag[];
};

export interface GetListPostResponse {
    listNewsPage?: IPost[];
    total?: number;
    tag?: ITag;
    category?: ICategory;
    categoriesChild?: ICategory[];
}

export interface GetPostDetailResponse {
    newspage: IPostDetail;
}

export interface GetPostSessionDetailResponse {
    sessions: IPostSession;
}

export interface GetPageDetailResponse {
    newspage: IPageDetail;
}

export interface GetSeoSiteMapResponse {
    sitemap: ISeoSitemap;
}

export interface GetTopEventResponse {
    topEvent: IEvent[];
}

export interface GetAllFigureResponse {
    figures: IAuthor[];
}

export interface GetListEventResponse {
    listEvent: IEvent[];
}

export interface GetEventResponse {
    event: IEventDetail;
}

export interface RelationResponse {
    relation: IRelation;
}

export interface GetSettingResponse {
    setting: IWebSetting;
}

export interface GetAllSettingResponse {
    setting: IWebSetting;
}

export interface GetPageSEOResponse {
    pageSEO: Record<string, IMetaSEO>;
}

export type PostResourceResponse = {
    resource: IResource;
};

export type GetListSubmissionResponse = {
    submission: ISubmission[];
};

export type GetSubmissionResponse = {
    submission: ISubmission;
};

export type PostSubmissionResponse = {
    submission: ISubmission;
};

export type ListCommentResponse = {
    comments: IComment[];
    listComment: IComment[];
    totalComment: number;
};

export type PostCommentResponse = {
    comment: IComment;
};

export type GetHpvnHomeResponse = {
    happyEvents: IHpvnEvent[];
};

export type GetHpvnDetailResponse = {
    happyEvent: IHpvnEvent;
};

export type GetHpvnOutstandResponse = {
    outstands: ISubmission[];
};

export type PostBookmarkResponse = {
    bookmarkEvent: IBookmark;
};

export type GetBookmarkResponse = {
    bookmarkEvent: IBookmark;
    bookmarked: boolean;
};

export type GetDestinationResponse = {
    destination: IAuthor;
    category: ICategory;
    listGroupCategory?: IGroupCategory[];
};

export type GetListTreeDataResponse = {
    listData: ITreeData[];
};
