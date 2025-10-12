import { GetEventResponse, GetListEventResponse, GetTopEventResponse } from "@/app/interfaces/api-response/api-response";
import { ListEventResponse } from "@/app/interfaces/api-response/api-success-response";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getEventBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetEventResponse>("/event/" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.event || !data.data.event.eventId) {
        return null;
    }
    return data.data.event;
};

export const getEventTops = async () => {
    const lang = await getLang();

    const data = await getApiRequest<GetTopEventResponse>("/event/top-event/30d", {
        vLang: lang,
        next: {
            revalidate: DEFAULT_REVALIDATE,
        },
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.topEvent) {
        return [];
    }
    return data.data.topEvent;
};

export const getEvents = async (date?: string) => {
    const lang = await getLang();

    const data = await getApiRequest<GetListEventResponse>("/event", { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listEvent) {
        return [];
    }
    return data.data.listEvent;
};
