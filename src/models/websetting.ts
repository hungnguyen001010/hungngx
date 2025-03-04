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
    openNewTab?: boolean;
    children?: ISidebar[];
}

export interface ISetting {
    "web-setting": IWebSetting;
    sidebar: ISidebar[];
    footer: IMenu[];
    menu: IMenu[];
}
