export type IStatus = "init" | "idle" | "loading" | "moreloading" | "morefailed" | "succeeded" | "failed" | "notfound";

export interface IResponseState<T> {
    status?: IStatus;
    message?: string;
    data?: T;
}

export interface IMenuSidebar {
    name: string;
    domain: string;
    value: string;
    children: IMenuSidebar[];
}
