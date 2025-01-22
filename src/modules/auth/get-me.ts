import { GetUserInfoResponse } from "@/app/interfaces/api-response/api-response";
import { IAuthor } from "@/models/author";
import { makeApiRequest, postApiRequest } from "@/utils/make-api-request";

export const getMe = async (token: string) => {

  const data = await makeApiRequest<GetUserInfoResponse>("/users/me", {
    headers: {
      Authorization: `JWT ${token}`,
    },
  });

  if (data == null || !data.success || !data.data) {
    return null;
  }

  return data.data;

};

export const fetchProfile = (token: string) => {
  if (!token) {
    return makeApiRequest<GetUserInfoResponse>("/user/me");
  }
  return makeApiRequest<GetUserInfoResponse>("/user/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const postUpdateProfile = (profile: IAuthor) => {
  return postApiRequest<GetUserInfoResponse>(`/user/profile`, {
    body: profile
  });
};

export const sendMailContact = (profile) => {
  return postApiRequest<GetUserInfoResponse>(`/user/send-mail`, {
    body: profile
  });
};
