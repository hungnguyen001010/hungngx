import { IMetaSEO } from "./metaseo";
import { IPageSetting } from "./websetting";

export interface ITag {
    tagId: string;
    label: string;
    slug: string;
    thumbUrl: string;
    description: string;
    tsUpdated: number;
    meta: IMetaSEO;
    setting?: IPageSetting;
}
