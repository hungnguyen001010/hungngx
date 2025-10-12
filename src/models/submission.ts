import { IAuthor } from "./author";
import { IResource } from "./resource";

export interface ISubmissionSearch {
    location: string;
    type: string;
    sort: string;
    order: string;
    text: string;
    eventId: string;
    reason?: string;
    random?: number;
    home?: number;
    authorId?: string | number;
}
export interface ISubmissionResourceData {
    resource?: IResource;
    thump?: IResource;
    desc?: string;
}

export interface ISubmissionResource {
    resourceId?: string;
    thumpId?: string;
    desc?: string;
}

export interface ISubmissionData {
    resourceIds?: string[];
    resources?: ISubmissionResource[];
}

export interface IHpvnEventDT {
    eventId: string;
    slug: string;
    title: string;
    name: string;
    running: boolean;
    tsStart: number;
    tsEnd: number;
    description: string;
    categoryId: string;
}

export interface ISubmission {
    submissionId: string;
    title: string;
    type: string;
    location: string;
    country: string;
    province: string;
    district: string;
    commune?: string;
    address?: string;
    orgType: string;
    data: ISubmissionData;
    tsPublished: number;
    tsUpdated: number;
    author: IAuthor;
    content: string;
    voted: boolean;
    eventId: string;
    event: IHpvnEventDT;
    voteCounter: number;
    commentCounter: number;
    sharedCounter: number;
    status?: "WAITING" | "PUBLISHED" | "REJECT";
}

export interface ISubmissionAdd {
    title: string;
    type: string;
    location: string;
    country: string;
    province: string;
    district: string;
    commune?: string;
    address?: string;
    orgType: string;
    data: ISubmissionData;
    content: string;
}
