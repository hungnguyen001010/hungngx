import { GetListEventResponse } from "@/app/interfaces/api-response/api-response";
import { ListEventResponse } from "@/app/interfaces/api-response/api-success-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getEventBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<ListEventResponse>("/events/?where[slug][equals]=" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.docs || data.data.docs.length == 0 || !data.data.docs[0] || !data.data.docs[0].id) {
        return null;
    }
    return data.data.docs[0];
};

export const getEvents = async (date?: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetListEventResponse>("/events", { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listEvent) {
        return [];
    }
    return data.data.listEvent;
};

export const getEventsByAuthor = async (authorId: string) => {
    const lang = await getLang();

    const data = await getApiRequest<ListEventResponse>("/events?where%5Bor%5D%5B0%5D%5Band%5D%5B0%5D%5Bauthors%5D%5Bequals%5D%5B0%5D=" + authorId, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data || !data.data.docs) {
        return [];
    }
    return data.data.docs || [];
};
