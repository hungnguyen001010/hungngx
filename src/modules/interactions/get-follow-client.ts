import { DeleteResponse, InteractionTypeResponse, ListPageResponse } from "@/app/interfaces/api-response/api-success-response";
import { deleteApiRequest, getApiRequest, postApiRequest } from "@/utils/make-api-request";

export const addFollowByAuthor = async (body: any) => {
    const data = await postApiRequest<InteractionTypeResponse>("/interactions/"
        , { body: body });

    console.log('data', data);
    if (!data || !data.success || !data.data || !data.data.docs) {
        return null;
    }
    return data.data.docs;
};


export const deleteFollowByAuthor = async (id: string) => {
    const data = await deleteApiRequest<DeleteResponse>(`/interactions/?where%5Bid%5D%5Bin%5D%5B0%5D=${id}`);

    if (!data || !data.success || !data.data || data.data.errors) {
        return null;
    }
    return data.data.docs;
};

export const deleteInteractionsById = async (id: string) => {
    const data = await deleteApiRequest<DeleteResponse>(`/interactions/?where%5Bid%5D%5Bin%5D%5B0%5D=${id}`);

    if (!data || !data.success || !data.data || data.data.errors) {
        return null;
    }
    return data.data.docs;
};


export const addInteractionsEventId = async (body: any) => {
    const data = await postApiRequest<InteractionTypeResponse>("/interactions/"
        , { body: body });

    console.log('data', data);
    if (!data || !data.success || !data.data || !data.data.docs) {
        return null;
    }
    return data.data.docs;
};
