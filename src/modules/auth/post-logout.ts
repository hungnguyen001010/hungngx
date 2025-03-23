import { GetUserInfoResponse } from "@/app/interfaces/api-response/api-success-response";
import { postApiRequest } from "@/utils/make-api-request";

export const postLogout = async () => {

    const data = await postApiRequest<GetUserInfoResponse>("/action/user/logout");

    if (!data.success || !data.data) {
        return null;
    }
    return data.data;

}