import { GetLoginInfoResponse } from "@/app/interfaces/api-response/api-response";
import { postApiRequest } from "@/utils/make-api-request";

export const postLogin = (email: string, password: string, recaptchaToken: string) => {
    return postApiRequest<GetLoginInfoResponse>("/action/user/login", {
        body: {
            email: email,
            password: password,
            recaptchaToken: recaptchaToken,
        },
    });
};

export const postRegister = (email: string, password: string, recaptchaToken: string) => {
    return postApiRequest<GetLoginInfoResponse>("/action/user/register", {
        body: {
            email: email,
            password: password,
            recaptchaToken: recaptchaToken,
        },
        action: true,
        cache: "no-cache",
    });
};

export const postSendMail = (email: string) => {
    return postApiRequest<GetLoginInfoResponse>("/action/user/send-otp?email=" + email, {
        action: true,
        cache: "no-cache",
    });
};

export const postChangePassword = (email: string, password: string, otp: string) => {
    return postApiRequest<GetLoginInfoResponse>("/action/user/change-password", {
        body: {
            email: email,
            newPassword: password,
            otp: otp,
        },
        action: true,
        cache: "no-cache",
    });
};
