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

export const postRegister = (email: string, password: string) => {
    return postApiRequest<GetLoginInfoResponse>("/user/register", {
        body: {
            email: email,
            password: password
        }
    });
};

export const postResetPassword = (id: string, password: string, otp: string) => {
    return postApiRequest<GetLoginInfoResponse>("/user/reset-password", {
        body: {
            id: id,
            password: password,
            otp: otp
        }
    });
};