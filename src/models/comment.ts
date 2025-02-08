import { IAuthor } from "./author";
import { IEvent } from "./event";
import { IPost } from "./post";
import { ISubmission } from "./submission";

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
    type: string;
    post: IPost;
    event: IEvent;
    submission: ISubmission
    parent: IComment;
    comments: IComment[];
}
