import { IAuthor } from "./author";
import { ICategory } from "./category";
import { IMetaSEO } from "./metaseo";
import { ITag } from "./tag";

export interface IPost {
    id: string;
    title: string;
    slug: string;
    thumbUrl: string;
    thumbVideo?: string;
    thumbType: string;
    author: IAuthor;
    figure: IAuthor;
    tsPublished: number;
    tsUpdated: number;
    tsCurrent: number;
    description: string;
    bookmark: boolean;
    destination: string;
    categories: ICategory[];
    meta?: IMetaSEO;
    commentCounter?: number;
}

export interface IPostDetail {
    id: string;
    title: string;
    categories: ICategory[];
    tags: ITag[];
    slug: string;
    layout: ILayout;
    author: IAuthor;
    created_at: string;
    tsPublished: number;
    tsCreated: number;
    tsUpdated: number;
    description: string;
    commentCounter: number;
    totalCommentCounter: number;
    thumbUrl: string;
    meta?: IMetaSEO;
    sessions: {
        tag: IPost[];
        category: IPost[];
        author: IPost[];
    };
}

export interface IPostSession {
    tag?: IPost[];
    category?: IPost[];
    author?: IPost[];
}

export interface ILayout {
    content: string;
}
