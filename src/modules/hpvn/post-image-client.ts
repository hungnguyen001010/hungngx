import { PostResourceResponse } from "@/app/interfaces/api-response/api-response";
import { API_BASE_URL, API_VERSION } from "@/common/constant";
import { getApiRequest, postApiRequest } from "@/utils/make-api-request";
import { getLang } from "@/utils/vlang";

// Main function to handle the upload process
export const postUploadResource = async (happySlug: string, file: File, type: string, meta?: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    if (meta) {
        formData.append("meta", meta);
    }

    const data = await postApiRequest<PostResourceResponse>(`/action/happy/resource/${happySlug}`, {
        body: formData,
        action: true,
        cache: 'no-cache'
    });

    if (!data || data.error != 0 || !data.data || !data.data || !data.data.resource) {
        return null;
    }

    return data.data.resource;
};
