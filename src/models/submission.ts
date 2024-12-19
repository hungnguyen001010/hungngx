import { IAuthor } from "./author";

export interface ISubmissionData {
    resourceIds: string[]
}

export interface ISubmission {
    submissionId: string;
    title: string;
    type: string;
    location: string;
    orgType: string;
    data: ISubmissionData;
    author: IAuthor;
    content: string;
}

export interface ISubmissionAdd {
    title: string;
    type: string;
    location: string;
    orgType: string;
    data: ISubmissionData;
    content: string;
}