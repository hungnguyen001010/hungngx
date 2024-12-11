import { MenuListResponse } from "@/app/interfaces/api-response/api-success-response";
import { makeApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getMenu = async () => {
    const lang = await getLang();

    const data = await makeApiRequest<MenuListResponse>("/menu/tree", { vLang: lang });

    if (!data || !data.data || data.error != 0 || !data.data.menuTree) {
        return [];
    }
    return data.data.menuTree;
};
