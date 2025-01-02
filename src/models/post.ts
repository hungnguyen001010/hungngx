import { IAuthor } from './author';
import { ICategory } from './category';
import { ITag } from './tag';

export interface IPost {
  id: string;
  title: string;
  slug: string;
  thumbUrl: string;
  author: IAuthor;
  figure: IAuthor;
  tsPublished: number;
  tsUpdated: number;
  description: string;
  bookmark: boolean;
  destination: string;
}

export interface IPostDetail {
  id: string;
  title: string;
  categories: ICategory[];
  tags: ITag[];
  slug: string;
  layout: ILayout;
  author: IAuthor;
  created_at: string;
  tsPublished: number;
  tsUpdated: number;
  description: string;
  commentCounter: number;
}

export interface ILayout {
  content: string;
}
