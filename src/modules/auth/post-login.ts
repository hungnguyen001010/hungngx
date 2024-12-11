import { GetLoginInfoResponse } from "@/app/interfaces/api-response/api-response";
import { postApiRequest } from "@/utils/make-api-request";

export const postLogin = (email: string, password: string) => {
    return postApiRequest<GetLoginInfoResponse>("/user/login", {
        body: {
            email: email,
            password: password
        }
    });
};