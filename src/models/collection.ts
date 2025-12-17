import { ISubmission } from "./submission";

export interface ICollection {
    name: string;
    description?: string;
    thumbnail?: string;
    totalSubmissions?: number;
    submissions: ISubmission[];
}
