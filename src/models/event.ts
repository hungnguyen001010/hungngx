import { IAuthor } from './author';
import { ICategory } from './category';
import { IMetaSEO } from './metaseo';
import { ITag } from './tag';

export interface IEvent {
  eventId: string;
  title: string;
  slug: string;
  thumbUrl: string;
  author: IAuthor;
  tsPublished: string;
  tsUpdated: number;
  tsStart: number;
  tsEnd: number;
  location: string;
  linkGoogleMap: string;
  content: string;
  followerCount: number;
  followed: boolean;
}

export interface IEventDetail {
  eventId: string;
  title: string;
  slug: string;
  thumbUrl: string;
  author: IAuthor;
  tsPublished: string;
  tsUpdated: number;
  tsStart: number;
  tsEnd: number;
  description: string;
  location: string;
  address: string;
  linkGoogleMap: string;
  content: string;
  followerCount: number;
  followed: boolean;
  meta?: IMetaSEO;
}

export interface ILayout {
  content: string;
}
