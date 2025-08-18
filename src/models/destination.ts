import { IAuthor } from "./author";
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
    destination: IAuthor;
    category: ICategory;
    listGroupCategory?: IGroupCategory[];
}

export interface IDestinationInfoItem {
    icon: React.ReactNode;
    label: string;
    value: string;
    hasDetail?: boolean;
}
