import { GetAllFigureResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getListAwardClient = async (type: string, eventId: string) => {
    const lang = getLangClient();
    const data = await getApiRequest<any>(`/${eventId}/award?type=${type}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.figures) {
        return [];
    }
    return data.data;
};
