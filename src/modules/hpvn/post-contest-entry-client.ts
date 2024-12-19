import { PostResourceResponse, PostSubmissionResponse } from '@/app/interfaces/api-response/api-response';
import { ISubmissionAdd } from '@/models/submission';
import { getApiRequest, postApiRequest } from '@/utils/make-api-request';
import { getLang } from '@/utils/vlang';

// Main function to handle the upload process
export const postContestEntryClient = async (body: ISubmissionAdd) => {

    const data = await postApiRequest<PostSubmissionResponse>(`/happy/resource/happy-2024`, {
        body: body,
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.submission) {
        return null;
    }

    return data.data.submission;
};
