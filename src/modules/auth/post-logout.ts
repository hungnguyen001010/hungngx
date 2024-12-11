import { GetUserInfoResponse } from "@/app/interfaces/api-response/api-success-response";
import { postApiRequest } from "@/utils/make-api-request";

export const postLogout = async () => {

    const data = await postApiRequest<GetUserInfoResponse>("/users/logout");

    if (!data.success || !data.data || !data.data.token || !data.data.user) {
        return null;
    }
    return data.data;

}