import { ICollection } from "@/models/collection";
import { ISubmission } from "@/models/submission";
import { IStatus } from "@/models/types";
import { getListCollectionClient, getListSubmissionByCollectionClient } from "@/modules/collection/get-list-collection-client";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface CollectionState {
    collections: ICollection[];
    submissions: ISubmission[];
    status?: IStatus;
    submissionsPage: number;
    submissionsLimit: number;
    submissionsHasMore: boolean;
    submissionsIsLoadingMore?: boolean;
}

const initialState: CollectionState = {
    collections: [] as ICollection[],
    submissions: [] as ISubmission[],
    status: "init",
    submissionsPage: 0,
    submissionsLimit: 20,
    submissionsHasMore: true,
    submissionsIsLoadingMore: false,
};

export const fetchAllCollectionAsync = createAsyncThunk<ICollection[], { eventId: string }>(
    "collections/fetchAllCollectionAsync",
    async ({ eventId }, thunkApi) => {
        try {
            const data = await getListCollectionClient(String(eventId));
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchAllSubmissionAsync = createAsyncThunk<ISubmission[], { collectionId: string; type: string; page?: number; append?: boolean; limit?: number }>(
    "collections/fetchAllSubmissionAsync",
    async ({ collectionId, type, page = 0, limit = 20 }, thunkApi) => {
        try {
            const data = await getListSubmissionByCollectionClient(String(collectionId), String(type), page, limit);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const collectionSlice = createSlice({
    name: "collections",
    initialState,
    reducers: {
        clearCollections: state => {
            state.collections = [];
            state.submissions = [];
            state.status = "init";
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchAllCollectionAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchAllCollectionAsync.fulfilled, (state, action) => {
                state.collections = action.payload;
                state.status = "succeeded";
            })
            .addCase(fetchAllCollectionAsync.rejected, (state, action) => {
                state.status = "failed";
            });
        builder
            .addCase(fetchAllSubmissionAsync.pending, (state, action: any) => {
                const append = action?.meta?.arg?.append;
                if (append) {
                    state.submissionsIsLoadingMore = true;
                } else {
                    state.status = "loading";
                }
            })
            .addCase(fetchAllSubmissionAsync.fulfilled, (state, action: any) => {
                const arg = action?.meta?.arg || {};
                const append = Boolean(arg.append);
                const reqPage = typeof arg.page === "number" ? arg.page : 0;
                const reqLimit = typeof arg.limit === "number" ? arg.limit : state.submissionsLimit;

                if (append) {
                    state.submissions = state.submissions.concat(action.payload);
                    state.submissionsIsLoadingMore = false;
                    state.submissionsPage = reqPage;
                } else {
                    state.submissions = action.payload;
                    state.status = "succeeded";
                    state.submissionsPage = reqPage;
                }

                state.submissionsLimit = reqLimit;
                state.submissionsHasMore = action.payload.length >= reqLimit;
            })
            .addCase(fetchAllSubmissionAsync.rejected, (state, action: any) => {
                const append = action?.meta?.arg?.append;
                if (append) {
                    state.submissionsIsLoadingMore = false;
                } else {
                    state.status = "failed";
                }
            });
    },
});

export const { clearCollections } = collectionSlice.actions;
export default collectionSlice;
