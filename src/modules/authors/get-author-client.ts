import { GetAllFigureResponse } from "@/app/interfaces/api-response/api-response";
import { getApiRequest } from "@/utils/make-api-request";
import { getLangClient } from "@/utils/vlang-client";

export const getAllFigureClient = async () => {
    const lang = getLangClient();

    const data = await getApiRequest<GetAllFigureResponse>(`/account/figure/list`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.figures) {
        return [];
    }
    return data.data.figures;
};
