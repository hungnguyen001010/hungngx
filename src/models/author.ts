import { IMetaSEO } from "./metaseo";

export interface IRelation {
    followerCount: number;
    followingCount: number;
    followed: boolean;
}

export interface IUserDestinationInfo {
    vitri?: string | null
    dientich?: string | null
    khihau?: string | null
    ngaythanhlap?: string | null
    danso?: string | null
    dacdiemtunhien?: string | null
    donvihanhchinh?: string | null
    matdodanso?: string | null
    lichsuhinhthanh?: string | null
    gpddiaphuong?: string | null
    tnbq?: string | null
    cstd?: string | null
    parindex?: string | null
    pci?: string | null
    papi?: string | null
    pii?: string | null
    dti?: string | null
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
    banner?: string;
    info?: IUserDestinationInfo | null;
    meta?: IMetaSEO;
}

