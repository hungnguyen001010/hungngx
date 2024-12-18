import { PostResourceResponse } from '@/app/interfaces/api-response/api-response';
import { getApiRequest, postApiRequest } from '@/utils/make-api-request';
import { getLang } from '@/utils/vlang';

// Main function to handle the upload process
export const postUploadResource = async (file: File, type: string) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);

  const data = await postApiRequest<any>(`/happy/resource/happy-2024`, {
    body: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  if (!data || data.error != 0 || !data.data || !data.data || !data.data.resource) {
    return [];
  }

  return data.data.resource;
};
