import { GetListTagResponse, GetTagResponse } from "@/app/interfaces/api-response/api-response";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getTagBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetTagResponse>("/tag/" + slug, {
        vLang: lang,
        next: {
            revalidate: 300,
        },
    });

    if (!data || !data.success || !data.data || !data.data.tag || !data.data.tag.tagId) {
        return null;
    }
    return data.data.tag;
};

export const getTagAll = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetListTagResponse>("/tag?page=0&limit=2000", {
        vLang: lang,
        next: {
            revalidate: 3600,
        },
    });

    if (!data || !data.success || !data.data || !data.data.listTag) {
        return [];
    }
    return data.data.listTag;
};

export const getTagAllBySeq = async (seq: number, limit: number) => {
    if (seq <= 0 || limit <= 0 || limit > 2000) {
        return [];
    }
    const lang = await getLang();
    const seqTo = seq + limit;

    const data = await getApiRequest<GetListTagResponse>(`/tag?page=0&limit=${limit}&seqFrom=${seq}&seqTo=${seqTo}&sort=seq&order=desc`, {
        vLang: lang,
        next: {
            revalidate: 300,
        },
    });

    if (!data || !data.success || !data.data || !data.data.listTag) {
        return [];
    }
    return data.data.listTag;
};
