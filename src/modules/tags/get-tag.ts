import { ListPostResponse } from "@/app/interfaces/api-response/api-success-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getTagBySlug = async (slug: string) => {
    const data = await getApiRequest<ListPostResponse>("/tags/?where[slug][equals]=" + slug, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.docs || data.data.docs.length == 0 || !data.data.docs[0] || !data.data.docs[0].id) {
        return null;
    }
    return data.data.docs[0];
};
