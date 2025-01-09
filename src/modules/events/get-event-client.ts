import { GetEventResponse, GetListEventResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { deleteApiRequest, getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getEventsByDate = async (date: number, authorId: number, location: string, page: number, pageSize: number) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetListEventResponse>(`/event?inTs=${date}&authorId=${authorId}&location=${location}&page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listEvent) {
        return [];
    }
    return data.data.listEvent;
};

export const getEventBySlug = async (slug: string) => {
    const lang = getLangClient();
    return getApiRequest<GetEventResponse>(`/event/${slug}`, { vLang: lang });
};

export const postFollowEvent = (eventId: string) => {
    return postApiRequest<RelationResponse>(`/event/follow/${eventId}`);
};

export const postUnfollowEvent = (eventId: string) => {
    return postApiRequest<RelationResponse>(`/event/unfollow/${eventId}`);
};

export const getEventsByBookmark = async (type: string, page: number, pageSize: number) => {
    const data = await getApiRequest<GetListEventResponse>(`/event/me/bookmarks?type=${type}&page=${page}&limit=${pageSize}`);
    if (!data || !data.success || !data.data) {
        return [];
    }
    return data.data.listEvent;
};
