import { ISubmission } from "./submission";

export interface IHappyEventAwards {
    grand?: ISubmission[];
    first?: ISubmission[];
    second?: ISubmission[];
    third?: ISubmission[];
    consolation?: ISubmission[];
}

export interface IHpvnEvent {
    eventId: string;
    slug: string;
    title: string;
    name: string;
    running: boolean;
    tsStart: number;
    tsEnd: number;
    categoryId: string;
    outstands?: ISubmission[];
    awards?: IHappyEventAwards;
    content: string;
}
