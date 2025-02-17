export type IStatus = "init" | "idle" | "loading" | "moreloading" | "morefailed" | "succeeded" | "failed" | "notfound";

export interface IResponseState<T> {
    status?: IStatus;
    message?: string;
    data?: T;
}
