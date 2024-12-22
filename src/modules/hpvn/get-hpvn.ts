import { GetHpvnOutstandResponse, GetListSubmissionResponse, GetSubmissionResponse, PostSubmissionResponse, RelationResponse } from "@/app/interfaces/api-response/api-response";
import { ISubmission, ISubmissionAdd, ISubmissionSearch } from "@/models/submission";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

export const getHpvnOutstands = async (slug: string, type: string): Promise<ISubmission[]> => {
    const lang = await getLang();

    const data = await getApiRequest<GetHpvnOutstandResponse>(`/happy/${slug}/outstands?type=${type}`, {
        vLang: lang,
    });

    if (!data || data.error != 0 || !data.data || !data.data) {
        return [];
    }

    return data.data.outstands;
};
