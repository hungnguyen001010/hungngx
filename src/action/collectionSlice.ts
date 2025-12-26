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
}

const initialState: CollectionState = {
    collections: [] as ICollection[],
    submissions: [] as ISubmission[],
    status: "init",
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

export const fetchAllSubmissionAsync = createAsyncThunk<ISubmission[], { collectionId: string; type: string }>(
    "collections/fetchAllSubmissionAsync",
    async ({ collectionId, type }, thunkApi) => {
        try {
            const data = await getListSubmissionByCollectionClient(String(collectionId), String(type));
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
            .addCase(fetchAllSubmissionAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchAllSubmissionAsync.fulfilled, (state, action) => {
                state.submissions = action.payload;
                state.status = "succeeded";
            })
            .addCase(fetchAllSubmissionAsync.rejected, (state, action) => {
                state.status = "failed";
            });
    },
});

export const { clearCollections } = collectionSlice.actions;
export default collectionSlice;
