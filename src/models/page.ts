import { IAuthor } from "./author";
import { ICategory } from "./category";
import { IMetaSEO } from "./metaseo";
import { ITag } from "./tag";
import { ISidebar } from "./websetting";

export interface IPageSidebarSetting {
    type?: string;
    custom?: ISidebar;
    categoryId?: string;
}

export interface IPageSetting {
    sidebar?: IPageSidebarSetting;
}

export interface IPage {
    id: string;
    title: string;
    slug: string;
    thumbUrl: string;
    thumbVideo?: string;
    thumbType: string;
    tsUpdated: number;
    description: string;
    meta?: IMetaSEO;
    setting?: IPageSetting;
}

export interface IPageDetail {
    id: string;
    title: string;
    slug: string;
    layout: ILayout;
    tsPublished: number;
    tsCreated: number;
    tsUpdated: number;
    description: string;
    thumbUrl: string;
    meta?: IMetaSEO;
    setting?: IPageSetting;
}

export interface ILayout {
    content: string;
}
