import { GetEventResponse, GetListEventResponse, GetTopEventResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { deleteApiRequest, getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getEventsByDate = async (date: number, authorId: number, location: string, page: number, pageSize: number) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetListEventResponse>(`/event?inTs=${date}&authorId=${authorId}&location=${location}&page=${page}&limit=${pageSize}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listEvent) {
        return [];
    }
    return data.data.listEvent;
};

export const getEventTops = async () => {
    const lang = getLangClient();

    const data = await getApiRequest<GetTopEventResponse>("/event/top-event/30d", { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.topEvent) {
        return [];
    }
    return data.data.topEvent;
};

export const getEventBySlug = async (slug: string) => {
    return getApiRequest<GetEventResponse>(`/event/${slug}`, { vLang: getLangClient() });
};

export const postFollowEvent = (eventId: string) => {
    return postApiRequest<RelationResponse>(`/action/follow/follow/${eventId}`, { action: true, cache: "no-cache" });
};

export const postUnfollowEvent = (eventId: string) => {
    return postApiRequest<RelationResponse>(`/action/follow/unfollow/${eventId}`, { action: true, cache: "no-cache" });
};

export const getEventsByBookmark = async (page: number, pageSize: number) => {
    const data = await getApiRequest<GetListEventResponse>(`/event/me?page=${page}&limit=${pageSize}`, { vLang: getLangClient() });
    if (!data || !data.success || !data.data) {
        return [];
    }
    return data.data.listEvent;
};
