import { ListEventResponse, ListUserResponse } from "@/app/interfaces/api-response/api-success-response";
import { UserInfoType } from "@/app/interfaces/types";
import { getApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getAuthorById = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<UserInfoType>("/users/" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.id) {
        return null;
    }
    return data.data;
};

export const getAuthorBySlug = async (slug: string) => {
    const lang = await getLang();

    const data = await getApiRequest<ListUserResponse>("/users/?where[slug][equals]=" + slug, { vLang: lang });

    if (!data || !data.success || !data.data || !data.data.docs) {
        return null;
    }
    return data.data.docs[0];
};
