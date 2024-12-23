import { IAuthor } from "./author";

export interface IBookmark {
    postId: string;
    type: string;
    user: IAuthor;
    timespam: number;
}
