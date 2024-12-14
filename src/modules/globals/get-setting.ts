import { GetSettingResponse } from "@/app/interfaces/api-response/api-response";
import { ListPostResponse } from "@/app/interfaces/api-response/api-success-response";
import { IWebSetting } from "@/models/websetting";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getWebsetting = async () => {
    const data = await getApiRequest<GetSettingResponse>(`/setting/web-client`, { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.setting) {
        return {
            lang_default: 'vi',
            heroEvents: [],
            footerEvents: []
        };
    }
    return data.data.setting;
};