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
            revalidate: DEFAULT_REVALIDATE,
            tags: ["all", "category", "/category-slug/" + slug],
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
            revalidate: DEFAULT_REVALIDATE,
            tags: ["all", "category", "/category/" + id],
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
            revalidate: DEFAULT_REVALIDATE,
            tags: ["all", "category", "/category/" + categoryId],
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
            revalidate: DEFAULT_REVALIDATE,
            tags: ["all", "category", "category-tree"],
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
            revalidate: DEFAULT_REVALIDATE,
            tags: ["all", "category", "category-all"],
        },
    });

    if (!data || !data.success) {
        return [];
    }
    return data.data.listCategory;
};
