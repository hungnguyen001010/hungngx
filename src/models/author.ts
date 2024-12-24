export interface IRelation {
    followerCount: number;
    followingCount: number;
    followed: boolean;
}


export interface IAuthor {
    userId: number;
    authorId: number;
    displayName: string;
    slug: string;
    userName: string;
    avatar?: string;
    avatarUrl: string;
    job?: string;
}

