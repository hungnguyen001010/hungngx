import { IAward } from "@/models/award";
import { IStatus } from "@/models/types";
import { getListAwardClient } from "@/modules/award/get-list-award-client";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import awardMockData from "@/mockData/awardMockData.json";

interface AwardState {
    awards: IAward[];
    status?: IStatus;
}

const initialState: AwardState = {
    awards: [] as IAward[],
    status: "init",
};

export const fetchAllAwardAsync = createAsyncThunk<IAward[], { type: any; eventId: string }>(
    "awards/fetchAllAwardAsync",
    async ({ type, eventId }, thunkApi) => {
        try {
            const data = await getListAwardClient(String(type), String(eventId));
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const awardSlice = createSlice({
    name: "awards",
    initialState,
    reducers: {
        loadMockData: (state, action) => {
            const { type } = action.payload;
            // Filter mock data by type if needed
            const filteredData = awardMockData.filter(award => award.list.includes(type) || type === "ALL");
            state.awards = filteredData as IAward[];
            state.status = "succeeded";
        },
        clearAwards: state => {
            state.awards = [];
            state.status = "init";
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchAllAwardAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchAllAwardAsync.fulfilled, (state, action) => {
                state.awards = action.payload;
                state.status = "succeeded";
            })
            .addCase(fetchAllAwardAsync.rejected, (state, action) => {
                state.status = "failed";
            });
    },
});

export const { loadMockData, clearAwards } = awardSlice.actions;
export default awardSlice;
