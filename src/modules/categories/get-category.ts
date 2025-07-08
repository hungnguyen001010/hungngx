import { GetCategoryResponse, GetListCategoryResponse, GetListTreeDataResponse } from "@/app/interfaces/api-response/api-response";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { ICategory } from "@/models/category";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getCategoryBySlug = async (slug: string) => {
    if (!slug) {
        return null;
    }
    const lang = getLang();

    const data = await getApiRequest<GetCategoryResponse>("/category/" + slug, {
        vLang: lang,
        next: {
            revalidate: 300,
        },
    });

    if (!data || !data.success || !data.data || !data.data.category || !data.data.category.categoryId) {
        return null;
    }
    return data.data.category;
};

export const getCategoryById = async (id: string) => {
    if (!id) {
        return null;
    }
    const lang = getLang();

    const data = await getApiRequest<GetCategoryResponse>("/category/id/" + id, {
        vLang: lang,
        next: {
            revalidate: 300,
        },
    });

    if (!data || !data.success || !data.data || !data.data.category || !data.data.category.categoryId) {
        return null;
    }
    return data.data.category;
};

export const getCategoryChildByParentId = async (categoryId: string) => {
    if (!categoryId) {
        return [];
    }
    const lang = await getLang();

    const data = await getApiRequest<ICategory[]>("/category/child?parentCategoryId=" + categoryId, {
        vLang: lang,
        next: {
            revalidate: 300,
        },
    });

    if (!data || !data.success || !data.data) {
        return [];
    }
    return data.data;
};

export const getCategoryTreeData = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListTreeDataResponse>("/category/treeData", {
        vLang: lang,
        next: {
            revalidate: 24 * 3600,
        },
    });

    if (!data || !data.success || !data.data || !data.data.listData) {
        return [];
    }
    return data.data.listData;
};

export const getCategoryAll = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListCategoryResponse>("/category?page=0&limit=1000", {
        vLang: lang,
        next: {
            revalidate: 3600,
        },
    });

    if (!data || !data.success) {
        return [];
    }
    return data.data.listCategory;
};

export const getCategoryAllBySeq = async (seq: number, limit: number) => {
    if (seq <= 0 || limit <= 0 || limit > 2000) {
        return [];
    }
    const lang = await getLang();
    const seqTo = seq + limit;

    const data = await getApiRequest<GetListCategoryResponse>(`/category?page=0&limit=${limit}&seqFrom=${seq}&seqTo=${seqTo}&sort=seq&order=asc`, {
        vLang: lang,
        next: {
            revalidate: 3600,
        },
    });

    if (!data || !data.success) {
        return [];
    }
    return data.data.listCategory;
};
