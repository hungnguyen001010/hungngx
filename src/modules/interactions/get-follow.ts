import { DeleteResponse, InteractionTypeResponse, ListPageResponse } from "@/app/interfaces/api-response/api-success-response";
import { deleteApiRequest, getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getFollowByAuthor = async (author: string) => {
    const data = await getApiRequest<InteractionTypeResponse>("/interactions/"
        + `?where%5Bor%5D%5B0%5D%5Band%5D%5B0%5D%5Bdoc%5D%5Bequals%5D%5BrelationTo%5D=users&where%5Bor%5D%5B0%5D%5Band%5D%5B0%5D%5Bdoc%5D%5Bequals%5D%5Bvalue%5D=${author}&where%5Bor%5D%5B0%5D%5Band%5D%5B1%5D%5BpopulateBy%5D%5Bequals%5D=follow&where%5Bor%5D%5B0%5D%5Band%5D%5B2%5D%5BcollectionBy%5D%5Bequals%5D=users`
        , { vLang: await getLang() });

    console.log('data', data);
    if (!data || !data.success || !data.data || !data.data.docs) {
        return null;
    }
    return data.data.docs;
};

export const getInteractionsByEventId = async (eventId: string) => {
    const data = await getApiRequest<InteractionTypeResponse>("/interactions/"
        + `?where%5Bor%5D%5B0%5D%5Band%5D%5B0%5D%5BcollectionBy%5D%5Bequals%5D=events&where%5Bor%5D%5B1%5D%5Band%5D%5B0%5D%5Bdoc%5D%5Bequals%5D%5BrelationTo%5D=events&where%5Bor%5D%5B1%5D%5Band%5D%5B0%5D%5Bdoc%5D%5Bequals%5D%5Bvalue%5D=${eventId}`
        , { vLang: await getLang() });

    if (!data || !data.success || !data.data || !data.data.docs) {
        return [];
    }
    return data.data.docs || [];
};
