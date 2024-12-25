import { IAuthor } from "./author";
import { IPost } from "./post";

export interface IComment {
    commentId: string;
    textComment: string;
    author: IAuthor;
    tsUpdated: number;
    parentId: string;
    postId: string;
    replyCount: number;
    likeCount: number;
    liked: boolean;
    post: IPost;
    parent: IComment;
    comments: IComment[];
}
