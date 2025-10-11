import { GetListSubmissionResponse, GetSubmissionResponse, PostSubmissionResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { ISubmissionAdd, ISubmissionSearch } from "@/models/submission";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";
import { getLangClient } from "@/utils/vlang-client";

// Main function to handle the upload process
export const postContestEntryClient = async (body: ISubmissionAdd, slug: string) => {
    const data = await postApiRequest<PostSubmissionResponse>(`/action/happy/${slug}/submission`, {
        body: body,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.submission) {
        return null;
    }

    return data.data.submission;
};

export const getSubmissions = async (search: ISubmissionSearch, page: number, pageSize: number) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetListSubmissionResponse>(
        `/happy/submission/list?eventId=${search.eventId}&type=${search.type}&authorId=${search.authorId ? search.authorId : ""}&location=${
            search.location
        }&home=${search.home || 0}&sort=${search.sort}&order=${search.order}&random=${search.random}&page=${page}&limit=${pageSize}&text=${encodeURIComponent(
            search.text,
        )}`,
        {
            vLang: lang,
        },
    );

    if (!data || data.error != 0 || !data.data || !data.data) {
        return [];
    }
    return data.data.submission;
};

export const getSubmissionBySlug = async (slug: string) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetSubmissionResponse>(`/happy/submission/detail/${slug}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data) {
        return null;
    }

    return data.data.submission;
};

export const viewSubmissionBySlug = async (slug: string) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetSubmissionResponse>(`/action/happy/submission/view/${slug}`, { action: true, cache: "no-cache" });

    if (!data || data.error != 0) {
        return false;
    }

    return true;
};

export const getHpvnDashboard = async (slug: string) => {
    const lang = getLangClient();

    const data = await getApiRequest<GetSubmissionResponse>(`/happy/${slug}/dashboard`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return null;
    }

    return data.data.submission;
};

export const postVoteSubmissions = (submissionId: string) => {
    return postApiRequest<RelationResponse>(`/action/happy/submission/vote/${submissionId}`, { action: true, cache: "no-cache" });
};

export const postUnvoteSubmissions = (submissionId: string) => {
    return postApiRequest<RelationResponse>(`/action/happy/submission/unvote/${submissionId}`, { action: true, cache: "no-cache" });
};

export const postShareLinkSubmissions = (submissionId: string) => {
    return postApiRequest<RelationResponse>(`/action/happy/submission/shareLink/${submissionId}`, { action: true, cache: "no-cache" });
};
