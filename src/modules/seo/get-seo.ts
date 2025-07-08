import { GetPageDetailResponse, GetPostDetailResponse, GetSeoSiteMapResponse } from "@/app/interfaces/api-response/api-response";
import { ISeoSitemap } from "@/models/seo";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getAllSeo = async () => {
    const data = await getApiRequest<GetSeoSiteMapResponse>("/seo/sitemap", {
        next: {
            revalidate: 300,
        },
    });

    if (!data || !data.success || data.error != 0 || !data.data || !data.data.sitemap) {
        return {
            maxTagSeq: 0,
            maxCategorySeq: 0,
        } as ISeoSitemap;
    }

    return data.data.sitemap;
};
