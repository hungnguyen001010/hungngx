import { IMenu } from "@/app/interfaces/types";

export interface IWebSetting {
    lang_default: string;
    heroEvents: string[];
    footerEvents: string[];
}
export interface ISidebar {
    sidebarId: string;
    label: string;
    linkUrl: string;
    domain?: string;
    parentSidebarId: string;
    active?: boolean;
    openNewTab?: boolean;
    children?: ISidebar[];
}

export interface ISetting {
    "web-setting": IWebSetting;
    sidebar: ISidebar[];
    footer: IMenu[];
    menu: IMenu[];
}

export interface IPageSidebarSetting {
    type?: string;
    custom?: ISidebar;
    categoryId?: string;
}

export interface IPageSetting {
    sidebar?: IPageSidebarSetting;
}
