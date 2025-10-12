import {
    GetHpvnDetailResponse,
    GetHpvnHomeResponse,
    GetHpvnOutstandResponse,
    GetListSubmissionResponse,
    GetSubmissionResponse,
    PostSubmissionResponse,
    RelationResponse,
} from "@/app/interfaces/api-response/api-response";
import { DEFAULT_REVALIDATE } from "@/common/constant";
import { IHpvnEvent } from "@/models/hpvn";
import { ISubmission, ISubmissionAdd, ISubmissionSearch } from "@/models/submission";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getHpvnHome = async (): Promise<IHpvnEvent[]> => {
    const lang = await getLang();

    const data = await getApiRequest<GetHpvnHomeResponse>(`/happy/home`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return [];
    }

    return data.data.happyEvents;
};

export const getHpvnEventDetail = async (slug: string): Promise<IHpvnEvent> => {
    const lang = await getLang();

    const data = await getApiRequest<GetHpvnDetailResponse>(`/happy/detail/${slug}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return null;
    }

    return data.data.happyEvent;
};

export const getSubmissions = async (search: ISubmissionSearch, page: number, pageSize: number) => {
    const lang = getLang();

    const data = await getApiRequest<GetListSubmissionResponse>(
        `/happy/submission/list?eventId=${search.eventId}&type=${search.type}&location=${search.location}&sort=${search.sort}&order=${search.order}&home=${
            search.home
        }&page=${page}&limit=${pageSize}&reason=${encodeURIComponent(search.reason)}&text=${encodeURIComponent(search.text)}`,
        {
            vLang: lang,
            next: {
                revalidate: 600,
            },
        },
    );

    if (!data || data.error != 0 || !data.data || !data.data) {
        return [];
    }
    return data.data.submission;
};

export const getSubmissionBySlug = async (slug: string, isPreview: boolean = false) => {
    const lang = getLang();

    let params = "";

    if (isPreview) {
        params = "?isPreview=" + isPreview;
    }

    const data = await getApiRequest<GetSubmissionResponse>(`/happy/submission/detail/${slug}${params}`, {
        vLang: lang,
        noCache: true,
        cache: "no-cache",
    });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return null;
    }

    return data.data.submission;
};

export const getHpvnEventContent = async (slug: string): Promise<IHpvnEvent> => {
    const lang = await getLang();

    const data = await getApiRequest<GetHpvnDetailResponse>(`/happy/detail/${slug}?content=1`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return null;
    }

    return data.data.happyEvent;
};
