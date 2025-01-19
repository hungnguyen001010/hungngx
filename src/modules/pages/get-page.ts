import { ListPageResponse } from "@/app/interfaces/api-response/api-success-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getPageBySlug = async (slug: string) => {
    const data = await getApiRequest<ListPageResponse>("/pages/?where[slug][equals]=" + slug, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.docs || data.data.docs.length == 0 || !data.data.docs[0] || !data.data.docs[0].id) {
        return null;
    }
    return data.data.docs[0];
};


// export const getPostByCategory = async (categories: string) => {
//     const data = await getApiRequest<ListPostResponse>("/posts/?categories=" + categories);

//     if (!data || !data.success || !data.data || !data.data.docs) {
//         return [];
//     }
//     return data.data.docs;
// };
