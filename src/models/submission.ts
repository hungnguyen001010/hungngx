import { IAuthor } from "./author";

export interface ISubmissionSearch {
    location: string;
    type: string;
    sort: string;
    order: string;
}

export interface ISubmissionData {
    resourceIds: string[];
}

export interface ISubmission {
    submissionId: string;
    title: string;
    type: string;
    location: string;
    orgType: string;
    data: ISubmissionData;
    tsPublished: number;
    author: IAuthor;
    content: string;
    voted: boolean;
    voterCounter: number;
    commentCounter: number;
    shareCounter: number;
}

export interface ISubmissionAdd {
    title: string;
    type: string;
    location: string;
    orgType: string;
    data: ISubmissionData;
    content: string;
}
