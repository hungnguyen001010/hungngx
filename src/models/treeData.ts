import { ICategory } from "./category";
import { IResource } from "./resource";

export interface ITreeData {
    category: ICategory;
    files: IResource[];
    children: ITreeData[];
}