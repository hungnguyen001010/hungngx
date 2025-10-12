import { GetPageDetailResponse, GetPostDetailResponse } from "@/app/interfaces/api-response/api-response";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getPageBySlug = async (slug: string, isPreview?: string) => {
    const isPreviewParam = isPreview == "true" ? `?isPreview=${isPreview}` : "";
    const data = await getApiRequest<GetPageDetailResponse>("/page/" + slug + "" + isPreviewParam, {
        vLang: getLang(),
        next: {
            revalidate: DEFAULT_REVALIDATE,
        },
    });

    if (!data || !data.success || data.error != 0 || !data.data || !data.data.newspage) {
        return null;
    }

    return data.data.newspage;
};
