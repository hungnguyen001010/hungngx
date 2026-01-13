import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getListCollectionClient = async (eventId: string) => {
    const lang = getLangClient();
    const data = await getApiRequest<any>(`/happy/exhibition?eventId=${eventId}&page=0&limit=100`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.exhibitions) {
        return [];
    }

    return data.data.exhibitions;
};

export const getListSubmissionByCollectionClient = async (collectionId: string, type: string, page: number, limit: number) => {
    const lang = getLangClient();
    const data = await getApiRequest<any>(`/happy/exhibition/${collectionId}/submissions?type=${type}&page=${page}&limit=${limit}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.submissions) {
        return [];
    }

    return data.data.submissions;
};
