import { GetUserInfoResponse } from "@/app/interfaces/api-response/api-success-response";
import { postApiRequest } from "@/utils/make-api-request";

export const postLogin = async (username: string, password: string) => {

    const data = await postApiRequest<GetUserInfoResponse>("/users/login", {
        body: {
            email: username,
            password: password,
        },
    });

    if (!data.success || !data.data || !data.data.token || !data.data.user) {
        return null;
    }
    return data.data;

}