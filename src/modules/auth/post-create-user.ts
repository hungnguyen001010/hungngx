import { GetUserInfoResponse } from "@/app/interfaces/api-response/api-success-response";
import { postApiRequest } from "@/utils/make-api-request";

export const postCreateUser = async (email: string, password: string) => {

    const data = await postApiRequest<GetUserInfoResponse>("/action/users", {
        body: {
            roles: ["public"],
            email: email,
            password: password,
            firstName: email.split("@").length > 0 ? email.split("@")[0] : email,
            lastName: "Test"
        },
        action: true,
        cache: 'no-cache'
    });

    if (!data.success || !data.data || !data.data.token || !data.data.user) {
        return null;
    }
    return data.data;

}