import { GetListEventResponse, GetListPostResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";


export const getPostsByAuthor = async (authorName: string, page: number, pageSize: number) => {
    const lang = await getLangClient();

    const data = await getApiRequest<GetListPostResponse>(`/page/author/${authorName}?page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostsByCategory = async (cateogryId: string, page: number, pageSize: number) => {
    const lang = await getLangClient();

    const data = await getApiRequest<GetListPostResponse>(`/page/category/${cateogryId}?page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByWatcher = async (type: string, page: number, pageSize: number) => {
    const data = await getApiRequest<GetListPostResponse>(`/page/me/views?type=${type}&page=${page}&limit=${pageSize}`);
    if (!data || !data.success || !data.data) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByBookmark = async (type: string, page: number, pageSize: number) => {
    const data = await getApiRequest<GetListPostResponse>(`/page/me/bookmarks?type=${type}&page=${page}&limit=${pageSize}`);
    if (!data || !data.success || !data.data) {
        return [];
    }
    return data.data.listNewsPage;
};


export const getPostsByTag = async (tagId: string, page: number, pageSize: number) => {
    const lang = await getLangClient();

    const data = await getApiRequest<GetListPostResponse>(`/page/tag/${tagId}?page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

