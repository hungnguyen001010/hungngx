import { IAuthor } from "@/models/author";
import { IStatus } from "@/models/types";
import { getAllFigureClient } from "@/modules/authors/get-author-client";
import { getListAwardClient } from "@/modules/award/get-list-award-client";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface AwardState {
    figures: IAuthor[];
    status?: IStatus;
}

const initialState: AwardState = {
    figures: [] as IAuthor[],
    status: "init",
};

export const fetchAllAwardAsync = createAsyncThunk<IAuthor[], { type: number }>("awards/fetchAllAwardAsync", async ({ type }, thunkApi) => {
    try {
        const data = await getListAwardClient(String(type));
        return data;
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

const awardSlice = createSlice({
    name: "awards",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchAllAwardAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchAllAwardAsync.fulfilled, (state, action) => {
                state.figures = action.payload;
                state.status = "succeeded";
            })
            .addCase(fetchAllAwardAsync.rejected, (state, action) => {
                state.status = "failed";
            });
    },
});

export default awardSlice;
