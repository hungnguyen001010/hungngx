import { GetUserInfoResponse, PostResourceResponse } from "@/app/interfaces/api-response/api-response";
import { IAuthor } from "@/models/author";
import { makeApiRequest, postApiRequest } from "@/utils/make-api-request";

export const getMe = async (token: string) => {

  const data = await makeApiRequest<GetUserInfoResponse>("/action/users/me", {
    headers: {
      Authorization: `JWT ${token}`,
    },
    action: true,
    cache: 'no-cache'
  });

  if (data == null || !data.success || !data.data) {
    return null;
  }

  return data.data;

};

export const fetchProfile = (token: string) => {
  if (!token) {
    return makeApiRequest<GetUserInfoResponse>("/action/user/me", {
      action: true,
      cache: 'no-cache'
    });
  }
  return makeApiRequest<GetUserInfoResponse>("/action/user/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    action: true,
    cache: 'no-cache'
  });
};

export const postUpdateProfile = (profile: IAuthor) => {
  return postApiRequest<GetUserInfoResponse>(`/action/user/profile`, {
    body: profile,
    action: true,
    cache: 'no-cache'
  });
};


export const postUpdateAvatar = (file: File) => {
  const formData = new FormData();
  formData.append("avatar", file);
  return postApiRequest<GetUserInfoResponse>(`/action/user/avatar`, {
      body: formData,
      action: true,
      cache: 'no-cache'
  });
};


export const sendMailContact = (profile) => {
  return postApiRequest<GetUserInfoResponse>(`/action/user/send-mail`, {
    body: profile,
      action: true,
      cache: 'no-cache'
  });
};
