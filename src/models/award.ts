import { ISubmission } from "./submission";

export interface IAward {
    name: string;
    list: string[];
    rank?: number;
    submissions: ISubmission[];
}
