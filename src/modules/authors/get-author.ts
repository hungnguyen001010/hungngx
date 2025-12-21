import {
    GetAllFigureResponse,
    GetAuthorResponse,
    GetListAuthorResponse,
    GetListTopDestinationResponse,
    GetListTopFigureResponse,
    GetListTopOrganizationResponse,
} from "@/app/interfaces/api-response/api-response";
import { ListEventResponse, ListUserResponse } from "@/app/interfaces/api-response/api-success-response";
import { UserInfoType } from "@/app/interfaces/types";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { IAuthor } from "@/models/author";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getAuthorById = async (id: string) => {
    const lang = await getLang();

    const data = await getApiRequest<any>("/user/multi?id=" + id, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data[id]) {
        return null;
    }
    return data.data[id];
};

export const getAuthorByUsername = async (username: string) => {
    const lang = getLang();

    const data = await getApiRequest<GetAuthorResponse>(`/user/author/${username}`, {
        vLang: lang,
        next: {
            revalidate: DEFAULT_REVALIDATE,
        },
    });

    if (!data || !data.success || !data.data) {
        return null;
    }
    return data.data.author;
};

export const getAuthorFigureByUsername = async (username: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetAuthorResponse>(`/user/figure/${username}`, { vLang: lang });

    if (!data || !data.success || !data.data) {
        return null;
    }
    return data.data.author;
};

export const getTopOrganization = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListTopOrganizationResponse>(`/user/top-organization`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.topOrganization) {
        return [];
    }
    return data.data.topOrganization;
};

export const getTopDestination = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListTopDestinationResponse>(`/user/top-destination`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.topDestination) {
        return [];
    }
    return data.data.topDestination;
};

export const getTopFigure = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListTopFigureResponse>(`/user/top-figure`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.topFigure) {
        return [];
    }
    return data.data.topFigure;
};

export const getAuthorAllSitemap = async (accountType: number) => {
    const lang = await getLang();

    const data = await getApiRequest<GetListAuthorResponse>(`/user/list/sitemap?accountType=${accountType}`, { vLang: lang });

    if (!data || !data.success || !data.data) {
        return {
            listAccount: [] as IAuthor[],
            total: 0,
        };
    }
    return data.data;
};

export const getAllFigure = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetAllFigureResponse>(`/account/figure/list`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.figures) {
        return [];
    }
    return data.data.figures;
};
