import { IAuthor } from "./author";
import { IPost } from "./post";

export interface IComment {
    commentId: string;
    textComment: string;
    author: IAuthor;
    tsCreated: number;
    tsUpdated: number;
    parentId: string;
    postId: string;
    replyCount: number;
    likeCount: number;
    status: string;
    liked: boolean;
    post: IPost;
    parent: IComment;
    comments: IComment[];
}
