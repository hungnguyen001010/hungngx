import { ISubmission, ISubmissionSearch } from "@/models/submission";
import { IStatus } from "@/models/types";
import { getSubmissions } from "@/modules/hpvn/post-contest-entry-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface SubmissionState {
    submissions: ISubmission[];
    status?: IStatus;
    error?: string | null;
    page: number;
    pageSize: number;
    more: boolean;
    search: ISubmissionSearch;
}

const initialState: SubmissionState = {
    submissions: [],
    status: "init",
    error: null,
    page: 0,
    pageSize: 6,
    more: true,
    search: {
        location: "",
        type: "PHOTO",
        sort: "day",
        order: "desc",
    },
};

export const fetchSubmissionsAsync = createAsyncThunk<ISubmission[], { search: ISubmissionSearch; page: number; pageSize: number; more: boolean }>(
    "submissions/fetchSubmissionsByAuthorAsync",
    async ({ search, page, pageSize }, thunkApi) => {
        try {
            const data = await getSubmissions(search, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const happySlice = createSlice({
    name: "happySlice",
    initialState,
    reducers: {
        reSetSubmissions: (state, action) => {
            state.submissions = [];
            state.page = 0;
            state.search = { ...action.payload };
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchSubmissionsAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchSubmissionsAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (action.meta.arg.more) {
                    state.submissions = [...state.submissions, ...action.payload];
                    state.page += 1;
                } else {
                    state.submissions = action.payload;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })
            .addCase(fetchSubmissionsAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
    },
});

export const { reSetSubmissions } = happySlice.actions;
export default happySlice;
