import { ICategory } from "./category";

export interface IGroupCategoryItem {
    category: ICategory;
    thumbUrl?: string;
    thumbType?: string;
}

export interface IGroupCategory {
    title: string;
    children: IGroupCategoryItem[];
}

export interface IDestination {
    category: ICategory;
    listGroupCategory?: IGroupCategory[]
}
