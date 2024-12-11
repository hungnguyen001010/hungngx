import { ListCategoryResponse } from "@/app/interfaces/api-response/api-success-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getCategoryBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<ListCategoryResponse>("/categories/?where[slug][equals]=" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.docs || data.data.docs.length == 0 || !data.data.docs[0] || !data.data.docs[0].id) {
        return null;
    }
    return data.data.docs[0];
};

