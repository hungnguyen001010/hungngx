import { ICollection } from "@/models/collection";
import { IStatus } from "@/models/types";
import { getListCollectionClient } from "@/modules/collection/get-list-collection-client";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface CollectionState {
    collections: ICollection[];
    status?: IStatus;
}

const initialState: CollectionState = {
    collections: [] as ICollection[],
    status: "init",
};

export const fetchAllCollectionAsync = createAsyncThunk<ICollection[], { type: any; eventId: string }>(
    "collections/fetchAllCollectionAsync",
    async ({ type, eventId }, thunkApi) => {
        try {
            const data = await getListCollectionClient(String(type), String(eventId));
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
    },
});

export const { clearCollections } = collectionSlice.actions;
export default collectionSlice;
