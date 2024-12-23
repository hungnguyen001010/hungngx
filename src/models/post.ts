import { IAuthor } from './author';
import { ICategory } from './category';
import { ITag } from './tag';

export interface IPost {
  id: number;
  title: string;
  slug: string;
  thumbUrl: string;
  author: IAuthor;
  tsPublished: string;
  tsUpdated: number;
  description: string;
}

export interface IPostDetail {
  id: number;
  title: string;
  categories: ICategory[];
  tags: ITag[];
  slug: string;
  layout: ILayout;
  author: IAuthor;
  created_at: string;
  tsUpdated: number;
  description: string;
  commentCounter: number;
}

export interface ILayout {
  content: string;
}
