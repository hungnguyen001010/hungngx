import { ISubmission } from "./submission";

export interface ICollection {
    id: any;
    name: string;
    description?: string;
    thumbnail?: string;
    totalSubmissions?: number;
    submissions: ISubmission[];
}
