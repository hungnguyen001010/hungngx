import { WebDomainType } from "@/providers/types";

export type IStatus = "init" | "idle" | "loading" | "moreloading" | "morefailed" | "succeeded" | "failed" | "notfound";

export interface IResponseState<T> {
    status?: IStatus;
    message?: string;
    data?: T;
}

export interface IMenuSidebar {
    name: string;
    value: string;
    domain?: WebDomainType;
    target?: "_self" | "_blank" | "_router";
    children?: IMenuSidebar[];
    active?: boolean;
}
