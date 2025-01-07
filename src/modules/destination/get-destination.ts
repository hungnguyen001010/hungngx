import { GetDestinationResponse } from "@/app/interfaces/api-response/api-response";
import { IDestination } from "@/models/destination";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getDestinationBySlug = async (slug: string): Promise<IDestination> => {
    const lang = await getLang();

    const data = await getApiRequest<GetDestinationResponse>("/page/destination/" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.category || !data.data.category.categoryId) {
        return null;
    }
    return data.data;
};
