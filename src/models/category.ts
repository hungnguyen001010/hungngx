import { IMetaSEO } from "./metaseo";

export interface ICategory {
    categoryId: string;
    label: string;
    slug: string;
    parentCategoryId: number;
    orderId: number;
    referenceType: string;
    thumbUrl: string;
    description: string;
    meta: IMetaSEO;
    tsUpdated: number;
    parent: ICategory;
}
