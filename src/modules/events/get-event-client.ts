import { GetListEventResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";


export const getEventsByDate = async (date: string, page: number, pageSize: number) => {
    const lang = await getLangClient();

    const data = await getApiRequest<GetListEventResponse>(`/event?date=${date}&page=${page}&limit=${pageSize}`, { vLang: lang });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.listEvent) {
        return [];
    }
    return data.data.listEvent;
};
