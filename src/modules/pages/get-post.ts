import { GetPostDetailResponse } from "@/app/interfaces/api-response/api-response";
import { ListPostResponse } from "@/app/interfaces/api-response/api-success-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getPostBySlug = async (slug: string) => {
    const data = await getApiRequest<GetPostDetailResponse>("/page/" + slug, { vLang: await getLang() });
    console.log('data.data.docs[0]', JSON.stringify(data));

    if (!data || !data.success || data.error != 0 || !data.data || !data.data.newspage) {
        return null;
    }

    return data.data.newspage;
};

export const getPostByCategories = async (categories: string, limit: number = 10) => {
    limit = limit > 6 ? limit : 7;
    const data = await getApiRequest<ListPostResponse>(`/posts/?limit=${limit}&where[categories][in]=${categories}`, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.docs) {
        return [];
    }
    return data.data.docs;
};

export const getPostByTags = async (tags: string, limit: number = 10) => {
    limit = limit > 6 ? limit : 7;
    const data = await getApiRequest<ListPostResponse>(`/posts/?limit=${limit}&where[tags][in]=${tags}`, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.docs) {
        return [];
    }
    return data.data.docs;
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
