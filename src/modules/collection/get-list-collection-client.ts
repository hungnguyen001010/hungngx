import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getListCollectionClient = async (type: string, eventId: string) => {
    const lang = getLangClient();
    const data = await getApiRequest<any>(`/happy/event/${eventId}/collections?type=${type}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.collections) {
        return [];
    }

    return data.data.collections;
};
