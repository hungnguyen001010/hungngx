import { GetAllFigureResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getListAwardClient = async (type: string) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetAllFigureResponse>(`/award?type=${type}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.figures) {
        return [];
    }
    return data.data.figures;
};
