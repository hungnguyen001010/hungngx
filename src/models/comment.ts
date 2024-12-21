import { IAuthor } from "./author";

export interface IComment {
    commentId: string;
    textComment: string;
    author: IAuthor;
    tsUpdated: string;
    parentId: string;
    postId: string;
    replyCount: number;
    likeCount: number;
    liked: boolean;
    comments: IComment[];
}
