import { IEvent, IEventDetail } from "@/models/event";
import { IStatus } from "@/models/types";
import { getEventsByDate } from "@/modules/events/get-event-client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface EventState {
    events: IEvent[];
    eventTops: IEvent[];
    statusTop?: IStatus;
    status?: IStatus;
    statusMore?: IStatus;
    error?: string | null;
    errorMore?: string | null;
    page: number;
    pageSize: number;
    date?: number | null;
    location?: string | null;
    more?: boolean;
}

const initialState: EventState = {
    events: [] as IEvent[],
    eventTops: [],
    status: "init",
    statusTop: "init",
    error: null,
    page: 0,
    pageSize: 6,
    date: 0,
    location: "",
    more: true,
};

export const fetchEventsByDateAsync = createAsyncThunk<IEvent[], { date: number; page: number; pageSize: number; location: string }>(
    "events/fetchEventsByDateAsync",
    async ({ date, page, pageSize, location }, thunkApi) => {
        try {
            const data = await getEventsByDate(date, 0, location, page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);
export const fetchEventTopsAsync = createAsyncThunk<IEvent[], { date: number; page: number; pageSize: number }>(
    "events/fetchEventTopsAsync",
    async ({ date, page, pageSize }, thunkApi) => {
        try {
            const data = await getEventsByDate(date, 0, "", page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

export const fetchMoreEventsByDateAsync = createAsyncThunk<IEvent[], { date: number; page: number; pageSize: number; more: true }>(
    "events/fetchMoreEventsByDateAsync",
    async ({ date, page, pageSize }, thunkApi) => {
        try {
            const data = await getEventsByDate(date, 0, "", page, pageSize);
            return data;
        } catch (err: any) {
            return thunkApi.rejectWithValue({ error: err.data });
        }
    },
);

const eventSlice = createSlice({
    name: "events",
    initialState,
    reducers: {
        reSetEvents: state => {
            state.events = [];
            state.page = 0;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchEventsByDateAsync.pending, (state, action) => {
                state.status = "loading";
                state.date = action.meta.arg?.date || 0;
                state.location = action.meta.arg?.location || "";
            })
            .addCase(fetchEventsByDateAsync.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.events = action.payload;
                state.page = 1;
            })
            .addCase(fetchEventsByDateAsync.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            });
        builder
            .addCase(fetchMoreEventsByDateAsync.pending, state => {
                state.statusMore = "loading";
            })
            .addCase(fetchMoreEventsByDateAsync.fulfilled, (state, action) => {
                state.statusMore = "succeeded";

                if (action.meta.arg.more) {
                    state.events = [...state.events, ...action.payload];
                    state.page += 1;
                } else {
                    state.events = action.payload;
                    state.page = action.meta.arg.page + 1;
                }
                state.more = action.payload.length != 0 && action.payload.length == action.meta.arg.pageSize;
            })

            .addCase(fetchMoreEventsByDateAsync.rejected, (state, action) => {
                state.statusMore = "failed";
                state.errorMore = action.error.message || null;
            });

        builder
            .addCase(fetchEventTopsAsync.pending, state => {
                state.statusTop = "loading";
            })
            .addCase(fetchEventTopsAsync.fulfilled, (state, action) => {
                state.statusTop = "succeeded";
                state.eventTops = action.payload;
            })
            .addCase(fetchEventTopsAsync.rejected, (state, action) => {
                state.statusTop = "failed";
            });
    },
});

export const { reSetEvents } = eventSlice.actions;
export default eventSlice;
