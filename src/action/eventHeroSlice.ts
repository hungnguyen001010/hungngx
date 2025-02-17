import { IEvent, IEventDetail } from "@/models/event";
import { getEventsByDate, getEventTops } from "@/modules/events/get-event-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface EventState {
    events: IEvent[];
    status?: "idle" | "loading" | "succeeded" | "failed";
    error?: string | null;
    page: number;
    pageSize: number;
}

const initialState: EventState = {
    events: [] as IEvent[],
    status: "idle",
    error: null,
    page: 0,
    pageSize: 6,
};

export const fetchHeroEventsByDateAsync = createAsyncThunk<IEvent[], {}>("events/fetchHeroEventsByDateAsync", async ({}, thunkApi) => {
    try {
        const data = await getEventTops();
        return data?.slice(0, 12);
    } catch (err: any) {
        return thunkApi.rejectWithValue({ error: err.data });
    }
});

const eventHeroSlice = createSlice({
    name: "events",
    initialState,
    reducers: {
        reSetHeroEvents: state => {
            state.events = [];
            state.page = 0;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchHeroEventsByDateAsync.pending, state => {
                state.status = "loading";
            })
            .addCase(fetchHeroEventsByDateAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.events = [...state.events, ...action.payload];
                state.page += 1;
            })
            .addCase(fetchHeroEventsByDateAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
    },
});

export const { reSetHeroEvents } = eventHeroSlice.actions;
export default eventHeroSlice;
