import { GetListPostResponse, GetPostDetailResponse, GetPostSessionDetailResponse } from "@/app/interfaces/api-response/api-response";
import { ListPostResponse } from "@/app/interfaces/api-response/api-success-response";
import { IPostSession } from "@/models/post";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getPostBySlug = async (slug: string, isPreview?: string, sessions?: string[]) => {
    const sessionIds = (sessions || []).map(value => `sessions=${value}`).join("&");
    let isPreviewParam = isPreview == "true" ? `isPreview=${isPreview}` : "";
    if (isPreviewParam && sessionIds) {
        isPreviewParam = "&" + isPreviewParam;
    }
    const data = await getApiRequest<GetPostDetailResponse>("/page/" + slug + "?" + sessionIds + isPreviewParam, {
        vLang: await getLang(),
        noCache: isPreview && isPreview.length > 0 ? true : false,
        next: {
            revalidate: 1800,
        },
    });

    if (!data || !data.success || data.error != 0 || !data.data || !data.data.newspage) {
        return null;
    }

    return data.data.newspage;
};

export const getPostSessionByPostId = async (postId: string, isPreview?: string, sessions?: string[]) => {
    const sessionIds = (sessions || []).map(value => `sessions=${value}`).join("&");
    let isPreviewParam = isPreview == "true" ? `isPreview=${isPreview}` : "";
    if (isPreviewParam && sessionIds) {
        isPreviewParam = "&" + isPreviewParam;
    }
    const data = await getApiRequest<GetPostSessionDetailResponse>("/page/section/" + postId + "?" + sessionIds + isPreviewParam, {
        vLang: await getLang(),
        noCache: isPreview && isPreview.length > 0 ? true : false,
        next: {
            revalidate: 1800,
        },
    });

    if (!data || !data.success || data.error != 0 || !data.data || !data.data.sessions) {
        return {} as IPostSession;
    }

    return data.data.sessions;
};

export const getPostByCategory = async (cateogryId: string, limit: number = 500, child: number = 0) => {
    if (!cateogryId) {
        return [];
    }
    limit = limit < 500 ? limit : 500;
    const data = await getApiRequest<GetListPostResponse>(`/page/category/${cateogryId}?limit=${limit}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByCategoryAndChild = async (
    cateogryId: string,
    limit: number = 500,
    child: number = 0,
    tick: number = undefined,
): Promise<GetListPostResponse> => {
    if (!cateogryId) {
        return {} as GetListPostResponse;
    }
    limit = limit < 500 ? limit : 500;

    let param = "";

    if (tick !== undefined && tick !== null) {
        param = "&tick=" + tick;
    }

    const data = await getApiRequest<GetListPostResponse>(`/page/category/${cateogryId}?limit=${limit}&child=${child}${param}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return {} as GetListPostResponse;
    }
    return data.data;
};

export const getPostTopFigure = async (page: number, pageSize: number) => {
    const data = await getApiRequest<GetListPostResponse>(`/page/figure?page=${page}&limit=${pageSize}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByCategories = async (categories: string[], limit: number = 10, page: number = 0, notIds: string[] = null, tick: number = undefined) => {
    if (!categories || categories.length == 0) {
        return [];
    }

    let param = "";

    if (tick !== undefined && tick !== null) {
        param = "&tick=" + tick;
    }
    limit = limit < 48 ? limit : 48;
    const ids = categories.map(value => `id=${value}`).join("&");

    const paramNotIds = notIds && notIds.length > 0 ? "&" + notIds.map(value => `notIds=${value}`).join("&") : "";

    const data = await getApiRequest<GetListPostResponse>(`/page/category/multi?${ids}${paramNotIds}&page=${page}&limit=${limit}${param}`, {
        vLang: await getLang(),
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByTag = async (tagId: string, limit: number = 10) => {
    if (!tagId) {
        return [];
    }
    limit = limit < 48 ? limit : 48;
    const data = await getApiRequest<GetListPostResponse>(`/page/tag/${tagId}?limit=${limit}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByTagAndChild = async (tagId: string, limit: number = 10): Promise<GetListPostResponse> => {
    if (!tagId) {
        return {} as GetListPostResponse;
    }
    limit = limit < 48 ? limit : 48;
    const data = await getApiRequest<GetListPostResponse>(`/page/tag/${tagId}?limit=${limit}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return {} as GetListPostResponse;
    }
    return data.data;
};

export const getPostByTags = async (tags: string[], limit: number = 10, notIds: string[] = null) => {
    limit = limit < 48 ? limit : 48;
    const ids = tags.map(value => `id=${value}`).join("&");

    const paramNotIds = notIds && notIds.length > 0 ? "&" + notIds.map(value => `notIds=${value}`).join("&") : "";

    const data = await getApiRequest<GetListPostResponse>(`/page/tag/multi?${ids}${paramNotIds}&page=0&limit=${limit}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};
export const getPostByAuthor = async (author: string, limit: number = 10, notIds: string[] = null) => {
    limit = limit < 48 ? limit : 48;

    const paramNotIds = notIds && notIds.length > 0 ? "&" + notIds.map(value => `notIds=${value}`).join("&") : "";

    const data = await getApiRequest<GetListPostResponse>(`/page/author/${author}?page=0&limit=${limit}${paramNotIds}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByAuthorId = async (authorId: number, limit: number = 10, notIds: string[] = null) => {
    limit = limit < 48 ? limit : 48;
    const paramNotIds = notIds && notIds.length > 0 ? "&" + notIds.map(value => `notIds=${value}`).join("&") : "";

    const data = await getApiRequest<GetListPostResponse>(`/page/author/id/${authorId}?page=0&limit=${limit}${paramNotIds}`, { vLang: await getLang() });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostByUsers = async (users: string, limit: number = 10) => {
    limit = limit > 6 ? limit : 7;
    const data = await getApiRequest<ListPostResponse>(`/posts/?limit=${limit}&where[authors][in]=${users}`, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.docs) {
        return [];
    }
    return data.data.docs;
};

export const getPostByFigures = async (users: string, limit: number = 10) => {
    limit = limit > 6 ? limit : 7;
    const data = await getApiRequest<ListPostResponse>(`/posts/?limit=${limit}&where[figures][in]=${users}`, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.docs) {
        return [];
    }
    return data.data.docs;
};

export const getPostsByFigure = async (userId: number, page: number, pageSize: number) => {
    const data = await getApiRequest<GetListPostResponse>(`/page/figure/${userId}?page=${page}&limit=${pageSize}`, { vLang: getLang() });
    console.log("data", data);

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return [];
    }
    return data.data.listNewsPage;
};

export const getPostAll = async (
    page: number = 0,
    limit: number = 500,
    tsFrom: number = -1,
    tsTo: number = -1,
    cacheTime: number = 300,
    thumbType: string = "",
    sort: string = "tsUpdated",
) => {
    limit = limit < 5000 ? limit : 5000;
    let param = `page=${page}&limit=${limit}&sort=${sort}`;
    if (tsFrom > 0) {
        param = `${param}&tsUpdatedFrom=${tsFrom}`;
    }
    if (tsTo > 0) {
        param = `${param}&tsUpdatedTo=${tsTo}`;
    }
    if (thumbType) {
        param = `${param}&thumbType=${thumbType}`;
    }
    console.log("aram", param, tsFrom, tsTo);
    const data = await getApiRequest<GetListPostResponse>(`/page?${param}`, {
        vLang: await getLang(),
        cache: cacheTime <= 0 ? "no-cache" : undefined,
        noCache: cacheTime <= 0 ? true : false,
        next: {
            revalidate: cacheTime,
        },
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listNewsPage) {
        return {
            listNewsPage: [],
            total: 0,
        };
    }
    return data.data;
};
