import { GetTagResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getTagBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetTagResponse>("/tag/" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.tag || !data.data.tag.tagId) {
        return null;
    }
    return data.data.tag;
};

