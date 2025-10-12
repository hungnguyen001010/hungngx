import { GetPageSEOResponse, GetSettingResponse } from "@/app/interfaces/api-response/api-response";
import { FooterListResponse, ListPostResponse, MenuListResponse } from "@/app/interfaces/api-response/api-success-response";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { ISetting, IWebSetting } from "@/models/websetting";
import { getApiRequest, makeApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getAllsetting = async () => {
    const data = await getApiRequest<ISetting>(`/setting/`, {
        vLang: getLang(),
        next: {
            revalidate: 3600,
        },
    });
    return data.data;
};

export const getWebsetting = async () => {
    const data = await getApiRequest<GetSettingResponse>(`/setting/web-client`, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.setting) {
        return {
            lang_default: "vi",
            heroEvents: [],
            footerEvents: [],
        };
    }
    return data.data.setting;
};

export const getPageSEO = async (slug: string) => {
    const data = await getApiRequest<GetPageSEOResponse>(`/setting/page-seo`, {
        vLang: getLang(),
        next: {
            revalidate: DEFAULT_REVALIDATE,
        },
    });

    if (!data || !data.success || !data.data || !data.data.pageSEO) {
        return null;
    }
    return data.data.pageSEO[slug];
};

export const getPageAllSEO = async () => {
    const data = await getApiRequest<GetPageSEOResponse>(`/setting/page-seo`, { vLang: getLang() });

    if (!data || !data.success || !data.data || !data.data.pageSEO) {
        return {};
    }
    return data.data.pageSEO;
};

export const getFooter = async () => {
    const lang = await getLang();

    const data = await makeApiRequest<FooterListResponse>("/setting/footer", { vLang: lang });

    if (!data || !data.data || data.error != 0 || !data.data.footer) {
        return [];
    }
    return data.data.footer;
};
