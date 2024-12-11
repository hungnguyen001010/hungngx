
export interface User {
    id: string;
    name?: string | null;
    firstName?: string | null;
    email: string;
    password?: string | null;
}

export interface UserInfo {
    id: string;
    name?: string | null;
    firstName?: string | null;
    email: string;
    password?: string | null;
}
//
export interface ObjectType {
    createdAt: string
    updatedAt: string
}
export interface ObjectIdType extends ObjectType {
    id: string;
}

export interface ImageType extends ObjectIdType {
    url: string;
    alt: string;
}

export interface UserInfoType extends ObjectIdType {
    name?: string | null;
    firstName?: string | null;
    email: string;
    password?: string | null;
    photo?: ImageType;
    coverPhoto?: ImageType;

}


//Menu
export interface MenuLinkType {
    type: string;
    url: string;
    label?: string;
}

export interface MenuType {
    id: string;
    label: string;
    link: MenuLinkType;
    enableDirectLink: boolean;
    descriptionLinks: MenuLinkType[];
    navItems: [];
}

export interface MenuUpdateType {
    label: string;
    link: MenuLinkType;
    enableDirectLink: boolean;
    descriptionLinks: MenuLinkType[];
    navItems: [];
}

export interface MenuAddType {
    label: string;
    link: MenuLinkType;
    enableDirectLink: boolean;
    descriptionLinks: MenuLinkType[];
    navItems: [];
}


// Category

export interface CategoryType extends ObjectIdType {
    title: string;
    slug: string;
    link?: string | null;
    breadcrumbs?: CategoryType[] | null;
    parent?: CategoryType | null;
}

export interface CategoryUpdateType {
    title: string;
    slug: string;
    parent: string;
}

export interface AddCategoryType {
    title: string;
    slug: string;
    parent?: CategoryType | null;

}
// Tag
export interface TagType extends ObjectIdType {
    title: string;
    slug: string;
}

// Layout
export interface LayoutType extends ObjectIdType {
    filename?: string;
    content: any;
}

export interface LayoutPageType extends ObjectIdType {
    blockType: string;
    limit: number;
    layoutBy: any;
}
// Media
export interface MediaType extends ObjectIdType {
    filename: string;
    mimeType: string;
    url: string;
    alt: string;
}
export interface AddMediaType {
    filename: string;
    type: string;
    alt: string;
}
//

// Content
export interface RichTextType {
    children: RichTextType[];
    type: string;
    url: string;
    text: string;
    value: MediaType;
}

export interface BlogContentType {
    richText: RichTextType[];

}

export interface ContentType {
    id: string;
    blockType: string;
    blogContentFields: BlogContentType;
}

// Post

export interface PostMetaType {
    title: string;
    image: MediaType;
    description: string;
}

export interface PostType extends ObjectIdType {
    title: string;
    slug: string;
    image: MediaType;
    layout: LayoutType;
    tags: TagType[];
    categories: CategoryType[];
    authors: UserInfoType[];
    publishedOn: string;
    _status: string;
    excerpt: RichTextType[];
    content: ContentType[];
    meta?: PostMetaType;

}

export interface PageType extends ObjectIdType {
    title: string;
    slug: string;
    image: MediaType;
    layout: LayoutPageType[];
    categories: CategoryType[];
    authors: UserInfoType[];
    publishedOn: string;
    _status: string;
    excerpt: RichTextType[];
    content: ContentType[];
    meta?: PostMetaType;

}

export interface EventType extends ObjectIdType {
    title: string;
    slug: string;
    image: MediaType;
    layout: LayoutType;
    tags: TagType[];
    categories: CategoryType[];
    authors: UserInfoType[];
    publishedOn: string;
    _status: string;
    excerpt: RichTextType[];
    content: ContentType[];
    meta?: PostMetaType;

}


export interface PostUpdateType {
    title: string;
    slug: string;
}

export interface AddPostType {
    title: string;
    slug: string;
}


export interface InteractionRelationType {
    relationTo: string;
    value: string;
}

export interface InteractionType extends ObjectIdType {
    collectionBy: string;
    populateBy: string;
    user: string;
    doc: InteractionRelationType;
}