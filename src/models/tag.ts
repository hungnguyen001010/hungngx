import { IMetaSEO } from "./metaseo";

export interface ITag {
    tagId: string;
    label: string;
    slug: string;
    thumbUrl: string;
    description: string;
    tsUpdated: number;
    meta: IMetaSEO;
}
