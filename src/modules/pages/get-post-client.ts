import { GetListEventResponse, GetListPostResponse, GetPostDetailResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getPostsByAuthor = async (authorName: string, page: number, pageSize: number) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetListPostResponse>(`/page/author/${authorName}?page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return null;
    }
    return data.data;
};

export const getPostsByFigure = async (userId: number, page: number, pageSize: number) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetListPostResponse>(`/page/figure/${userId}?page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return null;
    }
    return data.data;
};

export const getPostsByCategory = async (cateogryId: string, type: number, page: number, pageSize: number, destinationId?: string, child?: number) => {
    const lang = getLangClient();

    let param = "";

    if (child !== undefined) {
        param += "&child=" + child;
    }

    if (destinationId !== undefined && destinationId !== null) {
        param += "&destinationId=" + destinationId;
    }

    const data = await getApiRequest<GetListPostResponse>(`/page/category/${cateogryId}?type=${type}&page=${page}&limit=${pageSize}${param}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};
export const getPostsByCategorys = async (cateogryIds: string[], type: number, page: number, pageSize: number) => {
    const lang = getLangClient();
    const ids = cateogryIds.map(value => `id=${value}`).join("&");

    const data = await getApiRequest<GetListPostResponse>(`/page/category/multi?${ids}&type=${type}&page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostsByCategoryType = async (cateogryType: string, type: number, page: number, pageSize: number) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetListPostResponse>(`/page/category/type/${cateogryType}?type=${type}&page=${page}&limit=${pageSize}`, { vLang: lang });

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
    const lang = getLangClient();

    const data = await getApiRequest<GetListPostResponse>(`/page/tag/${tagId}?page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostsBySearchText = async (search: string, time: string, category: string, thumbType: string, page: number, pageSize: number) => {
    const lang = getLangClient();

    if (thumbType && thumbType.length > 0 && thumbType != "VIDEO" && thumbType != "IMAGE") {
        thumbType = "";
    }

    const data = await getApiRequest<GetListPostResponse>(
        `/page/search/search-text?text=${encodeURIComponent(search)}&time=${time}&category=${category}&page=${page}&limit=${pageSize}`,
        { vLang: lang },
    );

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostBySlug = async (slug: string) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetPostDetailResponse>("/page/" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.newspage) {
        return null;
    }
    return data.data.newspage;
};

export const setViewPostById = async (id: string) => {
    const data = await getApiRequest<GetPostDetailResponse>("/action/page/view/" + id, {
        action: true,
        cache: "no-cache",
    });

    if (!data || !data.success) {
        return false;
    }
    return true;
};

export const getListPostsByCategory = async (cateogryId: string, page: number, pageSize: number, child?: number) => {
    const lang = getLangClient();

    let param = "";

    if (child !== undefined) {
        param += "&child=" + child;
    }

    const data = await getApiRequest<GetListPostResponse>(`/page/category/${cateogryId}?page=${page}&limit=${pageSize}${param}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};
