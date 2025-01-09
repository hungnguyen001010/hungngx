import { IEvent, IEventDetail } from "@/models/event";
import { getEventsByDate } from "@/modules/events/get-event-client";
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

export const fetchHeroEventsByDateAsync = createAsyncThunk<IEvent[], { date: number; page: number; pageSize: number }>(
    "events/fetchHeroEventsByDateAsync",
    async ({ date, page, pageSize }, thunkApi) => {
        try {
            const data = await getEventsByDate(date, 0, '', page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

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
