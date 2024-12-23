import { GetListEventResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { deleteApiRequest, getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getEventsByDate = async (date: number, authorId: string, page: number, pageSize: number) => {
    const lang = await getLangClient();

    const data = await getApiRequest<GetListEventResponse>(`/event?inTs=${date}&authorId=${authorId}&page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listEvent) {
        return [];
    }
    return data.data.listEvent;
};

export const postFollowEvent = (eventId: string) => {
    return postApiRequest<RelationResponse>(`/event/follow/${eventId}`);
};

export const postUnfollowEvent = (eventId: string) => {
    return postApiRequest<RelationResponse>(`/event/unfollow/${eventId}`);
};
