import { GetListTagResponse, GetTagResponse } from "@/app/interfaces/api-response/api-response";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getTagBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetTagResponse>("/tag/" + slug, {
        vLang: lang,
        next: {
            revalidate: DEFAULT_REVALIDATE,
            tags: ["all", "tag", "/tag-slug/" + slug],
        },
    });

    if (!data || !data.success || !data.data || !data.data.tag || !data.data.tag.tagId) {
        return null;
    }
    return data.data.tag;
};

export const getTagAll = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListTagResponse>("/tag?page=0&limit=10000", {
        vLang: lang,
        next: {
            revalidate: DEFAULT_REVALIDATE,
            tags: ["all", "tag", "tag-all"],
        },
    });

    if (!data || !data.success || !data.data || !data.data.listTag) {
        return [];
    }
    return data.data.listTag;
};
