import { ISubmission } from "./submission";

export interface IAward {
    name: string;
    list: string[];
    submissions: ISubmission[];
}
