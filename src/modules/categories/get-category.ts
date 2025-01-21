import { GetCategoryResponse, GetListCategoryResponse, GetListTreeDataResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getCategoryBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetCategoryResponse>("/category/" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.category || !data.data.category.categoryId) {
        return null;
    }
    return data.data.category;
};

export const getCategoryTreeData = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListTreeDataResponse>("/category/treeData", { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.listData) {
        return [];
    }
    return data.data.listData;
};

export const getCategoryAll = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListCategoryResponse>("/category?page=0&limit=1000", { vLang: lang });

    if (!data || !data.success) {
        return [];
    }
    return data.data.listCategory;
};

